import type { ModuleContent } from './types'

const m10: ModuleContent = {
  'brand-identity': {
    subtitle: 'The position isn’t "the horror guy". It is the charismatic host who guides people into rabbit holes: internet mysteries, eerie stories and strange events. That leaves room to grow.',
    sections: [
      {
        title: 'The position',
        icon: '🎭',
        blocks: [
          { t: 'callout', tone: 'key', title: 'Brand line', text: 'A charismatic Indonesian storyteller who turns internet mysteries, eerie stories, and strange events into dramatic, cinematic content. **I am the host guiding the rabbit hole.**' },
          { t: 'table', head: ['"The horror guy"', 'The rabbit-hole host'], rows: [['Lives or dies with one genre', 'Can host any strange story: horror, ARGs, internet history, unsolved events'], ['Format is the star', 'The host is the star'], ['Hard for many sponsors', 'Tech, audio, apps, entertainment all fit']] },
          { t: 'claim', kind: 'principle', text: 'Position on the *role* (host, guide, storyteller), not on the *genre*. Genres trend; roles last.' },
        ],
      },
      {
        title: 'Fixed vs flexible',
        icon: '📌',
        blocks: [
          { t: 'table', head: ['Fixed (the brand)', 'Flexible (the content)'], rows: [['Beanie, gold-frame glasses, black tee, red-lit room', 'Topics, lengths, formats'], ['Cold open, dramatic narration, poetic wording', 'Platforms and posting days'], ['Tone: eerie, polished, slightly playful', 'Series names, cast members'], ['Never: drama farming, political bait, cheap jump-scare slop', 'Experiments (one variable at a time)']] },
          {
            t: 'example',
            title: 'Same look, new territory',
            bad: { label: 'Off-brand experiment', lines: ['[ruangan terang, kaos warna-warni] "Halo guys, hari ini kita review gadget!"'] },
            good: { label: 'On-brand experiment', lines: ['[ruangan merah, beanie, kacamata emas] "Gadget ini dulu dijual bebas. Lalu… semua unitnya ditarik. Diam-diam."'] },
            takeaway: 'Even a new topic should look and sound like a rabbit hole I host.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Write your fixed list (look, voice, tone, nevers) on one card and share it with anyone who edits for you.', time: '10 min' },
    ],
    quiz: [
      {
        question: 'Why position on the role instead of the genre?',
        options: ['Genres trend; a host role lasts and fits more topics and sponsors', 'It sounds nicer', 'Platforms require it', 'No reason'],
        correct: 0,
        explanation: '"Bigger than the horror guy."',
      },
      {
        question: 'Which is fixed brand, not flexible content?',
        options: ['Video length', 'The red-lit set and the cold open', 'Posting day', 'Topic'],
        correct: 1,
        explanation: 'Look and voice are the constant.',
      },
      {
        question: 'A gadget topic could be on-brand if…',
        options: ['It is filmed in a bright room with a cheerful intro', 'It is told as a rabbit hole I host, in the set', 'It has a sponsor', 'It is never on-brand'],
        correct: 1,
        explanation: 'The host makes it fit.',
      },
    ],
  },

  'team-sops': {
    subtitle: 'An editor, an assistant or a manager can multiply the system, or turn me into a full-time explainer. Briefs and SOPs make the difference.',
    sections: [
      {
        title: 'Who does what',
        icon: '👥',
        blocks: [
          { t: 'table', head: ['Role', 'Hand off', 'Keep'], rows: [['Editor', 'Cutting from the beat sheet, B-roll, sound, captions', 'Final cut approval, story pacing'], ['Assistant', 'Pitch tracker, routing DMs, scheduling, comment triage, invoices', 'Final say on brand fit'], ['Agency / manager', 'Finding deals, negotiation, contracts', 'Veto on any brand, creative control, reading every contract']] },
          { t: 'claim', kind: 'principle', text: 'Delegate tasks, not judgment. Anything that changes how the brand looks or sounds needs my approval.' },
        ],
      },
      {
        title: 'The editor brief',
        icon: '🧾',
        blocks: [
          { t: 'list', items: ['Beat sheet with timestamps, lines, on-screen notes, image numbers.', 'Runtime target (Shorts 2:30–3:00 / long-form 10–15 min).', 'Re-hook points marked ✦.', 'Brand rules: red/blue-grey grade, fonts, no jump-scare slop, no meme sound effects in true stories.', 'Deadline + one review round.'] },
          {
            t: 'example',
            title: 'Brief vs no brief',
            bad: { label: 'No brief', lines: ['Bro tolong edit ya, bikin seram, deadline besok.'] },
            good: { label: 'Brief', lines: ['Beat sheet terlampir (12 beat). Target 12 menit. Re-hook di ✦. Grade merah. Gambar AI #1–#14 di folder. Satu kali revisi, draft Kamis 18:00.'] },
            takeaway: 'Two more minutes of writing saves an evening of revisions.',
          },
        ],
      },
      {
        title: 'SOPs',
        icon: '📋',
        blocks: [
          { t: 'steps', items: [{ label: 'Write it while you do it', detail: 'The next time you upload, note every step.' }, { label: 'Make it checkable', detail: 'Turn the notes into a checklist (like the Field Guide pages).' }, { label: 'Hand it off', detail: 'Someone else runs it once while you watch.' }, { label: 'Fix the gaps', detail: 'Update the SOP, not the person.' }] },
        ],
      },
    ],
    doNow: [
      { task: 'Write the upload SOP as a checklist next time you publish.', time: 'during upload' },
      { task: 'Turn your next script into an editor brief using the template above.', time: '15 min' },
    ],
    quiz: [
      {
        question: 'What should never be fully delegated?',
        options: ['Invoices', 'Brand-fit judgment and final creative approval', 'Scheduling', 'B-roll search'],
        correct: 1,
        explanation: 'Delegate tasks, not judgment.',
      },
      {
        question: 'An SOP fails when someone else runs it. Fix what?',
        options: ['The person', 'The SOP', 'Nothing', 'Do it yourself forever'],
        correct: 1,
        explanation: 'Update the document so the next run works.',
      },
      {
        question: 'Which belongs in an editor brief?',
        options: ['Just "make it scary"', 'Beat sheet, runtime target, re-hook points, brand rules, deadline', 'Your rates', 'Analytics passwords'],
        correct: 1,
        explanation: 'Everything the editor needs to work without you.',
      },
    ],
  },

  'brand-comms': {
    subtitle: 'Brands rebook creators who are easy to work with: clear emails, early warnings, on-time delivery, and proof of posting without being asked.',
    sections: [
      {
        title: 'Etiquette that gets rebooked',
        icon: '✉️',
        blocks: [
          { t: 'list', items: ['Reply within one working day, even if it is "aku cek dulu ya".', 'Confirm every agreement in writing: deliverables, dates, links, payment.', 'Warn early if a deadline slips, with a new date.', 'Send proof of posting the same day, and results after 7 days.'] },
          { t: 'claim', kind: 'principle', text: 'Reliability is a rate multiplier. A brand manager who never has to chase you will fight to book you again.' },
        ],
      },
      {
        title: 'Templates',
        icon: '🧩',
        blocks: [
          { t: 'script', script: { label: 'Confirming the deal', lines: ['Halo kak, aku rangkum kesepakatan kita ya:', '1 integrasi di video YouTube (±60 detik, di dalam cerita), tayang [tanggal]. Draft dikirim [tanggal], 1x revisi. Link + kode dari tim kakak. Pembayaran [termin] setelah tayang.', 'Kalau sudah sesuai, aku lanjut produksi.'] } },
          { t: 'script', script: { label: 'Deadline slipping (send early)', lines: ['Halo kak, update: draft akan mundur 2 hari ke [tanggal baru] karena [alasan singkat]. Tanggal tayang tetap aman. Maaf ya, aku kabari lebih awal supaya tim kakak bisa atur jadwal.'] } },
          { t: 'script', script: { label: 'Proof of posting', lines: ['Halo kak, videonya sudah tayang: [link]. Integrasi di menit [mm:ss], link + kode di deskripsi dan komentar yang di-pin.', 'Laporan 7 hari aku kirim tanggal [tanggal].'] } },
          {
            t: 'example',
            title: 'Going quiet vs over-communicating',
            bad: { label: 'Quiet', lines: ['(draft telat 3 hari, nggak ada kabar)'] },
            good: { label: 'Early warning', lines: ['(kabar 2 hari sebelum deadline, tanggal baru, tanggal tayang tetap aman)'] },
            takeaway: 'Late with warning is forgivable. Late in silence is how deals die.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Save the three templates as text shortcuts / email drafts.', time: '10 min' },
      { task: 'For any live deal: send a confirmation summary if you don’t have one in writing.', time: '5 min' },
    ],
    quiz: [
      {
        question: 'Your draft will be 2 days late. When do you tell the brand?',
        options: ['After the deadline', 'As soon as you know, with a new date', 'Never', 'On posting day'],
        correct: 1,
        explanation: 'Early warning keeps trust.',
      },
      {
        question: 'What goes in a proof-of-posting message?',
        options: ['Just "done"', 'Link, integration timestamp, where the link/code is, and when results come', 'Your rates', 'A screenshot of views only'],
        correct: 1,
        explanation: 'Make the brand’s report easy.',
      },
      {
        question: 'Why confirm agreements in writing?',
        options: ['It is polite', 'It prevents scope and payment disputes later', 'Brands require PDFs', 'No reason'],
        correct: 1,
        explanation: 'An email summary is your scope record.',
      },
    ],
  },

  'copyright-ethics': {
    subtitle: 'Retelling ARGs and creepypastas is a craft with rules: credit the creators, transform the work, use licensed music, follow the platform rules for horror, and never turn real victims into entertainment.',
    sections: [
      {
        title: 'Retelling other people’s stories',
        icon: '©️',
        blocks: [
          { t: 'list', items: ['**Credit** the original creator / source in the description, and say it on camera when it matters.', '**Transform**: my narration, structure, analysis and performance, not a re-upload of their footage or full text.', '**Ask** when you can: many ARG and creepypasta authors welcome retellings that credit them.', '**Music** only from licensed / approved libraries.'] },
          { t: 'claim', kind: 'principle', text: 'Not legal advice. "Fair use" is a US legal concept, and Indonesian copyright law has its own rules. When a project is big (a paid product, licensing), ask a lawyer.' },
        ],
      },
      {
        title: 'Platform rules for horror and true crime',
        icon: '📜',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Both YouTube and TikTok have community guidelines that restrict graphic violence and gore, and may age-restrict or limit distribution of disturbing content. Horror is allowed; gratuitous real-world gore is not.', sources: [{ label: 'YouTube Community Guidelines', url: 'https://www.youtube.com/howyoutubeworks/policies/community-guidelines/' }, { label: 'TikTok Community Guidelines', url: 'https://www.tiktok.com/community-guidelines' }] },
        ],
      },
      {
        title: 'Real people, real victims',
        icon: '🕯️',
        blocks: [
          { t: 'list', items: ['No humor about real victims or true crime. Humor is for creepypasta and internet absurdity.', 'Don’t name or speculate about private individuals as suspects.', 'Separate verified facts from theories, out loud.', 'Remember families may watch.'] },
          {
            t: 'example',
            title: 'Handling a real disappearance',
            bad: { label: 'Entertainment first', lines: ['Dan kemungkinan besar pelakunya si tetangga itu, wkwk serem banget.'] },
            good: { label: 'Care first', lines: ['Ini kasus nyata, dan keluarganya masih mencari jawaban.', 'Yang sudah terverifikasi cuma ini. Sisanya teori, dan aku akan bilang jelas mana yang teori.'] },
            takeaway: 'The eerie tone stays; the respect is non-negotiable.',
          },
        ],
      },
    ],
    doNow: [
      { task: 'Add a "Sumber & kredit" line to your description template.', time: '2 min' },
      { task: 'For your next real-case video, mark every line in the script as FACT or THEORY.', time: '15 min' },
    ],
    quiz: [
      {
        question: 'Retelling a creepypasta: which is right?',
        options: ['Re-upload the original reading', 'My own narration and structure, crediting the author', 'Claim it is my original story', 'Use any popular song'],
        correct: 1,
        explanation: 'Transform and credit.',
      },
      {
        question: 'Is humor OK in a real disappearance story?',
        options: ['Yes, it helps retention', 'No: humor is for creepypasta and internet absurdity, never real victims', 'Only in Shorts', 'Only at the end'],
        correct: 1,
        explanation: 'Tone rule.',
      },
      {
        question: '"Fair use" in Indonesia…',
        options: ['Is exactly the US rule', 'Is a US concept; Indonesian law has its own rules, so get legal advice for big projects', 'Doesn’t matter', 'Means anything goes'],
        correct: 1,
        explanation: 'Not legal advice; check locally.',
      },
    ],
  },

  'admin-basics': {
    subtitle: 'Creators who earn commercially in Indonesia are treated as businesses: a NIB through OSS, and content income reported in the annual tax return. General orientation only; verify before acting.',
    sections: [
      {
        title: 'NIB and KBLI',
        icon: '🏛️',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Content creators with **consistent commercial income** are expected to hold a **NIB** (Nomor Induk Berusaha), registered online via **OSS** (oss.go.id). Hobby creators without commercial income are generally not required. Creators were brought into the KBLI 2025 classification (PerBPS No. 7/2025), with an adjustment period that ended mid-June 2026.', sources: [{ label: 'izin.co.id: NIB for content creators (2026)', url: 'https://izin.co.id/blog/nib-konten-kreator/' }, { label: 'Katadata: creators must have a NIB', url: 'https://katadata.co.id/digital/teknologi/6a34a7ab4450f/kreator-konten-wajib-punya-nib-ini-kriteria-dan-kode-kbli-yang-harus-dipilih' }, { label: 'OSS (official)', url: 'https://oss.go.id' }] },
          { t: 'claim', kind: 'mechanic', believed: true, text: '**KBLI 59112** (video production) is the code most often cited for YouTubers/TikTokers who produce and upload video. Sources disagree for some creator types (other codes are cited for influencer/talent work), so pick the code that matches your **main income source** and check the description on OSS.' },
        ],
      },
      {
        title: 'Tax basics',
        icon: '🧾',
        blocks: [
          { t: 'claim', kind: 'mechanic', asOf: 'Nov 2026', text: 'Income from platforms, sponsorships and endorsements is taxable income. Creators are not withheld automatically like employees: they calculate, pay and **report it themselves** in the annual tax return (SPT Tahunan, due by 31 March of the following year) through DJP’s online system.', sources: [{ label: 'pajak.go.id: tax aspects for streamers', url: 'https://www.pajak.go.id/id/artikel/ishowspeed-sambangi-indonesia-yuks-kenali-aspek-pajak-streamer' }, { label: 'pajak.go.id: taxing YouTubers', url: 'https://www.pajak.go.id/id/artikel/pemajakan-baru-youtuber-bergegaslah-lakukan-ini' }] },
          { t: 'claim', kind: 'mechanic', believed: true, text: 'Rates and schemes differ by income type and have changed with DJP’s system migration (Coretax). Check current rules on pajak.go.id or with a tax consultant before filing.' },
          { t: 'list', items: ['Keep a simple income log per month and per source (platform, sponsor, affiliate).', 'Keep invoices and payment proofs in one folder.', 'Book a consultant once a year if the numbers grow.'] },
          { t: 'example', title: 'Admin as part of the system', text: 'Deals and AdSense arrive from different places at different times. A monthly 15-minute admin slot (log income, file invoices) is cheaper than a March panic.', takeaway: 'Admin goes in the weekly loop, not in "nanti aja".' },
        ],
      },
    ],
    doNow: [
      { task: 'Check on oss.go.id whether you have a NIB and which KBLI it lists; compare with KBLI 59112’s description.', time: '20 min' },
      { task: 'Create one "Admin" folder for invoices and payment proofs, and a monthly income log (private, not in any public repo).', time: '15 min' },
    ],
    quiz: [
      {
        question: 'Who generally needs a NIB as a creator?',
        options: ['Everyone with an account', 'Creators with consistent commercial income', 'Only companies', 'Nobody'],
        correct: 1,
        explanation: 'Hobby creators without commercial income are generally not required.',
      },
      {
        question: 'Is content income withheld automatically like a salary?',
        options: ['Yes, always', 'Generally no: creators calculate, pay and report it themselves', 'Only AdSense', 'Only sponsorships'],
        correct: 1,
        explanation: 'Self-assessment; report in the annual SPT.',
      },
      {
        question: 'Sources disagree on the KBLI code. What do you do?',
        options: ['Pick any', 'Choose the code matching your main income source and verify on OSS (or ask a consultant)', 'Skip registration', 'Use two random codes'],
        correct: 1,
        explanation: 'Match the main activity; verify officially.',
      },
    ],
  },

  'creator-mind': {
    subtitle: 'When content becomes your main work, it is a change of management, not an escape. The grind stays; now it is for you. That changes how tiredness feels, and it needs guardrails from day one.',
    sections: [
      {
        title: 'Two kinds of tired',
        icon: '🫥',
        blocks: [
          { t: 'table', head: ['Corporate tired', 'Creator tired'], rows: [['Work ends on Friday', 'Work never ends, because it is "for you"'], ['A bad sprint is the company’s problem', 'A bad video feels personal'], ['Fixed salary', 'Every dip in views feels like income anxiety'], ['Colleagues around', 'Mostly alone']] },
          { t: 'claim', kind: 'principle', text: 'Creator tiredness doesn’t come from hours alone. It comes from no edges: no end to the day, no separation between self-worth and view counts.' },
        ],
      },
      {
        title: 'Guardrails from day one',
        icon: '🛡️',
        blocks: [
          { t: 'list', items: ['**Office hours and a real day off.** Put both in the calendar.', '**Judge yourself by the system, not single videos**: "Did I ship? Did I test?" not "Did it go viral?"', '**The gym is non-negotiable.** It is the performance’s maintenance.', '**One person outside work** you talk to regularly.', '**A scheduled 12-month review**: a checkpoint for adjusting strategy, not a trigger to quit.'] },
          { t: 'claim', kind: 'principle', text: 'The performance is the first thing to degrade when you’re tired: energy, timing, the poetic edge. Rest protects the product.' },
          {
            t: 'example',
            title: 'Sunday night',
            bad: { label: 'Without guardrails', lines: ['Jam 1 pagi, refresh analytics. Video kemarin turun. Berarti aku gagal.'] },
            good: { label: 'With guardrails', lines: ['Hari libur. Analytics ditutup. Senin isi scorecard: ship 7, tes 1, libur 1. Sistem jalan.'] },
          },
        ],
      },
    ],
    doNow: [
      { task: 'Put office hours and a weekly day off in your calendar as recurring events.', time: '5 min' },
      { task: 'Put a "12-month review" event in the calendar, a year from today.', time: '2 min' },
    ],
    quiz: [
      {
        question: 'What makes creator tiredness different?',
        options: ['More hours', 'No edges: work never ends, and self-worth gets tied to views', 'Less money', 'Nothing'],
        correct: 1,
        explanation: 'Edges are the fix: hours, days off, system-based judgment.',
      },
      {
        question: 'What is the 12-month review?',
        options: ['A deadline to quit', 'A checkpoint for adjusting strategy', 'A tax filing', 'An analytics report'],
        correct: 1,
        explanation: 'Not a quit trigger.',
      },
      {
        question: 'What degrades first when you are tired?',
        options: ['Thumbnails', 'The performance: energy, timing, the poetic edge', 'Upload speed', 'Hashtags'],
        correct: 1,
        explanation: 'Rest protects the product the audience comes for.',
      },
    ],
  },

  focus: {
    subtitle: 'Half-doing two things is the pattern to avoid. Park side projects with a clear unlock condition, and use big dreams as motivation, not as metrics.',
    sections: [
      {
        title: 'No side lanes',
        icon: '🎯',
        blocks: [
          { t: 'p', text: 'Side lanes (trading, other hustles, a new platform "just to try") split attention. Each feels small, but together they eat the hours the two lanes need.' },
          { t: 'claim', kind: 'principle', text: 'Park, don’t kill. Write the side project down with an **unlock condition**: the measurable point at which it is allowed back in.' },
          { t: 'table', head: ['Side project', 'Parked until…'], rows: [['A new platform', 'The two lanes have run 8 weeks without a missed floor'], ['A big original-fiction epic', 'Memberships prove fans will pay for fiction'], ['Any non-content hustle', 'The 12-month review, and only if the content system is stable']] },
        ],
      },
      {
        title: 'Dreams vs metrics',
        icon: '🏎️',
        blocks: [
          { t: 'p', text: 'A dream (a supercar, a studio) is fine as motivation, but a bad metric: it moves once, at the end. Track **monthly content income weekly**. The dream is what that number buys later.' },
          {
            t: 'example',
            title: 'Motivation vs measurement',
            bad: { label: 'Dream as metric', lines: ['Kapan ya aku bisa beli mobil itu… (cek harga mobil tiap malam)'] },
            good: { label: 'Dream as motivation, number as metric', lines: ['Foto mobilnya di wallpaper. Yang aku cek tiap minggu: tren pemasukan konten bulan ini, di scorecard.'] },
            takeaway: 'Look at the dream for energy. Look at the trend line for decisions.',
          },
          { t: 'widget', id: 'weekly-scorecard' },
        ],
      },
    ],
    doNow: [
      { task: 'List every side project in your head. Give each one an unlock condition, or drop it.', time: '10 min' },
      { task: 'Add "content income trend" to your weekly review.', time: '1 min' },
    ],
    quiz: [
      {
        question: 'What do you do with an exciting side project?',
        options: ['Start it now in parallel', 'Park it with a measurable unlock condition', 'Delete the idea', 'Ask the audience'],
        correct: 1,
        explanation: 'Park, don’t kill; and don’t half-do two things.',
      },
      {
        question: 'Why is a dream a bad metric?',
        options: ['It is unrealistic', 'It only moves once, at the end; there is no weekly feedback', 'It is private', 'It isn’t'],
        correct: 1,
        explanation: 'Track monthly content income weekly instead.',
      },
      {
        question: 'Which is a good unlock condition?',
        options: ['"When I feel ready"', '"After 8 weeks of the two lanes with no missed floor"', '"Someday"', '"When it trends"'],
        correct: 1,
        explanation: 'Measurable and tied to the core system.',
      },
    ],
  },
}

export default m10
