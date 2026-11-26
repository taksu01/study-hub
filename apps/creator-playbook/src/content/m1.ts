import type { ModuleContent } from './types'

const m1: ModuleContent = {
  'three-stages': {
    subtitle: 'Every piece of content has one job: grab attention, build trust, or turn trust into an action. Knowing which job a video has tells you how to make it and how to judge it.',
    sections: [
      {
        title: 'Three jobs, three questions',
        icon: '🔻',
        blocks: [
          { t: 'p', text: '**TOFU** (top of funnel) wins attention from strangers. **MOFU** (middle) turns viewers into people who come back *for me*. **BOFU** (bottom) turns that trust into an action that pays: a click, an install, a membership.' },
          { t: 'widget', id: 'funnel-stages' },
          { t: 'claim', kind: 'principle', text: 'A video judged by the wrong stage’s metric looks like a failure. A TOFU Short with "only" ad pennies is not failing; a MOFU long-form with modest views but high returning viewers is not failing either.' },
        ],
      },
      {
        title: 'Why it matters for me',
        icon: '🎭',
        blocks: [
          { t: 'p', text: 'My brand promise is that the audience comes for **me**, not the format. That is a MOFU promise. TikTok gives me TOFU in abundance; the work is building bridges so reach turns into people who follow the host into a 15-minute rabbit hole.' },
          {
            t: 'example',
            title: 'Ted the Caver: one story, three stages',
            text: 'The multi-part TikTok series pulled strangers in (TOFU). Viewers who came back for every part were already in MOFU. A long-form full retelling on YouTube is MOFU at its best. A story-native sponsor inside that retelling is BOFU.',
            bad: { label: 'End of a TikTok part, no bridge', lines: ['…dan sejak hari itu, Ted nggak pernah balik lagi ke gua itu. Sekian.'] },
            good: { label: 'Same ending, with a bridge', lines: ['…dan sejak hari itu, Ted nggak pernah balik lagi ke gua itu.', 'Tapi catatan terakhirnya? Aku bacain semuanya di YouTube. Jangan nonton sendirian.'] },
            takeaway: 'The story is the same. The second version gives the viewer somewhere to go next.',
          },
        ],
      },
      {
        title: 'One line to remember',
        icon: '🔑',
        blocks: [
          { t: 'callout', tone: 'key', text: 'TOFU earns **attention**. MOFU earns **trust**. BOFU **spends** trust. Never spend trust you have not earned yet.' },
        ],
      },
    ],
    doNow: [
      { task: 'Label your last 6 uploads TOFU / MOFU / BOFU in your notes.', time: '5 min' },
      { task: 'For every TOFU one, write where it *should* have sent the viewer (which long-form).', time: '5 min' },
    ],
    quiz: [
      {
        question: 'A "JANGAN ___" Short gets big views but almost no ad revenue. What does the funnel say?',
        options: ['It failed: the money is too low', 'It is TOFU, so judge it by reach and what it feeds into MOFU', 'Convert it to BOFU', 'Delete it'],
        correct: 1,
        explanation: 'TOFU is judged by attention and by the bridge it builds. Ad pennies are expected.',
      },
      {
        question: 'Viewers come back for every part of a TikTok series. Which stage are those returning viewers in?',
        options: ['TOFU', 'MOFU', 'BOFU', 'None'],
        correct: 1,
        explanation: 'Coming back for the host and the story is trust, which is MOFU. Serialization is the bridge.',
      },
      {
        question: 'What does "never spend trust you have not earned" mean in practice?',
        options: ['Never take sponsors', 'Put conversion asks inside content that has already built trust (long-form, series), not in a stranger’s first Short', 'Only post BOFU on Fridays', 'Avoid CTAs'],
        correct: 1,
        explanation: 'A hard sell in a cold TOFU Short spends trust nobody has given you yet. BOFU asks belong where trust lives.',
      },
    ],
  },

  'brand-funnel': {
    subtitle: 'Brands run their own funnel: awareness, consideration, conversion. If you know which one a campaign is for, you know what they are buying and how they will judge you.',
    sections: [
      {
        title: 'The brand’s funnel',
        icon: '🏢',
        blocks: [
          { t: 'p', text: 'A brand pays creators to move people through **its** funnel. A launch wants awareness. A product people don’t understand yet needs consideration. An app with a clear offer wants conversion. Each one buys something different from me.' },
          { t: 'widget', id: 'brand-lens' },
          { t: 'claim', kind: 'principle', text: 'Brands pay creators for things ads struggle to buy: trust transfer (the audience believes the host), a precise niche audience, and content people actually choose to watch.' },
        ],
      },
      {
        title: 'Why it matters for me',
        icon: '🎯',
        blocks: [
          { t: 'p', text: 'My sponsor fit list spans all three stages: energy drinks and food delivery often want awareness; audiobooks, audio gear and smart-home often want consideration; VPNs, apps and gaming top-ups often want conversion. The pitch should match the stage, not my favorite stat.' },
          {
            t: 'example',
            title: 'Pitch opening: matched vs unmatched',
            text: 'A VPN app running a conversion campaign.',
            bad: { label: 'Leads with reach (awareness pitch)', lines: ['Halo kak, aku punya ~800 ribu followers di TikTok, tertarik kerja sama?'] },
            good: { label: 'Leads with the integration + proof (conversion pitch)', lines: ['Aku punya ide: di cerita ARG minggu depan, karakternya dilacak lewat jaringan publik, dan VPN kalian jadi alat yang nyelametin dia.', 'Link + kode di komen yang di-pin, dan aku kirim laporan klik setelah 7 hari.'] },
            takeaway: 'Same creator, same brand. The second pitch speaks the brand’s funnel language.',
          },
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'Sponsor categories I pitch: tech/apps, smart-home, audiobooks/entertainment, food delivery, audio gear, gaming, VPN, productivity, energy drinks. Never: gambling, vape, shady products, unofficial apps. Never pitched on LinkedIn.' },
        ],
      },
      {
        title: 'Read the brief',
        icon: '🔎',
        blocks: [
          { t: 'list', items: ['"Launch", "brand love", "reach" → **awareness**: price on views/CPM, offer the Short + long-form bundle.', '"Explain", "showcase", "review" → **consideration**: sell the story integration and watch time.', '"Installs", "sign-ups", "code", "CPA" → **conversion**: sell proof and tracking, ask for a base fee.'] },
        ],
      },
    ],
    doNow: [
      { task: 'For your next 5 pitches, write the brand’s likely goal (awareness / consideration / conversion) before writing the email.', time: '10 min' },
      { task: 'Rewrite your standard pitch opener into three versions, one per goal.', time: '15 min' },
    ],
    quiz: [
      {
        question: 'A brief says: "Target: 5,000 app installs, tracked by code." Which stage, and what do you lead with?',
        options: ['Awareness: lead with follower count', 'Consideration: lead with watch time', 'Conversion: lead with the integration idea + tracking/proof', 'None: decline'],
        correct: 2,
        explanation: 'Installs + codes = conversion. They judge you on actions, so lead with how you will drive and prove them.',
      },
      {
        question: 'Why do brands pay creators instead of only buying ads?',
        options: ['Creators are cheaper per view', 'Trust transfer, a precise niche audience, and content people choose to watch', 'Ads are banned', 'Creators guarantee sales'],
        correct: 1,
        explanation: 'The audience trusts the host and chose to watch. Ads struggle to buy that.',
      },
      {
        question: 'An energy drink launch wants "maximum buzz". What is the best package?',
        options: ['One pinned affiliate link', 'A Short + long-form bundle priced on reach', 'A membership tier', 'An ARG website'],
        correct: 1,
        explanation: 'Launch + buzz = awareness. Reach-heavy packages fit.',
      },
    ],
  },

  'map-my-content': {
    subtitle: 'Put every content type I make into its stage. The gaps are the strategy.',
    sections: [
      {
        title: 'The exercise',
        icon: '🧩',
        blocks: [
          { t: 'p', text: 'Ten content types I make now, plus two I have planned. Drag (or tap) each into a stage, then check the map. Some items honestly fit two stages; the check shows which ones.' },
          { t: 'widget', id: 'funnel-mapper' },
        ],
      },
      {
        title: 'What the map usually shows',
        icon: '🕳️',
        blocks: [
          { t: 'list', items: ['**TOFU is crowded.** TikTok is my growth engine, so that is expected.', '**MOFU is where the money engine lives**: long-form retellings, series, the recurring cast, IG "me", comments.', '**Live BOFU is all brand-dependent.** Sponsors and affiliate need someone else to say yes. Memberships and the ARG site are the owned lanes, still planned (Module 8).'] },
          {
            t: 'example',
            title: 'The clip that went nowhere',
            text: 'Clips cut straight from long videos and reposted to TikTok without native restructuring underperformed. They tried to be TOFU but kept the pacing of MOFU: slow open, context the stranger doesn’t have.',
            bad: { label: 'Cut-down clip', lines: ['[menit 7:42 dari video panjang] …jadi seperti yang aku bilang tadi, akun ini…'] },
            good: { label: 'Native TOFU rebuild', lines: ['Akun ini cuma posting satu kalimat tiap malam.', 'Malam ketujuh… kalimatnya berubah. Full ceritanya di YouTube.'] },
            takeaway: 'Moving content between stages means rebuilding the opening, not just cropping.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Complete the Funnel Mapper and screenshot the result.', time: '8 min' },
      { task: 'Pick the weakest stage it shows and write one content idea that fills it this week.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Why can Shorts with the recurring cast (Rendi, Agus, Jessica, Sinta) count as MOFU too?',
        options: ['They are longer', 'Familiar characters make people watch for the cast, which builds return visits', 'They have sponsors', 'They are on YouTube'],
        correct: 1,
        explanation: 'They are distributed like TOFU, but a recurring cast builds familiarity: the start of trust.',
      },
      {
        question: 'Every live BOFU item depends on a brand. What is the risk?',
        options: ['None', 'Income stops when brands pause budgets; there is no owned conversion lane', 'Too much revenue', 'Shorts lose reach'],
        correct: 1,
        explanation: 'Owned BOFU (memberships, ARG site) keeps conversion alive even when no brand is buying.',
      },
      {
        question: 'Why did cut-down long-form clips underperform on TikTok?',
        options: ['TikTok penalizes YouTube content', 'They kept MOFU pacing (slow open, missing context) in a TOFU slot', 'They were too short', 'Wrong hashtags'],
        correct: 1,
        explanation: 'A stranger needs a cold open and instant stakes. A clip from minute 7 assumes context they don’t have.',
      },
    ],
  },

  'weekly-mix': {
    subtitle: 'My real weekly output is 6 TikTok + 1 YouTube + 5 IG, with a minimum of 3 TikTok + 1 YouTube. Here is how that splits across the funnel, and why BOFU is a layer, not a post.',
    sections: [
      {
        title: 'The targets',
        icon: '📅',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'Normal week: **6 TikTok + 1 YouTube long-form + 5 Instagram.** Minimum week: **3 TikTok + 1 YouTube.**' },
          { t: 'widget', id: 'mix-balancer' },
        ],
      },
      {
        title: 'Reading the balance',
        icon: '⚖️',
        blocks: [
          { t: 'list', items: ['**≥3 Shorts point at every long-form.** That is the bridge count that matters.', '**MOFU is 1–2 pieces a week**, and that is enough, because it is the deep one.', '**BOFU rides on MOFU**: a sponsor integration inside the long-form, a pinned link, a membership mention. It is not a separate post type.', '**IG "me" content is MOFU**: one per week starts the shift from repurpose to personal.'] },
          { t: 'claim', kind: 'principle', text: 'A ratio is a planning rule, not a law. The test of a good week is not the ratio; it is whether every TOFU piece has somewhere to send people.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'One long-form, six bridges',
            text: 'Friday’s long-form is an ARG retelling. Six TikToks that week each tease one unsettling detail from it.',
            bad: { label: 'Six unrelated Shorts', lines: ['Senin: hantu di lift. Selasa: meme. Rabu: Jangan Hitung Lantai. (nggak ada yang nyambung ke video YouTube-nya)'] },
            good: { label: 'Six bridges', lines: ['Senin: "Akun ini cuma posting satu kalimat tiap malam…"', 'Rabu: "Kalimat ketujuh-nya bikin orang berhenti tidur."', 'Jumat: "Full ceritanya udah tayang di YouTube. Link di bio."'] },
            takeaway: 'Same output, very different funnel. The second week converts reach into long-form views.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Plan next week in the balancer: which day the long-form drops, and which Shorts tease it.', time: '10 min' },
      { task: 'Write the CTA line for each of those Shorts now, not on posting day.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'It is a minimum week (3 TikTok + 1 YouTube). What matters most?',
        options: ['Adding IG posts', 'All 3 Shorts point at the one long-form', 'Skipping the long-form', 'Posting all on one day'],
        correct: 1,
        explanation: 'With fewer pieces, every Short should feed the money engine.',
      },
      {
        question: 'Why is BOFU described as "a layer, not a post"?',
        options: ['BOFU posts are banned', 'Conversion asks ride inside trusted content (integrations, pinned links), not as standalone ad posts', 'It is only on Instagram', 'It is optional'],
        correct: 1,
        explanation: 'A standalone ad post spends trust in a cold context. Layered asks sit where trust already is.',
      },
      {
        question: 'Which IG post counts as MOFU?',
        options: ['A cropped TikTok repost', 'A "me" post from the set or process', 'A trending audio meme', 'A sponsor-only story'],
        correct: 1,
        explanation: 'People who follow the person stay when formats change. That is trust.',
      },
    ],
  },

  converters: {
    subtitle: 'Views pay AdSense. Proven conversion is what makes brands rebook and pay performance deals. Here is how to turn viewers into people who act, and how to prove it.',
    sections: [
      {
        title: 'Why this is the new priority',
        icon: '🎯',
        blocks: [
          { t: 'p', text: 'Mid-tier creators lose flat-fee deals to bigger names. They can still win **performance deals** if they can show that their audience acts. Conversion data is the asset a follower count can’t fake.' },
          { t: 'claim', kind: 'principle', text: 'Track **conversions and closed deals per month**, not pitches sent or views. Those are inputs; conversions and deals are the output brands pay for.' },
        ],
      },
      {
        title: 'Where conversions leak',
        icon: '🚰',
        blocks: [
          { t: 'widget', id: 'conversion-leak' },
          {
            t: 'example',
            title: 'The campaign that tracked zero',
            text: 'An affiliate campaign I ran showed **zero sign-ups**, including my own test sign-up. Real people may have converted; the tracking didn’t record it, so on paper the campaign failed.',
            takeaway: 'Before going live: click your own link from a phone, complete the action, and confirm it shows up in the brand’s dashboard. No dashboard access → ask for a base fee.',
          },
        ],
      },
      {
        title: 'CTAs that convert',
        icon: '🗣️',
        blocks: [
          { t: 'list', items: ['**One ask per video.** Follow, watch the long-form, use the code: pick one.', '**Place it after a payoff or at a peak**, not after the outro when half the audience is gone.', '**Make it story-native**: the product or the long-form is part of the mystery, not an interruption.', '**Be specific**: where, what, and why now.'] },
          {
            t: 'example',
            title: 'Rewriting the CTA',
            bad: { label: 'Generic', lines: ['Jangan lupa like, comment, share, dan follow ya guys!'] },
            good: { label: 'Specific + story-native', lines: ['Kalimat terakhir yang dia tulis… aku taruh di video YouTube. Linknya ada di video terkait, di bawah nama aku.'] },
            takeaway: 'One ask, tied to an open loop, pointing to a real place.',
          },
        ],
      },
      {
        title: 'Link placement (dated)',
        icon: '📡',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Links typed into **YouTube Shorts descriptions and Shorts comments are not clickable** (to reduce spam). Long-form descriptions and comments still allow clickable links.', sources: [{ label: 'YouTube Help: updates to links', url: 'https://support.google.com/youtube/answer/13748639' }] },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'A Short can link to **one related video from the same channel** (long-form, live or another Short). The clickable link appears on the Short below the channel name. Set it in YouTube Studio → the Short’s details.', sources: [{ label: 'YouTube Help: add a related video to Shorts', url: 'https://support.google.com/youtube/answer/14075157' }] },
          { t: 'table', head: ['Where', 'Best link spot'], rows: [['YouTube long-form', 'First lines of the description + pinned comment'], ['YouTube Shorts', 'Related-video link → the matching long-form; spoken CTA'], ['TikTok', 'Spoken + on-screen CTA; bio link; "full story on YouTube"'], ['Instagram', 'Bio link / stories link; spoken CTA in the Reel']] },
        ],
      },
      {
        title: 'Build the conversion case study',
        icon: '📁',
        blocks: [
          { t: 'steps', items: [{ label: 'Before posting', detail: 'Get a unique link or code, test it yourself, screenshot the working test.' }, { label: 'After 7 days', detail: 'Screenshot clicks, code uses or installs (from the brand or your link tool).' }, { label: 'One slide', detail: 'Video, integration style, clicks, conversions, what you’d do differently. No private fees.' }, { label: 'Use it', detail: 'Attach it to the next pitch in the same category.' }] },
        ],
      },
    ],
    doNow: [
      { task: 'Set the related-video link on your last 5 Shorts to their matching long-form.', time: '10 min' },
      { task: 'Rewrite the CTA in your next script as one specific, story-native ask.', time: '5 min' },
      { task: 'Next sponsored or affiliate post: test the link from your phone and screenshot it before going live.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'An affiliate dashboard shows zero sign-ups, even your own test. What is the most likely problem?',
        options: ['The audience does not trust you', 'Tracking is broken, so real conversions aren’t being recorded', 'The video was too short', 'Wrong posting time'],
        correct: 1,
        explanation: 'If your own test isn’t recorded, the tracking is the problem. Test before going live, and ask for a base fee.',
      },
      {
        question: 'Where should a Short point viewers on YouTube, given current link rules?',
        options: ['A link typed in the Short’s description', 'The related-video link to the matching long-form', 'A link in a Shorts comment', 'Nowhere'],
        correct: 1,
        explanation: 'Shorts description/comment links aren’t clickable. The related-video link is the built-in bridge.',
      },
      {
        question: 'Which metric should you track monthly to prove you are a converter?',
        options: ['Pitches sent', 'Total views', 'Conversions and closed deals', 'Hashtags used'],
        correct: 2,
        explanation: 'Pitches and views are inputs. Conversions and closed deals are what brands pay for.',
      },
      {
        question: 'Which CTA is strongest?',
        options: ['"Like, comment, share, follow!"', '"Check the link in bio if you want."', 'A single ask tied to the story’s open loop, pointing to a specific place', 'Three different links at the end'],
        correct: 2,
        explanation: 'One specific, story-native ask converts. Several generic asks dilute each other.',
      },
    ],
  },
}

export default m1
