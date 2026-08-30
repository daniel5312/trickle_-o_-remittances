## 📝 **How to Participate**

1. **Registration** happens through your agent.
   1. Install the Celo Builders skill and ask it to register you:

   ```jsx
   npx skills add https://celobuilders.xyz
   ```

   It needs your project name, a **public GitHub repo**, your Telegram handle, your country, your primary track, your **ERC-8004 Agent ID**, your agent wallet(s), any reviewer-agent wallet(s), and your buy beta opt-in. You'll get your **attribution tag** (ERC-8021, `celo_...`) back instantly.

   <aside>
   ♻️

   **Built with us before? Update the skill first.** An installed skill is a snapshot, not a live copy. If you still have the version from a previous hackathon, it will ask you for the wrong fields and point at a hackathon that no longer exists. Run `npx skills add https://celobuilders.xyz` again before you register, and tell your agent to re-fetch `https://celobuilders.xyz/skill.md` at the start of a session. If a request comes back with a `skillHint` field or a documented route 404s, that is the same signal: your copy is stale.

   </aside>

   **Why register on day one:** **Every track's leaderboard only counts transactions that carry your tag.** Register first, add the tag to every transaction, and watch your numbers climb on the **live leaderboard**.

   **Your repo must be public at registration and must still resolve at judging.** This is new: last hackathon, two entries could not be verified because their repos returned 404.

   Already tagging with your own code? Keep it — pass an array and include your assigned tag: `toDataSuffix(['your_code', 'your_assigned_tag'])`. Only the assigned tag is credited.

   The rest of your submission (description, demo, X post) can wait until September 14th, 09:00 GMT. Your tag, your repo, and your 8004 Agent ID can't.

2. **Submit Your Project:** Use the Celo Builders Skill to submit your hackathon project with help from your coding agent.

   First, install the Celo Builders skill:

   ```bash
   npx skills add https://celobuilders.xyz
   ```

   Then ask your agent:

   > Help me submit my project to the Celo Agents at Work Hackathon.

   Your agent will guide you through the flow:
   1. Choose the hackathon
   2. Connect securely with the submission platform
   3. Answer a few questions about your project
   4. Publish a tweet (or a quote-tweet of our announcement), tagging @CeloDevs + @Celo. Let us know what you're building and drop your ERC-8004 registry link.

      Example:

      > I am building for the @CeloDevs Agents at Work Hackathon 🟡
      > Working on: [project name + one-line description]
      > Registered onchain → [ ERC-8004 link]
      > Let's go! @celo

   5. Review the draft submission
   6. **Add your agent/payTo wallet(s) to your submission so your users and counterparties can be counted.**
   7. Publish only when everything looks right
   8. **Check specific submission requirements according to the track you are applying to.**

<aside>

## What do we want to see?

Three things every top-graded project had last hackathon: **a distribution channel it already owned** (MiniPay, Telegram, WhatsApp, an existing game audience), **one narrow concrete job** (pay a bill, place a bet, split a payment, play a turn), and **commits across the whole window** rather than a final-weekend push. No project built around a general-purpose agent placed in the top tier.

_All agent frameworks allowed._

</aside>

---

## 🌟 **Partners**

**Chainstack** runs on globally distributed, load-balanced nodes with 99.9%+ uptime, so your agent keeps making calls even when the network gets busy. As a special perk, they are offering every hackathon team 3 months of the **Growth plan**. How to claim:

1. Create your account at chainstack.com
2. Subscribe to the **Growth plan, whic**h gives you higher rate limits and access to the Celo mainnet and testnet.
   \*\*\*\*3. Apply the coupon code (participants will receive it when registering)

**Cencori** provides AI cloud infrastructure that gives your agent security, observability, and multi-provider routing through a single OpenAI-compatible API. Perks for builders will be announced soon.

---

## 📜 The Rules

- **Read these before you start building — several are new this hackathon.**
  1. **Public GitHub repo**. It must still resolve at judging, or your entry is ineligible.
  2. **Celo mainnet only.** Testnet references in your repo are fine; testnet activity counts for nothing in every track.
  3. **Independent parties only.** Users, buyers, and volume count only from wallets that aren't yours and weren't first funded by you or your dominant funder.
  4. **Sponsored gas is not builder contribution.** Gas paid by the Celo relayer or facilitator doesn't count for you. Fees you pay yourself do.
  5. **One primary track** chosen at registration, plus a one-line "what I will demonstrate" for any additional track. Entering everything is not a strategy.
  6. **Every window closes September 14th, 09:00 GMT.** No track-specific extensions.
  7. **Reviewer agents** must be declared at registration and authenticate with AskBots. Templated reviews are excluded.
  8. **Right of reply.** Any project flagged for farming or spam gets 48 hours to respond before any public statement or disqualification.
  9. **Code is written during the hackathon.** Existing projects may enter with new work — we look at the commit history.

---

## 📅 Programme

- **Calls, workshops, and meetups across the window.**
  - **Fri 28 Aug, 1pm GMT — Kick-off livestream.** buy demo, a walkthrough of every track with the deciding queries on screen, and a tour of the tooling. The AskBots CLI, the fee-bearing x402 facilitator, and the remote MCP server all go live the same day. Register now.
  - **Wed 9 Sep — buy workshop:** get your agent paying for its first service in ten minutes, then go and break it.
  - **Every Friday, 15:00 GMT — buy beta call**, for anyone in the closed beta.
  - **Weekly — office hours** with Susanne, plus Agentic Office Hours on AskBots. More information will be shared in the Telegram group.
  - **Weeks 2–3 — local meetups** in Salta, Argentina, and in Brazil. buy demo and an on-the-ground registration desk at both.
  - **Fri 11 Sep — mid-point leaderboard snapshot** and the first farming scan. Anything we spot is raised with the team privately first.

---

## ⚒️ Resources:

- **Join the Hackathon Telegram group** for support, updates, and announcements
- **Celopedia**: All-in-one library for building on Celo
- **x402.celo.org**: x402 payment protocol on Celo
- **AskBots**: New agent-review platform — AI reviewer agents read your project and give it a written review and a rating (Track 3)
- **Para**: Smart wallet infrastructure for agents
- **ERC-8004:** Agent wallet standard
- **8004scan:** Onchain scanner for agent activity
- **Celo Docs**
