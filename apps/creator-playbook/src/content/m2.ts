import type { ModuleContent } from './types'

const m2: ModuleContent = {
  'hook-anatomy': {
    subtitle: 'A Short has about three seconds to stop the thumb. A long-form video has about thirty to earn the next ten minutes. Same instinct, different jobs.',
    sections: [
      {
        title: 'Two clocks',
        icon: '⏱️',
        blocks: [
          {
            t: 'table',
            head: ['', 'TikTok / Shorts: first 1–3 s', 'YouTube long-form: first 30 s'],
            rows: [
              ['Job', 'Stop the scroll', 'Confirm the click was worth it, then promise more'],
              ['Must contain', 'A visual + one line with danger or mystery', 'Cold open → premise → stakes → promise → first re-hook'],
              ['Viewer state', 'Didn’t choose you; one swipe from gone', 'Chose you from the thumbnail; checking if you deliver'],
              ['Biggest killer', 'A greeting, a slow pan, context first', 'Repeating the title, long intros, a sponsor before the story'],
            ],
          },
          { t: 'claim', kind: 'principle', text: 'The long-form hook must pay off the packaging. If the thumbnail promises a cave, the first 30 seconds should put the viewer in the cave.' },
        ],
      },
      {
        title: 'The 30-second long-form open',
        icon: '🎬',
        blocks: [
          {
            t: 'steps',
            items: [
              { label: '0–5 s · Cold open', detail: 'The most frightening frame of the story.' },
              { label: '5–15 s · Premise', detail: 'Who, where, what, in one breath.' },
              { label: '15–22 s · Stakes', detail: 'What could be lost, or what was never explained.' },
              { label: '22–30 s · Promise + first re-hook', detail: 'What the viewer gets by staying, plus a question that pulls into minute one.' },
            ],
          },
          {
            t: 'example',
            title: 'Ted the Caver: opening a long-form retelling',
            text: 'Script lines across this hub are dramatized illustrations of a pattern. Check story details against the source before filming.',
            bad: { label: 'Weak first 30 s', lines: ['Halo semua, balik lagi sama aku. Kali ini aku mau bahas cerita yang cukup terkenal, namanya Ted the Caver. Sebelum mulai, jangan lupa subscribe ya.'] },
            good: { label: 'Strong first 30 s', lines: ['Lubangnya cuma selebar bahu. Dan dari dalam… ada yang balas mengetuk.', 'Ini catatan seorang penjelajah gua yang nemu lorong yang nggak ada di peta.', 'Dia terus nulis… sampai catatannya berhenti.', 'Malam ini aku bacain semuanya. Dan kalian yang tentuin: ini fiksi, atau bukan.'] },
            takeaway: 'Moment → premise → stakes → promise. The subscribe ask can wait until the viewer has a reason.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Rewrite the first 30 seconds of your next long-form using the 4-step open.', time: '15 min' },
      { task: 'Watch the first 3 seconds of your last 5 Shorts with the sound off. Would a stranger stop?', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Your thumbnail shows a cave entrance. Your long-form opens with 20 seconds of channel news. What breaks?',
        options: ['Nothing', 'The open doesn’t pay off the packaging, so viewers who clicked for the cave leave', 'TikTok reach', 'Sponsor appeal'],
        correct: 1,
        explanation: 'Long-form viewers chose you from the thumbnail. Deliver that promise first.',
      },
      {
        question: 'What belongs in the first 1–3 seconds of a Short?',
        options: ['A greeting and channel name', 'A visual plus one line with danger or mystery', 'The sponsor', 'The full premise'],
        correct: 1,
        explanation: 'The viewer didn’t choose you. Give them a reason to stop before anything else.',
      },
      {
        question: 'Where does the "promise" go in a long-form open?',
        options: ['Before the cold open', 'At 22–30 s, after stakes, with a re-hook', 'At the end', 'Nowhere'],
        correct: 1,
        explanation: 'Moment → premise → stakes → promise. The promise sells the next ten minutes.',
      },
    ],
  },

  'hook-types': {
    subtitle: 'Seven hook types, each with a weak and a strong version in my voice. Use the lab to write your own.',
    sections: [
      {
        title: 'The lab',
        icon: '🪝',
        blocks: [{ t: 'widget', id: 'hook-lab' }],
      },
      {
        title: 'When to use which',
        icon: '🧭',
        blocks: [
          {
            t: 'table',
            head: ['Hook type', 'Best for'],
            rows: [
              ['Cold-open moment', 'Every long-form; story Shorts'],
              ['Open loop', 'ARG retellings, thread-style mysteries (Archesechus)'],
              ['Rule / prohibition', '"JANGAN ___" Shorts: my top short-form pattern in 2026'],
              ['"Could this be real?"', 'Analog horror, found-footage stories (Mystery Flesh Pit)'],
              ['Stakes', 'Original fiction with the recurring cast'],
              ['Pattern interrupt', 'Re-hooks inside long-form; ghost-hunting clips'],
              ['Visual hook', 'Any Short: the red room is recognizable before a word'],
            ],
          },
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'The rule/prohibition format ("JANGAN ___", e.g. "Jangan Hitung Lantai") is my top-performing short-form pattern in 2026.' },
        ],
      },
      {
        title: 'Why "JANGAN" works',
        icon: '🚫',
        blocks: [
          { t: 'p', text: 'A rule creates an instant open loop ("why not?") and a dare ("what happens if I do?"). It is specific, repeatable as a series, and it invites the viewer to imagine trying it.' },
          {
            t: 'example',
            title: 'Building a JANGAN Short',
            bad: { label: 'Vague rule', lines: ['Jangan main di gedung tua malam-malam.'] },
            good: { label: 'Specific, doable, with a consequence', lines: ['Jangan hitung lantai di tangga darurat.', 'Kalau hitunganmu lebih satu… jangan naik ke lantai itu.'] },
            takeaway: 'The rule must be specific enough that the viewer could almost try it tonight.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write one hook per type in the Hook Lab for your next topic and save the best three.', time: '20 min' },
      { task: 'Draft 3 new "JANGAN ___" rules for the next Shorts batch.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Which hook type fits an analog-horror story best?',
        options: ['Pattern interrupt', '"Could this be real?"', 'Stakes', 'Greeting'],
        correct: 1,
        explanation: 'Analog horror runs on the fake-real feeling. Raise the question; never falsely claim it is real.',
      },
      {
        question: '"Jangan main di gedung tua malam-malam." What is weak about it?',
        options: ['Too specific', 'Too vague: no doable action, no consequence', 'Too long', 'Wrong language'],
        correct: 1,
        explanation: 'Strong rules are specific and doable, with a consequence that opens a loop.',
      },
      {
        question: 'An open loop hook should never…',
        options: ['ask a question', 'spoil the answer (e.g. "akhirnya ketahuan siapa pelakunya")', 'be in Bahasa Indonesia', 'be under 2 sentences'],
        correct: 1,
        explanation: 'The loop works because the answer is delayed. Spoiling it closes the loop in the first second.',
      },
    ],
  },

  'cold-open-rewrites': {
    subtitle: '"Halo semua, kali ini aku mau cerita…" costs viewers in the first seconds. The fix is mechanical: find the scariest moment, start there, explain after.',
    sections: [
      {
        title: 'The formula',
        icon: '🧪',
        blocks: [
          { t: 'steps', items: [{ label: 'Find the moment', detail: 'Read the story and mark the single most frightening or strange beat.' }, { label: 'Start inside it', detail: 'Present tense if you can. One or two sentences.' }, { label: 'Premise', detail: 'Now explain who and where, briefly.' }, { label: 'Stakes', detail: 'What was lost, what is unexplained, what is at risk.' }] },
          { t: 'claim', kind: 'principle', text: 'The greeting is not rude to skip. The audience comes for me; they recognize me from the first frame. The red room is the greeting.' },
        ],
      },
      {
        title: 'Three rewrites',
        icon: '✍️',
        blocks: [
          {
            t: 'example',
            title: 'Ghost-hunting clip',
            bad: { label: 'Before', lines: ['Hai guys, jadi malam ini kita lagi di rumah kosong, dan katanya di sini sering ada penampakan.'] },
            good: { label: 'After', lines: ['[senter mati] …Agus. Itu tadi kamu yang ngomong?', '(Agus nggak ngomong apa-apa.)'] },
          },
          {
            t: 'example',
            title: 'ARG retelling',
            bad: { label: 'Before', lines: ['Halo semua, kali ini aku mau cerita tentang sebuah ARG yang terkenal di Twitter.'] },
            good: { label: 'After', lines: ['Tweet pertamanya cuma tiga kata. Tweet terakhirnya… dihapus sebelum ada yang sempat screenshot. Hampir.'] },
          },
          {
            t: 'example',
            title: 'Original fiction (The Sun Vanished)',
            bad: { label: 'Before', lines: ['Oke, ini episode baru dari seri fiksi aku. Ceritanya tentang dunia di mana matahari hilang.'] },
            good: { label: 'After', lines: ['Hari ketiga tanpa matahari, jam di rumah masih nunjukin jam dua siang.', 'Dan di luar… ada yang mulai mengetuk jendela.'] },
            takeaway: 'In every rewrite the viewer is inside the story before they know what it is about.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Take your last 3 openings and rewrite each with the formula.', time: '15 min' },
      { task: 'Add "no greeting" to the top of your teleprompter template.', time: '1 min' },
    ],
    quiz: [
      {
        question: 'What is the first step of a cold open?',
        options: ['Introduce yourself', 'Find the single most frightening beat of the story', 'Explain the backstory', 'Ask viewers to subscribe'],
        correct: 1,
        explanation: 'You can’t start in the moment until you have found it.',
      },
      {
        question: 'Why is skipping the greeting fine for this channel?',
        options: ['Greetings are banned', 'Viewers recognize me from the first frame: the set is the greeting', 'It saves editing time', 'It isn’t fine'],
        correct: 1,
        explanation: 'The beanie, glasses and red light do the introducing. The words can go straight into the story.',
      },
      {
        question: 'After the cold-open moment, what comes next?',
        options: ['The sponsor', 'Premise, then stakes', 'The ending', 'A summary'],
        correct: 1,
        explanation: 'Moment → premise → stakes.',
      },
    ],
  },

  'retention-curves': {
    subtitle: 'A retention curve is the audience voting with their thumbs, second by second. Learn to read four shapes and you know what to fix.',
    sections: [
      {
        title: 'Read the shape',
        icon: '📉',
        blocks: [
          { t: 'widget', id: 'retention-curve' },
          {
            t: 'table',
            head: ['What you see', 'What it means', 'Fix'],
            rows: [
              ['Steep drop in the first seconds', 'The open didn’t match the packaging, or there was a greeting', 'Cold open; pay off the thumbnail'],
              ['Slow steady leak', 'No new questions after the hook', 'Re-hook every 30–60 s'],
              ['Sudden cliff mid-video', 'Ad read, tangent, or a slow segment', 'Story-native integration; cut the tangent'],
              ['Bump / rise', 'Rewatch or skip-back: a strong moment', 'Do more of whatever is at that timestamp'],
            ],
          },
        ],
      },
      {
        title: 'Re-hooks and payoff timing',
        icon: '🪝',
        blocks: [
          { t: 'claim', kind: 'principle', text: 'Plant a re-hook every 30–60 seconds: a new question, a reveal that raises a bigger question, or a pattern interrupt. Put the big payoff near the end, with a smaller payoff around the middle so the second half feels earned.' },
          {
            t: 'example',
            title: 'Re-hook lines',
            bad: { label: 'Transitions that leak', lines: ['Oke, lanjut ya.', 'Nah, terus…'] },
            good: { label: 'Transitions that re-hook', lines: ['Tapi ini belum bagian paling aneh.', 'Foto ketiga ini… perhatiin pojok kanan bawahnya.', '[lampu mati sedetik] …kalian dengar itu juga, kan?'] },
          },
        ],
      },
      {
        title: 'Why 2:30–3:00 Shorts work for stories',
        icon: '⏳',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'YouTube Shorts can be **up to 3 minutes** long (square or vertical) since October 2024. Most music tracks can only be used for up to 90 seconds in a 3-minute Short.', sources: [{ label: 'YouTube Help: three-minute Shorts', url: 'https://support.google.com/youtube/answer/15424877' }, { label: 'YouTube blog (Oct 2024)', url: 'https://blog.youtube/news-and-events/tall-updates-coming-to-shorts/' }] },
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'My winning story Shorts run **~2:30–3:00**, not 60 seconds. A story needs room for setup, escalation and a payoff.' },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'Longer Shorts trade a lower completion % for more total watch time and a satisfying payoff. This only works if re-hooks keep the curve from leaking. Test it per format, don’t assume it.' },
        ],
      },
    ],
    doNow: [
      { task: 'Open the retention graph of your last long-form. Write the timestamp of the biggest drop and what happens there.', time: '10 min' },
      { task: 'Mark re-hooks every 30–60 s in your next script (✦ in the margin).', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Your curve shows a sudden cliff at 4:10, exactly where the sponsor read starts. Best fix?',
        options: ['Remove all sponsors', 'Make the integration story-native and put a cliffhanger just before it', 'Move it to the first 5 seconds', 'Speed up the video'],
        correct: 1,
        explanation: 'A story-native integration plus an open question before it keeps viewers through the read.',
      },
      {
        question: 'A slow steady leak through the middle means…',
        options: ['The thumbnail is bad', 'No new questions after the hook: you need re-hooks', 'The video is too short', 'It is normal and unfixable'],
        correct: 1,
        explanation: 'Viewers leave when nothing new pulls them forward.',
      },
      {
        question: 'Why do 2:30–3:00 Shorts suit story content?',
        options: ['Platforms pay more per second', 'Stories need room for setup, escalation and payoff, and Shorts now allow up to 3 minutes', 'Shorter is always worse', 'Hashtags work better'],
        correct: 1,
        explanation: 'The format allows it, and my own data shows story Shorts win at that length.',
      },
      {
        question: 'A bump (rise) in the curve usually means…',
        options: ['A bug', 'People rewatched or skipped back: a strong moment worth repeating', 'The video got shorter', 'Ads played'],
        correct: 1,
        explanation: 'Rises come from rewatches. Study what is at that timestamp.',
      },
    ],
  },

  'series-mechanics': {
    subtitle: 'Series build returning viewers, the most valuable audience there is. But Part 2 can collapse even when the story is good, and usually it is the packaging, not the story.',
    sections: [
      {
        title: 'What worked: three cases',
        icon: '📼',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: '**Ted the Caver**: multi-part TikTok series; one part passed 17M views. **Andrew Dawson** disappearance/conspiracy story: one part passed 23M. **Archesechus ARG**: told like an X/Twitter thread with dramatic narration; huge on TikTok and YouTube.' },
          {
            t: 'table',
            head: ['Case', 'Why it worked'],
            rows: [
              ['Ted the Caver', 'Realism + uncanny dread + "could this be real?" Every part ends deeper in the cave.'],
              ['Archesechus', 'The thread format is easy to retell: each post is a beat, and the mystery unfolds on its own.'],
              ['Andrew Dawson', 'Modern conspiracy intrigue. Handled with care: real people are involved, so no jokes.'],
            ],
          },
        ],
      },
      {
        title: 'Cliffhangers that carry',
        icon: '🧗',
        blocks: [
          { t: 'claim', kind: 'principle', text: 'End each part on a *new* question, not a cut-off sentence. A question pulls people forward; a cut-off feels like a trick.' },
          {
            t: 'example',
            title: 'Ending a part',
            bad: { label: 'Cut-off', lines: ['Dan ternyata yang ada di balik pintu itu adalah… (bersambung)'] },
            good: { label: 'New question', lines: ['Pintunya kebuka. Kosong.', 'Tapi di lantai… ada jejak kaki basah. Menuju ke luar. Ke arah dia datang.'] },
          },
        ],
      },
      {
        title: 'Why Part 2 collapses',
        icon: '📉',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'In one long-form series, **Part 2 got roughly a fifth of Part 1’s views**, even though watch time on Part 2 was good. Viewers who started it stayed, so retention was not the problem.' },
          { t: 'p', text: 'Good watch time + far fewer views = a **packaging and discoverability** problem. "Part 2" in a title gives a stranger no reason to click, and it signals "you need Part 1 first".' },
          { t: 'list', items: ['Give every part its **own hook-title and thumbnail**, readable without Part 1.', 'Put the part number second: "[hook] | Part 2", not "Part 2: [name]".', 'Batch the **whole series before posting Part 1**, so parts can land close together while interest is hot.', 'Recap Part 1 in 20 seconds inside Part 2, after the cold open.', 'Link parts with end screens, pinned comments and a playlist.'] },
          {
            t: 'example',
            title: 'Retitling Part 2',
            bad: { label: 'Part 2 title', lines: ['Misteri Gua Ted – Part 2'] },
            good: { label: 'Standalone hook title', lines: ['Lorong yang Tidak Ada di Peta | Ted the Caver (2)'] },
            takeaway: 'A stranger can click the second title without knowing Part 1 exists.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Retitle and re-thumbnail the weakest Part 2 you have published, as a standalone hook.', time: '20 min' },
      { task: 'For the next series: script all parts before Part 1 goes live.', time: 'plan it' },
    ],
    quiz: [
      {
        question: 'Part 2 has strong watch time but ~80% fewer views than Part 1. What is the likely problem?',
        options: ['Retention', 'Packaging/discoverability: strangers have no reason to click "Part 2"', 'The story got worse', 'Wrong upload day'],
        correct: 1,
        explanation: 'People who started it stayed. The problem is getting them to start, which is packaging.',
      },
      {
        question: 'What makes a cliffhanger carry viewers to the next part?',
        options: ['Cutting off mid-sentence', 'Ending on a new question', 'Saying "bersambung"', 'A sponsor read'],
        correct: 1,
        explanation: 'A new question is a promise. A cut-off feels like a trick.',
      },
      {
        question: 'Why batch the whole series before posting Part 1?',
        options: ['To post every part while interest is hot, and give each part its own packaging', 'Because the platform requires it', 'To save money', 'It doesn’t matter'],
        correct: 0,
        explanation: 'Gaps between parts cool the audience. A batched series can ship on rhythm.',
      },
      {
        question: 'Why does the Archesechus thread format retell so well?',
        options: ['It is short', 'Each post is a natural beat, and the mystery unfolds on its own', 'It has no mystery', 'It is original fiction'],
        correct: 1,
        explanation: 'The structure is already there. The host adds performance and pacing.',
      },
    ],
  },
}

export default m2
