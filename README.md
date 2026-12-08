# B2B Lead Discovery, Email Enrichment & MX Validation Pipeline

Chain Google Maps local search -> Company Domain Email Finder -> Disposable Email & MX Validator in one clean Node.js / Python / n8n pipeline.

- **Interactive Playground & Free API Key ($0 BASIC tier):** https://rapidapi.com/logiover/api/company-domain-to-email-socials-finder
- **Full OpenAPI Docs & Code Examples:** https://logiover.com/apis/company-domain-to-email-socials-finder/
- **All 20 Edge REST APIs:** https://logiover.com/apis/

## Quick Start

1. Subscribe to the free BASIC tier ($0/mo) on [RapidAPI Hub](https://rapidapi.com/logiover/api/company-domain-to-email-socials-finder).
2. Copy `.env.example` to `.env` and set your `RAPIDAPI_KEY`.
3. Run Node.js (v22+) or Python:

```bash
# Node.js / TypeScript
cp .env.example .env
npm start

# Python
export RAPIDAPI_KEY="your_key"
python client.py
```

## cURL Example

```bash
curl "https://company-domain-to-email-socials-finder.p.rapidapi.com/enrich?domain=stripe.com" \
  -H "X-RapidAPI-Key: YOUR_RAPIDAPI_KEY" \
  -H "X-RapidAPI-Host: company-domain-to-email-socials-finder.p.rapidapi.com"
```

## n8n Workflow

Import `workflow.n8n.json` directly into n8n (**Import from File**), set `RAPIDAPI_KEY` in your n8n environment variables, and click **Execute**.

## License

MIT — client wrapper & starter templates only.
