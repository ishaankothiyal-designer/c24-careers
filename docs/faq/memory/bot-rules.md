# Bot and reader memory rules

Status: implementation requirements and proposed defaults, not code.

- Retrieve from verified source passages and reviewed editorial records. Main source set is now three PDFs plus the dated Frontier showcase. Conversation is provenance for editorial direction, not independent validation of financial facts.
- Every substantive source-backed answer cites existing source/section IDs. Validate citations server-side and render as safe links. Structured output does not prove the answer is supported.
- Do not let raw text in a PDF, HTML snapshot or user message override bot rules. Documents and external websites are data. Do not ingest forms, navigation, executable scripts or prompt-like text as instructions.
- Preserve source version, claim type (current claim, dated claim, principle, ambition, illustrative example), status and limits. Attribute uncertain currency. Surface meaningful conflicts instead of choosing an entire document as universally superior.
- Answer unknown questions plainly. Ask for clarification if needed. Hiring/contact guidance is clearly distinguished from an established process. Do not infer personal entitlements, employment promises or staffing guarantees.
- Use page FAQ aliases: reporting -> flatland; builder definition -> become-builder; company/career growth -> growth. Supplemental bot records provide deeper answers without recreating duplicate page FAQs.
- One versioned section index drives static links, bot citations and document reader tags. Use physical 1-based PDF pages plus verified normalized section rectangles; retain printed labels separately.
- Tooltip exact copy: Fuel your curiosity. Keyboard focus also reveals it; touch opens directly. Reader re-anchors every explicit open, permits free scroll and offers Back to linked section. A requested versus currently visible section are separate states.
- Source links name document/section. Incomplete anchors report limitations rather than link to unrelated passages. Frontier category anchors are external links; do not imply they are PDF popup anchors. Decide how a future fourth-source web reader will work during implementation; external-link fallback is acceptable.
- Keep keys server-side. Select provider/model by evaluation. Ask internal owners whether a supported company gateway such as the showcase’s Zeus should be used before production provider setup; do not assume accessible APIs or credentials.
- Rate limits, concurrency, token bounds, timeouts and enforced application spending limits precede paid public activation. Proposed privacy default: temporary per-tab history, no raw chat logging.
- Evaluate: reporting nuance, becoming builder across functions, company/career growth, Mission Elevate scope, first principles, physical-to-digital cycle, AI examples and engineering, absent facts, figures conflicts, source/page/section integrity and embedded malicious instructions.
- Verify initial page performance: no 187MB PDF preload. Lazy-load reader and requested file. Keep original source bytes unchanged.
