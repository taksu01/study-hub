export interface Term {
  term: string
  def: string
  /** lesson where it is taught: [moduleId, lessonId] */
  see?: [string, string]
}

export const GLOSSARY: Term[] = [
  { term: 'TOFU', def: 'Top of funnel. Content whose job is attention: getting strangers to stop scrolling. For me: Shorts, "JANGAN ___", ghost-hunting clips.', see: ['m1', 'three-stages'] },
  { term: 'MOFU', def: 'Middle of funnel. Content that builds trust and return visits: long-form retellings, series, IG "me" content, comment replies.', see: ['m1', 'three-stages'] },
  { term: 'BOFU', def: 'Bottom of funnel. Where trust turns into an action that pays: sponsor integrations, affiliate links, memberships, owned products.', see: ['m1', 'three-stages'] },
  { term: 'Funnel of truth', def: 'Shorts reach → subscribers → long-form views → ad revenue + sponsor appeal → deals → income. If income is flat, walk left to find the first link that stopped growing.', see: ['m0', 'funnel-of-truth'] },
  { term: 'Conversion', def: 'A viewer taking a measurable action: a click, install, sign-up, code redemption, membership, purchase.', see: ['m1', 'converters'] },
  { term: 'CTA', def: 'Call to action. One specific ask ("cerita lengkapnya di YouTube") placed where the viewer is most engaged.', see: ['m1', 'converters'] },
  { term: 'CTR', def: 'Click-through rate. Impressions that became views (YouTube), or viewers who clicked a link. Packaging drives it.', see: ['m6', 'metrics-dictionary'] },
  { term: 'AVD', def: 'Average view duration: the average time watched per view. Read it together with video length (average % viewed).', see: ['m6', 'metrics-dictionary'] },
  { term: 'Retention curve', def: 'The graph of how many viewers are still watching at each moment. Its drops and bumps tell you exactly where the story lost or caught people.', see: ['m2', 'retention-curves'] },
  { term: 'Re-hook', def: 'A new question, reveal or pattern interrupt placed every 30–60 s to catch viewers who are about to leave.', see: ['m2', 'retention-curves'] },
  { term: 'Cold open', def: 'Starting inside the most dramatic moment, then giving premise and stakes. The opposite of "halo semua".', see: ['m2', 'cold-open-rewrites'] },
  { term: 'Open loop', def: 'A question raised early and answered late, so the viewer stays to close it.', see: ['m2', 'hook-types'] },
  { term: 'RPM', def: 'Revenue per mille: what YOU earn per 1,000 views, after the platform share, across all revenue types.', see: ['m6', 'metrics-dictionary'] },
  { term: 'CPM', def: 'Cost per mille: what ADVERTISERS pay per 1,000 ad impressions. It is always higher than your RPM, and it is the unit brands often price deals against.', see: ['m6', 'metrics-dictionary'] },
  { term: 'Returning viewers', def: 'Viewers who watched before. The clearest signal that MOFU (trust) is working.', see: ['m6', 'metrics-dictionary'] },
  { term: 'Follower conversion', def: 'New followers per 1,000 views. Tells you whether reach is turning into an audience.', see: ['m6', 'metrics-dictionary'] },
  { term: 'Outlier', def: 'A video performing far above its channel’s usual average. A signal of a topic, angle or packaging worth studying.', see: ['m5', 'outliers-research-loop'] },
  { term: 'Kill metric', def: 'A pre-agreed threshold for dropping a test. Mine: a new flavor that can’t hold >70% retention after 3 tries is dropped.', see: ['m6', 'content-experiments'] },
  { term: 'Two lanes', def: 'Lane 1 = an always-on Shorts buffer. Lane 2 = one 10–15 min modular long-form per week. Never a third lane. Epics replace Lane 2.', see: ['m6', 'two-lanes'] },
  { term: 'Buffer', def: 'Finished, unposted Shorts. Target 1–2 weeks so a bad week does not break the schedule.', see: ['m6', 'two-lanes'] },
  { term: 'ARG', def: 'Alternate reality game: a story told through "real" artifacts (posts, sites, videos) that blurs fiction and reality. Retellings of ARGs earn most of my long-form revenue.', see: ['m2', 'series-mechanics'] },
  { term: 'Analog horror', def: 'Horror styled as found footage, old broadcasts or official documents, with an uncanny "fake-real" feeling. Mystery Flesh Pit is in this family.', see: ['m5', 'trend-sources'] },
  { term: 'Creepypasta', def: 'Internet horror stories passed around and retold online. Retell them transformatively and credit the authors.', see: ['m10', 'copyright-ethics'] },
  { term: 'Integration', def: 'A sponsor placed inside the content. Best as a story device, with the product on camera with me, instead of a separate ad read.', see: ['m7', 'pitching'] },
  { term: 'Usage rights', def: 'The brand’s right to reuse your video (e.g. as a paid ad). Separate from the deliverable, and priced separately.', see: ['m7', 'deal-scope'] },
  { term: 'Exclusivity', def: 'A promise not to work with competitors for a period. It costs you deals, so it is billable.', see: ['m7', 'deal-scope'] },
  { term: 'Attribution window', def: 'How long after posting a conversion still counts toward your deal.', see: ['m7', 'deal-scope'] },
  { term: 'Owned audience', def: 'People you can reach without an algorithm: an email list, website, community. It protects you when platforms change.', see: ['m8', 'owned-audience'] },
  { term: 'MVP', def: 'Minimum viable product: the smallest version that proves demand. For the ARG site, one free text adventure tied to one video.', see: ['m8', 'arg-mvp'] },
  { term: 'Media kit', def: 'A one-page summary for brands: who I am, audience, platforms + dated stats, past integrations, conversion proof, contact.', see: ['m7', 'pitching'] },
  { term: 'NIB', def: 'Nomor Induk Berusaha: Indonesian business ID, issued through OSS. Required for creators earning commercially (check current rules).', see: ['m10', 'admin-basics'] },
]
