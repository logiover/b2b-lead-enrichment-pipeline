import os, sys, requests

API_KEY = os.environ["RAPIDAPI_KEY"]

def call_api(host: str, path: str, params: dict):
    r = requests.get(
        f"https://{host}{path}",
        params=params,
        headers={"X-RapidAPI-Key": API_KEY, "X-RapidAPI-Host": host},
        timeout=20,
    )
    return r.json()

if __name__ == "__main__":
    domain = sys.argv[1] if len(sys.argv) > 1 else "stripe.com"
    enriched = call_api("company-domain-to-email-socials-finder.p.rapidapi.com", "/enrich", {"domain": domain})
    print(enriched)
