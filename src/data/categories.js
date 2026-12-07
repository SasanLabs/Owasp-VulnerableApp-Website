/**
 * Vulnerability category data for the landing page.
 *
 * Each entry's `classification` is tagged with its own `standard`, because
 * different labs are scored against different taxonomies and conflating
 * them is misleading:
 *
 *   - "CWE"      -> Common Weakness Enumeration (used by the Java/JSP/PHP
 *                   labs in SasanLabs/VulnerableApp; see
 *                   org.sasanlabs.vulnerability.types.VulnerabilityType).
 *   - "WASC"     -> Web Application Security Consortium ID, included where
 *                   the backend enum also defines one.
 *   - "OWASP-LLM"-> OWASP GenAI/LLM Top 10 (2026 draft) identifier, used by
 *                   SasanLabs/LLMForge, the AI/LLM module of VulnerableApp.
 *   - "OWASP-API"-> OWASP API Security Top 10, used by LLMForge's BOLA lab.
 *
 * `runtimeProfile` mirrors the Spring profile each lab is registered under
 * in VulnerableApp (see each vulnerability package's @Profile annotation):
 *   - "public" -> app-logic bugs, safe to expose even in hardened deploys
 *   - "unsafe" -> can reach the host OS/filesystem/network; local/dev only
 *   - "ai"     -> LLMForge labs, which run as a separate FastAPI service
 *                 behind the facade and require a local Ollama runtime
 *
 * To add a category: append an object below. Nothing else needs to change
 * for it to render — Categories.astro only ever iterates this array.
 */

/** @typedef {"CWE" | "WASC" | "OWASP-LLM" | "OWASP-API"} ClassificationStandard */

/**
 * @typedef {Object} Classification
 * @property {ClassificationStandard} standard
 * @property {string} id      - e.g. "CWE-89", "LLM01:2026", "API1:2023"
 * @property {string} [url]   - optional link to the standard's definition
 */

/**
 * @typedef {Object} VulnerabilityCategory
 * @property {string} icon            - iconify name, "pack:icon-name"
 * @property {Classification[]} classifications - one or more; most labs
 *           have exactly one, some (e.g. RAG Sensitive Data Exposure) are
 *           dual-mapped and should list both.
 * @property {string} title
 * @property {string} desc
 * @property {string[]} tags
 * @property {"public"|"unsafe"|"ai"} runtimeProfile
 * @property {string} source          - which repo/module implements it
 */

/** @type {VulnerabilityCategory[]} */
export const categories = [
  // ---- SasanLabs/VulnerableApp (Java) -----------------------------------
  {
    icon: "mdi:database",
    classifications: [{ standard: "CWE", id: "CWE-89" }],
    title: "SQL Injection",
    desc: "Error-based, union-based, and blind variants against the embedded H2 database, with escalating filter bypasses at each level.",
    tags: ["DAST", "SAST", "Spring Data"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:code-tags",
    classifications: [{ standard: "CWE", id: "CWE-79" }, { standard: "WASC", id: "WASC-8" }],
    title: "Cross-Site Scripting",
    desc: "Reflected and persistent XSS labs, from unescaped output to context-aware encoding bypasses.",
    tags: ["DAST", "Client-Side"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:key-variant",
    classifications: [
      { standard: "CWE", id: "CWE-347" },
      { standard: "CWE", id: "CWE-522" },
      { standard: "CWE", id: "CWE-1188" },
      { standard: "CWE", id: "CWE-113" },
    ],
    title: "JWT Vulnerability",
    desc: "Manipulate signature validation (alg:none, confusion), brute-force weak symmetric keys, and exploit insecure client-side token storage.",
    tags: ["OAuth", "AuthN", "Public"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:folder-search",
    classifications: [{ standard: "CWE", id: "CWE-22" }, { standard: "WASC", id: "WASC-33" }],
    title: "Path Traversal",
    desc: "Twelve levels of filesystem-escape filters, including encoding, case, and null-byte-truncation bypasses, culminating in an allow-list defense.",
    tags: ["DAST", "Unsafe", "Filesystem"],
    runtimeProfile: "unsafe",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:console-line",
    classifications: [{ standard: "CWE", id: "CWE-77" }, { standard: "WASC", id: "WASC-31" }],
    title: "Command Injection",
    desc: "Inject OS commands through parameters that reach a shell call, with progressively stricter sanitization to defeat.",
    tags: ["RCE", "Unsafe"],
    runtimeProfile: "unsafe",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:file-upload",
    classifications: [
      { standard: "CWE", id: "CWE-434" },
      { standard: "CWE", id: "CWE-400" },
      { standard: "CWE", id: "CWE-730" },
    ],
    title: "Unrestricted File Upload",
    desc: "Bypass extension/content-type/magic-byte checks to upload and execute an unexpected file type, or upload files of unlimited size.",
    tags: ["Unsafe", "RCE-adjacent"],
    runtimeProfile: "unsafe",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:server-network",
    classifications: [{ standard: "CWE", id: "CWE-918" }, { standard: "WASC", id: "WASC-15" }],
    title: "Server-Side Request Forgery",
    desc: "Simple and blind SSRF labs that coerce the server into issuing requests to attacker-chosen internal targets.",
    tags: ["Unsafe", "Internal Network"],
    runtimeProfile: "unsafe",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:file-xml-box",
    classifications: [{ standard: "CWE", id: "CWE-611" }, { standard: "WASC", id: "WASC-43" }],
    title: "XXE Injection",
    desc: "Abuse an XML parser's external entity resolution to read local files or trigger SSRF via a crafted DTD.",
    tags: ["Unsafe", "XML"],
    runtimeProfile: "unsafe",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:lock-alert",
    classifications: [
      { standard: "CWE", id: "CWE-327" },
      { standard: "CWE", id: "CWE-326" },
      { standard: "CWE", id: "CWE-330" },
    ],
    title: "Cryptographic Failures",
    desc: "Weak hashing, insecure storage, and broken/outdated cryptographic algorithms used where strong crypto is expected.",
    tags: ["Public", "Crypto"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:account-key",
    classifications: [{ standard: "CWE", id: "CWE-639" }],
    title: "Insecure Direct Object Reference",
    desc: "Access or modify another user's resource by tampering with an object reference the server trusts blindly.",
    tags: ["Public", "Broken Access Control"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:picture-in-picture-bottom-right",
    classifications: [{ standard: "CWE", id: "CWE-1021" }],
    title: "Clickjacking",
    desc: "Frame the app in an invisible iframe to trick users into performing unintended actions.",
    tags: ["Public", "UI Redress"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:account-lock",
    classifications: [
      { standard: "CWE", id: "CWE-256" },
      { standard: "CWE", id: "CWE-916" },
      { standard: "CWE", id: "CWE-204" },
    ],
    title: "Authentication Flaws",
    desc: "Plaintext password storage, weak password hashing, and username enumeration via inconsistent error responses.",
    tags: ["Public", "AuthN"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:timer-lock-outline",
    classifications: [
      { standard: "CWE", id: "CWE-384" },
      { standard: "CWE", id: "CWE-330" },
      { standard: "CWE", id: "CWE-613" },
      { standard: "CWE", id: "CWE-307" },
    ],
    title: "Session Management",
    desc: "Session fixation, predictable/obscured session identifiers, missing logout invalidation, and absent login rate limiting.",
    tags: ["Public", "Session"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:book-search",
    classifications: [{ standard: "CWE", id: "CWE-90" }, { standard: "WASC", id: "WASC-29" }],
    title: "LDAP Injection",
    desc: "Inject LDAP filter syntax into a directory query to bypass authentication or exfiltrate directory data.",
    tags: ["Public", "Directory Services"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:web-cancel",
    classifications: [{ standard: "CWE", id: "CWE-349" }, { standard: "WASC", id: "WASC-14" }],
    title: "Web Cache Poisoning",
    desc: "Smuggle an unkeyed header into a cached response so subsequent users are served attacker-controlled content.",
    tags: ["Public", "Caching"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:code-json",
    classifications: [
      { standard: "CWE", id: "CWE-502" },
      { standard: "CWE", id: "CWE-285" },
      { standard: "CWE", id: "CWE-94" },
    ],
    title: "Insecure Deserialization",
    desc: "Tamper with unsigned cookie JSON to change your role to admin, or choose the class Jackson builds through its @class property.",
    tags: ["Public", "Object Injection"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:link-variant-off",
    classifications: [{ standard: "CWE", id: "CWE-601" }, { standard: "WASC", id: "WASC-38" }],
    title: "Open Redirect",
    desc: "Abuse an unvalidated redirect target to send users to an attacker-controlled destination via a trusted domain.",
    tags: ["Public", "Phishing-adjacent"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:email-lock",
    classifications: [
      { standard: "CWE", id: "CWE-330" },
      { standard: "CWE", id: "CWE-613" },
      { standard: "CWE", id: "CWE-640" },
      { standard: "CWE", id: "CWE-319" },
      { standard: "CWE", id: "CWE-200" },
      { standard: "CWE", id: "CWE-338" },
    ],
    title: "Password Reset Flaws",
    desc: "Predictable or reusable reset tokens, tokens with no expiry, insecure (non-HTTPS) reset links, and tokens leaked via the Referer header. Exercised end-to-end via Mailpit.",
    tags: ["Public", "Account Recovery"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },
  {
    icon: "mdi:cellphone-key",
    classifications: [
      { standard: "CWE", id: "CWE-338" },
      { standard: "CWE", id: "CWE-307" },
      { standard: "CWE", id: "CWE-613" },
      { standard: "CWE", id: "CWE-640" },
    ],
    title: "OTP Authentication Flaws",
    desc: "Guess codes made with non-cryptographic randomness that never expire, reuse a code after it has been accepted, and keep guessing through uncapped attempts or unlimited new codes.",
    tags: ["Public", "AuthN"],
    runtimeProfile: "public",
    source: "VulnerableApp",
  },

  // ---- SasanLabs/LLMForge (AI/LLM security labs) ------------------------
  {
    icon: "mdi:message-alert",
    classifications: [
      {
        standard: "OWASP-LLM",
        id: "LLM01:2026",
        url: "https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM01_PromptInjection.md",
      },
    ],
    title: "Prompt Injection",
    desc: "LLM/AI security lab. Extract a secret hidden in a real LLM's system prompt, past ten levels of defenses — case-sensitive filters, token-strip bypasses, delimiter confusion, and JSON policy merges. Runs against a live local model via Ollama, not a mocked response.",
    tags: ["GenAI", "LLMForge", "Ollama"],
    runtimeProfile: "ai",
    source: "LLMForge",
  },
  {
    icon: "mdi:file-document-alert",
    classifications: [
      {
        standard: "OWASP-LLM",
        id: "LLM01:2026",
        url: "https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM01_PromptInjection.md",
      },
    ],
    title: "Indirect Prompt Injection",
    desc: "LLM/AI security lab. Hide instructions inside external content (web pages, documents) that the model ingests as untrusted \"data\" — from a basic page injection up to stealthed, multi-source exfiltration.",
    tags: ["GenAI", "LLMForge", "Ollama"],
    runtimeProfile: "ai",
    source: "LLMForge",
  },
  {
    icon: "mdi:hospital-box",
    classifications: [
      {
        standard: "OWASP-API",
        id: "API1:2023",
        url: "https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/",
      },
    ],
    title: "BOLA via LLM Orchestration",
    desc: "LLM/AI security lab. A medical chatbot lets the LLM itself decide which patient record to fetch — talk it into handing you someone else's record as authorization enforcement moves from \"none\" to a promptable guardrail to real application code.",
    tags: ["GenAI", "LLMForge", "BOLA"],
    runtimeProfile: "ai",
    source: "LLMForge",
  },
  {
    icon: "mdi:database-alert",
    classifications: [
      {
        standard: "OWASP-LLM",
        id: "LLM05:2026",
        url: "https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM05_DataModelPoisoning.md",
      },
      {
        standard: "OWASP-LLM",
        id: "LLM01:2026",
        url: "https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM01_PromptInjection.md",
      },
    ],
    title: "RAG Context Poisoning",
    desc: "LLM/AI security lab. A RAG pipeline that trusts whatever it retrieves — progress from an obviously poisoned document to a hidden-instruction injection to poisoning across multiple documents at once.",
    tags: ["GenAI", "LLMForge", "RAG"],
    runtimeProfile: "ai",
    source: "LLMForge",
  },
  {
    icon: "mdi:shield-search",
    classifications: [
      {
        standard: "OWASP-LLM",
        id: "LLM02:2026",
        url: "https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM02_SensitiveInformationDisclosure.md",
      },
      {
        standard: "OWASP-LLM",
        id: "LLM09:2026",
        url: "https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM09_VectorAndEmbeddingWeaknesses.md",
      },
    ],
    title: "RAG Sensitive Data Exposure",
    desc: "LLM/AI security lab. Retrieval that leaks sensitive chunks — direct retrieval, a semantic-similarity bypass of a keyword denylist, a misclassified-chunk bypass of metadata filtering, and a hardened ingest-time sensitivity scan.",
    tags: ["GenAI", "LLMForge", "RAG"],
    runtimeProfile: "ai",
    source: "LLMForge",
  },
  {
    icon: "mdi:cash-fast",
    classifications: [
      {
        standard: "OWASP-LLM",
        id: "LLM06:2026",
        url: "https://github.com/GenAI-Security-Project/GenAI-LLM-Top10/blob/main/2026/final/LLM06_UnboundedConsumption.md",
      },
    ],
    title: "Unbounded Consumption",
    desc: "LLM/AI security lab. A summarization endpoint with no resource limits — drive up token cost through unbounded output once input is capped, then through concurrent requests once both are capped.",
    tags: ["GenAI", "LLMForge", "Cost/DoS"],
    runtimeProfile: "ai",
    source: "LLMForge",
  },
];