// Vulnerability categories shown in the "20+ categories" section.
// `displayOrder` repeats entries to match the sample layout in the Figma
// design; replace with the project's real category list when available.

import { DatabaseIcon, PromptIcon, KeyIcon } from "astro-icon/components";

export const categories = [
  {
    icon: DatabaseIcon,
    cwe: "CWE-89",
    title: "SQL Injection",
    desc: "Exploit un-sanitized database queries. Progression starts with raw statement concatenation up to heavily filtered blind evasion.",
    tags: ["DAST", "SAST", "Spring Data"],
  },
  {
    icon: PromptIcon,
    cwe: "OWASP-LLM01",
    title: "Prompt Injection",
    desc: "Bypass foundational LLM system instructions via adversarial inputs, targeting context window hijacking and tool calling.",
    tags: ["GenAI", "LangChain", "Public"],
  },
  {
    icon: KeyIcon,
    cwe: "CWE-347",
    title: "JWT Vulnerability",
    desc: "Manipulate signature validation states, brute-force weak symmetric keys, and exploit header parameter parsing flaws.",
    tags: ["OAuth", "AuthN", "Unsafe"],
  },
];

export const displayOrder = [0, 0, 1, 2, 2];
