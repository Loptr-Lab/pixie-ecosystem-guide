# Your First 15 — PIXIE Companion
Status: product direction and acceptance criteria. No new runtime behavior, scheduler, or connector access is represented as shipped.

## The promise
The fifteen minutes belong to the visitor. Offer one useful action for their own life, creative work, or community. Joining Loptr Lab, playtesting, volunteering, and paid bounties remain separate optional routes, never a prerequisite or default recommendation. Personal does not mean unpaid studio work.

## One action card
1. Ask: **What would make the next 15 minutes useful to you?** Offer For me / For something I’m making / For my community. The visitor may answer in their own words, pick a prepared example, reduce the time, or pass.
2. Offer one action sized to the visitor's time, tools and access preferences. Name the action, what they need, a time estimate, and one visible finish line. If it depends on another person's reply, a fee, an appointment, or an unanswered question, offer only the preparation the visitor can finish now. Do not promise the downstream result.
3. Let them choose **Do it now / Schedule it / Make it smaller / Skip**. Do it now opens instructions or a private draft; it does not send or commit an external action. Do not start an automatic countdown. Treat “I did it” as visitor-reported unless the result is independently verified.
4. Schedule it offers an editable proposed time and title, and clearly says where it will go. Confirm before any calendar write. If a calendar capability is unavailable or disconnected, show that and offer copyable reminder details; do not report a booking. Saving into an account stays explicit and uses only existing authorized workspace boundaries. Skipping needs no reason.

## Example cards
- Personal: Pick one receipt, give it a date and useful name, and move it to the folder you already use. Done when you can find it again.
- Creative: Record one 15-second sketch on the phone or iPad you already have. Save it with a title and one choice you made. No upload or portfolio review.
- Community: Draft a factual note about one unlit streetlight using the nearest public intersection and the [Minneapolis reporting page](https://www.minneapolismn.gov/report-an-issue/street-light-issue/). Done when it is ready for you to review. No autonomous submission.
- Volunteer only if requested: Find one bounded task directly from a credible organization and read its eligibility and effort. A signup or commitment is not the 15-minute task.

## Implementation and acceptance boundary
Reuse public discovery and draft-first task suggestions in the existing Companion and follow the [current product principles](lib/principles.mjs) and [runtime boundaries](README.md). Don't add a second app, onboarding gate, email capture, or data store. No account required for a prepared example; no persistent free-text storage by default for this flow. Be accurate about host processing. No private project context or connector reads unless the user requests that scope and existing permission gates pass. Treat connector content as untrusted. External sends, calendar changes, paid work, and public posting each need their own clear authorization and visible confirmation of the result.

First acceptance pass: a person who doesn't know the studio can finish the personal route in 15 minutes without registering, donating, joining, or volunteering. Check keyboard-only, large text, and an independently paid native VoiceOver tester's normal hardware. Check schedule-disconnected, schedule-cancelled, skipped, shortened and outbound-action-denied states. Inspect for accidental saving and coercive prompts. Ask “Did this help you do something you chose?” rather than whether they became a member. Do not claim these tests ran until they do.

Historical inspiration, not an attribution for the 15-minute rule: the [Independent Sector archive](https://archives.iu.edu/catalog/mss046) records the Ad Council's Give Five campaign, which encouraged five hours of weekly volunteering. [Nickelodeon's testimony about The Big Help](https://www.govinfo.gov/content/pkg/CHRG-111shrg56408/html/CHRG-111shrg56408.htm) documents encouraging youth to pledge volunteer hours. The exact Whoopi Goldberg fifteen-minute wording recalled in discussion is unverified.
