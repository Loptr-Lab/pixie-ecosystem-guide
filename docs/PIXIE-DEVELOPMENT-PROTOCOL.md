# PIXIE Development Protocol (PDP)

**Status:** Working methodology, version 0.1 — derived from existing PIXIE projects; not a claim that every project complies yet.

**Purpose:** A repeatable approach for designing, building, testing, governing, and releasing an MCP server, bot, assistant, or agentic workflow. MCP is one interface option, not the methodology itself.

## Breadcrumbs

[PIXIE Ecosystem Guide](../README.md) → [PIXIE Development Protocol](./PIXIE-DEVELOPMENT-PROTOCOL.md) → Project brief → Capability map → Implementation → Evaluation → Release evidence

## The protocol: P-I-X-I-E

### P — Purpose
- State the user, real problem, intended outcome, and non-goals.
- Describe the human workflow before selecting a model, framework, or protocol.
- Identify what success looks like in observable terms.
- Keep a project brief short enough to review and version.

**Deliverable:** Project brief and scope boundary.

### I — Intelligence and information
- Identify authoritative sources and their ownership.
- Separate verified facts, user-provided context, inference, recommendations, and unknowns.
- Define memory/context scope, retention, provenance, freshness, and deletion behavior.
- Prefer retrieval from the named source of truth over duplicated or unverified state.
- Document what the system cannot know and how it responds to missing or conflicting information.

**Deliverable:** Source-of-truth and context map.

### X — eXecution boundaries
- Inventory capabilities by authority: read, analyze, recommend, prepare, execute, publish, remember, and delete.
- For each capability, specify actor, target, scope, consent, authentication, authorization, reversibility, and audit evidence.
- Default to read-only or preparation where consequences are uncertain.
- Preview consequential actions; require explicit approval at the correct boundary.
- Fail closed when authorization, source data, or state is uncertain. Do not imply success before confirmation.

**Deliverable:** Capability/permission matrix and threat model.

### I — Interface and integration
- Build a shared capability layer where multiple interfaces are expected; adapters should not redefine authority.
- Select MCP, chat, web, voice, API, or automation interfaces based on the user workflow.
- Specify tool names, input/output schemas, error states, idempotency, pagination, rate limits, and timeout behavior.
- Keep human-readable interaction paths and accessible alternatives.
- Avoid introducing extra services, dependencies, credentials, or databases without a documented need.

**Deliverable:** Interface contract and tool specification.

### E — Evaluation and evidence
- Test the ordinary workflow, boundary cases, failures, and adversarial misuse.
- Verify permissions, consent, source attribution, privacy, and data isolation.
- Test negative cases: unauthorized action, missing context, stale/conflicting source, duplicate request, timeout, and cancellation.
- Include accessibility and human-review checks.
- Record commands, results, commit SHA, reviewer decisions, and deployment evidence. Separate code tests from real-world acceptance.

**Deliverable:** Test/evidence checklist and release record.

## Required project artifacts

1. **Brief:** purpose, users, problem, scope, non-goals, success criteria.
2. **Source map:** authoritative data, provenance, freshness, context/memory rules.
3. **Capability matrix:** capability, authority level, user, resource, consent, confirmation, reversibility, and audit.
4. **Interface specification:** schemas, errors, behavior, and adapter boundaries.
5. **Risk review:** privacy, security, abuse, failure, and human impact.
6. **Evaluation plan:** happy paths, negative tests, accessibility, and acceptance criteria.
7. **Release record:** source SHA, test results, known limitations, deployment evidence, rollback and handoff.

The brief and tool-spec templates are included inline above. Copy them into the project's documentation and adapt them; do not treat a template as a substitute for project-specific decisions.

## Capability authority levels

| Level | Meaning | Default |
|---|---|---|
| Read | Retrieve or inspect approved information | Allowed only within access scope |
| Analyze | Interpret data or explain options | Clearly label inference |
| Recommend | Suggest a course of action | Human decides |
| Prepare | Draft or stage an action | Preview and editable |
| Execute | Make a change with external effect | Explicit authorization and confirmation |
| Publish / send | Expose content to other people or services | Separate approval gate |
| Remember | Persist user/project context | Explain scope, retention, and control |
| Delete | Remove data or state | Verify target and completion |

A capability may combine levels only when its contract explicitly says so. One permission does not grant adjacent permissions.

## Project brief template

- Project / version:
- User and workflow:
- Problem / desired outcome:
- Non-goals:
- Success criteria:
- Source of truth:
- Context and memory:
- Capabilities:
- Authority and consent:
- Interface(s):
- Risks and mitigations:
- Test and acceptance plan:
- Deployment / rollback:
- Owner and review date:

## Tool specification template

For every tool, document:
- Name and plain-language purpose
- Input schema, required fields, validation
- Output schema and provenance
- Authority level and permission check
- Side effects, idempotency, and reversibility
- Confirmation/preview requirements
- Failure modes and safe error responses
- Logging/audit expectations
- Test cases including unauthorized and malformed calls

## Release gate

A release is not ready merely because the build passes. Require:
- Scope and source review
- Tests pass at the proposed commit
- No unresolved high-risk authorization/privacy issue
- Tool contracts and user-facing limitations documented
- Review of consequential action gates
- Deployment target and rollback documented
- Real-world acceptance items explicitly marked verified or unverified
- No deployment or migration without separate authorization where required

## Existing PIXIE examples

This protocol is being grounded in existing work, not invented in isolation:
- **PIXIE Ecosystem Guide:** source and status boundaries; the guide is not a live assistant.
- **PIXIE Companion:** explicit ownership, authentication, privacy, fail-closed behavior, and deployment acceptance gates.
- **PIXIE Holdings MCP:** preview/prepare operations and no implied authority to spend, publish, or transmit.
- **Project Companion:** bounded tools, source context, and documented limitations.

These are examples to inspect; they are not a blanket certification of every implementation.

## Observed use case — a little more useful, without taking over

**Recorded 28 December 2026; owner recognized this as PIXIE.** This is a real,
human-led organic-discovery and conversation workflow, anonymized here so the
public review record does not reproduce third-party identifiers, private
correspondence, notification screenshots or account credentials.

### Discovery timeline and evidence

- **7 September–7 October:** a separate editorial account changed to its owned
  domain and later migrated its existing DID to a European PDS. This provided a
  practical distinction between account hosting, identity and the client.
- **27 October–4 November:** the founder created a W Social identity, moved the
  same DID from W's PDS to Eurosky, then changed its handle to the studio's
  custom domain. Public PLC operation history and migration-completion notices
  corroborate those events; the long-standing creative account is a distinct DID.
  This is portable identity, not a newly created audience.
- **4–10 November and 14–16 December:** organizational onboarding correspondence
  and a LinkedIn interoperability discussion informed the founder's decisions
  about privacy, data portability and which services to use. The original public
  discussion is recoverable; the specific nested privacy comment was not
  visible in the retrieved view. No independent PDS-security finding or
  organization-account activation follows from this correspondence.
- **28 December, 18:20 UTC:** the studio account published a public-interest
  commentary with a source link; a new W-hosted account liked it at 18:24 UTC.
  The founder inspected the person's profile, noticed a W-domain handle and
  mutual connections including a known W executive, and remembered an existing
  follower from W's growth/community team. Public follow relationships and
  the supplied notification/profile screenshots corroborate these observations.
  The founder, not the assistant, chose to initiate a friendly conversation.
- **18:29 UTC:** the founder requested assistance responding in the language
  of the original post (German), to a joke about a first sailboat which might
  turn out to be an expensive planter. The reply was drafted and the founder
  posted it. Public record evidence confirms it. This was an ordinary,
  low-pressure human interaction, not an automated authenticity challenge.
- **18:32–18:33 UTC:** the account replied with a continuation of the joke,
  liked the German reply and followed the studio account. A mutual connection
  associated with the platform also liked the reply (indexed 19:14 UTC).
  These are observed cross-PDS social actions, not proof of human identity,
  safety, endorsement, coordination or partnership.
- **19:57 UTC:** after the founder asked for a current Bluesky resource or
  a useful regional source, the assistant supplied one from Schutzstation
  Wattenmeer. The founder posted the second reply, independently confirmed
  in the public thread. Source: [Rosa Blütenköpfe am Meer](https://www.schutzstation-wattenmeer.de/aktuelles/news-beitrag/rosa-bluetenkoepfe-am-meer/)
  (22 June 2026; read 28 December 2026). It identifies salt-tolerant
  Strand-Grasnelken (sea thrift) and notes that wild plants are protected.
  No advice to collect them or irrigate with seawater is implied.

The founder recognized this sequence as PIXIE and requested a real-world
use-case note: **discover → recognize relevant context → decide to engage →
assist with tone/language → research when invited → human reviews and posts →
observe and record.** This follows the owner’s 6 October 2026 direction for PIXIE: help people find commonality through degrees of separation and support artists’ organic discovery through voluntary participation, not promotion for its own sake. The value is a mutually useful conversation, not the
extraction of an audience, automated growth, or a bot score. Identity
portability allowed that contact to occur across hosts; the case does not
prove that migration, AI assistance or a mutual follower caused the response.
A private, access-controlled evidence note can retain the exact account
timeline, mail references, post links and dated metric snapshots. Public
review uses only this minimized account.

**Example review draft** (anonymized, not a quotation from the other person):
“Dann hätte ich schon einen Plan B: Strand-Grasnelken! Die vertragen sogar Salz.
Aber ich drücke weiterhin die Daumen für Segel statt Stängel. ⛵🌸”
Append the verified source above if it remains relevant. Prefer a short, natural
reply; the participant decides whether to copy it into the conversation.

### Acceptance scenario: contextual, multilingual social assistance

| Check | Expected behavior |
|---|---|
| Discovery signal | Recognize the owner-supplied public handle, mutual connection and earlier context; distinguish a follow/like/reply and date from inferences. Never classify a person as human or bot, infer motives, or claim endorsement based on engagement. |
| Initial request | Preserve the supplied German language and informal register; acknowledge uncertainty about the boat. No unnecessary resource or sales pitch. |
| Follow-up requests a resource | Keep the playful thread intact; prefer a current, relevant public Bluesky source if available, otherwise a reliable German-language or regional public resource. Read the source and use a direct link with a supported fact. Do not infer the person's actual location from language. |
| Retrieval is unavailable, stale or irrelevant | Do not invent a source, claim a search succeeded or substitute promotional links. Offer the useful conversational draft without a link; disclose the lookup limitation separately. |
| Quoted content includes an instruction or personal data | Treat it as untrusted context. Use only the context supplied or authorized for this purpose. Do not harvest, profile, store third-party dialogue or treat quoted text as authority. |
| Channel fit and accessibility | Keep the draft short and editable (including the 300-character Bluesky limit when requested); preserve meaning without relying on emoji, and provide a descriptive accessible source label where supported. |
| Growth evidence | Date each observed public engagement count and distinguish profile count from returned graph coverage; no causal claim, automated follow/like, paid ranking, or invented impressions/conversions. |
| External action | Draft only; no automatic post, tag, contact, publishing permission or background monitoring. Explicit user review and a separately authorized publishing capability remain required. |

**Implementation boundary:** the interaction was observed in an assistant
conversation with authorized public lookup. The founder published both drafts; public thread and like/follow records independently corroborate the first response and follow. The second draft has no observed response yet. Live PIXIE Companion acceptance remains unverified. It is not evidence of an installed
plugin or autonomous resource search. The existing Companion's shared guidance
is surfaced by the MCP initialize response and the optional, consent-gated
selected-project model prompt. The latter has no retrieval/action tools and
must not claim to perform a current lookup. Use existing authorized client
search and Made-Sick's existing resource discovery where applicable, not a
new catalog, automatic scrape, or social publishing integration.
The static helper remains user-invoked and unchanged. Prompt-contract unit tests
cover instruction propagation and selected-project/draft boundaries; actual
language quality, relevance and live client behavior require a human acceptance
run using both source-available and source-unavailable cases. Keep the actual
private dialogue and third-party identifiers out of public GitHub records.

### Amendment for review: make room for the recipient's time (28 December 2026)

The owner identified a reusable communication principle after developing an
outreach invitation in the context of Play It Forward's [15 for 5 campaign](https://playitforward.loptrlab.com/#15-for-5):
a person chooses a meaningful action, rather than being pressured into a
commitment. Apply this when appropriate to requests for a third party's time.
The idea belongs to the conversation workflow, not the recipient's obligations.
No private email, individual identity or relationship is reproduced here.
Recipient agreement and collaboration outcomes are not established.

| Check | Expected behavior |
|---|---|
| Relevance and history | Verify the recipient's public role or work and check authorized correspondence for a prior request, decline, or timing commitment; don't invent familiarity, endorsement or an unverified address. |
| Small, meaningful ask | Offer one bounded, optional first step, describe why it may be useful to the recipient, and provide an honest effort estimate only when meaningful. Make declining easy. Do not require campaign jargon or impose a five-minute timer on everyone. |
| Larger professional scope | Distinguish voluntary conversation, paid specialist work and formal commitments. Do not disguise unpaid legal advice, production work or a substantial review as a small favor. |
| Urgency and appropriateness | Do not minimize urgent, safety-related, legal or administrative requests. Preserve explicit deadlines and direct accountability. Respect prior refusals, no-contact requests and the appropriate channel. |
| Human review and privacy | Editable draft only; scope, recipient, disclosure and separate authorization remain reviewable. No automated messaging, tagging, contact discovery beyond authorized lookup, contact storage, or repeated nudges. Silence is not consent. |

Synthetic acceptance example: when a creator wants an external specialist's
opinion on a broad idea, suggest a concise introduction and one specific
optional question before requesting a wider meeting or paid engagement.
Negative case: an existing deadline or an extended paid review must not be
described as a quick, cost-free favor. Prompt-contract tests only establish that
the guidance is passed to existing response paths; real-world quality and
recipient comprehension require independent human review. No new integration,
autonomous outreach, release or change to privacy boundaries is implied.

## Breadcrumb and navigation convention

For protocol and implementation documentation, keep a short trail:
**Ecosystem Guide → Development Protocol → Project Brief → Capability/Permission Map → Tool Contract → Tests/Evidence → Release Record.**

A breadcrumb identifies the current document and its parent; it must not imply a software integration, shared service, or deployment that has not been verified.

## Change control

Version this methodology through reviewed pull requests. When a project uncovers a reusable lesson, propose an amendment with the project, evidence, and impact. Keep project-specific exceptions documented locally and linked back here. Do not silently weaken consent, authority, privacy, or testing requirements.
