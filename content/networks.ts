import type { Course } from "@/lib/types";

export const networks: Course = {
  slug: "networks",
  title: "Computer Networks",
  glyph: "net",
  category: "Computer Science",
  level: "Beginner",
  blurb:
    "What happens between typing a URL and seeing a page: DNS, TCP, TLS and HTTP.",
  description:
    "The network path a request takes, explained in order. This course walks through naming and addressing, the HTTP conversation, the difference between TCP and UDP, and the command-line tools that tell you which layer is broken.",
  tags: ["networking", "http", "tcp", "interview"],
  outcomes: [
    "Trace a request from DNS lookup to the first byte of the response",
    "Read an HTTP request and response, including status codes and caching headers",
    "Explain when UDP beats TCP and how QUIC uses both",
    "Debug a failing request with dig, curl -v, ping and traceroute",
  ],
  lessons: [
    {
      slug: "how-requests-travel",
      title: "From URL to first byte",
      minutes: 17,
      summary: "DNS, IP, ports and the layers a packet passes through.",
      content: `Open \`https://codeshelf.dev/courses/sql\` and several protocols cooperate before a single byte of HTML arrives.

## 1. Parse the URL

\`https\` is the scheme (port 443 by default), \`codeshelf.dev\` the host, \`/courses/sql\` the path. The browser checks its cache and the service worker first, then asks the resolver.

## 2. Resolve the name

DNS turns a hostname into an IP address, walking a hierarchy:

~~~bash
dig codeshelf.dev +short          # 76.76.21.21
dig codeshelf.dev NS +short       # the nameservers responsible
~~~

1. Browser cache, then OS cache, then the recursive resolver (your ISP or 1.1.1.1).
2. The resolver asks a root server, which points at the \`.dev\` TLD servers.
3. The TLD servers point at the domain's nameservers.
4. The authoritative server returns the record, with a TTL the resolver caches.

A \`CNAME\` points one name at another; an \`A\` record gives IPv4, \`AAAA\` gives IPv6. Changing DNS is not instant — caches hold the old answer until the TTL expires.

## 3. Find the machine, then the process

IP addresses identify hosts; **ports** identify the process on that host. HTTPS is 443, HTTP is 80, SSH is 22. The kernel's routing table decides which interface carries the packet, and on a local network ARP maps the next-hop IP to a MAC address.

## 4. Connect

TCP performs a three-way handshake:

~~~text
client → server: SYN
server → client: SYN-ACK
client → server: ACK
~~~

One round trip before any data. TLS adds one or two more. On a 200 ms connection that is most of the time a small request takes — which is exactly what connection reuse, HTTP/2 and QUIC exist to avoid.

## 5. The five layers

| Layer | Job | Examples |
| --- | --- | --- |
| Application | What the data means | HTTP, DNS, SMTP |
| Transport | Process-to-process delivery | TCP, UDP, QUIC |
| Network | Host-to-host routing | IP, ICMP |
| Link | One hop on the local network | Ethernet, Wi-Fi, ARP |
| Physical | Bits on a medium | Copper, fibre, radio |

Each layer wraps the one above and only talks to its peer on the other machine. That separation is why HTTPS works unchanged over Wi-Fi, Ethernet or a phone hotspot.

> "It works on my machine but not in production" is usually a DNS, firewall or port difference — the layers above are identical.

## What to notice

- DNS resolves in a hierarchy — browser cache, recursive resolver, root, TLD, authoritative — and the TTL decides how long an old answer survives.
- An \`A\` record gives IPv4, \`AAAA\` gives IPv6, and a \`CNAME\` points one name at another name rather than an address.
- IP addresses identify hosts while ports identify the process on that host, which is how one server shares 443 with thousands of connections.
- The TCP handshake costs a full round trip before the first byte, and TLS adds more — the reason connection reuse and HTTP/2 exist.

## Exercise

Using the command line, find the IP addresses of \`github.com\` and \`example.com\`, then check which port is open on each for HTTPS. Write down the TTL on the DNS answer, explain what happens when it expires, and describe every step between typing \`https://example.com\` and receiving the first byte of the response.`,
    },
    {
      slug: "http-and-tls",
      title: "HTTP messages and TLS",
      minutes: 18,
      summary: "Methods, status codes, headers, and how HTTPS actually protects a request.",
      content: `## The message

HTTP is a text protocol: a request line, headers, a blank line, then an optional body.

~~~http
GET /api/courses?level=beginner HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer eyJhbGciOi...

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: max-age=60

{"courses":[{"slug":"sql"}]}
~~~

## Methods and their promises

| Method | Safe | Idempotent | Meaning |
| --- | --- | --- | --- |
| GET | yes | yes | Read; no side effects |
| HEAD | yes | yes | Headers only |
| POST | no | no | Create or trigger something |
| PUT | no | yes | Replace a resource at a known URL |
| PATCH | no | no | Partial update |
| DELETE | no | yes | Remove a resource |

Idempotent means repeating the call has the same effect as calling once. That is why a failed PUT can be retried and a failed POST cannot, unless it carries an idempotency key.

## Status codes worth knowing

- \`200\` OK, \`201\` created, \`204\` no content
- \`301\`/\`302\` redirect (permanent/temporary), \`304\` not modified
- \`400\` malformed request, \`401\` not authenticated, \`403\` authenticated but not allowed
- \`404\` not found, \`409\` conflict, \`422\` validation failed, \`429\` rate limited
- \`500\` server bug, \`502\` bad gateway, \`503\` unavailable, \`504\` gateway timeout

The 401/403 pair is the most common mistake: 401 means "log in", 403 means "you are logged in and still may not".

## Caching headers

\`Cache-Control: max-age=3600\` lets clients reuse a response for an hour. \`ETag\` plus \`If-None-Match\` lets the server answer \`304\` with no body. Immutable assets get long max-age with hashed filenames; HTML gets a short one.

## HTTP versions

- **1.1** — one request at a time per connection; browsers open several.
- **2** — multiplexed streams over one TCP connection, header compression.
- **3** — same semantics over QUIC, so a lost packet no longer stalls every stream.

## TLS

HTTPS is HTTP inside a TLS session. The handshake:

1. Client sends supported versions and cipher suites plus a key share.
2. Server picks a suite, returns its certificate chain and its key share.
3. Both derive the same session keys (ECDHE).
4. The client verifies the certificate: signature chain to a trusted root, hostname match, not expired, not revoked.

After that, everything is encrypted with a symmetric key — public-key crypto is only used to agree on it. TLS 1.3 cut the handshake to one round trip, and 0-RTT resumption removes it for repeat visitors.

> If a request fails with a certificate error, do not click through. The browser is telling you the server is not who it claims to be.

## What to notice

- Idempotent means repeating the call has the same effect, so a failed PUT can be retried while a POST needs an idempotency key first.
- 401 means "log in" and 403 means "you are logged in and still may not" — mixing them misleads every client.
- \`ETag\` with \`If-None-Match\` is what lets the server answer \`304\` and skip sending the body again.
- TLS spends public-key crypto only on agreeing a shared key; the session itself is symmetric encryption.

## Exercise

Call a public JSON API with \`curl -v\` and record the request line, three response headers and the status code. Then use \`curl -I\` to inspect the TLS certificate details, and explain what \`Cache-Control\` and \`ETag\` would do on a second request.`,
    },
    {
      slug: "tcp-vs-udp",
      title: "TCP, UDP and QUIC",
      minutes: 16,
      summary: "Reliable ordered bytes versus fast independent datagrams.",
      content: `## TCP

A byte stream with guarantees:

- **Connection-oriented** — handshake before data.
- **Reliable** — every byte is acknowledged; lost segments are retransmitted.
- **Ordered** — the receiver gets bytes in the order sent, even if packets arrived out of order.
- **Flow control** — a receive window stops the sender from overrunning the receiver.
- **Congestion control** — the sender probes for available bandwidth and backs off on loss.

That reliability has a cost: head-of-line blocking. If one segment is lost, everything after it waits in the receive buffer until it is retransmitted.

## UDP

No handshake, no acknowledgement, no ordering, no congestion control. A datagram either arrives or it does not.

Framing is preserved: one send equals one receive, so message boundaries survive. That is what DNS, DHCP, NTP, VoIP and game state use it for — plus QUIC, which rebuilds reliability in userspace on top of UDP.

## Choosing

| Need | Protocol |
| --- | --- |
| Web pages, APIs, file transfer, email | TCP |
| DNS queries, live video, voice, game state | UDP |
| Reliable and low-latency, many streams | QUIC (UDP) |

UDP is not "unreliable because it is broken"; it is unreliable because the application knows better than the kernel which packets still matter. A late position update in a game is worthless — sending a newer one is better than retransmitting the old one.

## Ports and sockets

A connection is identified by the four-tuple: source IP, source port, destination IP, destination port. That is how one server on port 443 serves thousands of clients simultaneously.

~~~bash
ss -tlnp        # listening TCP sockets and their processes
ss -tun         # active TCP and UDP sockets
~~~

## Congestion collapse, briefly

Early TCP sent everything it could; networks collapsed under retransmissions. Modern TCP (CUBIC, BBR) adjusts a congestion window: grow while acknowledgements arrive, cut on loss or rising delay. QUIC does the same per-stream, which is why it handles lossy mobile networks better than TCP.

> When you debug a slow transfer, ask whether it is **bandwidth** (large transfer, steady rate) or **latency** (many small round trips). They need completely different fixes.

## What to notice

- TCP delivers a reliable ordered byte stream; UDP delivers datagrams with no guarantees but keeps message boundaries.
- Head-of-line blocking is TCP's price: one lost segment stalls every byte queued behind it.
- A connection is identified by the four-tuple of source IP, source port, destination IP and destination port.
- QUIC rebuilds reliability in userspace over UDP so a lost packet no longer stalls unrelated streams.

## Exercise

For each case, choose TCP or UDP and justify it in one sentence: a REST API, a live chess game, a backup upload, a DNS lookup, a video call, and a stock ticker feed. Then explain why QUIC is built on UDP and which TCP problem it removes.`,
    },
    {
      slug: "debugging-networks",
      title: "Debugging a request that fails",
      minutes: 17,
      summary: "The tools and the order to use them in.",
      content: `Work outward from the layer you can test, and stop at the first thing that is wrong.

## 1. Does the name resolve?

~~~bash
dig api.example.com +short
getent hosts api.example.com
~~~

No answer means DNS. Check the record type, the TTL, and whether the name is a \`CNAME\` to something that no longer exists. \`NXDOMAIN\` is a missing name; an empty answer with status \`NOERROR\` is often a wrong record type.

## 2. Is the host reachable?

~~~bash
ping -c 3 1.1.1.1
traceroute example.com
~~~

Ping failing does not always mean the host is down — many servers drop ICMP. \`traceroute\` shows where packets stop, which distinguishes "our network" from "their network".

## 3. Is the port open and listening?

~~~bash
curl -v https://api.example.com/health
nc -vz api.example.com 443
ss -tlnp | grep 3000
~~~

\`nc -vz\` tests the TCP handshake alone. A timeout is usually a firewall or security group; a refusal means the host is up but nothing is listening on that port.

## 4. What does the HTTP layer say?

~~~bash
curl -sv https://api.example.com/health 2>&1 | head -40
curl -o /dev/null -w "%{http_code} %{time_total}s\\n" https://api.example.com
~~~

\`-v\` shows the handshake, the certificate, the request headers and the response headers. Timing with \`-w\` separates DNS, connect, TLS and transfer time.

## Reading the common failures

| Symptom | Usually means |
| --- | --- |
| \`Could not resolve host\` | DNS record missing or resolver unreachable |
| \`Connection timed out\` | Firewall, security group, wrong IP |
| \`Connection refused\` | Host up, nothing listening on that port |
| \`SSL certificate problem\` | Expired, wrong hostname, missing intermediate |
| \`502 Bad Gateway\` | Proxy up, upstream crashed or refused |
| \`504 Gateway Timeout\` | Proxy waited too long for upstream |
| CORS error in the browser | Server missing \`Access-Control-Allow-Origin\` |

502 and 504 come from the proxy, not your app — check the upstream's logs, not the proxy's.

## Latency versus bandwidth

A 10 MB download at 50 Mbps takes 1.6 s of transfer. A page making 100 sequential 100 ms requests takes 10 s of waiting, and no amount of bandwidth helps. Fix round trips: reuse connections, batch requests, cache, move data closer with a CDN.

> Test the smallest thing that can fail. Name, then port, then protocol, then application — in that order, every time.

## What to notice

- Test in order — name, then port, then protocol, then application — and stop at the first step that gives a wrong answer.
- \`Connection refused\` means the host is up with nothing listening, while a timeout usually means a firewall or security group.
- \`502\` and \`504\` are generated by the proxy, so the useful logs belong to the upstream service.
- A hundred sequential 100 ms requests cost ten seconds of waiting that no amount of bandwidth removes — fix the round trips.

## Exercise

A staging API returns \`504\` after 30 seconds while the same endpoint works locally. Write the sequence of commands you would run to find the cause, and say what result at each step would rule out DNS, the firewall, the TLS layer and the application itself. Then explain why the proxy log alone cannot tell you which one it is.`,
    },
  ],
};
