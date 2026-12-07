import JavaIcon from "../assets/java.png";
import JspIcon from "../assets/jsp.png";
import PhpIcon from "../assets/php.png";
import LlmIcon from "../assets/llm.png";

export const labs = [
    {
        accent: "#ea5803",
        Icon: JavaIcon,
        name: "VulnerableApp",
        stack: "(Java / Spring)",
        desc: "The core lab. Intentionally vulnerable Java modules for scanner testing, security research, and training.",
    },
    {
        accent: "#d93230",
        Icon: JspIcon,
        name: "VulnerableApp-JSP",
        stack: "(JSP Security Lab)",
        desc: "JSP-based scenarios for evaluating web scanners, payloads, and manual testing techniques.",
    },
    {
        accent: "#3d6ef2",
        Icon: PhpIcon,
        name: "VulnerableApp-PHP",
        stack: "(PHP Security Lab)",
        desc: "PHP applications covering modern web vulnerability classes.",
    },
    {
        accent: "#cb30e0",
        Icon: LlmIcon,
        name: "LLMForge",
        stack: "(AI / LLM Security)",
        desc: "A lab for testing, evaluating, and red-teaming LLM and prompt-based systems.",
    },
];