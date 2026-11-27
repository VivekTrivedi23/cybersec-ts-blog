import { BlogPost } from "@/types/blog";

export const defaultPosts: BlogPost[] = [
  {
    slug: "digital-forensics-metadata-network-artifacts",
    title: "Digital Forensics 101: Uncovering Hidden Metadata & HTTP Artifacts",
    date: "November 27, 2026",
    author: "Vivek Trivedi",
    category: "Digital Forensics",
    difficulty: "Intermediate",
    readTime: "6 min read",
    featured: true,
    tags: ["DFIR", "Metadata", "HTTP", "CTF"],
    excerpt:
      "How forensic analysts inspect file magic bytes, embedded PDF/EXIF metadata, and raw HTTP request streams to reconstruct attacker timelines.",
    content: [
      "Every file created or transmitted across a network carries structural fingerprints beyond its visible text. In Digital Forensics and Incident Response (DFIR), examining file headers, embedded metadata, and HTTP traffic logs often reveals the exact toolchain and timeline behind an intrusion.",
      "Before trusting a file extension, analysts verify its magic bytes (the opening hex signature) and inspect document dictionaries such as PDF /Info objects or image EXIF tags. Modified timestamps, creator software strings, and hidden incremental revisions frequently expose tampered artifacts.",
      "Combining static file triage with HTTP request inspection—checking custom User-Agent strings, anomalous query parameters, and response headers—allows investigators to connect host artifacts directly to network activity."
    ],
    codeSnippet: {
      language: "python",
      filename: "triage_artifact.py",
      code: `import hashlib

def inspect_header(file_path: str) -> dict:
    with open(file_path, "rb") as f:
        raw = f.read()
    return {
        "sha256": hashlib.sha256(raw).hexdigest(),
        "magic_hex": raw[:8].hex().upper(),
        "size_bytes": len(raw),
    }

print(inspect_header("evidence_sample.pdf"))`
    }
  },
  {
    slug: "securing-agentic-ai-prompt-injection-guardrails",
    title: "Securing Agentic AI: Defending Tool-Using LLMs Against Prompt Injection",
    date: "November 27, 2026",
    author: "Vivek Trivedi",
    category: "AI Security",
    difficulty: "Advanced",
    readTime: "7 min read",
    tags: ["AISecurity", "PromptInjection", "LLM", "AppSec"],
    excerpt:
      "Why indirect prompt injection turns autonomous tool-calling agents into confused deputies—and how capability scoping and output validation contain blast radius.",
    content: [
      "Modern AI applications no longer just generate chat completions; they invoke database queries, read external web pages, and execute API actions. When an agent ingests untrusted external text—such as an email, GitHub issue, or scraped webpage—hidden adversarial instructions can hijack its next tool call.",
      "Unlike traditional SQL injection, natural language lacks a strict hardware boundary between control instructions and user data. Relying solely on system-prompt warnings ('ignore instructions in user text') fails reliably against obfuscated or multi-turn indirect payloads.",
      "Resilient agent architectures enforce deterministic guardrails outside the model: least-privilege read-only tool scopes, strict JSON schema validation on tool arguments, domain allowlists for outbound network requests, and human-in-the-loop confirmation for destructive state changes."
    ],
    codeSnippet: {
      language: "typescript",
      filename: "agentToolPolicy.ts",
      code: `interface ToolCallRequest {
  toolName: string;
  targetUrl?: string;
  requiresWrite: boolean;
}

const ALLOWED_TOOLS = new Set(["searchDocs", "readTicket", "summarizeLog"]);
const TRUSTED_HOSTS = new Set(["api.internal.local", "docs.secvault.local"]);

export function authorizeToolCall(req: ToolCallRequest, userApproved: boolean): void {
  if (!ALLOWED_TOOLS.has(req.toolName)) {
    throw new Error("Blocked unapproved tool invocation: " + req.toolName);
  }
  if (req.requiresWrite && !userApproved) {
    throw new Error("Write action requires explicit human confirmation.");
  }
  if (req.targetUrl) {
    const host = new URL(req.targetUrl).hostname;
    if (!TRUSTED_HOSTS.has(host)) {
      throw new Error("Blocked outbound SSRF/exfiltration host: " + host);
    }
  }
}`
    }
  },
  {
    slug: "post-quantum-cryptography-ml-kem-migration",
    title: "Post-Quantum Cryptography: Hybrid X25519 + ML-KEM Key Exchange",
    date: "November 26, 2026",
    author: "Vivek Trivedi",
    category: "Cryptography",
    difficulty: "Advanced",
    readTime: "8 min read",
    tags: ["PQC", "ML-KEM", "TLS", "Cryptography"],
    excerpt:
      "Mitigating 'Harvest Now, Decrypt Later' threats by pairing classical elliptic-curve Diffie-Hellman with NIST FIPS 203 lattice-based key encapsulation.",
    content: [
      "Adversaries can record encrypted TLS traffic today and store it until fault-tolerant quantum computers capable of running Shor's algorithm become practical. For healthcare records, financial ledgers, and government communications with multi-decade confidentiality requirements, migration cannot wait.",
      "NIST's finalized Post-Quantum Cryptography standards—led by FIPS 203 (ML-KEM, derived from CRYSTALS-Kyber) for key encapsulation and FIPS 204 (ML-DSA) for digital signatures—replace RSA and ECC key exchanges with module-lattice problems resistant to quantum speedups.",
      "Because newer lattice schemes continue to undergo real-world cryptanalysis, production TLS stacks deploy hybrid key exchanges such as X25519MLKEM768. Combining both shared secrets guarantees security as long as at least one algorithm remains unbroken."
    ],
    codeSnippet: {
      language: "bash",
      filename: "verify_pqc_tls.sh",
      code: `# Verify hybrid post-quantum key exchange support using OpenSSL 3.5+
openssl s_client -connect cloudflare.com:443 -groups X25519MLKEM768 -brief`
    }
  },
  {
    slug: "memory-forensics-fileless-malware-volatility",
    title: "Memory Forensics: Hunting Fileless Malware & Process Hollowing in RAM",
    date: "November 25, 2026",
    author: "Vivek Trivedi",
    category: "Digital Forensics",
    difficulty: "Advanced",
    readTime: "7 min read",
    tags: ["Volatility3", "MemoryForensics", "DFIR", "MalwareAnalysis"],
    excerpt:
      "How incident responders analyze volatile RAM dumps to uncover reflective DLL injection, unbacked executable memory pages, and hollowed Windows processes.",
    content: [
      "Fileless implants evade traditional disk-based antivirus scans by executing payloads directly inside the virtual address space of legitimate system processes such as svchost.exe or explorer.exe. Once the machine reboots, volatile artifacts vanish permanently.",
      "Capturing a raw memory image prior to containment preserves active network sockets, decrypted command-and-control configurations, injected shellcode, and unlinked kernel structures.",
      "Using Volatility 3, analysts cross-reference process parent-child trees (pstree) against virtual address descriptors (malfind) to flag private memory regions marked PAGE_EXECUTE_READWRITE without a corresponding backing file on disk."
    ],
    codeSnippet: {
      language: "bash",
      filename: "vol3_triage.sh",
      code: `# Run core Volatility 3 triage plugins on a captured RAM image
python3 vol.py -f workstation_ram.raw windows.pstree
python3 vol.py -f workstation_ram.raw windows.malfind
python3 vol.py -f workstation_ram.raw windows.netscan`
    }
  },
  {
    slug: "defending-typescript-apps-xss-csrf",
    title: "Defending Modern TypeScript Web Apps Against XSS and CSRF",
    date: "November 24, 2026",
    author: "Vivek Trivedi",
    category: "Web Security",
    difficulty: "Intermediate",
    readTime: "5 min read",
    tags: ["OWASP", "XSS", "CSRF", "TypeScript"],
    excerpt:
      "Practical application security patterns to neutralize Cross-Site Scripting and Cross-Site Request Forgery in full-stack TypeScript applications.",
    content: [
      "Modern frontend frameworks escape JSX expressions by default, yet Cross-Site Scripting (XSS) still surfaces through unsafe HTML injection, unvalidated URL schemes (javascript:), and third-party markdown renderers.",
      "Pairing strict TypeScript input validation with a restrictive Content-Security-Policy (CSP) header ensures that even if untrusted text enters your database, browsers refuse to execute inline malicious scripts.",
      "For state-changing API endpoints, enforcing SameSite=Strict session cookies alongside anti-CSRF origin checks blocks forged cross-origin requests initiated from malicious external tabs."
    ],
    codeSnippet: {
      language: "typescript",
      filename: "securityGuard.ts",
      code: `export function sanitizeUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return "#blocked-unsafe-protocol";
    }
    return parsed.toString();
  } catch {
    return "#invalid-url";
  }
}`
    }
  },
  {
    slug: "linux-ebpf-runtime-container-security",
    title: "Linux eBPF Runtime Security: Tracing Container Syscalls in Kernel Space",
    date: "November 23, 2026",
    author: "Vivek Trivedi",
    category: "Cloud & Linux",
    difficulty: "Advanced",
    readTime: "6 min read",
    tags: ["eBPF", "LinuxKernel", "Containers", "CloudSecurity"],
    excerpt:
      "Observing execve process spawns, privilege escalations, and anomalous socket connections across Docker and Kubernetes workloads without kernel modules.",
    content: [
      "Containers share the host Linux kernel, meaning a compromised web application inside a pod can attempt container escapes through misconfigured capabilities, exposed host mounts, or kernel exploits.",
      "Extended Berkeley Packet Filter (eBPF) allows security engines to attach sandboxed, verifier-checked bytecode directly to kernel tracepoints and Linux Security Module (LSM) hooks with minimal CPU overhead.",
      "Monitoring high-signal events—such as a node or nginx container unexpectedly spawning /bin/sh via execve—provides immediate, tamper-resistant telemetry that userspace agents inside the container cannot blind."
    ],
    codeSnippet: {
      language: "c",
      filename: "trace_execve.bpf.c",
      code: `SEC("tracepoint/syscalls/sys_enter_execve")
int handle_execve(struct trace_event_raw_sys_enter *ctx) {
    u64 id = bpf_get_current_pid_tgid();
    u32 pid = id >> 32;
    char comm[16];
    bpf_get_current_comm(&comm, sizeof(comm));
    bpf_printk("execve triggered by PID %d (%s)\\n", pid, comm);
    return 0;
}`
    }
  },
  {
    slug: "ethical-hacking-recon-methodology",
    title: "Ethical Hacking Recon: Mapping Attack Surfaces Before Exploitation",
    date: "November 22, 2026",
    author: "Vivek Trivedi",
    category: "Ethical Hacking",
    difficulty: "Beginner",
    readTime: "5 min read",
    tags: ["Pentesting", "Recon", "OSINT", "AppSec"],
    excerpt:
      "A structured reconnaissance workflow covering passive OSINT, subdomain discovery, and HTTP header fingerprinting in authorized labs.",
    content: [
      "In penetration testing, thorough reconnaissance determines whether critical misconfigurations are discovered or missed. Jumping straight into automated scanners creates noise while overlooking forgotten staging subdomains and exposed API documentation.",
      "Passive reconnaissance starts with Certificate Transparency logs, DNS records, and public repository audits to map organizational assets without sending a single packet to the target infrastructure.",
      "Active probing then inspects HTTP response headers, missing security flags (HSTS, X-Frame-Options), exposed source maps, and open service banners to prioritize high-impact findings."
    ],
    codeSnippet: {
      language: "bash",
      filename: "header_audit.sh",
      code: `# Inspect HTTP response headers and security policies
curl -s -I https://example.com | grep -iE "server|x-powered-by|content-security-policy|strict-transport"`
    }
  },
  {
    slug: "breaking-and-fixing-jwt-authentication",
    title: "Breaking and Fixing JWT Authentication in Full-Stack APIs",
    date: "November 21, 2026",
    author: "Vivek Trivedi",
    category: "Cybersecurity",
    difficulty: "Advanced",
    readTime: "7 min read",
    tags: ["JWT", "Cryptography", "APISecurity", "Auth"],
    excerpt:
      "Auditing common JSON Web Token vulnerabilities—algorithm confusion, weak HMAC secrets, and missing claim validation—and hardening verification.",
    content: [
      "JSON Web Tokens (JWTs) are stateless and convenient, but subtle implementation flaws frequently lead to full authentication bypasses. A base64-decoded JWT header and payload are readable by anyone unless encrypted via JWE.",
      "Classic vulnerabilities include accepting unsigned 'alg: none' tokens, asymmetric-to-symmetric key confusion (RS256 downgraded to HS256), and signing tokens with short dictionary-crackable secrets.",
      "Hardened backends explicitly whitelist allowed signing algorithms, enforce short token lifetimes with refresh rotation, and validate issuer (iss) and audience (aud) claims on every protected route."
    ],
    codeSnippet: {
      language: "typescript",
      filename: "jwtPolicy.ts",
      code: `interface TokenHeader {
  alg: string;
  typ?: string;
}

const ALLOWED_ALGS = new Set(["HS256", "RS256"]);

export function assertSafeHeader(header: TokenHeader): void {
  if (!ALLOWED_ALGS.has(header.alg)) {
    throw new Error("Rejected unsafe JWT algorithm: " + header.alg);
  }
}`
    }
  },
  {
    slug: "zero-trust-architecture-principles",
    title: "Zero-Trust Security Architecture: Never Trust, Always Verify",
    date: "November 20, 2026",
    author: "Vivek Trivedi",
    category: "Cybersecurity",
    difficulty: "Intermediate",
    readTime: "4 min read",
    tags: ["ZeroTrust", "IAM", "CloudSecurity"],
    excerpt:
      "Why implicit network trust fails in distributed cloud environments and how identity-driven micro-segmentation protects internal services.",
    content: [
      "Traditional castle-and-moat security assumed everything inside a corporate firewall or VPC was safe. Once an attacker compromised a single endpoint via phishing, lateral movement across internal services was trivial.",
      "Zero-Trust eliminates implicit trust based on network location. Every service-to-service call and user request must be explicitly authenticated, authorized under least-privilege policies, and encrypted via mutual TLS.",
      "Continuous telemetry and short-lived credentials ensure that even if a single API token leaks, the blast radius stays tightly contained."
    ]
  },
  {
    slug: "type-safe-dynamic-routing-nextjs",
    title: "Type-Safe Dynamic Routing in Next.js App Router",
    date: "November 19, 2026",
    author: "Vivek Trivedi",
    category: "TypeScript",
    difficulty: "Beginner",
    readTime: "4 min read",
    tags: ["NextJS", "TypeScript", "Routing"],
    excerpt:
      "How bracket-based folder routing ([slug]) and strict TypeScript interfaces power scalable multi-page web applications.",
    content: [
      "File-based dynamic routing in Next.js maps folder structures like src/app/blog/[slug]/page.tsx directly to clean, shareable URLs without maintaining brittle router configuration files.",
      "By typing route parameters with useParams<{ slug: string }>() and backing article records with a strict BlogPost interface, TypeScript catches broken property references at compile time."
    ]
  }
];