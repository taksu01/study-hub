import type { ModuleContent, Source } from './types'

const TT_NEWSROOM: Source = { label: 'TikTok Newsroom: How TikTok recommends videos #ForYou', url: 'https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you/' }
const TT_TRANSPARENCY: Source = { label: 'TikTok Transparency: recommendation system', url: 'https://www.tiktok.com/transparency/recommendation-system/' }
const YT_HOW: Source = { label: 'How YouTube Works: recommendations', url: 'https://www.youtube.com/howyoutubeworks/recommendations/' }
const YT_HELP_REC: Source = { label: 'YouTube Help: how recommendations work', url: 'https://support.google.com/youtube/answer/16089387' }
const YT_BLOG_REC: Source = { label: 'YouTube blog: on YouTube’s recommendation system', url: 'https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/' }

const m3: ModuleContent = {
  'tiktok-fyp': {
    subtitle: 'TikTok shows videos to people based on what each person does, not on how famous the creator is. That is why it is my testing ground: every video gets judged on its own.',
    sections: [
      {
        title: 'What TikTok says it uses',
        icon: '📡',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'The For You feed ranks videos with a mix of signals: **user interactions** (likes, shares, follows, comments, content the viewer creates), **video information** (captions, sounds, hashtags) and **device/account settings** (weighted less). Signals are combined into a prediction of how likely each viewer is to interact with a video.', sources: [TT_NEWSROOM, TT_TRANSPARENCY] },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Strong signals weigh more than weak ones. TikTok’s own example: finishing a longer video from beginning to end is a strong indicator of interest.', sources: [TT_NEWSROOM] },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'The feed avoids showing two videos in a row with the same sound or from the same creator. Duplicate content, spam, and videos still under review can be ineligible.', sources: [TT_TRANSPARENCY] },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'New videos are first shown to a small test group, then pushed wider if that group watches, rewatches, shares and saves. TikTok does not publish this as a fixed rule or its exact weightings.' },
        ],
      },
      {
        title: 'What it means for me',
        icon: '🎭',
        blocks: [
          { t: 'list', items: ['**Completion and rewatches** reward cold opens and payoffs. Story Shorts that hold to the end beat clips.', '**Shares** reward "kamu harus lihat ini" moments: the creepiest frame, the rule people want to test on friends.', '**Saves** reward reference value: a JANGAN list, a "part 1 of 3".', '**Search**: say the key words out loud and put them in the caption, e.g. "ARG", "misteri internet", the case name. People search mysteries by name.'] },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'TikTok search reads captions, on-screen text and spoken words. Naming the mystery clearly helps people find it weeks later.' },
          {
            t: 'example',
            title: 'Politics vs mysteries on TikTok',
            text: 'Politics, war and sensitive world affairs have failed for me on TikTok. Internet and global mysteries keep working. The For You feed matches content to the interests a viewer has shown, and my audience has shown horror and mystery.',
            takeaway: 'The algorithm doesn’t punish a topic. It just keeps matching me with people who came for rabbit holes.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Check your last 6 TikToks: which had the highest completion, and what did its first 3 seconds do?', time: '10 min' },
      { task: 'Add the mystery’s name to the caption and say it aloud in your next 3 TikToks.', time: '3 min' },
    ],
    quiz: [
      {
        question: 'According to TikTok, which counts as a strong signal?',
        options: ['Having many followers', 'Finishing a longer video from beginning to end', 'Posting at 7pm', 'Using 30 hashtags'],
        correct: 1,
        explanation: 'TikTok’s own example of a strong indicator is watching a longer video to the end.',
      },
      {
        question: 'The "small test group first" idea is marked as believed. Why?',
        options: ['It is officially documented with numbers', 'It is a widely shared community observation, not a published rule', 'It is false', 'It only applies to YouTube'],
        correct: 1,
        explanation: 'Treat it as a working model, not an official mechanic.',
      },
      {
        question: 'Why does saying the case name aloud help?',
        options: ['It adds hashtags automatically', 'TikTok search is believed to read spoken words, captions and on-screen text', 'It increases RPM', 'It doesn’t'],
        correct: 1,
        explanation: 'Mystery viewers search by name. Make the video findable.',
      },
    ],
  },

  'youtube-longform': {
    subtitle: 'YouTube recommends videos that viewers click AND are glad they watched. Packaging earns the click; the story earns the satisfaction. You need both.',
    sections: [
      {
        title: 'Three doors in',
        icon: '🚪',
        blocks: [
          {
            t: 'table',
            head: ['Surface', 'Main signal (official)', 'For me'],
            rows: [
              ['Browse (home)', 'The viewer’s watch history', 'Returning viewers see my new upload: series + consistency feed this'],
              ['Suggested (up next)', 'The video being watched right now', 'Sit next to similar retellings: clear topic, strong end screens'],
              ['Search', 'Relevance to the query, plus engagement and quality', 'Name the mystery in title and description; evergreen cases keep earning'],
            ],
          },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'The homepage relies mainly on watch history; for the next video, the video currently being watched is the main signal.', sources: [YT_HOW, YT_HELP_REC] },
        ],
      },
      {
        title: 'What YouTube measures',
        icon: '📏',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'YouTube combines **clicks, watch time, survey responses, shares, likes and dislikes** to estimate satisfaction. Survey responses ("rate this video") measure *valued* watch time, not just minutes. The weight of each signal varies by viewer and topic.', sources: [YT_BLOG_REC, YT_HELP_REC] },
          { t: 'claim', kind: 'principle', text: 'Think **CTR × watch time × satisfaction**. A great title with a disappointing video loses on satisfaction; a great video with a weak title never gets the click.' },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'Returning viewers are a strong sign of a healthy channel. YouTube doesn’t publish a "returning viewer boost", but Browse runs on watch history, so people who keep watching me keep being shown my uploads.' },
        ],
      },
      {
        title: 'My example',
        icon: '🎬',
        blocks: [
          {
            t: 'example',
            title: 'ARG retellings vs original fiction',
            text: 'ARG and serialized retellings earn most of my long-form revenue. Original fiction long-form barely earned. Retellings have **search and suggested demand** (people look for the case by name and watch similar channels), while original fiction starts with zero demand and depends entirely on Browse.',
            takeaway: 'Use retellings as the long-form backbone. Grow original fiction in Shorts, where the recurring cast builds demand first.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'YouTube Studio → Analytics → Content → traffic sources for your top 3 long-forms. Note Browse vs Suggested vs Search.', time: '10 min' },
      { task: 'Put the case name in the first 60 characters of the title and the first line of the description of your next upload.', time: '2 min' },
    ],
    quiz: [
      {
        question: 'What is the main signal for "up next" (Suggested)?',
        options: ['Upload time', 'The video the viewer is watching right now', 'Subscriber count', 'Video length'],
        correct: 1,
        explanation: 'YouTube says the current video is the main signal for the next one.',
      },
      {
        question: 'A video has high CTR but viewers leave fast and rate it poorly. What happens?',
        options: ['It is pushed harder', 'It loses on satisfaction signals and stops being recommended', 'Nothing', 'CTR is all that matters'],
        correct: 1,
        explanation: 'Clicks open the door; satisfaction decides if YouTube keeps opening it.',
      },
      {
        question: 'Why did ARG retellings outearn original fiction on long-form?',
        options: ['They are shorter', 'They have existing search and suggested demand', 'They use more AI', 'Luck'],
        correct: 1,
        explanation: 'People already search for and watch those cases. Original fiction has to build demand from zero.',
      },
    ],
  },

  'shorts-system': {
    subtitle: 'Shorts and long-form run on different feeds, different viewer moods, and different money. Treat them as two businesses that pass viewers between each other.',
    sections: [
      {
        title: 'Two systems',
        icon: '⚙️',
        blocks: [
          { t: 'claim', kind: 'principle', text: 'A Shorts viewer is swiping in a feed; a long-form viewer chose a video and sat down. Same person, different mood. Most Shorts viewers will not click through, and that is normal. The goal is enough of them to feed long-form.' },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Shorts ad revenue works differently from long-form: ads from the Shorts Feed go into a monthly **Creator Pool**, split by views (after music licensing costs), and monetizing creators keep **45%** of their allocated share.', sources: [{ label: 'YouTube Help: Shorts monetization policies', url: 'https://support.google.com/youtube/answer/12504220' }] },
          { t: 'claim', kind: 'principle', text: 'That is why Shorts earn very little per view compared with long-form. Never judge a Short by its ad revenue.' },
          { t: 'widget', id: 'two-engine' },
        ],
      },
      {
        title: 'How a Short feeds long-form',
        icon: '🌉',
        blocks: [
          { t: 'steps', items: [{ label: 'Same story, different door', detail: 'The Short teases one unsettling detail from the long-form, not a summary.' }, { label: 'Spoken CTA at the peak', detail: '"Full ceritanya di YouTube…" right after the hook pays off.' }, { label: 'Related-video link', detail: 'Set the Short’s related video to the matching long-form (Studio, desktop).' }, { label: 'Many bridges', detail: '≥3 Shorts per long-form, spread across the week.' }] },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Links in Shorts descriptions and comments are not clickable; the related-video link is the built-in bridge, and it can point to any video on the same channel.', sources: [{ label: 'YouTube Help: links update', url: 'https://support.google.com/youtube/answer/13748639' }, { label: 'YouTube Help: related video', url: 'https://support.google.com/youtube/answer/14075157' }] },
          {
            t: 'example',
            title: 'Tease vs summary',
            bad: { label: 'Summary Short', lines: ['Jadi intinya, akun misterius ini ternyata cuma proyek seni. Full-nya di YouTube.'] },
            good: { label: 'Tease Short', lines: ['Postingan ketujuh dari akun ini cuma satu kalimat.', 'Orang yang paling pertama nge-reply… akunnya hilang besoknya.', 'Kalimatnya apa? Ada di video YouTube aku.'] },
            takeaway: 'A summary closes the loop, so nobody needs to click. A tease leaves it open.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Check the related-video link on every Short from the last 2 weeks.', time: '10 min' },
      { task: 'Write 3 tease Shorts for your next long-form (each a different detail).', time: '15 min' },
    ],
    quiz: [
      {
        question: 'How do monetizing creators earn from Shorts ads?',
        options: ['Per ad on their own video, like long-form', 'From a monthly Creator Pool split by views, keeping 45% of their share', 'Not at all', 'Only from sponsors'],
        correct: 1,
        explanation: 'Shorts Feed ad revenue is pooled and allocated by views; creators keep 45% of their allocation.',
      },
      {
        question: 'Why does a summary Short convert worse than a tease?',
        options: ['It is longer', 'It closes the loop, so there is no reason to click', 'Summaries are banned', 'It doesn’t'],
        correct: 1,
        explanation: 'Curiosity drives the click. Don’t spend it inside the Short.',
      },
      {
        question: 'Most Shorts viewers don’t click to long-form. What does that mean?',
        options: ['Stop making Shorts', 'Normal: they are in swipe mode; build many bridges so enough cross over', 'Shorts are broken', 'Add more hashtags'],
        correct: 1,
        explanation: 'Different mood. Volume of bridges is the answer.',
      },
    ],
  },

  'reels-facebook': {
    subtitle: 'Instagram rewards watch time, likes and especially sends. Facebook is not core, so keep it simple and only pursue it if monetization makes sense.',
    sections: [
      {
        title: 'Instagram Reels',
        icon: '📸',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Instagram’s head (Adam Mosseri) has named **watch time, likes and sends** as the most important ranking signals, and advised reading insights as **average watch time, likes per reach and sends per reach**.', sources: [{ label: 'Social Media Today (2025): Instagram shares algorithm insights', url: 'https://www.socialmediatoday.com/news/instagram-shares-algorithm-2025/738034/' }] },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'Likes weigh slightly more for reaching existing followers; sends weigh slightly more for reaching non-followers. Reported by third-party guides summarizing Mosseri; not an official weighting.' },
          { t: 'list', items: ['**Sends** = "kirim ke temen yang penakut". Design a moment worth sending.', 'Watch time favors the same cold opens as TikTok.', 'IG is where "me" content builds MOFU: the set, the process, life around the stories.'] },
          {
            t: 'example',
            title: 'A Reel built for sends',
            bad: { label: 'Repost with TikTok framing', lines: ['(Reel yang sama persis, caption: "full di TikTok ya")'] },
            good: { label: 'Native, send-worthy', lines: ['Kirim ini ke temen kamu yang suka naik tangga darurat sendirian.', 'Jangan hitung lantainya.'] },
          },
        ],
      },
      {
        title: 'Facebook',
        icon: '📘',
        blocks: [
          { t: 'claim', kind: 'mydata', asOf: 'Sep 2026', text: 'Facebook is not core for me (~26K followers). It is open only if monetization makes sense.' },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'Meta’s monetization programs and eligibility rules change often. Check Professional Dashboard → Monetization for what is available to your page right now before investing time.' },
          { t: 'list', items: ['Cost rule: Facebook only gets content I already made (zero extra filming).', 'Review once a quarter: if it earns or grows meaningfully, give it a scheduled repost slot; if not, leave it.'] },
        ],
      },
    ],
    doNow: [
      { task: 'In IG Insights, compare sends per reach on your last 5 Reels. What did the top one do differently?', time: '10 min' },
      { task: 'Open Facebook Professional Dashboard → Monetization and note what you are eligible for today.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Which three signals has Instagram named as most important?',
        options: ['Hashtags, captions, posting time', 'Watch time, likes, sends', 'Followers, comments, saves', 'Views, shares, bio link'],
        correct: 1,
        explanation: 'Watch time, likes and sends, read per reach.',
      },
      {
        question: 'Why ask viewers to "kirim ke temen"?',
        options: ['It is banned', 'Sends are a key signal, especially for reaching non-followers', 'It increases RPM', 'It doesn’t matter'],
        correct: 1,
        explanation: 'Sends spread content to new people. Design a send-worthy moment.',
      },
      {
        question: 'What is the rule for Facebook effort?',
        options: ['Film exclusive content', 'Zero extra filming: only content already made, reviewed quarterly', 'Post daily originals', 'Ignore it forever'],
        correct: 1,
        explanation: 'Not core. Low cost, reviewed on a schedule.',
      },
    ],
  },

  myths: {
    subtitle: 'Most algorithm folklore is about timing tricks and secret punishments. Most of the time, the boring answer is right: the video wasn’t strong enough for the audience it was shown to.',
    sections: [
      {
        title: 'Myth vs fact',
        icon: '🧿',
        blocks: [
          {
            t: 'table',
            head: ['Myth', 'What we actually know'],
            rows: [
              ['"There is a magic posting hour."', 'Timing affects the first hours, not the ceiling. Post when *your* audience is active. Mine is active at night. (Community observation.)'],
              ['"More hashtags = more reach."', 'Hashtags and captions describe the video; they are one input among many. A few accurate ones beat 30 generic ones.'],
              ['"I’m shadowbanned."', 'Platforms do make some content ineligible for recommendation (guideline issues, duplicates, spam). But a sudden dip is usually a weaker video, or a topic the audience didn’t want.'],
              ['"Delete flops to save the channel."', 'No official evidence that deleting helps, and you lose the data. Unlist only if it misrepresents you.'],
              ['"Big accounts get pushed automatically."', 'TikTok says follower count isn’t a direct factor; more followers just means more people likely to engage.'],
            ],
          },
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'TikTok states that neither follower count nor past high-performing videos are direct factors in its recommendation system, and that some content (duplicates, spam, content under review) can be ineligible for For You.', sources: [TT_NEWSROOM, TT_TRANSPARENCY] },
        ],
      },
      {
        title: 'Diagnose before you blame',
        icon: '🩺',
        blocks: [
          { t: 'steps', items: [{ label: 'Compare to the channel average', detail: 'Is it really a flop, or normal variance?' }, { label: 'Check the first 3 seconds / 30 seconds', detail: 'Did the open hold?' }, { label: 'Check the topic', detail: 'Is it a rabbit hole my audience asked for, or a generic local ghost story?' }, { label: 'Check guidelines', detail: 'Graphic content, real victims, sensitive topics can limit distribution.' }] },
          {
            t: 'example',
            title: '"Shadowbanned" after a generic ghost story',
            text: 'Generic local ghost stories underperform my internet/global mysteries. A dip after one isn’t a ban. The audience voted.',
            bad: { label: 'Reaction', lines: ['Kayaknya aku kena shadowban deh.'] },
            good: { label: 'Diagnosis', lines: ['Topiknya generik, hook-nya pelan. Minggu depan balik ke misteri internet, cold open.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Next time a video flops, run the 4 diagnosis steps before changing anything.', time: '10 min' },
      { task: 'Write your audience’s active hours from your analytics on a sticky note.', time: '3 min' },
    ],
    quiz: [
      {
        question: 'A video gets half your usual views. Most likely explanation?',
        options: ['Shadowban', 'Normal variance or a weaker hook/topic', 'Wrong hashtags', 'Posting at 6pm'],
        correct: 1,
        explanation: 'Start with the video and the topic before suspecting punishment.',
      },
      {
        question: 'Should you delete flops?',
        options: ['Yes, always', 'No official evidence it helps, and you lose the data; unlist only if it misrepresents you', 'Delete everything older than a month', 'Only on TikTok'],
        correct: 1,
        explanation: 'Keep the data; learn from it.',
      },
      {
        question: 'Is follower count a direct factor in TikTok recommendations?',
        options: ['Yes, the biggest one', 'TikTok says no; followers just mean more potential engagement', 'Only for verified accounts', 'Only on weekends'],
        correct: 1,
        explanation: 'TikTok says neither follower count nor past hits are direct factors.',
      },
    ],
  },
}

export default m3
