import type { ModuleContent } from './types'

const m6: ModuleContent = {
  'metrics-dictionary': {
    subtitle: 'Every metric answers one question. Ask the question first, then read the metric. Never the other way around.',
    sections: [
      {
        title: 'The dictionary',
        icon: '📖',
        blocks: [
          {
            t: 'table',
            head: ['Metric', 'Means', 'Answers'],
            rows: [
              ['Retention (avg % viewed)', 'How much of the video the average viewer watched', 'Did the story hold?'],
              ['Retention curve', 'Who is still watching at each second', 'Where exactly did it lose or catch people?'],
              ['CTR', 'Impressions that turned into views', 'Did the packaging earn the click?'],
              ['AVD', 'Average view duration in minutes:seconds', 'How much time did each viewer give me?'],
              ['Returning viewers', 'Viewers who watched before', 'Is trust (MOFU) growing?'],
              ['Follower conversion', 'New followers per 1,000 views', 'Is reach turning into an audience?'],
              ['RPM', 'What I earn per 1,000 views, all revenue types, after the platform share', 'What is a view worth to me?'],
              ['CPM', 'What advertisers pay per 1,000 ad impressions', 'What is the ad market paying? (always higher than RPM)'],
            ],
          },
          { t: 'claim', kind: 'principle', text: 'RPM is *my* money per 1,000 views; CPM is the *advertiser’s* cost per 1,000 ad impressions. Brands think in CPM when they price deals; I plan income with RPM.' },
        ],
      },
      {
        title: 'Pairs that belong together',
        icon: '🔗',
        blocks: [
          { t: 'list', items: ['**CTR + retention**: high CTR with low retention = the packaging over-promised.', '**AVD + video length**: a 6-minute AVD is great on 10 minutes and weak on 40.', '**Views + returning viewers**: views without returning viewers = reach without trust.', '**RPM by format**: always split Shorts from long-form, or the average hides everything.'] },
          {
            t: 'example',
            title: 'Reading the 47-minute epic',
            text: 'The 47-minute ARG retelling had a decent AVD in minutes, but a very low % viewed and very low revenue. Read alone, AVD looked fine. Paired with length, it showed most people left early.',
            takeaway: 'Never read a metric without its partner.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'In YouTube Studio, split RPM by content type (Shorts vs videos) and write both down privately.', time: '5 min' },
      { task: 'For your last long-form, write CTR + retention as a pair and say which one is the problem.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'High CTR, low retention. What does it mean?',
        options: ['Perfect video', 'Packaging over-promised; the video didn’t deliver what the click expected', 'Low reach', 'Bad thumbnail'],
        correct: 1,
        explanation: 'People clicked, then left. The pair tells the story.',
      },
      {
        question: 'RPM vs CPM: which one is your money?',
        options: ['CPM', 'RPM', 'Both equal', 'Neither'],
        correct: 1,
        explanation: 'RPM is what you earn per 1,000 views after the platform share.',
      },
      {
        question: 'Why split RPM by Shorts vs long-form?',
        options: ['Required by YouTube', 'They are two different businesses; an average hides both', 'It’s the same', 'For sponsors only'],
        correct: 1,
        explanation: 'Mixing them makes both look wrong.',
      },
    ],
  },

  'metrics-cadence': {
    subtitle: 'Checking everything every day breeds anxiety, not decisions. Match each metric to a cadence, and track the KPIs that actually pay.',
    sections: [
      {
        title: 'Daily, weekly, monthly',
        icon: '🗓️',
        blocks: [
          {
            t: 'table',
            head: ['Cadence', 'Time', 'Look at', 'Decide'],
            rows: [
              ['Daily', '2 min', 'Yesterday’s Short completion; any outlier', 'Nothing. Look only.'],
              ['Weekly', '30 min', 'Scorecard: shipped, tests, conversions, deals; new long-form CTR + retention', 'Next week’s plan'],
              ['Monthly', '60 min', 'Funnel of truth (walk left), RPM by format, deals closed, income trend', 'Strategy changes, experiment reviews'],
            ],
          },
          { t: 'claim', kind: 'principle', text: 'Decisions belong to the weekly and monthly reviews. Daily looks are for curiosity, not for changing strategy after one video.' },
        ],
      },
      {
        title: 'The KPIs that pay',
        icon: '💰',
        blocks: [
          { t: 'p', text: 'Pitches sent and views are **inputs**. Brands pay for **outputs**: conversions and closed deals. Track those monthly, and track content income weekly as a trend.' },
          { t: 'widget', id: 'weekly-scorecard' },
          {
            t: 'example',
            title: 'Judge the system, not single videos',
            bad: { label: 'Sunday night question', lines: ['Kenapa video minggu ini nggak viral?'] },
            good: { label: 'Scorecard questions', lines: ['Aku ship berapa? Aku tes apa? Ada konversi? Ada deal yang closing? Aku libur sehari?'] },
            takeaway: 'You control shipping, testing and resting. You don’t control virality.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Fill this week’s scorecard.', time: '5 min' },
      { task: 'Set recurring reminders: weekly review (30 min), monthly walk-left (60 min).', time: '3 min' },
    ],
    quiz: [
      {
        question: 'A Short flops today. When do you change strategy?',
        options: ['Immediately', 'At the weekly or monthly review, with more data', 'Never', 'After deleting it'],
        correct: 1,
        explanation: 'Daily is look-only.',
      },
      {
        question: 'Which is an output KPI brands pay for?',
        options: ['Pitches sent', 'Closed deals and conversions', 'Hours edited', 'Hashtags used'],
        correct: 1,
        explanation: 'Inputs are effort; outputs are results.',
      },
      {
        question: 'What does the scorecard judge?',
        options: ['Whether something went viral', 'The system: shipped, tested, conversions, deals, rest', 'Follower count only', 'Competitors'],
        correct: 1,
        explanation: 'Judge what you control.',
      },
    ],
  },

  'content-experiments': {
    subtitle: 'A test with three changed variables teaches nothing. Run experiments like a lab: one change, a fixed window, a threshold set in advance, and a review date.',
    sections: [
      {
        title: 'The four rules',
        icon: '🧪',
        blocks: [
          { t: 'steps', items: [{ label: 'One variable', detail: 'Length, hook type, upload day, or format. Not all of them.' }, { label: 'Fixed window', detail: 'Usually 2–6 weeks, or a set number of uploads.' }, { label: 'Threshold before results', detail: 'Write kill/keep numbers before you see any data.' }, { label: 'Review date', detail: 'In the calendar. You decide on that day, not mid-test.' }] },
          { t: 'widget', id: 'experiment-card' },
        ],
      },
      {
        title: 'My kill metrics',
        icon: '🪓',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: '**New flavor rule:** a new Shorts flavor that fails to hold **>70% retention after 3 tries** gets dropped.' },
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: '**Pitch rule:** no replies after ~4 weeks → fix the subject line and targeting. Replies but no close → fix the offer and pricing.' },
        ],
      },
      {
        title: 'The aggressive-cadence test',
        icon: '🚀',
        blocks: [
          { t: 'p', text: 'A cadence of **2 long-form videos a week + 1 Short a day**, mixing fiction with topics Indonesians like, is a big bet. Run it as an experiment, not as a new permanent rule.' },
          { t: 'claim', kind: 'principle', text: 'More volume only wins if quality holds. If quality drops, views drop, and the channel’s floor drops with them. That is why the test has a quality gate.' },
          {
            t: 'example',
            title: 'The 6-week card',
            text: 'Variable: cadence (2 long + 7 Shorts per week). Window: 6 weeks. Quality gate: if long-form retention falls below my baseline two weeks in a row, revert to the normal week. Review date: in the calendar on day one.',
            bad: { label: 'Unstructured', lines: ['Mulai minggu depan aku upload tiap hari, lihat aja nanti.'] },
            good: { label: 'Structured', lines: ['Tes 6 minggu. Satu variabel: jadwal. Batas: retensi di bawah baseline 2 minggu berturut-turut = balik ke normal. Review: tanggal sekian.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write one experiment card for something you want to try this month and save it.', time: '10 min' },
      { task: 'Write down your current long-form retention baseline (last 5 videos average) before starting any cadence test.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'You change Short length, hook type and posting time in the same week, and views rise. What did you learn?',
        options: ['All three work', 'Nothing reliable: too many variables changed', 'Posting time is the key', 'Length is the key'],
        correct: 1,
        explanation: 'One variable at a time, or the result can’t be attributed.',
      },
      {
        question: 'When should the kill/keep threshold be set?',
        options: ['After seeing the results', 'Before the test starts', 'Mid-test', 'Never'],
        correct: 1,
        explanation: 'Thresholds set afterwards bend to fit what you hoped.',
      },
      {
        question: 'A new Shorts flavor holds 55%, 60%, 58% retention over 3 tries. My rule says…',
        options: ['Try 5 more times', 'Drop it: it failed to hold >70% after 3 tries', 'Keep it forever', 'Make it long-form'],
        correct: 1,
        explanation: 'That is exactly what the kill metric is for.',
      },
      {
        question: 'Why does the aggressive cadence test need a quality gate?',
        options: ['It doesn’t', 'Because volume only wins if quality holds; quality drops pull views and the floor down', 'To please sponsors', 'Because of platform rules'],
        correct: 1,
        explanation: 'The gate protects the floor.',
      },
    ],
  },

  'two-lanes': {
    subtitle: 'Two lanes, never three. A Shorts buffer that is always on, and one 10–15 minute long-form a week. Everything else either replaces a lane or waits.',
    sections: [
      {
        title: 'The lanes',
        icon: '🛣️',
        blocks: [
          { t: 'table', head: ['', 'Lane 1 · Shorts buffer', 'Lane 2 · Weekly long-form'], rows: [['Output', '~6/week posted', '1 × 10–15 min modular retelling'], ['Production', 'Batch-record ~8 in half a day', 'Script → record → edit/hand off'], ['Job', 'Reach + bridges', 'Trust + money'], ['Rule', 'Keep 1–2 weeks in the buffer', 'Epics replace Lane 2, never run beside it']] },
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'The real bottleneck is **editing, not recording**. Past ~20 minutes of runtime, edit cost explodes.' },
        ],
      },
      {
        title: 'Plan the week',
        icon: '🗓️',
        blocks: [
          { t: 'widget', id: 'weekly-planner' },
          { t: 'list', items: ['**Batch a whole series before posting Part 1.**', '**Crunch rules:** post from the buffer, 10-minute cap, no epics, no new formats. AI voice (ElevenLabs) is a crunch-only tool and never replaces my voice on the main story.'] },
        ],
      },
      {
        title: 'Edit templates: work without me',
        icon: '🧾',
        blocks: [
          { t: 'p', text: 'If the editor needs me in the room, editing stays the bottleneck. A beat sheet written while scripting lets an editor (or me on a tired day) work alone.' },
          { t: 'table', head: ['Beat', 'Time', 'Line', 'On screen', 'Image #'], rows: [['Cold open', '0:00', 'Lubangnya cuma selebar bahu…', 'Close-up, red light', '1'], ['Premise', '0:08', 'Ini catatan seorang penjelajah gua…', 'Map B-roll', '2'], ['Re-hook', '1:30', 'Tapi ini belum bagian paling aneh.', 'Light flicker', '—']], caption: 'Script lines are illustrative. The prompt library has a "beat sheet" prompt that builds this table.' },
          {
            t: 'example',
            title: 'The 47-minute lesson, operationally',
            text: 'The "Winter of 83" epic shows what happens when Lane 2 becomes a third, endless lane: the edit swallows weeks. A modular series of 10–15 minute parts tells the same story inside the lane.',
            takeaway: 'Modular beats monumental.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Book a half-day this week to batch-record ~8 Shorts.', time: '2 min to book' },
      { task: 'Turn your next script into a beat sheet with timestamps and image numbers.', time: '20 min' },
    ],
    quiz: [
      {
        question: 'You want to make a big epic. What happens to the lanes?',
        options: ['Add it as Lane 3', 'It replaces Lane 2 for that period', 'Stop Shorts', 'Make it 47 minutes'],
        correct: 1,
        explanation: 'Two lanes, never three.',
      },
      {
        question: 'What is the real production bottleneck?',
        options: ['Recording', 'Editing', 'Ideas', 'Uploading'],
        correct: 1,
        explanation: 'And it explodes past ~20 minutes of runtime.',
      },
      {
        question: 'Why write a beat sheet?',
        options: ['For YouTube’s algorithm', 'So an editor can work without me', 'It is required by sponsors', 'For thumbnails'],
        correct: 1,
        explanation: 'It removes me as the editing bottleneck.',
      },
    ],
  },

  'bad-week': {
    subtitle: 'Bad weeks will come: sick, tired, uninspired. The plan for them is written now, while you are fine, so on the day you don’t have to decide anything.',
    sections: [
      {
        title: 'The minimum plan',
        icon: '🩹',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'Minimum week: **3 TikTok + 1 YouTube.** Everything else is optional.' },
          { t: 'steps', items: [{ label: 'Post 3 Shorts from the buffer', detail: 'No new recording needed.' }, { label: 'One 10-minute long-form from the beat template', detail: 'Or a modular part that was already scripted.' }, { label: 'Skip', detail: 'IG, new pitches (follow-ups only), research loop, experiments.' }, { label: 'Keep', detail: 'The day off. Especially this week.' }] },
          { t: 'claim', kind: 'principle', text: 'Consistency is not posting a lot. It is never dropping below the floor. The buffer is what makes the floor survivable.' },
        ],
      },
      {
        title: 'Why this matters for me',
        icon: '🫀',
        blocks: [
          { t: 'p', text: 'Inconsistency is the pattern this hub is built against, and momentum fades fast when the floor disappears. The answer isn’t more willpower; it is a smaller, pre-decided floor plus a buffer.' },
          {
            t: 'example',
            title: 'Two versions of the same bad week',
            bad: { label: 'No plan', lines: ['Lagi capek, minggu ini skip dulu deh. (Minggu depan juga…)'] },
            good: { label: 'Floor plan', lines: ['Minggu buruk. Mode crunch: 3 Short dari buffer, 1 video 10 menit pakai template. Minggu depan normal lagi.'] },
            takeaway: 'Skipping is a decision you make again every day. The floor plan is a decision you made once.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write your bad-week card (3 lines) and pin it in your phone notes.', time: '5 min' },
      { task: 'Count the Shorts in your buffer right now. Under 6? Schedule a batch day.', time: '2 min' },
    ],
    quiz: [
      {
        question: 'What is the minimum week?',
        options: ['Nothing', '3 TikTok + 1 YouTube', '6 TikTok + 1 YouTube + 5 IG', '1 TikTok'],
        correct: 1,
        explanation: 'The floor.',
      },
      {
        question: 'What makes the floor survivable on a bad week?',
        options: ['Willpower', 'The Shorts buffer + a beat template', 'Caffeine', 'Skipping the day off'],
        correct: 1,
        explanation: 'Pre-made work carries the bad week.',
      },
      {
        question: 'What does "consistency" mean in this system?',
        options: ['Posting every day no matter what', 'Never dropping below the floor', 'Going viral weekly', 'Same topic every time'],
        correct: 1,
        explanation: 'The floor, not the ceiling.',
      },
    ],
  },
}

export default m6
