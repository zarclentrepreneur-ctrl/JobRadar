import { jobs } from '../../../public/demo/data.mjs';

const projectOrigin = 'https://tutbelavrzxcsvwerddp.supabase.co';
const responseOptions = { headers: { 'Cache-Control': 'no-store' } };

export async function GET() {
  if (process.env.JOBRADAR_CATALOG_SOURCE !== 'supabase') {
    return Response.json({ source: 'demo', jobs }, responseOptions);
  }

  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  const origin = process.env.SUPABASE_URL;
  if (origin !== projectOrigin || !key?.startsWith('sb_publishable_')) {
    return Response.json({ error: 'Catalogue indisponible.' }, { ...responseOptions, status: 503 });
  }

  const url = new URL('/rest/v1/jobradar_jobs', origin);
  url.searchParams.set('select', 'id,title,company,city,contract,mode,field,min,max,experience,skills,mission');
  url.searchParams.set('published', 'eq.true');
  url.searchParams.set('order', 'id.asc');
  url.searchParams.set('limit', '100');
  try {
    const response = await fetch(url, { headers: { apikey: key }, cache: 'no-store',
      redirect: 'error', signal: AbortSignal.timeout(4500) });
    if (!response.ok) throw new Error('Catalogue Supabase inaccessible');
    return Response.json({ source: 'supabase', jobs: await response.json() }, responseOptions);
  } catch {
    return Response.json({ error: 'Catalogue indisponible.' }, { ...responseOptions, status: 503 });
  }
}
