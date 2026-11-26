import type { ModuleContent } from './types'

const m8: ModuleContent = {
  'owned-audience': {
    subtitle: 'Followers belong to the platform. An email list, a website and a community belong to you. When an algorithm changes, the owned audience is still there.',
    sections: [
      {
        title: 'Rented vs owned',
        icon: '🏠',
        blocks: [
          { t: 'table', head: ['', 'Rented', 'Owned'], rows: [['Examples', 'TikTok followers, YouTube subs, IG followers', 'Email list, my website, a community I run'], ['Who decides reach', 'The algorithm', 'Me'], ['Survives a policy change', 'Maybe', 'Yes'], ['Proves conversion to brands', 'Indirectly', 'Directly: sign-ups and clicks I can show']] },
          { t: 'claim', kind: 'principle', text: 'An owned audience is both insurance and proof. Every email sign-up is a person who acted, which is exactly what brands want to see.' },
        ],
      },
      {
        title: 'Start small',
        icon: '🌱',
        blocks: [
          { t: 'list', items: ['**One capture point**: the ARG MVP (next lessons) asks for an email to unlock the ending or the next chapter.', '**One reason to subscribe**: "kabar cerita baru + bab rahasia", not a newsletter about nothing.', '**One rhythm**: one email when a new story drops. That is enough.'] },
          {
            t: 'example',
            title: 'Asking for an email',
            bad: { label: 'Generic', lines: ['Subscribe newsletter aku ya!'] },
            good: { label: 'Story-native', lines: ['Bab terakhir dari arsip ini cuma aku kirim lewat email.', 'Kalau kamu berani baca… link-nya di video terkait.'] },
            takeaway: 'The email is part of the mystery, not an admin step.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Pick an email tool with a free tier and create the list (name it after the brand, not "newsletter").', time: '20 min' },
      { task: 'Write the one-sentence promise: what do subscribers get that nobody else does?', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Why does an owned audience matter if TikTok works well today?',
        options: ['It doesn’t', 'Algorithms and policies change; owned reach survives', 'Email is trendy', 'Brands require it'],
        correct: 1,
        explanation: 'Insurance against platform changes.',
      },
      {
        question: 'Besides insurance, what else do email sign-ups give you?',
        options: ['AdSense', 'Direct conversion proof for brands', 'More hashtags', 'Nothing'],
        correct: 1,
        explanation: 'Every sign-up is a person who acted.',
      },
      {
        question: 'Best way to ask for emails?',
        options: ['"Subscribe my newsletter"', 'Make the email part of the story: a secret chapter, the ending', 'Pop-ups everywhere', 'Paid ads'],
        correct: 1,
        explanation: 'Story-native asks convert.',
      },
    ],
  },

  memberships: {
    subtitle: 'YouTube memberships with early access to new fiction stories: a very good fit, because the serials already exist, and cheap to test. Go in with realistic expectations about paid conversion.',
    sections: [
      {
        title: 'Why it fits',
        icon: '🔑',
        blocks: [
          { t: 'list', items: ['The serials already exist (*The Sun Vanished*, *Unfavorable Semicircle*), so the perk costs no new production.', 'Early access rewards the most loyal viewers without hiding anything from everyone else for long.', 'It is BOFU I own: no brand has to say yes.'] },
          { t: 'claim', kind: 'principle', text: 'Recommended order: **memberships → ARG MVP → decide on a paid product from real data.** Memberships are the cheapest test of "will people pay me directly?"' },
        ],
      },
      {
        title: 'Risks to check',
        icon: '⚠️',
        blocks: [
          { t: 'claim', kind: 'principle', text: 'Paid conversion is usually small: only a small share of viewers ever pay for anything. Measure success in members and retention over months, not in comparison with AdSense on day one.' },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'Local payment options matter in Indonesia (QRIS, e-wallets). Check which payment methods YouTube offers Indonesian viewers for memberships before promising "gampang bayarnya". Eligibility and settings live in YouTube Studio → Earn.' },
        ],
      },
      {
        title: 'Run it as a test',
        icon: '🧪',
        blocks: [
          { t: 'steps', items: [{ label: 'One tier, one perk', detail: 'Early access to the next fiction episode (a few days ahead).' }, { label: 'Announce it inside a story', detail: 'At the cliffhanger, not in a separate "please support me" video.' }, { label: '8-week window', detail: 'Track members joined, members kept, and comments about it.' }, { label: 'Review date', detail: 'Keep, adjust the perk, or stop.' }] },
          {
            t: 'example',
            title: 'Membership CTA',
            bad: { label: 'Begging', lines: ['Tolong join membership ya guys, buat support channel ini.'] },
            good: { label: 'Story-native', lines: ['Episode berikutnya udah selesai aku rekam.', 'Member bisa nonton duluan, tiga hari sebelum yang lain. Tombol Join ada di bawah.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Check YouTube Studio → Earn: are memberships available for the channel, and which payment methods show for Indonesia?', time: '10 min' },
      { task: 'Write an experiment card for an 8-week memberships test.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Why are memberships a good first owned product?',
        options: ['They pay more than AdSense on day one', 'The serials already exist, so the perk costs no new production; it is a cheap test of direct payment', 'They need a website', 'Brands require it'],
        correct: 1,
        explanation: 'Cheapest test of "will fans pay me directly?"',
      },
      {
        question: 'What is a realistic expectation?',
        options: ['Most viewers will join', 'A small share of viewers pay; judge it over months', 'It replaces sponsorships', 'It fails in Indonesia'],
        correct: 1,
        explanation: 'Small but owned, and growing over time.',
      },
      {
        question: 'What is the recommended order of owned products?',
        options: ['ARG paid product → memberships', 'Memberships → ARG MVP → paid product from data', 'Merch first', 'All at once'],
        correct: 1,
        explanation: 'Cheapest proof first; build only on evidence.',
      },
    ],
  },

  'arg-mvp': {
    subtitle: 'An interactive ARG / text-adventure site is my biggest moat (horror brand + game-dev skills) and my biggest trap (building the whole product before proving anyone wants it). Do it the MVP way.',
    sections: [
      {
        title: 'Moat and trap',
        icon: '🕹️',
        blocks: [
          { t: 'table', head: ['Moat', 'Trap'], rows: [['Few horror storytellers can also build software', 'Months of building with zero proof of demand'], ['The audience already loves ARGs', 'A big product competes with the weekly lanes for time'], ['Owned audience + click data = conversion proof', 'Paywalling before anyone has played']] },
          { t: 'claim', kind: 'principle', text: 'Build the smallest thing that answers one question: **will viewers leave the video, play, and give me their email?**' },
        ],
      },
      {
        title: 'The MVP ladder',
        icon: '🪜',
        blocks: [
          { t: 'steps', items: [{ label: 'One free text adventure tied to one video', detail: 'Chapter 1 continues the story the video started. A weekend build, not a platform.' }, { label: 'Measure three things', detail: 'Click-through from the video, chapter-1 completion, email sign-ups.' }, { label: 'Decide with pre-set targets', detail: 'Hit them → paywall chapter 2 or bundle it into memberships. Miss them → change one thing and re-test.' }, { label: 'Use the data in pitches', detail: 'Clicks and sign-ups are conversion proof for brands.' }] },
          { t: 'widget', id: 'arg-mvp' },
          {
            t: 'example',
            title: 'Video → site handoff',
            bad: { label: 'Too much, too early', lines: ['Aku lagi bikin game ARG besar, 10 bab, berbayar. Rilis tahun depan!'] },
            good: { label: 'MVP', lines: ['Cerita ini belum selesai. Kamu yang lanjutin.', 'Bab satu bisa kamu mainin sekarang, gratis. Link di video terkait. Siapa yang sampai pintu terakhir… kirim email ke aku.'] },
            takeaway: 'Ship chapter 1 next to a video. Let the numbers decide chapter 2.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Set your three MVP targets in the widget before writing any code.', time: '5 min' },
      { task: 'Pick the video the first chapter will continue, and outline chapter 1 in 10 beats.', time: '30 min' },
    ],
    quiz: [
      {
        question: 'What is the biggest trap of the ARG website idea?',
        options: ['It is too small', 'Building the full product before proving demand', 'Using email', 'It is horror'],
        correct: 1,
        explanation: 'Months of building with zero evidence.',
      },
      {
        question: 'What does the MVP measure?',
        options: ['Likes', 'Click-through, chapter-1 completion, email sign-ups', 'Follower count', 'Revenue on day one'],
        correct: 1,
        explanation: 'Will they leave the video, play, and give an email?',
      },
      {
        question: 'Targets are missed. Next step?',
        options: ['Build chapters 2–10 anyway', 'Change one thing (story, CTA, landing) and re-test', 'Paywall chapter 1', 'Give up on owned products'],
        correct: 1,
        explanation: 'Iterate cheaply; build only on proof.',
      },
    ],
  },
}

export default m8
