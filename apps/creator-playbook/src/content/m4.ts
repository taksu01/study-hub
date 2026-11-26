import type { ModuleContent } from './types'

const AB: { label: string; url: string } = { label: 'YouTube Help: A/B test titles & thumbnails', url: 'https://support.google.com/youtube/answer/16391400' }

const m4: ModuleContent = {
  'title-formulas': {
    subtitle: 'A curiosity gap is a question the viewer needs answered. Clickbait is a promise the video doesn’t keep. The difference is whether the first 30 seconds pay off the title.',
    sections: [
      {
        title: 'Gap, not bait',
        icon: '🕳️',
        blocks: [
          { t: 'claim', kind: 'principle', text: 'A title should open a loop that the video closes. If the viewer feels tricked, satisfaction drops, and satisfaction is what keeps a video recommended.' },
          {
            t: 'table',
            head: ['Formula', 'Example (Bahasa Indonesia)'],
            rows: [
              ['Specific strange detail', 'Akun yang Cuma Posting Satu Kalimat Tiap Malam'],
              ['Rule / prohibition', 'Jangan Turun ke Lubang Ini'],
              ['"Could this be real?"', 'Taman Nasional Ini Tidak Ada… Kan?'],
              ['Case + the unanswered part', 'Ted the Caver: Lorong yang Tidak Ada di Peta'],
              ['Why-question', 'Kenapa Semua Orang Berhenti Main Game Ini?'],
            ],
          },
          { t: 'claim', kind: 'principle', text: 'Keep the key words in the first ~60 characters: phones cut long titles. Name the case if people search for it.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'Titling an ARG retelling',
            bad: { label: 'Bait / vague', lines: ['VIDEO PALING SERAM YANG PERNAH AKU BUAT!!! (BENERAN TERJADI)', 'Misteri ARG Part 1'] },
            good: { label: 'Honest gap', lines: ['Akun Ini Posting Satu Kalimat Tiap Malam. Lalu Berhenti.', 'Thread Paling Aneh di Internet | Archesechus'] },
            takeaway: 'Specific beats loud. "BENERAN TERJADI" on fiction is a lie, and it costs trust.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write 5 titles for your next long-form, one per formula. Pick the top 2 for an A/B test.', time: '15 min' },
      { task: 'Run the "title variants" prompt from the Prompt Library and compare with yours.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'What separates a curiosity gap from clickbait?',
        options: ['Caps lock', 'Whether the video keeps the title’s promise early', 'Title length', 'Emoji use'],
        correct: 1,
        explanation: 'A gap is closed by the video; bait is not. Broken promises hurt satisfaction.',
      },
      {
        question: 'Why put the case name early in the title?',
        options: ['It looks nicer', 'Phones cut long titles, and people search mysteries by name', 'It is required', 'For hashtags'],
        correct: 1,
        explanation: 'Search demand + truncation on mobile.',
      },
      {
        question: '"(BENERAN TERJADI)" on a creepypasta retelling is…',
        options: ['Smart packaging', 'A false claim that costs trust; use "could this be real?" framing instead', 'Required for horror', 'Fine on TikTok only'],
        correct: 1,
        explanation: 'Raise the question; don’t lie about the answer.',
      },
    ],
  },

  thumbnails: {
    subtitle: 'The audience comes for the host, so the thumbnail is my face doing the emotion, one eerie element, and three words at most.',
    sections: [
      {
        title: 'The formula',
        icon: '🖼️',
        blocks: [
          { t: 'steps', items: [{ label: 'My expression', detail: 'The feeling the viewer will have: dread, disbelief, a held breath. Big enough to read on a phone.' }, { label: 'One eerie element', detail: 'The cave mouth, the torn map, the redacted page. One, not five.' }, { label: '≤ 3 words', detail: 'They add to the title instead of repeating it.' }, { label: 'Brand light', detail: 'Red / blue-grey. Recognizable in a crowded feed.' }] },
          { t: 'claim', kind: 'principle', text: 'Title and thumbnail are a pair: the thumbnail shows, the title tells. If both say the same thing, you have wasted one.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'Mystery Flesh Pit thumbnail',
            bad: { label: 'Busy', lines: ['[5 gambar AI, teks "MISTERI TAMAN NASIONAL PALING SERAM", wajah kecil di pojok]'] },
            good: { label: 'Clean', lines: ['[wajah aku besar, mata ke arah lubang, cahaya merah] + teks: "JANGAN TURUN"', 'Judul: Taman Nasional Ini Tidak Ada… Kan?'] },
            takeaway: 'Face + one element + two words, and the title adds the "could this be real?" layer.',
          },
          { t: 'claim', kind: 'principle', text: 'AI images are B-roll and background, never the star. My face is the brand on the thumbnail.' },
        ],
      },
      {
        title: 'Workflow',
        icon: '🛠️',
        blocks: [
          { t: 'list', items: ['Shoot 5 expressions on recording day (same light, same outfit).', 'Build 3 variants in Photopea from a template (fixed fonts, safe margins).', 'Check at phone size: shrink to ~10% and look away for 2 seconds.', 'A/B test the best two (next lesson).'] },
        ],
      },
    ],
    doNow: [
      { task: 'Make a Photopea thumbnail template: face slot, element slot, 3-word text box, red/blue-grey palette.', time: '30 min' },
      { task: 'On your next recording day, shoot 5 thumbnail expressions.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Thumbnail text says "MISTERI GUA" and the title says "Misteri Gua Ted". What is wrong?',
        options: ['Nothing', 'They repeat each other; the text should add something new', 'Text is too short', 'Should be English'],
        correct: 1,
        explanation: 'Show and tell as a pair; never duplicate.',
      },
      {
        question: 'What is the star of the thumbnail on this channel?',
        options: ['An AI image', 'My face and expression', 'The logo', 'A big number'],
        correct: 1,
        explanation: 'The audience comes for the host.',
      },
      {
        question: 'How many eerie elements?',
        options: ['One', 'Three', 'As many as fit', 'None'],
        correct: 0,
        explanation: 'One element reads instantly at phone size.',
      },
    ],
  },

  'packaging-tests': {
    subtitle: 'Stop guessing which title wins. YouTube can test it for you, judged on watch time. And remember the Part 2 lesson: good watch time with few views is a packaging problem.',
    sections: [
      {
        title: 'YouTube’s built-in A/B test',
        icon: '🧪',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'YouTube Studio can **A/B test up to 3 titles, thumbnails, or title + thumbnail combinations**. At the end, the variant with the **highest watch time** is shown to everyone. YouTube optimizes for overall watch time over CTR.', sources: [AB] },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Thumbnail testing is not available for Shorts. Changing the title or thumbnail during a test stops it.', sources: [AB] },
          { t: 'claim', kind: 'principle', text: 'Winning on watch time means the variant attracted viewers who *stayed*. That is better than raw CTR, which can reward bait.' },
        ],
      },
      {
        title: 'vidIQ as a pre-filter',
        icon: '🔍',
        blocks: [
          { t: 'list', items: ['Use vidIQ’s title/keyword tools to drop obvious losers *before* testing.', 'Treat any score as a second opinion, not a verdict. The A/B test with real viewers decides.', 'Log every test: variants, winner, and what you think won it.'] },
        ],
      },
      {
        title: 'Case: the Part 2 drop',
        icon: '📉',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'A long-form Part 2 got roughly a fifth of Part 1’s views with good watch time. Diagnosis: packaging/discoverability, not retention.' },
          {
            t: 'example',
            title: 'Fixing it with a test',
            bad: { label: 'Original packaging', lines: ['Judul: Misteri [Nama Kasus] – Part 2', 'Thumbnail: sama kayak Part 1, tambah angka "2"'] },
            good: { label: 'Test variants', lines: ['A: [Detail paling aneh di Part 2] | [Nama Kasus] (2)', 'B: Kenapa Dia Kembali ke Tempat Itu? | [Nama Kasus] (2)', 'Thumbnail baru: ekspresi berbeda + elemen baru dari Part 2'] },
            takeaway: 'Each part needs a reason to click that does not depend on having seen Part 1.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Start an A/B test on your next long-form with 2–3 title + thumbnail combos.', time: '10 min' },
      { task: 'Start a "packaging log" note: date, video, variants, winner, why.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'What decides the winner of a YouTube A/B test?',
        options: ['Highest CTR', 'Highest watch time', 'Most likes', 'Your choice'],
        correct: 1,
        explanation: 'YouTube picks the variant with the highest watch time.',
      },
      {
        question: 'Can you A/B test thumbnails on Shorts?',
        options: ['Yes', 'No: thumbnail testing isn’t available for Shorts', 'Only on TikTok', 'Only with vidIQ'],
        correct: 1,
        explanation: 'Shorts are excluded from thumbnail testing.',
      },
      {
        question: 'How should you treat a vidIQ title score?',
        options: ['As the final verdict', 'As a pre-filter / second opinion before a real test', 'Ignore it', 'Only for Shorts'],
        correct: 1,
        explanation: 'Real viewers in an A/B test decide.',
      },
    ],
  },

  captions: {
    subtitle: 'Captions and descriptions help the right people find the video and tell the platform what it is about. Different platform, different job.',
    sections: [
      {
        title: 'Per platform',
        icon: '🗂️',
        blocks: [
          {
            t: 'table',
            head: ['Platform', 'Caption / description job', 'Hashtags'],
            rows: [
              ['TikTok', 'Case name + 1 hook line + a question that invites comments', '3–5 accurate ones (#misteri #arg #creepypasta + case)'],
              ['YouTube long-form', 'First 2 lines hook + case name; then credits, chapters, sponsor link, related videos', 'A few in the description; the title does the heavy lifting'],
              ['YouTube Shorts', 'Short hook line + case name; the related-video link does the linking', '1–3'],
              ['Instagram', 'A send-worthy line + "kirim ke…" + case name', 'A few accurate ones'],
            ],
          },
          { t: 'claim', kind: 'principle', text: 'Hashtags describe; they don’t summon reach. Accurate beats many.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'YouTube description for an ARG retelling',
            bad: { label: 'Weak', lines: ['Video baru! Jangan lupa like dan subscribe. #horor #seram #viral #fyp #misteri #youtube'] },
            good: { label: 'Strong', lines: ['Akun ini posting satu kalimat tiap malam, sampai suatu malam dia berhenti. Ini kisah lengkap ARG [nama kasus].', 'Sumber & kredit: [kreator asli / thread asli]', '00:00 Pembuka · 01:10 Awal mula · 05:30 Kalimat ketujuh · 11:20 Teori', 'Sponsor: [link] · Part sebelumnya: [link]'] },
            takeaway: 'Hook, case name, credits, chapters, links: in that order.',
          },
          { t: 'claim', kind: 'principle', text: 'Credit the original creators of ARGs and creepypastas in every description. It is ethical, and it protects the channel (Module 10).' },
        ],
      },
    ],
    doNow: [
      { task: 'Make a YouTube description template (hook, credits, chapters, links) and save it in YouTube Studio defaults.', time: '15 min' },
      { task: 'Trim hashtags on your next 5 posts to accurate ones only.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'What should the first two lines of a YouTube description do?',
        options: ['Ask for likes', 'Hook + name the case', 'List hashtags', 'Thank sponsors'],
        correct: 1,
        explanation: 'They show in previews and search. Use them.',
      },
      {
        question: 'What is the job of hashtags?',
        options: ['Summon reach', 'Describe the content accurately', 'Replace the title', 'Nothing'],
        correct: 1,
        explanation: 'Accurate description beats volume.',
      },
      {
        question: 'Why credit the original ARG/creepypasta creator?',
        options: ['Not needed', 'Ethics, and it protects the channel', 'For hashtags', 'Only if they ask'],
        correct: 1,
        explanation: 'Transformative retelling + credit is the standard.',
      },
    ],
  },
}

export default m4
