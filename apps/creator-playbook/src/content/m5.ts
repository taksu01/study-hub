import type { ModuleContent } from './types'

const m5: ModuleContent = {
  'trend-lifecycle': {
    subtitle: 'Trends rise, peak and saturate. A storyteller doesn’t need to be first. The best entry is while it is rising, with a deeper telling than the clips already out there.',
    sections: [
      {
        title: 'Where to enter',
        icon: '🌒',
        blocks: [
          { t: 'widget', id: 'trend-lifecycle' },
          { t: 'claim', kind: 'principle', text: 'Reaction creators win at the start of a trend. Storytellers win in the rising phase and in the long tail: people who saw fragments want the full, well-told version.' },
        ],
      },
      {
        title: 'Trend vs evergreen',
        icon: '♾️',
        blocks: [
          { t: 'table', head: ['', 'Trend', 'Evergreen mystery'], rows: [['Example', 'A viral clip everyone is duetting this week', 'A classic ARG, an analog-horror series, an old unsolved internet case'], ['Best format', 'Short, fast', 'Long-form retelling, series'], ['Earns via', 'Reach (TOFU)', 'Search + suggested for months (MOFU, money)']] },
          {
            t: 'example',
            title: 'Riding a wave without chasing it',
            text: 'When a found-footage or analog-horror clip goes viral, the cheap move is a reaction. My move: a Short that names the eerie detail, then a long-form that tells the whole universe it comes from, the way Mystery Flesh Pit became my first viral storytelling hit.',
            bad: { label: 'Chasing', lines: ['Reaksi aku nonton video viral ini 😱'] },
            good: { label: 'Hosting', lines: ['Video yang lagi viral ini cuma potongan. Dunia aslinya jauh lebih gelap.', 'Aku ceritain dari awal. Malam ini.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'List 3 things trending in horror/mystery right now and mark each one’s phase in the widget.', time: '10 min' },
      { task: 'Pick the one in "rising" and draft its Short hook.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Where is the storyteller’s window?',
        options: ['Emerging: be first', 'Rising: curiosity is high and few deep retellings exist', 'Saturated', 'Never'],
        correct: 1,
        explanation: 'Interest without saturation, with a deeper telling.',
      },
      {
        question: 'A trend is at its peak. What should you do?',
        options: ['Post the same retelling as everyone', 'Enter only with a twist: a new angle, a sequel, a missed detail', 'Delete old videos', 'Wait for it to emerge again'],
        correct: 1,
        explanation: 'At peak, sameness drowns. A different door is the only way in.',
      },
      {
        question: 'Why do evergreen mysteries matter for long-form money?',
        options: ['They trend daily', 'They keep earning from search and suggested for months', 'They are shorter', 'They don’t'],
        correct: 1,
        explanation: 'Evergreen demand is the long-form backbone.',
      },
    ],
  },

  'trend-sources': {
    subtitle: 'A short list of places to look, each with a job. Look at them in a fixed loop instead of scrolling for "inspiration".',
    sections: [
      {
        title: 'The source map',
        icon: '🗺️',
        blocks: [
          {
            t: 'table',
            head: ['Source', 'What it tells me', 'How'],
            rows: [
              ['vidIQ outliers / trending', 'Which mystery videos beat their own channel average right now', 'Filter to horror/mystery, Indonesian + global'],
              ['TikTok search + Creative Center', 'What people are searching and which sounds/hashtags are rising', 'Type a case name; watch the autocomplete'],
              ['YouTube search suggestions', 'What people are typing about a case', 'Type "misteri…", "ARG…", a case name'],
              ['Reddit (r/ARG, r/UnresolvedMysteries, analog horror communities)', 'New rabbit holes before they go mainstream', 'Sort by top of the week'],
              ['X threads', 'Thread-format mysteries: the Archesechus shape', 'Search case names, follow ARG hunters'],
              ['Competitors', 'What already got told, and how', 'Weekly check of their newest uploads'],
            ],
          },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'TikTok’s Creative Center publishes trending hashtags, songs and creators by region for free.', sources: [{ label: 'TikTok Creative Center', url: 'https://ads.tiktok.com/business/creativecenter/' }] },
        ],
      },
      {
        title: 'Who to study',
        icon: '👀',
        blocks: [
          { t: 'list', items: ['**Lonceng Mystery, Riyan W, SATPAM HOROR**: Indonesian horror/mystery channels; watch topic choice, pacing and packaging.', '**Nessie Judge**: reference for research-heavy deep dives; watch how sourcing and structure build authority.'] },
          { t: 'claim', kind: 'principle', text: 'Study competitors for what they *chose* and how they *packaged* it, never to copy their scripts. My edge is performance; theirs may be research or volume.' },
          {
            t: 'example',
            title: 'Generic local ghost story vs internet mystery',
            text: 'Generic local ghost stories underperform my internet/global mysteries. The source map should mostly point at Reddit, X and ARG communities, not "cerita hantu kampung" compilations.',
            takeaway: 'Where you look decides what you find.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Bookmark every source in one browser folder called "Research loop".', time: '10 min' },
      { task: 'Check each competitor’s last 5 uploads and note any topic you haven’t covered.', time: '15 min' },
    ],
    quiz: [
      {
        question: 'Where do new rabbit holes usually appear before going mainstream?',
        options: ['TV news', 'Reddit ARG/mystery communities and X threads', 'Instagram ads', 'Facebook groups only'],
        correct: 1,
        explanation: 'Hunter communities find them first.',
      },
      {
        question: 'Why study Nessie Judge?',
        options: ['To copy scripts', 'As a reference for research-heavy deep-dive structure', 'For thumbnails only', 'Not useful'],
        correct: 1,
        explanation: 'Learn the structure and sourcing; keep my edge, which is performance.',
      },
      {
        question: 'What should competitor tracking focus on?',
        options: ['Their scripts', 'Topic choice and packaging', 'Their sponsors’ fees', 'Their private analytics'],
        correct: 1,
        explanation: 'Choices and packaging are visible and learnable.',
      },
    ],
  },

  'brand-filter': {
    subtitle: 'Before any trend gets a minute of my time, one question: is this a rabbit hole I can host? If not, twist it into one, or skip it.',
    sections: [
      {
        title: 'Run the filter',
        icon: '🧪',
        blocks: [{ t: 'widget', id: 'brand-filter' }],
      },
      {
        title: 'Three trends, three verdicts',
        icon: '⚖️',
        blocks: [
          { t: 'table', head: ['Trend', 'Verdict', 'Why'], rows: [['A new analog-horror series blowing up on Reddit', 'Host it', 'Rabbit hole, global, rising, fits a modular long-form'], ['A viral meme with a creepy origin story', 'Twist it', 'The meme isn’t mine; the origin story is'], ['A political scandal everyone is posting about', 'Skip it', 'Sensitive, off-brand, failed on TikTok before']] },
          {
            t: 'example',
            title: 'Twisting a trend',
            bad: { label: 'Chasing the meme', lines: ['Ikutan trend sound viral ini dulu ah 😂'] },
            good: { label: 'Twist into a rabbit hole', lines: ['Semua orang pakai sound ini. Tapi nggak ada yang tahu… rekaman aslinya dari mana.'] },
            takeaway: 'The host stays the host, even inside a trend.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Run the 3 trends you listed last lesson through the filter and save the verdicts in your notes.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'A viral meme has an eerie origin story. Verdict?',
        options: ['Host it', 'Twist it: cover the origin, not the meme', 'Skip it', 'Duet it'],
        correct: 1,
        explanation: 'The angle is mine even if the trend isn’t.',
      },
      {
        question: 'A trend fits everything but is a 40-minute story. What does the filter say?',
        options: ['Make one 40-minute video', 'Twist it: cut it into a modular series of 10–15 min parts', 'Skip it', 'Make it a Short'],
        correct: 1,
        explanation: 'Epics break the lanes. Modular parts keep the format.',
      },
      {
        question: 'What is the first question of the filter?',
        options: ['Is it trending?', 'Does it touch politics, war, religion, real tragedy or creator drama?', 'Will it get views?', 'Is there a sponsor?'],
        correct: 1,
        explanation: 'Sensitive topics are an immediate skip for this brand.',
      },
    ],
  },

  'outliers-research-loop': {
    subtitle: 'An outlier is a video doing far better than its own channel usually does. It tells you what the audience wanted that week. Find them, steal the right parts, and score topics in a fixed 60-minute loop.',
    sections: [
      {
        title: 'Reading an outlier',
        icon: '📈',
        blocks: [
          { t: 'claim', kind: 'principle', text: 'Compare a video to **its own channel’s typical views**, not to other channels. A small channel’s outlier can be a stronger signal than a big channel’s normal video.' },
          { t: 'table', head: ['Steal', 'Ignore'], rows: [['The topic / case', 'Their face, voice and brand'], ['The angle (which door into the story)', 'Their exact script'], ['Title structure (not the words)', 'Timing luck (a news event, a collab)'], ['Thumbnail emotion', 'Their sponsors and deals']] },
        ],
      },
      {
        title: 'The 60-minute weekly loop',
        icon: '🔁',
        blocks: [
          { t: 'steps', items: [{ label: '15 min · vidIQ outliers', detail: 'Horror/mystery, Indonesian + global. Note 5 candidates.' }, { label: '10 min · Reddit + X', detail: 'Top of the week in ARG / mystery communities.' }, { label: '10 min · Competitors', detail: 'What did they post; what did they skip?' }, { label: '15 min · Score 5 topics', detail: 'Topic Scorer below; save every score.' }, { label: '10 min · Decide', detail: 'Pick next week’s Lane 2 + 3 Short teases. Done. Close the tabs.' }] },
          { t: 'widget', id: 'topic-scorer' },
          { t: 'callout', tone: 'tip', title: 'About the thresholds', text: 'Greenlight ≥ 60, Maybe 45–59, Reject < 45 (Brand fit ≤ 3 = automatic reject) are **starting thresholds**. After 10 scored-and-published topics, compare scores with results and adjust.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'Resisting research, solved by a timer',
            text: 'Research and prep are where I procrastinate. The loop has a fixed hour and a fixed output (5 scores + 1 decision), so it ends even on a bad week.',
            bad: { label: 'Open-ended', lines: ['"Aku riset dulu deh" → 3 jam scroll Reddit, nggak ada keputusan.'] },
            good: { label: 'Boxed', lines: ['Sabtu 10:00–11:00. Output: 5 skor + 1 judul Lane 2. Selesai.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Block a recurring 60-minute "research loop" slot in your calendar.', time: '2 min' },
      { task: 'Run the loop once this week and save 5 scores in the Topic Scorer.', time: '60 min' },
    ],
    quiz: [
      {
        question: 'A small channel’s video gets 5× its usual views. A big channel’s video gets its normal views. Which is the stronger signal?',
        options: ['The big channel', 'The small channel’s outlier', 'Neither', 'Both equal'],
        correct: 1,
        explanation: 'Outliers are measured against their own baseline.',
      },
      {
        question: 'What should you steal from an outlier?',
        options: ['The exact script', 'The topic, angle, title structure and thumbnail emotion', 'Their face', 'Their sponsor'],
        correct: 1,
        explanation: 'Steal choices and structure, never identity or words.',
      },
      {
        question: 'Why does the research loop have a fixed output?',
        options: ['Platforms require it', 'So it ends even on a bad week instead of becoming endless scrolling', 'To save data', 'No reason'],
        correct: 1,
        explanation: 'A boxed loop beats open-ended research for a procrastinator.',
      },
    ],
  },
}

export default m5
