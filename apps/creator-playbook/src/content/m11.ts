import type { ModuleContent } from './types'

const m11: ModuleContent = {
  persona: {
    subtitle: 'Who is watching at midnight, and what do they reward on each platform? A persona makes every script decision easier: write for one person.',
    sections: [
      {
        title: 'The persona',
        icon: '🧑',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'Audience: Indonesian, **18–35**, roughly **60–70% male**, some Malaysia spillover, **active at night**, loves horror and mystery.' },
          { t: 'callout', tone: 'key', title: 'Write for one person', text: '**Dimas, 23.** Lies in bed after midnight with the lights off, phone at 20% battery. He has seen every generic ghost story. He wants something he has *never heard of* that makes him check the hallway. He sends the best ones to his group chat.' },
        ],
      },
      {
        title: 'What each platform rewards',
        icon: '📱',
        blocks: [
          { t: 'table', head: ['Platform', 'Mood', 'Rewards', 'My role there'], rows: [['TikTok', 'Viral, casual, impatient, reactive', 'Instant stakes, rules, shareable moments', 'Growth engine + testing ground'], ['YouTube', 'Loyal, tolerates depth', 'Full retellings, series, a host they trust', 'Long-term future + money base'], ['Instagram', 'Visual, personal', 'Send-worthy moments; the person behind the stories', 'Repurpose now, "me" content later'], ['Facebook', 'Broad, older-skewing (community observation)', 'Reposts', 'Not core']] },
          {
            t: 'example',
            title: 'Writing for Dimas',
            bad: { label: 'Writing for everyone', lines: ['Cerita ini cocok buat semua umur, yuk simak bersama keluarga!'] },
            good: { label: 'Writing for Dimas', lines: ['Kalau kamu nonton ini sendirian, lampunya mati… mungkin nyalain dulu.'] },
            takeaway: 'Specific beats universal. Dimas feels seen; everyone else still enjoys it.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Check your analytics for age, gender and peak hours, and update the persona card if it has changed.', time: '10 min' },
      { task: 'Read your next script as Dimas. Cut every line he would skip.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Why write for one person (Dimas)?',
        options: ['To exclude others', 'Specific writing feels personal and still works for everyone else', 'Platforms require it', 'It is easier to translate'],
        correct: 1,
        explanation: 'Specific beats universal.',
      },
      {
        question: 'Which platform tolerates depth best?',
        options: ['TikTok', 'YouTube', 'Facebook', 'None'],
        correct: 1,
        explanation: 'YouTube viewers are loyal and sit for a full retelling.',
      },
      {
        question: 'When is the audience most active?',
        options: ['Mornings', 'At night', 'Lunchtime', 'Weekends only'],
        correct: 1,
        explanation: 'Night owls: post and write with that in mind.',
      },
    ],
  },

  'comments-community': {
    subtitle: 'Comments are free research: topic requests, Part 2 questions, running jokes, complaints. Answering them turns viewers into regulars. Instagram is where they meet the person.',
    sections: [
      {
        title: 'Comments as research',
        icon: '🔍',
        blocks: [
          { t: 'table', head: ['Comment type', 'Use it for'], rows: [['"Bahas [kasus] dong!"', 'Topic list: count repeats, then score them'], ['"Terus gimana nasib…?"', 'Part 2 / follow-up ideas'], ['Running jokes about the cast', 'Fan service in the next episode'], ['"Kecepetan / audionya kecil"', 'Fix list for the edit template']] },
          { t: 'p', text: 'Use the "mine my comments" prompt from the Prompt Library on a long-form’s comments once a week.' },
        ],
      },
      {
        title: 'From viewer to regular',
        icon: '🔁',
        blocks: [
          { t: 'list', items: ['Reply in the first hour after posting (20 minutes, in the Friday block).', 'Pin the best theory and credit the commenter in the next video.', 'Name recurring commenters\' ideas on camera: "teori dari kalian minggu lalu…".', 'Use IG for "me": the set, the process, small moments. People who follow the person stay when formats change.'] },
          {
            t: 'example',
            title: 'Pinning a theory',
            bad: { label: 'Generic reply', lines: ['Makasih udah nonton!'] },
            good: { label: 'Turning a comment into community', lines: ['Teori ini… bikin aku nggak bisa tidur. Aku pin ya. Minggu depan aku bahas, dan aku sebut nama kamu.'] },
            takeaway: 'Being named on camera turns a commenter into a regular.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Run the "mine my comments" prompt on your last long-form and add the top 3 requests to the Topic Scorer.', time: '15 min' },
      { task: 'Pin one fan theory and mention it in your next video.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Many comments ask "terus gimana nasib…?" What is that?',
        options: ['Noise', 'A Part 2 / follow-up idea with proven demand', 'A complaint', 'Spam'],
        correct: 1,
        explanation: 'Demand for the sequel, written by the audience.',
      },
      {
        question: 'What turns a commenter into a regular fastest?',
        options: ['A heart', 'Being credited by name on camera', 'A generic reply', 'Deleting the comment'],
        correct: 1,
        explanation: 'Recognition builds belonging.',
      },
      {
        question: 'Why use Instagram for "me" content?',
        options: ['Higher RPM', 'People who follow the person stay when formats change', 'It is required', 'For sponsors only'],
        correct: 1,
        explanation: 'Trust in the person outlives any one format.',
      },
    ],
  },

  'recurring-cast': {
    subtitle: 'Rendi, Agus, Jessica, Sinta: a recurring cast is intentional brand-building. Series and characters give people a reason to come back that no single video can.',
    sections: [
      {
        title: 'Why a cast works',
        icon: '🧑‍🤝‍🧑',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'The recurring fictional cast in my Shorts (Rendi, Agus, Jessica, Sinta…) is deliberate brand-building. Original series: *The Sun Vanished*, *Unfavorable Semicircle*; *Gerald the Dolphin* as filler.' },
          { t: 'claim', kind: 'principle', text: 'A single story asks "is this video good?" A character asks "what happens to *them* next?" The second question brings people back.' },
        ],
      },
      {
        title: 'The character bible',
        icon: '📓',
        blocks: [
          { t: 'table', head: ['Field', 'Example'], rows: [['Name + age', 'Rendi, 24 (adult)'], ['One trait', 'Always the brave one, always first through the door'], ['One running joke', 'Never brings a working flashlight'], ['Voice', 'Short sentences, nervous laugh'], ['Never', 'Never mocks real victims or religions']] },
          { t: 'list', items: ['Keep traits consistent. Fans notice and comment when you break them.', 'Let the comments create running jokes, then canonize the best ones.', 'Use the cast to grow demand for fiction in Shorts before investing in long-form fiction.'] },
          {
            t: 'example',
            title: 'Using the cast as a hook',
            bad: { label: 'Anonymous characters', lines: ['Ada dua orang cowok masuk ke rumah kosong…'] },
            good: { label: 'The cast', lines: ['Rendi masuk duluan. Seperti biasa. Senternya mati. Seperti biasa.', 'Tapi kali ini… Agus nggak ikut masuk.'] },
            takeaway: '"Seperti biasa" only works because the audience knows them. That familiarity is the fandom.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write a one-page character bible for the four main cast members.', time: '30 min' },
      { task: 'Plan one Short where a fan’s running joke becomes canon.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Why does a recurring cast bring people back?',
        options: ['Characters cost less to make', 'Viewers want to know what happens to them next', 'Algorithms prefer names', 'It doesn’t'],
        correct: 1,
        explanation: 'Investment in characters creates return visits.',
      },
      {
        question: 'Where should fiction demand be grown first?',
        options: ['47-minute long-form', 'Shorts with the recurring cast', 'Facebook', 'Email'],
        correct: 1,
        explanation: 'Original fiction long-form barely earned; build demand in Shorts first.',
      },
      {
        question: 'Fans invent a running joke about Agus. What do you do?',
        options: ['Ignore it', 'Canonize the best ones in a future episode', 'Ban the commenters', 'Change Agus completely'],
        correct: 1,
        explanation: 'Fan-made canon deepens the fandom.',
      },
    ],
  },
}

export default m11
