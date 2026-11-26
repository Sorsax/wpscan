export async function handler(event) {
  const target = event.queryStringParameters?.url;
  if (!target) {
    return { statusCode: 400, body: "Missing url parameter" };
  }

  let parsed;
  try {
    parsed = new URL(target);
    if (!["http:", "https:"].includes(parsed.protocol)) {
      return { statusCode: 400, body: "Invalid protocol" };
    }
  } catch {
    return { statusCode: 400, body: "Invalid URL" };
  }

  try {
    const res = await fetch(parsed.toString(), {
      headers: {
        "User-Agent": "WPVulnAuditClient/1.0 (+authorized audit)",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,application/json;q=0.8,*/*;q=0.7"
      },
      redirect: "follow"
    });

    const body = await res.text();
    const headersToForward = {};
    for (const key of ["x-powered-by", "server", "content-type"]) {
      const val = res.headers.get(key);
      if (val) headersToForward[key] = val;
    }

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      },
      body: JSON.stringify({
        ok: res.ok,
        status: res.status,
        headers: headersToForward,
        body
      })
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: { "Access-Control-Allow-Origin": "*" },
      body: JSON.stringify({ ok: false, error: err.message })
    };
  }
}