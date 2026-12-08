const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
if (!RAPIDAPI_KEY) throw new Error('Set RAPIDAPI_KEY in .env');

async function callRapidApi(host: string, pathAndQuery: string) {
  const res = await fetch(`https://${host}${pathAndQuery}`, {
    headers: { 'X-RapidAPI-Key': RAPIDAPI_KEY!, 'X-RapidAPI-Host': host },
  });
  return res.json();
}

export async function enrichAndValidateDomain(domain: string) {
  const enriched = await callRapidApi(
    'company-domain-to-email-socials-finder.p.rapidapi.com',
    `/enrich?domain=${encodeURIComponent(domain)}`
  );
  const firstEmail = enriched?.data?.emails?.[0];
  const validation = firstEmail
    ? await callRapidApi(
        'disposable-email-domain-age-mx-validator.p.rapidapi.com',
        `/validate?email=${encodeURIComponent(firstEmail)}`
      )
    : null;
  return { domain, enriched: enriched?.data, validation: validation?.data };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const domain = process.argv[2] || 'stripe.com';
  console.log(JSON.stringify(await enrichAndValidateDomain(domain), null, 2));
}
