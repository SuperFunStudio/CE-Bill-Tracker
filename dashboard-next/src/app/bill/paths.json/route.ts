import { loadBuildCorpus } from '@/lib/buildCorpus';
import { billSlug } from '@/lib/utils';

// Emitted by the static export as out/bill/paths.json: { "<id>": "<current slug>" } for every bill
// page. Read by the /bill/ fallback page (src/app/bill/page.tsx) to send an outdated bill URL to the
// bill's current one. ~300 KB, against 3.3 MB for the full bills.json it is derived from.
export const dynamic = 'force-static';

export async function GET() {
  let map: Record<string, string> = {};
  try {
    const bills = await loadBuildCorpus();
    map = Object.fromEntries(bills.map(b => [String(b.id), billSlug(b)]));
  } catch {
    map = {};
  }
  return Response.json(map);
}
