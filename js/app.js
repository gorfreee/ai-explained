(() => {
  const PRESETS = {
    bridge: "Why does a suspension bridge sag in the middle?",
    bond: "What does a bond yield actually tell me?",
    token: "Explain this like I am new: what is a token?",
  };

  const REPLIES = {
    bridge:
      "A suspension bridge sags because the main cables hang in a curve under their own weight and the weight of the deck. That curve is not a flaw. It is how the cables carry load in tension, passing the force out to the towers and anchors.",
    bond:
      "A bond yield is the return you would earn if you bought the bond at today’s price and held it as promised. When the price falls, the yield rises, because the same future payments now cost less to buy.",
    token:
      "A token is a numbered piece of text. It might be a whole short word, part of a longer word, or a punctuation mark. Chat models read and write those pieces, not the letters you see on screen.",
    custom:
      "In a live app, the model would now write an answer to your message. This page is a teaching demo, so the reply is a stand-in. The trip itself is the lesson: your text was packed, split into tokens, read, and then written back in pieces.",
  };

  const PROBS = [
    ["sag", 34],
    ["hang", 22],
    ["curve", 16],
    ["need", 11],
    ["other", 17],
  ];

  const messageEl = document.getElementById("message");
  const charCount = document.getElementById("char-count");
  const localDraft = document.getElementById("local-draft");
  const tokenView = document.getElementById("token-view");
  const tokenCount = document.getElementById("token-count");
  const packetView = document.getElementById("packet-view");
  const chatLog = document.getElementById("chat-log");
  const journeyStatus = document.getElementById("journey-status");
  const composer = document.getElementById("composer");
  const layers = [...document.querySelectorAll(".layer")];
  const railLinks = [...document.querySelectorAll(".rail a")];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let streamTimer = 0;
  let journeyTimer = 0;
  let lockActiveUntil = 0;

  function currentMessage() {
    return messageEl.value.trim() || PRESETS.bridge;
  }

  function teachingTokens(text) {
    const parts = text.match(/\s+|[A-Za-z0-9]+(?:'[A-Za-z]+)?|[^\sA-Za-z0-9]/g) || [];
    const tokens = [];
    for (const part of parts) {
      if (/^\s+$/.test(part)) continue;
      if (/^[A-Za-z]{9,}$/.test(part)) {
        tokens.push(part.slice(0, 6));
        tokens.push(part.slice(6));
      } else {
        tokens.push(part);
      }
    }
    return tokens;
  }

  function renderLiveViews() {
    const text = messageEl.value;
    charCount.textContent = String(text.length);
    localDraft.textContent = text.trim()
      ? `Draft on this device: “${text.trim()}”`
      : "The draft is empty. The model still sees nothing.";

    const tokens = teachingTokens(currentMessage());
    tokenCount.textContent = `${tokens.length} approximate tokens`;
    tokenView.replaceChildren(
      ...tokens.map((token, index) => {
        const item = document.createElement("li");
        item.className = "token";
        item.append(document.createTextNode(token + " "));
        const id = document.createElement("span");
        id.textContent = `#${index + 1}`;
        item.append(id);
        return item;
      })
    );

    const packet = [
      ["system", "You are a careful assistant. Explain in plain language."],
      ["user", "Earlier turn, if this were a longer chat."],
      ["assistant", "The previous reply would sit here."],
      ["user", currentMessage()],
    ];
    packetView.replaceChildren(
      ...packet.map(([role, content]) => {
        const item = document.createElement("li");
        item.className = "packet";
        const roleEl = document.createElement("span");
        roleEl.textContent = role;
        item.append(roleEl, document.createTextNode(` ${content}`));
        return item;
      })
    );
  }

  function escapeHtml(value) {
    return value
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function replyFor(text) {
    const match = Object.entries(PRESETS).find(([, preset]) => preset === text);
    return match ? REPLIES[match[0]] : REPLIES.custom;
  }

  function setActiveLayer(id) {
    layers.forEach((layer) => layer.classList.toggle("is-active", layer.id === id));
    railLinks.forEach((link) => {
      const current = link.getAttribute("href") === `#${id}`;
      if (current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function stopTimers() {
    window.clearTimeout(streamTimer);
    window.clearTimeout(journeyTimer);
  }

  function streamReply(text) {
    const reply = replyFor(text);
    const assistant = document.createElement("div");
    assistant.className = "bubble assistant";
    assistant.setAttribute("aria-live", "polite");
    chatLog.append(assistant);

    if (reduceMotion) {
      assistant.textContent = reply;
      journeyStatus.textContent = "The reply is complete. Open any layer to inspect that part of the trip.";
      return;
    }

    let index = 0;
    const tick = () => {
      index += 1;
      assistant.replaceChildren(document.createTextNode(reply.slice(0, index)));
      const caret = document.createElement("span");
      caret.className = "caret";
      caret.setAttribute("aria-hidden", "true");
      caret.textContent = "|";
      assistant.append(caret);
      if (index < reply.length) {
        streamTimer = window.setTimeout(tick, 16);
      } else {
        assistant.textContent = reply;
        journeyStatus.textContent = "The reply is complete. Open any layer to inspect that part of the trip.";
      }
    };
    streamTimer = window.setTimeout(tick, 280);
  }

  function playJourney(text) {
    stopTimers();
    chatLog.replaceChildren();
    const user = document.createElement("div");
    user.className = "bubble user";
    user.textContent = text;
    chatLog.append(user);

    const ids = layers.map((layer) => layer.id);
    let step = 0;
    chatLog.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });

    const advance = () => {
      if (step > 0) layers[step - 1].classList.remove("is-active");
      if (step >= ids.length) {
        setActiveLayer(ids[ids.length - 1]);
        journeyStatus.textContent = "The reply is streaming back into the conversation.";
        streamReply(text);
        return;
      }
      const layer = layers[step];
      const title = layer.querySelector("h2")?.textContent || `Layer ${step + 1}`;
      setActiveLayer(layer.id);
      journeyStatus.textContent = `Now on the trip: ${title}`;
      step += 1;
      journeyTimer = window.setTimeout(advance, reduceMotion ? 0 : 520);
    };

    advance();
  }

  function playNetwork() {
    const items = [...document.querySelectorAll("#network-steps li")];
    items.forEach((item) => item.classList.remove("is-on"));
    if (reduceMotion) {
      items.forEach((item) => item.classList.add("is-on"));
      return;
    }
    items.forEach((item, index) => {
      window.setTimeout(() => item.classList.add("is-on"), index * 380);
    });
  }

  function playInfer() {
    const meter = document.getElementById("infer-meter");
    const status = document.getElementById("infer-status");
    meter.style.width = "0%";
    status.textContent = "Prefill: reading the whole briefing…";
    if (reduceMotion) {
      meter.style.width = "100%";
      status.textContent = "Decode: writing one token at a time, then stopping.";
      return;
    }
    window.setTimeout(() => {
      meter.style.width = "42%";
    }, 40);
    window.setTimeout(() => {
      status.textContent = "Decode: writing one token at a time…";
      meter.style.width = "100%";
    }, 900);
    window.setTimeout(() => {
      status.textContent = "Stopped after a stop token or a length limit.";
    }, 1800);
  }

  document.querySelectorAll(".preset").forEach((button) => {
    button.addEventListener("click", () => {
      messageEl.value = PRESETS[button.dataset.preset];
      renderLiveViews();
      messageEl.focus();
    });
  });

  messageEl.addEventListener("input", renderLiveViews);

  composer.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = currentMessage();
    messageEl.value = text;
    renderLiveViews();
    playJourney(text);
  });

  document.getElementById("expand-all").addEventListener("click", () => {
    layers.forEach((layer) => {
      layer.open = true;
    });
  });

  document.getElementById("collapse-all").addEventListener("click", () => {
    layers.forEach((layer) => {
      layer.open = false;
    });
  });

  document.getElementById("play-network").addEventListener("click", playNetwork);
  document.getElementById("play-infer").addEventListener("click", playInfer);
  document.getElementById("replay-stream").addEventListener("click", () => {
    stopTimers();
    const existing = chatLog.querySelector(".bubble.assistant");
    if (existing) existing.remove();
    if (!chatLog.querySelector(".bubble.user")) {
      const user = document.createElement("div");
      user.className = "bubble user";
      user.textContent = currentMessage();
      chatLog.append(user);
    }
    streamReply(currentMessage());
  });

  railLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      const layer = document.getElementById(id);
      if (!layer) return;
      event.preventDefault();
      layer.open = true;
      lockActiveUntil = Date.now() + 900;
      setActiveLayer(id);
      layer.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      const summary = layer.querySelector("summary");
      if (summary) summary.focus();
    });
  });

  layers.forEach((layer) => {
    layer.addEventListener("toggle", () => {
      if (layer.open) setActiveLayer(layer.id);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      if (Date.now() < lockActiveUntil) return;
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveLayer(visible.target.id);
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: [0.2, 0.5, 0.8] }
  );
  layers.forEach((layer) => observer.observe(layer));

  const probView = document.getElementById("prob-view");
  PROBS.forEach(([word, value]) => {
    const item = document.createElement("li");
    item.className = "prob";
    item.textContent = `${word} · ${value}%`;
    probView.append(item);
  });

  renderLiveViews();
})();
