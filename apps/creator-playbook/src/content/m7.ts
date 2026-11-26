import type { ModuleContent } from './types'

const m7: ModuleContent = {
  'revenue-stack': {
    subtitle: 'Money comes from several layers, and they behave very differently. Know which layer each piece of content feeds, and never judge one layer by another layer’s numbers.',
    sections: [
      {
        title: 'The stack',
        icon: '🧱',
        blocks: [
          {
            t: 'table',
            head: ['Layer', 'Fed by', 'Depends on', 'Status for me'],
            rows: [
              ['AdSense: Shorts', 'Shorts views (Creator Pool share)', 'Platform', 'Live: tiny per view'],
              ['AdSense: long-form', 'Long-form watch time, mid-rolls', 'Platform', 'Live: the money engine'],
              ['Sponsorships', 'Trust + audience fit + proof', 'Brands', 'Live'],
              ['Affiliate', 'Conversions through tracked links', 'Brands + tracking', 'Live, with risk'],
              ['Facebook monetization', 'Reposted content', 'Platform eligibility', 'Optional'],
              ['Memberships', 'Fans paying for early access', 'Me', 'Planned'],
              ['Owned products (ARG site)', 'Owned audience', 'Me', 'Planned (MVP first)'],
              ['Licensing', 'Stories / clips others want to use', 'Rights I own', 'Later, for original fiction'],
            ],
          },
          { t: 'claim', kind: 'principle', text: 'Shorts are reach, long-form is money. Shorts bring most of the views and almost none of the ad money; long-form earns far more per view. That is a design fact, not a problem to fix.' },
        ],
      },
      {
        title: 'See your own engines',
        icon: '⚙️',
        blocks: [
          { t: 'widget', id: 'two-engine' },
          { t: 'callout', tone: 'key', title: 'Privacy', text: 'The calculator starts with neutral placeholder numbers. Your real numbers stay in this browser and are never shown in the hub or stored in the repo.' },
          {
            t: 'example',
            title: 'Where the money engine is',
            text: 'ARG and serialized retellings earn most of my long-form revenue; original fiction long-form barely earned. Inside the money engine, topic choice decides most of the money.',
            takeaway: 'Feed the money engine with retellings. Grow fiction in Shorts until it has its own demand.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Put last month’s real numbers into the Two-Engine Calculator (private, local only).', time: '10 min' },
      { task: 'Write which layer you will add next, and the one action that starts it.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Shorts bring most views but little ad money. What do you do?',
        options: ['Stop Shorts', 'Nothing is broken: judge Shorts by what they feed into long-form', 'Add more ads to Shorts', 'Switch to Facebook'],
        correct: 1,
        explanation: 'Two engines, two jobs.',
      },
      {
        question: 'Which layers don’t depend on a brand or platform saying yes?',
        options: ['AdSense', 'Affiliate', 'Memberships and owned products', 'Sponsorships'],
        correct: 2,
        explanation: 'Owned layers are the long-term safety net (Module 8).',
      },
      {
        question: 'Inside long-form, what drives most of the money?',
        options: ['Original fiction', 'ARG / serialized retellings', 'Ghost-hunting clips', 'Reaction videos'],
        correct: 1,
        explanation: 'My data: retellings earn most of long-form revenue.',
      },
    ],
  },

  'views-vs-conversion': {
    subtitle: 'Views get you a first deal. Conversions get you rebooked. Mid-tier creators lose flat fees to bigger names, but can win performance deals with proof.',
    sections: [
      {
        title: 'Two kinds of deal',
        icon: '⚖️',
        blocks: [
          { t: 'table', head: ['', 'Flat-fee deal', 'Performance deal'], rows: [['Paid for', 'Deliverables (a video, a mention)', 'Results (clicks, installs, sign-ups), often with a base'], ['Brand’s risk', 'High: pays before knowing results', 'Low: pays for what works'], ['Who wins it', 'Big reach, strong brand', 'Anyone with proven conversion'], ['What gets you rebooked', 'Good content + good results', 'Results, clearly reported']] },
          { t: 'claim', kind: 'principle', text: 'A brand rebooks when the last campaign made sense in *their* spreadsheet. Your job is to make that spreadsheet easy: links that track, results reported without being asked.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'Turning one campaign into a rebooking',
            text: 'An affiliate campaign once tracked zero sign-ups, even my own test, so on paper it failed whether people converted or not. The lesson isn’t "avoid affiliate"; it is "own the measurement".',
            bad: { label: 'After the campaign', lines: ['(nggak kirim apa-apa, nunggu brand ngehubungin lagi)'] },
            good: { label: 'After the campaign', lines: ['Halo kak, ini laporan 7 hari: klik, penggunaan kode, dan komentar yang nyebut produk. Insight: penonton paling banyak klik saat produk muncul di dalam cerita.', 'Untuk bulan depan aku punya ide lanjutan di seri berikutnya.'] },
            takeaway: 'A report nobody asked for is the cheapest rebooking tool there is.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Make a one-page "conversion report" template: video, integration style, clicks, conversions, learnings.', time: '20 min' },
      { task: 'Send a report for your most recent deal, even if it is late.', time: '15 min' },
    ],
    quiz: [
      {
        question: 'Why can a mid-tier creator beat a bigger one for a performance deal?',
        options: ['Lower prices', 'Proven conversion data lowers the brand’s risk', 'More hashtags', 'They can’t'],
        correct: 1,
        explanation: 'Performance deals reward proof, not size.',
      },
      {
        question: 'What is the cheapest rebooking tool?',
        options: ['A discount', 'An unrequested results report + a follow-up idea', 'A bigger media kit', 'More followers'],
        correct: 1,
        explanation: 'Make the brand’s spreadsheet easy.',
      },
      {
        question: 'What was the lesson of the zero-tracked affiliate campaign?',
        options: ['Avoid affiliate forever', 'Own the measurement: test tracking and report results yourself', 'Lower your fee', 'Post more'],
        correct: 1,
        explanation: 'If you don’t control measurement, you can’t prove anything.',
      },
    ],
  },

  'sponsorship-system': {
    subtitle: 'Sponsorship isn’t luck. It is a pipeline: a fit list, a steady number of pitches, tracked replies and closes, and kill rules that tell you what to fix.',
    sections: [
      {
        title: 'The fit list',
        icon: '✅',
        blocks: [
          { t: 'table', head: ['Pitch', 'Never'], rows: [['Tech & apps · smart-home · audiobooks/entertainment · food delivery · audio gear · gaming · VPN · productivity · energy drinks', 'Gambling · vape · shady products · unofficial apps']] },
          { t: 'claim', kind: 'principle', text: 'A "never" brand costs more than it pays: audience trust and future sponsor appeal. The never-list isn’t negotiable per deal.' },
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'Pipeline target: pitch ~5 brands per week. Never pitch on LinkedIn: email or Instagram DM to the right partnership contact.' },
        ],
      },
      {
        title: 'Pitch funnel math',
        icon: '📨',
        blocks: [
          { t: 'widget', id: 'pitch-funnel' },
          { t: 'list', items: ['Track every pitch in one sheet: brand, contact, date, goal (awareness / consideration / conversion), status, next follow-up.', 'Follow up once after ~5–7 days, once more after ~2 weeks, then archive.', 'Measure closed deals and conversions per month, not pitches sent.'] },
        ],
      },
      {
        title: 'Finding the right person',
        icon: '🔎',
        blocks: [
          {
            t: 'example',
            title: 'Routing a DM to the right contact',
            bad: { label: 'Generic DM to the brand account', lines: ['Halo min, mau endorse dong.'] },
            good: { label: 'Routing DM', lines: ['Halo! Aku Taksu, storyteller misteri & horor (YouTube/TikTok). Aku punya ide integrasi untuk produk kalian di seri cerita berikutnya.', 'Boleh minta kontak email tim partnership / marketing yang pegang kerja sama kreator?'] },
            takeaway: 'The brand account is a router. Ask to be routed, briefly and professionally.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Set up (or clean up) the pitch tracker sheet with the columns above.', time: '15 min' },
      { task: 'Pitch 5 fit-list brands this week, each with a goal written next to it.', time: '60 min' },
    ],
    quiz: [
      {
        question: 'A vape brand offers a large fee. What does the system say?',
        options: ['Take it once', 'Decline: never-list, not negotiable per deal', 'Negotiate higher', 'Post it only on Facebook'],
        correct: 1,
        explanation: 'The never-list protects trust and future sponsor appeal.',
      },
      {
        question: 'After 4 weeks: lots of replies, zero closes. What do you fix?',
        options: ['Subject line', 'Targeting', 'The offer and pricing', 'Posting time'],
        correct: 2,
        explanation: 'Replies mean the door opens. The offer is what doesn’t land.',
      },
      {
        question: 'Where should you NOT pitch?',
        options: ['Email', 'Instagram DM to route to partnerships', 'LinkedIn', 'Through an agency'],
        correct: 2,
        explanation: 'My rule: never pitch on LinkedIn.',
      },
    ],
  },

  pitching: {
    subtitle: 'Lead with the integration idea, not the rate card. Back it with a media kit that has dated numbers and conversion proof. Price with a model you can explain.',
    sections: [
      {
        title: 'The pitch email',
        icon: '✉️',
        blocks: [
          { t: 'steps', items: [{ label: 'Subject: the idea', detail: 'e.g. "Ide integrasi: [produk] di seri misteri [judul]"' }, { label: 'Line 1: who I am, in one sentence', detail: 'Storyteller misteri & horor, YouTube + TikTok, audiens 18–35.' }, { label: 'Lines 2–4: the integration idea', detail: 'How the product lives inside the story.' }, { label: 'Proof', detail: 'One relevant result or case study; dated stats from the media kit.' }, { label: 'One clear next step', detail: '"Boleh aku kirim konsep 1 halaman + media kit?"' }] },
          {
            t: 'example',
            title: 'Pitch body (audiobook app)',
            bad: { label: 'Rate-card first', lines: ['Halo kak, rate card aku terlampir ya. Ditunggu kabarnya.'] },
            good: { label: 'Idea first', lines: ['Di seri ARG berikutnya, karakter utamanya nemu rekaman suara misterius. Aku mau pakai app kalian sebagai tempat dia "mendengarkan" arsip ceritanya, jadi produknya muncul di dalam cerita, bukan di jeda iklan.', 'Kalau cocok, aku kirim konsep 1 halaman + media kit.'] },
          },
        ],
      },
      {
        title: 'Media kit',
        icon: '🗂️',
        blocks: [
          { t: 'list', items: ['Brand line + one photo on set (beanie, gold glasses, red light).', 'Platforms with **dated** follower counts (pull them from the profile data on the home page).', 'Audience: Indonesian, 18–35, mostly male, night viewers, horror/mystery fans.', 'Best formats: story integration in long-form, Short + long-form bundle.', 'Past integrations + one conversion case study.', 'Contact. Rates go in a separate document sent privately, never in a public kit.'] },
        ],
      },
      {
        title: 'Rate card logic',
        icon: '🧮',
        blocks: [
          { t: 'table', head: ['Model', 'How it works', 'Use when'], rows: [['CPM-based', 'Expected views ÷ 1,000 × an agreed CPM', 'Awareness campaigns; brands that think in reach'], ['Flat', 'A fixed fee per deliverable package', 'Clear deliverables; you know your typical results'], ['Hybrid', 'Base fee + performance bonus (per click/install/code)', 'Conversion campaigns: protects you if tracking fails']] },
          { t: 'claim', kind: 'principle', text: 'Price the extras separately: usage rights, exclusivity, extra platforms, rush timelines. They cost you options, so they are billable.' },
        ],
      },
      {
        title: 'Integration styles',
        icon: '🎭',
        blocks: [
          { t: 'table', head: ['Style', 'Strength'], rows: [['Product as a story device', 'Best: watched, remembered, keeps retention'], ['Product on camera with me, in the red room', 'Strong: it borrows the host’s trust'], ['Separate ad read', 'Weakest: a retention cliff, and easy to skip']] },
        ],
      },
    ],
    doNow: [
      { task: 'Rewrite your pitch template: subject = idea, body = integration first.', time: '20 min' },
      { task: 'Update the media kit with dated stats and one case study.', time: '30 min' },
    ],
    quiz: [
      {
        question: 'What leads a strong pitch?',
        options: ['The rate card', 'The integration idea', 'Follower count', 'A discount'],
        correct: 1,
        explanation: 'Ideas get replies; rate cards get filed.',
      },
      {
        question: 'Which pricing model protects you if tracking fails on a conversion campaign?',
        options: ['Pure performance', 'Hybrid: base fee + bonus', 'Free', 'CPM only'],
        correct: 1,
        explanation: 'The base fee pays for the work regardless of tracking.',
      },
      {
        question: 'Where do your rates go?',
        options: ['In the public media kit', 'In a separate private document', 'On Instagram', 'Nowhere'],
        correct: 1,
        explanation: 'Rates are private and negotiated per deal.',
      },
      {
        question: 'Which integration style keeps retention best?',
        options: ['Separate ad read', 'Product as a story device', 'Logo in the corner', 'A pinned comment only'],
        correct: 1,
        explanation: 'If it is part of the story, nobody skips it.',
      },
    ],
  },

  'deal-scope': {
    subtitle: 'Most bad deals look fine in the first email. The problems hide in scope: how many videos, which platforms, how long they can use it, and when you get paid.',
    sections: [
      {
        title: 'Scope before yes',
        icon: '📝',
        blocks: [{ t: 'widget', id: 'deal-scope' }],
      },
      {
        title: 'Negotiation basics',
        icon: '🤝',
        blocks: [
          { t: 'list', items: ['**Trade, don’t discount.** Lower budget? Fewer deliverables, no exclusivity, shorter usage.', '**Anchor on value**: audience fit, integration quality, past results.', '**Everything in writing**: an email summary counts if there is no contract.', '**Silence is fine.** "Aku cek dulu ya, aku kabari besok" beats a rushed yes.'] },
          {
            t: 'example',
            title: 'Answering a lowball',
            bad: { label: 'Discount', lines: ['Oke kak, aku turunin aja harganya.'] },
            good: { label: 'Trade', lines: ['Bisa kak, untuk budget itu aku sesuaikan: 1 integrasi di video YouTube tanpa eksklusivitas, dan tanpa hak pakai untuk iklan berbayar.', 'Kalau mau paket penuh (plus TikTok + usage rights 3 bulan), angkanya yang di proposal awal.'] },
            takeaway: 'The price stays honest; the package changes.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Run your most recent (or next) deal through the scope checklist and list what was missing.', time: '10 min' },
      { task: 'Write your "trade, don’t discount" reply as a saved template.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'A brand wants to run your video as a paid ad for 6 months at no extra cost. What is that?',
        options: ['Normal', 'Usage / paid-ads rights: billable separately', 'Exclusivity', 'A bonus for you'],
        correct: 1,
        explanation: 'Usage rights are a separate deliverable with a separate price.',
      },
      {
        question: 'The brand’s budget is lower than your price. Best response?',
        options: ['Discount the same package', 'Trade: reduce the package to fit the budget', 'Ghost them', 'Accept and do more'],
        correct: 1,
        explanation: 'Keep the price honest; change the scope.',
      },
      {
        question: 'Why does the attribution window matter?',
        options: ['It doesn’t', 'In performance deals it decides which conversions count toward your pay', 'For hashtags', 'For thumbnails'],
        correct: 1,
        explanation: 'Seven days vs thirty days can change everything.',
      },
    ],
  },

  'affiliate-risk': {
    subtitle: 'An affiliate link is only as good as its tracking. When tracking breaks, real conversions vanish from the report, and from your pay.',
    sections: [
      {
        title: 'Why tracking fails',
        icon: '🧩',
        blocks: [
          { t: 'list', items: ['Link shorteners or edits that drop the tracking parameters.', 'In-app browsers (TikTok/IG) that lose the session before the purchase or install.', 'App installs that pass through an app store, where the referral is lost.', 'Viewers who type the brand name instead of clicking, or forget the code.', 'Short attribution windows that end before people act.'] },
          { t: 'claim', kind: 'principle', text: 'You can’t control the brand’s tracking, but you can test it, document it, and price for the risk.' },
        ],
      },
      {
        title: 'Protect yourself',
        icon: '🛡️',
        blocks: [
          { t: 'steps', items: [{ label: 'Test your own link', detail: 'From your phone, inside the TikTok/IG in-app browser too. Complete the action.' }, { label: 'Check it shows up', detail: 'Ask the brand to confirm your test in their dashboard within 24 hours.' }, { label: 'Use link + code', detail: 'A code catches people the link misses.' }, { label: 'Screenshot everything', detail: 'Working test, post date, visible link.' }, { label: 'Ask for a base fee', detail: 'Never 100% performance without proof the tracking works.' }] },
          {
            t: 'example',
            title: 'The zero-sign-up campaign',
            text: 'An affiliate campaign tracked zero sign-ups, including my own test. Without a base fee and without a pre-launch test, the work was paid as if it had done nothing.',
            bad: { label: 'Before', lines: ['Link udah dari brand, langsung posting aja.'] },
            good: { label: 'After', lines: ['Tes link dari HP → tunggu konfirmasi dashboard → pakai link + kode → minta base fee → baru posting.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Add "test link + confirm in dashboard" to your pre-publish checklist (it is already in the Field Guide).', time: '1 min' },
      { task: 'For any live affiliate link: test it today from inside the TikTok app browser.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'What should happen before an affiliate post goes live?',
        options: ['Nothing', 'Test the link yourself and get the brand to confirm it in their dashboard', 'Shorten the link', 'Remove the code'],
        correct: 1,
        explanation: 'Proof the tracking works, before your audience spends attention on it.',
      },
      {
        question: 'Why use both a link and a code?',
        options: ['It looks professional', 'A code catches conversions the link misses (in-app browsers, typed URLs)', 'Brands require two', 'For SEO'],
        correct: 1,
        explanation: 'Two paths, more of the real conversions recorded.',
      },
      {
        question: 'A brand offers 100% performance pay with no dashboard access. Response?',
        options: ['Accept', 'Ask for a base fee and access to tracking', 'Raise followers first', 'Post without a link'],
        correct: 1,
        explanation: 'No visibility + no base = all the risk is yours.',
      },
    ],
  },
}

export default m7
