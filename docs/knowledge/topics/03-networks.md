# 03 · Local networks

Start with two devices and a physical link before following a message out onto the internet.

| ID | Concept | Basic | Advanced | Prerequisites |
| --- | --- | --- | --- | --- |
| NET-01 | Signals and transmission media | A network carries information as physical signals: electrical changes on copper, radio waves through air or light through fiber. The receiver decodes the signal back into data. | Line coding, modulation, symbols, analog/digital conversion, noise, error detection and correction distinguish the bits from the waveform carrying them. | DEV-02, DEV-06 |
| NET-02 | Network adapters and link frames | A network interface (NIC), wired or wireless, sends and receives data over a link. A frame groups data and local delivery information. | Driver queues, DMA descriptors, firmware, framing, checksums and hardware offload move data between process/OS memory and the physical link. | NET-01, SW-02 |
| NET-03 | Ethernet, switches and MAC addresses | Wired Ethernet and a switch connect devices on a local network. MAC addresses identify interfaces for local frame delivery. | Switches learn forwarding tables; broadcast, VLANs and link-level addressing differ from IP routing, and MAC addresses may be randomized or changed. | NET-02 |
| NET-04 | Wi-Fi, access points and cellular | Wi-Fi uses radio to connect devices to an access point. Mobile data uses cellular radio and a carrier network. Neither technology is itself the internet. | Shared airtime, channels, interference, modulation, association, authentication, retransmission and radio access trade-offs; cellular and Wi-Fi have different link systems. | NET-01, NET-02 |
| NET-05 | IP addresses, subnets and gateways | IP addresses identify network interfaces for packet delivery; a subnet describes nearby addresses. A gateway forwards traffic toward other networks. | IPv4/IPv6 addressing, CIDR, ARP or neighbor discovery, route selection and next-hop IP-to-link mapping distinguish packets from frames. | NET-02, NET-03 |
| NET-06 | Home networks and network configuration | A home router often combines an access point, switch, gateway and firewall. DHCP can assign local settings, including an IP address and gateway. | IPv4 NAT commonly maps many private addresses to a public address and port; firewall policies are distinct from NAT. IPv6 may work without address translation. | NET-04, NET-05 |
| NET-07 | Network performance | Bandwidth is how much data can pass per unit of time; latency is how long delivery takes. Distance, congestion and weak signals affect both. | Propagation, serialization, queueing, loss, jitter and contention contribute differently; advertised link speed is not end-to-end application throughput. | NET-01, NET-06 |

**Outcome:** trace a file or request from one device's RAM through a network adapter and local link to another device or gateway. Wi-Fi can work even when internet service is down.
