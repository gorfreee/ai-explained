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

  const GUESSES = {
    bridge: [
      ["sag", 34],
      ["hang", 22],
      ["curve", 16],
      ["need", 11],
      ["other", 17],
    ],
    bond: [
      ["return", 31],
      ["rate", 24],
      ["price", 18],
      ["risk", 12],
      ["other", 15],
    ],
    token: [
      ["piece", 29],
      ["word", 23],
      ["number", 19],
      ["letter", 13],
      ["other", 16],
    ],
    custom: [
      ["answer", 28],
      ["explain", 22],
      ["because", 18],
      ["maybe", 14],
      ["other", 18],
    ],
  };

  const messageEl = document.getElementById("message");
  const charCount = document.getElementById("char-count");
  const localDraft = document.getElementById("local-draft");
  const tokenView = document.getElementById("token-view");
  const tokenCount = document.getElementById("token-count");
  const packetView = document.getElementById("packet-view");
  const chatLog = document.getElementById("chat-log");
  const journeyStatus = document.getElementById("journey-status");
  const composer = document.getElementById("composer");
  const stations = [...document.querySelectorAll(".station")];
  const indexLinks = [...document.querySelectorAll(".index a")];
  const pathMeter = [...document.querySelectorAll("#path-meter li")];
  const attentionSvg = document.getElementById("attention-svg");
  const guessNote = document.getElementById("guess-note");
  const probView = document.getElementById("prob-view");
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

  function fakeId(token, index) {
    let hash = 17 + index * 13;
    for (const char of token) hash = (hash * 33 + char.charCodeAt(0)) % 48000;
    return 1000 + hash;
  }

  function guessKey(text) {
    const match = Object.entries(PRESETS).find(([, preset]) => preset === text);
    return match ? match[0] : "custom";
  }

  function renderGuesses(text) {
    const key = guessKey(text);
    const rows = GUESSES[key];
    guessNote.textContent =
      key === "bridge"
        ? "After reading the start of this bridge question, a model might rank several continuations. These bars are illustrations, not measurements from a live model."
        : key === "bond"
          ? "After reading the start of this finance question, a model might rank several continuations. These bars are illustrations, not measurements from a live model."
          : key === "token"
            ? "After reading the start of this beginner question, a model might rank several continuations. These bars are illustrations, not measurements from a live model."
            : "After reading your message, a model might rank several continuations. These bars are illustrations, not measurements from a live model.";
    probView.replaceChildren(
      ...rows.map(([word, value]) => {
        const item = document.createElement("li");
        const name = document.createElement("span");
        name.textContent = word;
        const track = document.createElement("span");
        track.className = "guess-track";
        const fill = document.createElement("span");
        fill.className = "guess-fill";
        fill.style.width = `${value}%`;
        track.append(fill);
        const pct = document.createElement("span");
        pct.textContent = `${value}%`;
        item.append(name, track, pct);
        return item;
      })
    );
  }

  function renderAttention(tokens) {
    const shown = tokens.length <= 10 ? tokens : [...tokens.slice(0, 5), "…", ...tokens.slice(-4)];
    const width = Math.max(320, shown.length * 70);
    const height = 132;
    const xs = shown.map((_, index) => 28 + index * ((width - 56) / Math.max(shown.length - 1, 1)));
    const y = 88;
    const ns = "http://www.w3.org/2000/svg";
    attentionSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    attentionSvg.setAttribute("width", String(width));
    attentionSvg.setAttribute("height", String(height));
    attentionSvg.replaceChildren();

    for (let i = 1; i < shown.length; i += 1) {
      const lookBack = Math.max(0, i - 1 - (i % 3));
      const path = document.createElementNS(ns, "path");
      const midX = (xs[i] + xs[lookBack]) / 2;
      const lift = 28 + ((i * 11) % 36);
      path.setAttribute("d", `M ${xs[i]} ${y - 16} Q ${midX} ${y - 16 - lift} ${xs[lookBack]} ${y - 16}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", i === shown.length - 1 ? "#c81e14" : "#0d5c63");
      path.setAttribute("stroke-width", i === shown.length - 1 ? "2.2" : "1.3");
      path.setAttribute("opacity", i === shown.length - 1 ? "1" : "0.55");
      attentionSvg.append(path);
    }

    shown.forEach((token, index) => {
      const label = document.createElementNS(ns, "text");
      label.setAttribute("x", String(xs[index]));
      label.setAttribute("y", String(y + 18));
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-family", "IBM Plex Mono, monospace");
      label.setAttribute("font-size", "13");
      label.setAttribute("fill", "#121417");
      label.textContent = token.length > 10 ? `${token.slice(0, 9)}…` : token;
      attentionSvg.append(label);

      const tick = document.createElementNS(ns, "rect");
      tick.setAttribute("x", String(xs[index] - 10));
      tick.setAttribute("y", String(y - 22));
      tick.setAttribute("width", "20");
      tick.setAttribute("height", "8");
      tick.setAttribute("fill", index === shown.length - 1 ? "#c81e14" : "#121417");
      attentionSvg.append(tick);
    });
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
        item.append(document.createTextNode(token));
        const id = document.createElement("span");
        id.textContent = `#${fakeId(token, index)}`;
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
        const roleEl = document.createElement("span");
        roleEl.textContent = role;
        const body = document.createElement("span");
        body.textContent = content;
        item.append(roleEl, body);
        return item;
      })
    );

    renderAttention(tokens);
    renderGuesses(currentMessage());
  }

  function replyFor(text) {
    const match = Object.entries(PRESETS).find(([, preset]) => preset === text);
    return match ? REPLIES[match[0]] : REPLIES.custom;
  }

  function setActiveStation(id) {
    stations.forEach((station) => station.classList.toggle("is-active", station.id === id));
    indexLinks.forEach((link) => {
      const current = link.getAttribute("href") === `#${id}`;
      if (current) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function setPathMeter(id) {
    pathMeter.forEach((item) => {
      item.classList.toggle("is-on", item.dataset.station === id);
    });
  }

  function stopTimers() {
    window.clearTimeout(streamTimer);
    window.clearTimeout(journeyTimer);
  }

  function addTurn(role, text) {
    const turn = document.createElement("article");
    turn.className = `turn ${role}`;
    const label = document.createElement("span");
    label.className = "turn-role";
    label.textContent = role === "user" ? "You" : "Stand-in reply";
    const body = document.createElement("p");
    body.textContent = text;
    turn.append(label, body);
    chatLog.append(turn);
    return body;
  }

  function streamReply(text) {
    const reply = replyFor(text);
    const existingEmpty = chatLog.querySelector(".transcript-empty");
    if (existingEmpty) existingEmpty.remove();
    const body = addTurn("assistant", "");
    body.parentElement.setAttribute("aria-live", "polite");

    if (reduceMotion) {
      body.textContent = reply;
      journeyStatus.textContent = "The reply is complete. Open any station to inspect that part of the path.";
      return;
    }

    let index = 0;
    const tick = () => {
      index += 1;
      body.replaceChildren(document.createTextNode(reply.slice(0, index)));
      const caret = document.createElement("span");
      caret.className = "caret";
      caret.setAttribute("aria-hidden", "true");
      caret.textContent = "|";
      body.append(caret);
      if (index < reply.length) {
        streamTimer = window.setTimeout(tick, 16);
      } else {
        body.textContent = reply;
        journeyStatus.textContent = "The reply is complete. Open any station to inspect that part of the path.";
      }
    };
    streamTimer = window.setTimeout(tick, 280);
  }

  function playJourney(text) {
    stopTimers();
    chatLog.replaceChildren();
    addTurn("user", text);

    const ids = stations.map((station) => station.id);
    let step = 0;
    chatLog.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });

    const advance = () => {
      if (step >= ids.length) {
        setActiveStation(ids[ids.length - 1]);
        setPathMeter(ids[ids.length - 1]);
        journeyStatus.textContent = "The reply is streaming back into the conversation.";
        streamReply(text);
        return;
      }
      const station = stations[step];
      const title = station.querySelector("h2")?.textContent || `Station ${step + 1}`;
      setActiveStation(station.id);
      setPathMeter(station.id);
      journeyStatus.textContent = `Now on the path: ${title}`;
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
    const read = document.getElementById("infer-read");
    const write = document.getElementById("infer-write");
    const status = document.getElementById("infer-status");
    read.style.width = "0%";
    write.style.width = "0%";
    status.textContent = "Prefill: reading the whole briefing…";
    if (reduceMotion) {
      read.style.width = "100%";
      write.style.width = "100%";
      status.textContent = "Decode: writing one token at a time, then stopping.";
      return;
    }
    window.setTimeout(() => {
      read.style.width = "100%";
    }, 40);
    window.setTimeout(() => {
      status.textContent = "Decode: writing one token at a time…";
      write.style.width = "100%";
    }, 900);
    window.setTimeout(() => {
      status.textContent = "Stopped after a stop token or a length limit.";
    }, 1800);
  }

  document.querySelectorAll(".example").forEach((button) => {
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
    stations.forEach((station) => {
      station.open = true;
    });
  });

  document.getElementById("collapse-all").addEventListener("click", () => {
    stations.forEach((station) => {
      station.open = false;
    });
  });

  document.getElementById("play-network").addEventListener("click", playNetwork);
  document.getElementById("play-infer").addEventListener("click", playInfer);
  document.getElementById("replay-stream").addEventListener("click", () => {
    stopTimers();
    const existing = chatLog.querySelector(".turn.assistant");
    if (existing) existing.remove();
    if (!chatLog.querySelector(".turn.user")) {
      const empty = chatLog.querySelector(".transcript-empty");
      if (empty) empty.remove();
      addTurn("user", currentMessage());
    }
    streamReply(currentMessage());
  });

  indexLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const id = link.getAttribute("href").slice(1);
      const station = document.getElementById(id);
      if (!station) return;
      event.preventDefault();
      station.open = true;
      lockActiveUntil = Date.now() + 900;
      setActiveStation(id);
      station.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      const summary = station.querySelector("summary");
      if (summary) summary.focus();
    });
  });

  stations.forEach((station) => {
    station.addEventListener("toggle", () => {
      if (station.open) setActiveStation(station.id);
    });
  });

  function updateActiveFromScroll() {
    if (Date.now() < lockActiveUntil) return;
    const marker = Math.max(120, window.innerHeight * 0.32);
    let current = stations[0];
    for (const station of stations) {
      if (station.getBoundingClientRect().top <= marker) current = station;
    }
    setActiveStation(current.id);
  }

  window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
  window.addEventListener("resize", updateActiveFromScroll);

  renderLiveViews();
  updateActiveFromScroll();
})();
