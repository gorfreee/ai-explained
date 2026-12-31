# 04 · The internet

The internet connects independently operated networks. The web is one family of applications that runs on it.

| ID | Concept | Basic | Advanced | Prerequisites |
| --- | --- | --- | --- | --- |
| INT-01 | Servers, clients and internet access | A client requests a service; a server provides it. An ISP connects the local network to other networks, typically through broadband or mobile access. | Client/server are roles, not machine types. Consider access networks, carrier networks, public/private reachability and peers. | NET-06, SW-07 |
| INT-02 | Packets and routing | Data travels in packets. Routers examine destination IP information and forward packets between networks; each hop can use a different physical link. | IP headers, forwarding tables, TTL/hop limits, MTU, autonomous systems, BGP and interconnection explain how independent networks exchange reachability. | NET-05, INT-01 |
| INT-03 | Internet infrastructure | Long-distance fiber, submarine cables, peering points and data centers connect networks and host services. The route is selected by networks, not normally by the user. | Optical transceivers, terrestrial backbones, exchanges, transit, peering, redundancy and geography affect path, capacity and latency. | NET-01, INT-02 |
| INT-04 | Ports and transport protocols | Ports help identify a service on a machine. Transport protocols carry application data: TCP provides a reliable ordered byte stream; UDP provides datagrams without that guarantee. | Sockets, sequence numbers, acknowledgments, retransmission, flow/congestion control, multiplexing and QUIC (reliable streams over UDP) explain delivery choices. | INT-02, NET-07 |
| INT-05 | Names, domains and DNS | Humans use domain names; DNS resolves names to addressing and other records. A domain is a name, not a website, IP address or hosting account. | Recursive resolvers, authoritative name servers, caching/TTL, A/AAAA/CNAME records, delegation and registrar versus DNS provider; DNS itself uses network protocols. | INT-02 |
| INT-06 | Encryption and TLS | TLS protects data in transit and helps verify the identity of the service. HTTPS uses HTTP over a protected connection. | Certificates, public-key authentication, negotiated symmetric traffic keys, trust stores, TLS termination and TLS within QUIC; encryption in transit is not encryption everywhere. | INT-04, INT-05 |
| INT-07 | Protocol layers and encapsulation | Application messages are carried by transport and IP, then by a local link. Each layer has its own job and may add control information. | HTTP data, TLS records, TCP segments or QUIC packets, IP packets and link frames have different boundaries; reassembly and delivery order vary by protocol. | NET-02, INT-04, INT-06 |

**Outcome:** distinguish internet access from Wi-Fi, a domain from an IP address, and transport reliability from encryption.
