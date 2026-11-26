# Creator Playbook

Private course + field guide for running a storytelling channel: 12 modules, 54 lessons, 7 tools, a Field Guide and a glossary. Vite + React 19 + Tailwind 4, same lesson / quiz / progress pattern as `bitcoin-study`.

- Dev: `npm run dev` inside this folder → http://localhost:5179/creator-playbook/ (or `npm run dev` at the study-hub root and use the landing on :5190).
- Build: `npm run build -w creator-playbook` from the study-hub root. Deployed by `.github/workflows/deploy.yml` to `/study-hub/creator-playbook/`.

> **This repo and the site are public.** Never commit income figures, deal terms, agency/manager names, job or family details. Tools keep anything you type in the browser's localStorage only.

## Update channel stats

All public numbers live in **`src/data/profile.ts`**. Change `followers` and `asOf` for a platform, and the home page and lessons pick it up. Weekly output targets (`OUTPUT_TARGETS`) live there too.

## Add or edit a lesson

1. Add `{ id, title, duration }` to the module in `src/data/curriculum.ts`.
2. Add the content under the same id in `src/content/m{N}.ts`:
   ```ts
   'my-lesson': {
     subtitle: 'One or two sentences.',
     sections: [{ title: 'Concept', icon: '🔻', blocks: [ /* blocks */ ] }],
     doNow: [{ task: 'A concrete action for this week', time: '10 min' }],
     quiz: [{ question: '…', options: ['…', '…', '…'], correct: 1, explanation: '…' }],
   }
   ```
3. Block types (`src/content/types.ts`): `p`, `list`, `steps`, `table`, `callout`, `script` (Indonesian lines), `example` (the red "My example" box with optional `bad` / `good`), `widget` (embed a tool by id), and `claim`:
   - `kind: 'principle'`: evergreen.
   - `kind: 'mechanic'`: platform behaviour. **Needs `asOf` and `sources`**, or `believed: true` for community observations.
   - `kind: 'mydata'`: my channel facts. **Needs `asOf`.**
4. Inline text supports `**bold**`, `*italic*`, `` `code` `` and `[label](url)`.

Every lesson should have at least one `example`, a `doNow`, and 3–5 quiz questions. Search indexes lesson text automatically.

## Tools and widgets

Registered in `src/components/widgets.tsx` (`WIDGETS` for embedding, `TOOLS` for the Tools page). Field Guide pages live in `src/content/guide.ts`; glossary in `src/content/glossary.ts`.

## Access key

`src/lib/access.ts` holds only the SHA-256 of the access key. To rotate it, replace `ACCESS_HASH` with the new key's SHA-256 hex and redeploy. It is a soft gate: the source is public.
