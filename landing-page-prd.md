# PRD: Early-Access Landing Page (Fake-Door Test)

11 Dec 2026. Owner: Ashok. Status: draft for review. Copy lives in [landing-page-copy.md](landing-page-copy.md). Visual style from [DESIGN.md](DESIGN.md). Role facts from [role-map.md](role-map.md).

## 0. Direct critique first

Nimish's 10 students already said "yes, 16.99". Why run this page?

| What Nimish's 10 students told us | What they did NOT tell us |
|---|---|
| People we know will say yes when their teacher asks | Whether a stranger from a WhatsApp group will give an email and a price answer |
| 8 of 10 want part-time, 2 want full-time | The real split across many universities and nationalities |
| One price, one conversation, no friction | Which price they pick when it is a choice, and how many say "not sure" |
| Stated interest | Any action. Filling a form is a small action. Clicking a pay link later is a bigger one |

So this page adds four things: **conversion rate from cold traffic, price sensitivity, part-time vs full-time split, and which channel and community brings real interest.** It does not prove people will pay. It proves people will raise a hand.

Three hard truths before we build:

1. **A "yes, I'd pay" answer is cheap.** My rule of thumb (not a benchmark): real payment is often a fraction of stated intent. So the go bar below is set high, and there is a second, harder test in section 9.
2. **The part-time promise is the weak spot.** 8 of 10 students want part-time. Part-time needs no sponsor, so the gov.uk register does nothing for them. The 10 Dec build review says the current part-time page is only outbound Reed and Indeed links, and Reed and Indeed give that free. If the page sells part-time help, we must be sure what we will actually deliver. Until then, the page asks "what do you want help with?" and does not promise a part-time product beyond what we can describe truthfully.
3. **The £16.99 tier is not on sale.** The build review says £16.99 is the CV Pack tier and it is switched off. The page tests a price for a product shape we have not finished. That is fine for a fake-door, but the page must say "planned" and "early access".

Also: the name is not final (Internship is a risk, SponsorBridge was suggested), and `jobs.alchemetryx.com` is not confirmed live. Use a plain working label on the page and swap later.

## 1. Goal

Find out, in 7 to 10 days of live traffic, how many students are interested enough to register and say they would pay £16.99, split by part-time and full-time.

Not a goal: selling anything, collecting money, building the product.

## 2. Success metric and thresholds

**One metric: Yes-rate = people who pick "Yes, I would pay £16.99" ÷ unique visitors from target students.**

Read it only after at least **400 unique visitors** and **100 registrations**. Under that, the number is noise.

| Result | Yes-rate | What it means | What we do |
|---|---|---|---|
| **Go** | 5% or more (about 20+ yeses at 400 visitors) | Real pull. Worth the second test below | Run the pay-link test, finish the SumUp sandbox, switch the £16.99 tier on |
| **Fix** | 2% to 5% | Some interest, something is leaking | Look at the split (part-time vs full-time, channel, price answer, drop-off step). Change one thing, re-run a week |
| **Stop** | Under 2% after 400+ visitors | Not enough interest at this price from this audience | Do not build more. Rethink the offer or the audience |

These thresholds are my judgement, not industry data. Ashok should confirm or change them **before** traffic starts, so we do not move the goalposts later.

Segment cut (report, do not gate on it): Yes-rate for part-time seekers vs full-time seekers. If full-time has a much higher yes-rate than part-time, that supports the sponsor-register product. If part-time dominates and full-time is thin, the product has a bigger fit problem.

Guard rails: exclude the team, tag Nimish's students separately, drop duplicate emails and obvious bots.

## 3. Audience

| Segment | Who | What they want | Page promise |
|---|---|---|---|
| A. Part-time seeker | Current student, studying now | Hourly or part-time work now, including the UK vacation rush | A plan for roles that fit your degree and where to look (honest, early access) |
| B. Full-time seeker | Graduate, Graduate visa holder, finishing soon | A salaried job, ideally with visa sponsorship | A plan showing which roles can be sponsored and who hires for them |
| C. Lost | "Any job" students with no target role | Direction | The role match is the hook for both |

Traffic: social groups for Indian, Nigerian, Pakistani and Chinese students, uni groups, LinkedIn. Mobile first. Many arrive from WhatsApp or Instagram in-app browsers, so test in those.

## 4. User flow

1. Student taps link in a WhatsApp or Instagram post (with UTM tags).
2. Lands on page, reads hero, picks a track (part-time or full-time) or scrolls.
3. Taps "Join early access". Form opens (inline, not a new page).
4. Answers 3 short steps (see section 5). Price question is step 3.
5. Submits. Lands on thank-you page (see section 8).
6. Gets a confirmation email with a confirm link. Confirm click is counted separately.
7. Day 7: follow-up email. Only with Ashok's approval does it include a real pay link (section 9).

## 5. Form fields (minimum possible)

One screen, 3 small steps, progress shown ("1 of 3"). Steps inside one page so we do not lose people on a reload.

| Step | Field | Type | Required | Why |
|---|---|---|---|---|
| 1 | What do you want help with? | Single choice: Part-time work now / Full-time job after study / Both | Yes | The segment split |
| 1 | Where are you now? | Single choice: Studying now / Finished in the last 2 years / Other | Yes | Qualifies the audience |
| 2 | Email | Email, `autocomplete="email"` | Yes | Only way to follow up |
| 2 | First name | Text | No | Warmer emails. Optional |
| 2 | Roles you are interested in | Chips: Administrator, Business analyst, Data analyst, Customer service, HR assistant, Project coordinator, Not sure | No | Checks the launch roles. Not a gate |
| 3 | Price question (section 7) | Single choice | Yes | The core signal |
| 3 | Consent checkbox, **not pre-ticked** | Checkbox | Yes to submit | UK GDPR and PECR |

Do **not** ask: nationality, visa type or number, passport details, phone, university name, date of birth. We do not need them for this test. Fewer fields means more completions and less legal risk.

### UK GDPR and PECR notes (my reading, have the solicitor check, legal review is still pending per the 10 Dec review)

- Controller: Alchemetryx Consulting. Say so in the privacy line.
- Lawful basis: consent for emails about this launch. Checkbox text says exactly that, in plain words, and links to a short privacy notice.
- Data minimisation: only the fields above. State retention: "We delete your details after 90 days unless you tell us to keep them."
- Store with each signup: timestamp, consent text version, UTM source. Needed to prove consent.
- Easy opt-out: unsubscribe link in every email, and a "delete my data" email address on the page.
- No tracking cookies beyond cookieless analytics (Plausible or similar). If we use Meta Pixel or GA4, we need a cookie banner. Simpler: avoid them for this test.
- Do not buy or scrape emails. Only people who fill the form.

## 6. Page sections, in order, with UX notes

Mobile layout first. Single column. Max content width 1184px on desktop per DESIGN.md.

| # | Section | Purpose | UX notes |
|---|---|---|---|
| 1 | Header | Identity, one action | Text wordmark (name not final). One pill button "Join early access". Sticky on mobile, 48px tall, clears the safe area |
| 2 | Hero | Say what it is in 5 seconds | Headline, 2-line subhead, one primary CTA. A small yellow "Early access. Not live yet." tag above the headline. No stock photos of smiling students. Plain ink on white |
| 3 | Pick your track | Self-select, feeds the form | Two big tappable cards: "Part-time while I study" and "Full-time after I graduate". Tapping one opens the form with step 1 pre-filled |
| 4 | The problem | Make them nod | 3 short lines in students' own voice, written as paraphrase, not fake testimonials |
| 5 | What you will get | Make the product concrete | 3 numbered cards. Include one worked example (Business analyst vs Administrator) because honesty about "which roles can be sponsored" is the differentiator |
| 6 | How it works | Lower fear | 3 steps. Last step says "You decide whether to pay" |
| 7 | Honest box | Build trust, cut legal risk | "What this is not": not a job board, no job promise, not immigration advice, not linked to gov.uk or the Home Office |
| 8 | Price and early access | Anchor price before the question | "Planned price: one-off £16.99. No subscription. Nothing to pay today." |
| 9 | The form | Convert | Inline card, 3 steps, progress shown, big touch targets |
| 10 | FAQ | Remove last doubts | Accordion, 7 to 8 questions. Real `<button>` elements |
| 11 | Footer | Legal | Privacy, contact, delete-my-data, "Alchemetryx Consulting" |

Repeat the CTA after sections 3, 5 and 8. One primary action per screen.

## 7. Price-intent question design

Goal: get an honest signal, not a polite yes.

- Ask **after** the student has read what the plan contains, and **after** the planned price is shown. Never first.
- Question 1 (required): **"If this was ready today, would you pay £16.99 one time for it?"**

| Option | Counts as |
|---|---|
| Yes, I would pay £16.99 | **Yes** (the metric) |
| Maybe, I need to see more first | Soft interest |
| No, it is too much for me | Price objection |
| No, I only want free help | Not our buyer |

- Question 2 (shown only if the answer is "Maybe" or "Too much"): **"What would feel fair?"** Options: £4.99, £9.99, £12.99, "Nothing, I want it free". Note £9.99 matches the existing Single Scan tier.
- Do not use a slider. Sliders anchor on the middle and add friction.
- Optional price split test: show £9.99 / £16.99 / £24.99 to random thirds. **Only do this if we expect 600+ visitors.** At 400 visitors it splits the sample too thin to read. Default to a fixed £16.99.
- Never say "pre-order", "reserve" or "pay later" while no payment exists. Say "early access list".

## 8. Thank-you page

Must be honest and useful, not a dead end.

1. "You are on the early access list." State plainly: "The product is not live yet. Nothing was charged."
2. What happens next: "Check your email to confirm. We will write within 7 days."
3. One optional question (single text box): "What is the hardest part of your job search right now?" This is free insight.
4. Share buttons: WhatsApp share with a pre-filled message, and "copy link". Students trust other students, so this is our best channel.
5. Link to one free thing already live (for example the visa runway planner, once the 18 month Graduate visa fix is done), so they get value now. Do not link a free tool with a known error.

## 9. Second test: the pay-link check (needs Ashok's approval, no money until then)

The form shows interest. A click on a real pay link shows more. After day 7, email everyone who said "Yes":

- Option 1 (safe, no money): "Reply YES and we will send you the link when it is ready." Count replies.
- Option 2 (hard signal, **needs Ashok's go-ahead and a working payment path**): a real SumUp pay link at £16.99 or a refundable deposit. The 10 Dec review says no sandbox payment has ever been made, so this is not ready today.

Suggested bar for option 1: 25% or more of "Yes" people reply. Under 10% means the "yes" in the form was polite.

## 10. Mobile-first rules

- Design at 375px wide first. Then 768, 1024, 1440. No horizontal scroll.
- Body text 16px minimum (stops iOS zoom). Line height 1.5. Display headline about 36 to 40px on mobile, scaling toward the 92px style on desktop.
- Touch targets 48px or more, 8px gaps. Primary button full width on mobile.
- Form inputs 48px tall, correct keyboard (`type="email"`), visible labels (not placeholder only).
- Reserve space for images and the form (no layout jump). Under 150 KB of images. Target load under 2.5 seconds on 4G.
- Test inside the WhatsApp and Instagram in-app browsers. They break some scripts and fixed headers.
- Use `min-height: 100dvh`, not `100vh`.

## 11. Visual direction (from DESIGN.md)

- Ink `#121212` text and primary pill. White canvas. Pale gray `#ececec` for one contrast band.
- Burgundy `#861d2c` only for small mono labels. Yellow `#ffc83c` as a marker behind one key phrase, **never as text colour** (fails contrast on white). Ink on yellow is fine.
- Fonts: Inter (fallback for Helvetica Now), Geist Mono for small labels.
- Keep the editorial feel but cut the 600px media panel. A fast page beats a pretty one for this test.
- The DESIGN.md says copy and imagery must be written fresh. Use none of the source guide's text.

## 12. Accessibility

- Contrast 4.5:1 for text. Check burgundy and gray labels on the gray band.
- Visible focus ring on every control. Logical tab order. Skip link to main content.
- One H1, then H2s in order. Form errors under the field, with `role="alert"`, and the first error gets focus.
- Accordion built from real buttons with `aria-expanded`.
- Do not rely on colour alone for the selected state of choice cards (add a check icon and border).
- `prefers-reduced-motion` respected. Keep motion to 150 to 300 ms, one or two elements only.
- Plain English, short sentences. Many readers use English as a second language.
- Use SVG icons (Lucide), not emoji, for UI icons.

## 13. Tracking and events

Cookieless analytics where possible. Each event carries `utm_source`, `utm_campaign`, `utm_content`, and `track` (part-time or full-time) when known.

| Event | When |
|---|---|
| `page_view` | Landing |
| `scroll_50`, `scroll_90` | Depth |
| `track_card_click` (part-time / full-time) | Section 3 |
| `cta_click` (position) | Any CTA |
| `form_start` | First field touched |
| `step_complete` (1, 2, 3) | Each step |
| `price_answer` (yes / maybe / too_much / free_only) | Step 3 |
| `fair_price_answer` | Q2 |
| `form_submit` | Success |
| `form_error` (field) | Validation fail |
| `thank_you_view` | Thank-you |
| `share_click` (whatsapp / copy) | Thank-you |
| `email_confirm_click` | From email |
| `followup_reply_yes` | Day 7 |

UTM plan: one link per channel and group, for example `utm_source=whatsapp&utm_campaign=uel-msc-ib`. Tag the group, not the person.

Funnel to watch: visit, form start, step 1, step 2, step 3, submit. The biggest drop tells us what to fix.

## 14. Risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| **Immigration advice rules** | In the UK, giving immigration advice usually needs OISC registration or a solicitor. A page that says "you can be sponsored for X" can look like advice | Say "information, not immigration advice" everywhere. Solicitor reviews copy before launch. This is my understanding, not legal advice |
| Over-promising part-time | We cannot yet deliver a real part-time product | Describe it as a role plan and where to look. No promise of jobs |
| Stale visa facts | Data analyst depends on a temporary list with an unverified end date. Salary floors change | Do not claim a shortage list end date. Show "checked on gov.uk, Dec 2026" and re-check before publish |
| Polite yeses | Inflates the number | Higher bar, plus the reply or pay-link test |
| Skewed sample | Traffic only from one group or one uni | UTM by group, report the mix |
| Name and domain not final | Rebrand breaks links and trust | Plain working label, own short link, redirect later |
| Privacy | Student data, trust is fragile | Minimum fields, consent, 90-day delete |
| Confusing it with the live app | Build review says the repo is on the wrong branch | Keep this page separate. No app code change |

## 15. One-week build plan

Do not touch the Django app. Build this as a separate static page plus a form backend (Tally, Formspree, or a small Neon table) on its own subdomain or link.

| Day | Work | Done when |
|---|---|---|
| 1 (Mon) | Ashok confirms: thresholds, working name, price Q wording, solicitor check booked | Decisions in a note |
| 2 | Final copy trimmed from landing-page-copy.md. Privacy notice and consent text drafted | Copy frozen |
| 3 | Build page mobile-first. Form with 3 steps and consent logging | Works on 375px |
| 4 | Tracking events, UTM links, confirmation email, thank-you page | Test signup end to end, check data lands |
| 5 | QA on real phones, WhatsApp and Instagram in-app browsers, screen reader pass. Solicitor sign-off on copy | No blockers |
| 6 to 7 | Soft launch to 1 or 2 friendly groups, then fix | Funnel visible |
| 8 to 14 | Full push on existing marketing. Read at 400 visitors and 100 registrations | Go, Fix or Stop call |

## 16. Open questions for Ashok

1. Do you agree with the 5% and 2% lines, set before we see data?
2. Working name on the page for now?
3. Are we willing to run the pay-link test, and will the SumUp sandbox be ready?
4. Who checks the copy for immigration-advice risk?

Confidence: Medium. The structure and risks are solid and grounded in the project files. The thresholds are my judgement, not benchmarks, and I did not verify the legal points or current gov.uk figures beyond what role-map.md already records.
