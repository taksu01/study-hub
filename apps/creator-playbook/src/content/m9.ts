import type { ModuleContent } from './types'

const m9: ModuleContent = {
  'ai-boundaries': {
    subtitle: 'AI is crew, not cast. It researches, drafts, sorts and illustrates. The performance, the final voice and the story judgment stay mine, because that is what the audience comes for.',
    sections: [
      {
        title: 'The line',
        icon: '🧱',
        blocks: [
          { t: 'table', head: ['AI helps (crew)', 'Stays mine (cast)'], rows: [['Research summaries + fact-checking (Claude)', 'On-camera performance'], ['Outlines and beat sheets', 'The final script voice: poetic, dramatic, mine'], ['Title and hook options', 'Story judgment: what to cut, where to hold silence'], ['Image prompts → B-roll (Gemini)', 'Which story is worth telling'], ['Analytics pulls (vidIQ + Claude)', 'Relationships with brands and the audience']] },
          { t: 'claim', kind: 'principle', text: 'If AI could replace the part people come for, the channel has no moat. Use AI where it saves time without touching the host.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'Assisted vs faceless',
            bad: { label: 'Faceless slop', lines: ['[suara AI + gambar AI + teks AI, nggak ada aku]', '"Inilah 10 fakta seram yang bikin merinding!"'] },
            good: { label: 'AI-assisted, host-led', lines: ['[aku di ruangan merah] + gambar AI sebagai ilustrasi di belakang', 'Riset dicek pakai Claude; kalimatnya tetap aku tulis ulang dengan suaraku.'] },
            takeaway: 'AI images are illustration, never the star. I appear in every video.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'List every AI step in your current workflow and mark each "crew" or "cast". Move anything "cast" back to you.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Which task should never be handed to AI on this channel?',
        options: ['Fact-checking', 'Title options', 'The on-camera performance and final voice', 'Image prompts'],
        correct: 2,
        explanation: 'That is what the audience comes for.',
      },
      {
        question: 'What role do AI images play?',
        options: ['The star', 'Illustration / B-roll behind the host', 'Thumbnail face', 'None'],
        correct: 1,
        explanation: 'AI is crew, not cast.',
      },
      {
        question: 'Why is "faceless" a risk for this brand?',
        options: ['It is banned', 'It removes the host, which is the moat', 'It is too expensive', 'No risk'],
        correct: 1,
        explanation: 'If anyone could make it, nobody needs me.',
      },
    ],
  },

  'image-workflow': {
    subtitle: 'Script first, images second, one at a time. Numbered pointers in the script, a separate prompt block, one image per turn, and the same style anchor every time.',
    sections: [
      {
        title: 'The pipeline',
        icon: '🖼️',
        blocks: [
          { t: 'steps', items: [{ label: 'Script with numbered pointers', detail: 'Write [1], [2], [3]… in the script wherever an image should appear.' }, { label: 'Separate prompt block', detail: 'Below the script: one prompt per pointer, same numbering.' }, { label: 'One image per turn', detail: 'Generate one, review it, then the next. Batching drifts the style and hides mistakes.' }, { label: 'Consistency rules', detail: 'Same style anchor, same character description, same lighting words every time.' }, { label: 'Safety rules', detail: 'No gore, no weapons aimed at anyone, adult characters only, no brand logos or readable text.' }] },
          { t: 'widget', id: 'image-prompt' },
        ],
      },
      {
        title: 'Consistency, in practice',
        icon: '🎨',
        blocks: [
          { t: 'list', items: ['Keep one **style anchor** per series and paste it into every prompt (the builder saves it).', 'Describe recurring characters the same way every time: age (adult), clothing, one distinctive detail.', 'Reuse the lighting words of the set: deep red, blue-grey, shadows.'] },
          {
            t: 'example',
            title: 'Prompt drift',
            bad: { label: 'Drifting prompts', lines: ['[1] scary cave', '[2] horror cave dark realistic 4k trending', '[3] a cave but creepier'] },
            good: { label: 'Anchored prompts', lines: ['[1] Narrow cave passage, headlamp beam… Style anchor: muted palette, illustrated-photoreal, shallow depth of field.', '[2] Hand-drawn map pinned to wet rock… (same anchor)'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write your series style anchor and save it in the builder.', time: '5 min' },
      { task: 'Add numbered image pointers to your next script before generating anything.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Why one image per turn?',
        options: ['It is cheaper', 'Batching drifts the style and hides mistakes; review each one', 'Gemini is slow', 'No reason'],
        correct: 1,
        explanation: 'Review as you go.',
      },
      {
        question: 'Which is a safety rule for every image?',
        options: ['Always add a logo', 'Adult characters only, no gore, no weapons aimed, no brand logos', 'Use real people’s faces', 'Add readable text'],
        correct: 1,
        explanation: 'Non-negotiable for this channel.',
      },
      {
        question: 'What keeps a series visually consistent?',
        options: ['Different styles per image', 'A saved style anchor + the same character and lighting descriptions', 'Trending keywords', '4K in the prompt'],
        correct: 1,
        explanation: 'Same words in, same look out.',
      },
    ],
  },

  'ai-disclosure': {
    subtitle: 'Every major platform now asks creators to label realistic AI content. For a channel built on "could this be real?", honest labeling is part of the craft.',
    sections: [
      {
        title: 'The rules (dated)',
        icon: '🏷️',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: '**YouTube**: disclose content that is realistic and meaningfully altered or generated (e.g. with AI). Not needed for clearly unrealistic content or minor edits. Set it in Studio during upload. YouTube may add a label itself, and says a disclosure label alone doesn’t change recommendations or monetization eligibility.', sources: [{ label: 'YouTube Help: disclosing altered or synthetic content', url: 'https://support.google.com/youtube/answer/14328491' }, { label: 'YouTube blog: AI labels', url: 'https://blog.youtube/news-and-events/disclosing-ai-generated-content' }] },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: '**TikTok**: creators must label AI-generated content with realistic images, audio or video. TikTok may auto-label content it detects as AI-generated, and an auto label can’t be removed.', sources: [{ label: 'TikTok Support: AI-generated content', url: 'https://support.tiktok.com/en/using-tiktok/creating-videos/ai-generated-content' }] },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: '**Meta (Instagram / Facebook)**: a label is required for photorealistic video or realistic-sounding audio that was digitally created or altered, including with AI. Meta may apply a label if it detects AI, and there may be penalties for not labeling when required.', sources: [{ label: 'Meta Help: identifying AI content', url: 'https://www.meta.com/help/artificial-intelligence/1783222608822690/' }] },
        ],
      },
      {
        title: 'What it means for my videos',
        icon: '🎬',
        blocks: [
          { t: 'table', head: ['Situation', 'Label?'], rows: [['Stylized / illustrated AI B-roll that clearly isn’t real', 'Usually no (unrealistic). When in doubt, label.'], ['Photoreal AI image of a "place" in a mystery story', 'Yes: it could be mistaken for evidence'], ['AI voice (ElevenLabs) narrating any part', 'Yes: realistic audio'], ['Me on camera, normal edit', 'No']] },
          { t: 'claim', kind: 'principle', text: 'Never present an AI image as real evidence in a "could this be real?" story. The thrill depends on trust; faked evidence spends it.' },
          {
            t: 'example',
            title: 'Narrating around an AI image',
            bad: { label: 'Implies evidence', lines: ['Dan ini foto asli dari lokasi kejadian.'] },
            good: { label: 'Honest framing', lines: ['Kira-kira… seperti inilah tempat yang dia gambarkan.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Check your last 5 uploads: any photoreal AI or AI voice without a label? Add the disclosure.', time: '10 min' },
      { task: 'Add "AI disclosure toggled?" to your upload routine (already in the Field Guide pre-publish list).', time: '1 min' },
    ],
    quiz: [
      {
        question: 'A photoreal AI image shows the "cave entrance" in a story. Label it?',
        options: ['No', 'Yes: it is realistic and could be mistaken for real', 'Only on TikTok', 'Only if sponsored'],
        correct: 1,
        explanation: 'Realistic + could mislead = disclose.',
      },
      {
        question: 'According to YouTube, does a disclosure label by itself hurt recommendations?',
        options: ['Yes, heavily', 'YouTube says the label alone doesn’t change recommendations or monetization eligibility', 'It demonetizes the video', 'Unknown'],
        correct: 1,
        explanation: 'Per YouTube’s help and blog.',
      },
      {
        question: 'Which line is honest when showing an AI illustration?',
        options: ['"Ini foto asli dari lokasi"', '"Kira-kira seperti inilah tempatnya"', '"Bukti nyata!"', 'Say nothing and imply it is real'],
        correct: 1,
        explanation: 'Frame it as illustration.',
      },
    ],
  },

  'prompt-library': {
    subtitle: 'Copy-paste prompts for the jobs AI is good at: research, fact-checks, beat sheets, hooks, scoring, titles, comment mining, analytics, and integration ideas.',
    sections: [
      {
        title: 'The library',
        icon: '📚',
        blocks: [{ t: 'widget', id: 'prompt-library' }],
      },
      {
        title: 'How to use it well',
        icon: '🧠',
        blocks: [
          { t: 'list', items: ['Replace every {curly} part. Vague input, vague output.', 'Ask for sources and an "unsure" label in research prompts, then click the sources yourself.', 'Treat hook and title output as raw material. Rewrite the winner in your own voice.', 'Save prompts that work; delete the ones you never reuse.'] },
          {
            t: 'example',
            title: 'From AI hook to my hook',
            bad: { label: 'AI output used as-is', lines: ['Bersiaplah untuk merinding dengan kisah misteri yang sangat menakutkan ini!'] },
            good: { label: 'Rewritten in my voice', lines: ['Dia nulis satu kalimat tiap malam.', 'Malam ketujuh, dia berhenti nulis. Tapi akunnya… masih online.'] },
            takeaway: 'AI drafts; the host decides how it sounds.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Use the "beat sheet" prompt on your next story and hand the result to your editor (or to Thursday-you).', time: '15 min' },
      { task: 'Run the "mine my comments" prompt on your last long-form’s comments.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'What should every research prompt ask for?',
        options: ['Dramatic language', 'Sources plus an "unsure" label, and no invented facts', 'Hashtags', 'A thumbnail'],
        correct: 1,
        explanation: 'Then you verify the sources yourself.',
      },
      {
        question: 'What do you do with AI-generated hooks?',
        options: ['Post them as-is', 'Use them as raw material and rewrite the winner in my voice', 'Ignore them', 'Translate them to English'],
        correct: 1,
        explanation: 'The voice is cast, not crew.',
      },
      {
        question: 'Which prompt walks the funnel of truth with your data?',
        options: ['Title variants', 'Weekly analytics read', 'Image prompt', 'Fact-check'],
        correct: 1,
        explanation: 'It finds the first link that stopped growing.',
      },
    ],
  },
}

export default m9
