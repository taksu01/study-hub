import type { ModuleContent } from './types'

const m0: ModuleContent = {
  'priority-stack': {
    subtitle: 'Four priorities, in a fixed order. When two of them collide, the higher one wins, and knowing that ahead of time saves you from re-deciding it every week.',
    sections: [
      {
        title: 'The order',
        icon: '🧭',
        blocks: [
          {
            t: 'steps',
            items: [
              { label: 'Views', detail: 'Nothing else exists without attention. Reach is the oxygen for brand, money and enjoyment.' },
              { label: 'Brand', detail: 'Views that build *me*: the host, the voice, the red room. Brand is what makes views repeatable and sponsor-safe.' },
              { label: 'Money', detail: 'Brand turned into income: AdSense, deals, conversions, owned products. Money funds the next year of views.' },
              { label: 'Enjoyment', detail: 'Not last because it matters least. It is last because it is the one I protect with *systems* (days off, lanes), not with topic choices.' },
            ],
          },
          { t: 'claim', kind: 'principle', text: 'A priority order is a tie-breaker, not a ranking of importance. When a decision is unclear, ask which of the four it serves, then let the higher one win.' },
        ],
      },
      {
        title: 'Why conversion now gets extra weight',
        icon: '🎯',
        blocks: [
          { t: 'p', text: 'Views still come first. But past a certain size, more views alone stop moving income. The bridge from views to money is **proven conversion**: data showing people *act* when I ask. That is what makes brands rebook and opens performance deals.' },
          { t: 'callout', tone: 'key', title: 'The updated rule', text: 'Views → Brand → Money → Enjoyment still holds. Inside "Money", the priority is **conversion proof first**, rate cards second.' },
        ],
      },
      {
        title: 'Collisions, decided in advance',
        icon: '⚔️',
        blocks: [
          {
            t: 'table',
            head: ['Collision', 'Winner', 'Why'],
            rows: [
              ['Trending political topic vs my brand', 'Brand', 'Politics has failed for me on TikTok and breaks the tone rules. Views that damage brand are borrowed views.'],
              ['A sponsor that pays well but is gambling / vape', 'Brand', 'Never-list. Money that costs brand costs future money.'],
              ['A 47-minute epic I love vs a weekly 12-minute retelling', 'Views + Money', 'Runtime and edit cost killed the epic, not the format. Enjoyment is protected elsewhere.'],
              ['Filming on my day off vs the buffer running low', 'Enjoyment (with a system)', 'Fix the buffer with batching, not by eating the day off.'],
            ],
          },
          {
            t: 'example',
            title: 'The ARG epic that was too long',
            text: 'A 47-minute ARG retelling ("Winter of 83") was a great format. Its length produced very low retention and revenue. The format was right; the runtime and edit cost were wrong.',
            takeaway: 'Enjoyment of the craft is real, but it does not get to override views and money on the same decision. Put the epic energy into a modular series instead.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write the four priorities on the first page of your script notebook / Notion.', time: '2 min' },
      { task: 'Look at the last decision you hesitated on this week. Which priority should have won?', time: '5 min' },
    ],
    quiz: [
      {
        question: 'A trending war-related story could get big TikTok views this week. What does the priority stack say?',
        options: ['Views win, so post it', 'Brand wins: politics/war has failed for me and breaks the tone rules', 'Money wins if a sponsor is attached', 'Enjoyment decides'],
        correct: 1,
        explanation: 'Views are first, but views that damage the brand are borrowed. Sensitive world affairs have underperformed on TikTok for me and sit outside the tone rules.',
      },
      {
        question: 'Why is Enjoyment last in the order?',
        options: ['Because it does not matter', 'Because it is protected by systems (days off, lanes), not by topic choices', 'Because money buys enjoyment', 'It is a mistake; it should be first'],
        correct: 1,
        explanation: 'Enjoyment is protected structurally: office hours, a real day off, two lanes. It does not need to win topic decisions to be safe.',
      },
      {
        question: 'Inside "Money", what gets priority now?',
        options: ['A bigger rate card', 'More pitches per week', 'Proven conversion data', 'More Shorts'],
        correct: 2,
        explanation: 'Conversion proof is what makes brands rebook and opens performance deals. A rate card without proof is a guess.',
      },
    ],
  },

  'funnel-of-truth': {
    subtitle: 'Income is the last link in a chain. When it is flat, the mistake is to fix the last link first. Walk left until you find the first one that stopped growing.',
    sections: [
      {
        title: 'The chain',
        icon: '🔗',
        blocks: [
          { t: 'p', text: '**Shorts reach → subscribers → long-form views → ad revenue + sponsor appeal → deals → income.** Each link feeds the next. A link can only grow as fast as the one to its left allows.' },
          { t: 'claim', kind: 'principle', text: 'Shorts and long-form are two businesses. Shorts are judged by the subscribers and long-form views they create; long-form is judged by revenue and returning viewers. Never judge Shorts by ad revenue or long-form by raw views.' },
        ],
      },
      {
        title: 'Walk left',
        icon: '👣',
        blocks: [
          { t: 'p', text: 'Start at income. Ask "is the link to the left growing?" Keep walking left while the answer is no. The first link that *is* growing tells you where the break is: right after it.' },
          { t: 'widget', id: 'funnel-of-truth' },
          { t: 'callout', tone: 'tip', title: 'Compare like with like', text: 'Use the last 28 days vs the 28 before. Single days and single videos lie.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'Huge TikTok numbers, monetization that lags',
            text: 'My TikTok audience is far larger than my YouTube one (see the home snapshot). If income is flat, the instinct is "pitch more brands". Walking left often says something else: Shorts reach is growing, but the Shorts → long-form link is weak because many Shorts end without a CTA.',
            bad: { label: 'Instinct', lines: ['Income flat → kirim 20 pitch minggu ini.'] },
            good: { label: 'Walk left', lines: ['Income flat → deals? flat → long-form views? flat → subscribers? naik → yang putus: subscriber → long-form.', 'Fix: tiap Short ada CTA + related video ke long-form-nya.'] },
            takeaway: 'Fix the first broken link, not the loudest one.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Run the walk-left widget with this month’s real numbers (YouTube Studio + vidIQ).', time: '10 min' },
      { task: 'Write the broken link and ONE fix on a sticky note above your desk.', time: '2 min' },
    ],
    quiz: [
      {
        question: 'Income is flat. Deals are flat. Ad revenue and sponsor appeal are flat. Long-form views are growing. Where is the break?',
        options: ['Shorts reach', 'Long-form views → ad revenue/sponsor appeal', 'Deals → income', 'Nowhere'],
        correct: 1,
        explanation: 'Walking left, long-form views is the first link still growing, so the break is the next link: views are not turning into revenue or sponsor appeal (mix, runtime, conversion proof).',
      },
      {
        question: 'How should a Short be judged?',
        options: ['By its ad revenue', 'By the subscribers and long-form views it creates', 'By likes only', 'By how long it took to make'],
        correct: 1,
        explanation: 'Shorts are the reach engine. Their job is to feed the money engine, so they are judged by what they feed into it.',
      },
      {
        question: 'Why compare 28-day windows instead of single days?',
        options: ['Platforms require it', 'Single days and single videos are noisy and mislead decisions', 'It looks better', 'Because RPM changes daily'],
        correct: 1,
        explanation: 'One video can spike or flop for reasons unrelated to the system. Windows show the trend.',
      },
    ],
  },

  'how-to-use': {
    subtitle: 'This hub has two modes. Course mode is for learning once, in order. Field Guide mode is for the two minutes before you film, publish, plan or sign.',
    sections: [
      {
        title: 'Two modes',
        icon: '🗺️',
        blocks: [
          {
            t: 'table',
            head: ['', 'Course mode', 'Field Guide mode'],
            rows: [
              ['When', 'A focused hour, once per lesson', 'Right before the work'],
              ['Where', 'Sidebar → modules, in order', 'Field Guide button (top of sidebar)'],
              ['What you get', 'Concept → why it matters for me → my example → do this now → quiz', 'Checklists, the weekly loop, scoring card, deal scope, scorecard, glossary'],
              ['Done when', 'Quiz answered + "Do this now" ticked + marked complete', 'Every box ticked'],
            ],
          },
        ],
      },
      {
        title: 'How to read the tags',
        icon: '🏷️',
        blocks: [
          { t: 'claim', kind: 'principle', text: 'Evergreen ideas that hold on any platform, any year. Safe to rely on.' },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'How a platform behaves. Always dated and sourced, because platforms change. If the date is old, re-check the source before acting.', sources: [{ label: 'Example: YouTube Help Center', url: 'https://support.google.com/youtube' }] },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'Dashed border = community observation, not official guidance. Treat it as a hypothesis to test.' },
          { t: 'claim', kind: 'mydata', asOf: 'Nov 2026', text: 'Something from my own channel, with the date it was true.' },
        ],
      },
      {
        title: 'The tools',
        icon: '🛠️',
        blocks: [
          { t: 'p', text: 'Seven tools live in **Tools** and inside the lessons that teach them: Topic Scorer, Hook Lab, Funnel Mapper, Two-Engine Calculator, Trend Brand Filter, Weekly Planner, Weekly Scorecard. Everything you type stays in this browser. Nothing is uploaded.' },
          { t: 'example', title: 'A bad week, handled by the hub', text: 'Tired, buffer low, no ideas. Instead of opening TikTok and doom-scrolling for "inspiration": open Field Guide → Weekly loop → switch the planner to **Crunch** → post 3 Shorts from the buffer + 1 long-form from the beat template.', takeaway: 'The hub is built for the bad week, not the good one.' },
        ],
      },
    ],
    doNow: [
      { task: 'Add this hub to your phone home screen (browser menu → Add to Home Screen).', time: '1 min' },
      { task: 'Open Field Guide → Pre-film checklist before your next recording.', time: '2 min' },
    ],
    quiz: [
      {
        question: 'A claim has a dashed border and "Believed · community observation". What should you do?',
        options: ['Treat it as official', 'Treat it as a hypothesis and test it', 'Ignore it completely', 'Report it'],
        correct: 1,
        explanation: 'Community observations can be useful, but they are not official platform guidance. Test before you build on them.',
      },
      {
        question: 'It is 10 minutes before recording. Which mode?',
        options: ['Course mode, Module 2', 'Field Guide → Pre-film checklist', 'Read the glossary', 'Skip it'],
        correct: 1,
        explanation: 'Field Guide mode exists exactly for the minutes before the work.',
      },
      {
        question: 'Where do numbers you type into the tools go?',
        options: ['To the public repo', 'To a server', 'Only this browser’s local storage', 'To YouTube'],
        correct: 2,
        explanation: 'All tools are client-side. Data stays in the browser on this device.',
      },
    ],
  },
}

export default m0
