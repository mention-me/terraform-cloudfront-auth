/*
 * The small part of axios these handlers used, on Node's built-in fetch,
 * which keeps the Lambda@Edge package under its 1 MB limit. Resolves with
 * { status, data } and rejects on a non-2xx status, as axios did. String
 * bodies are sent as a form, which is what axios defaulted to.
 */
async function request(method, url, body, options = {}) {
  const headers = { ...options.headers };
  const hasContentType = Object.keys(headers).some((name) => name.toLowerCase() === 'content-type');

  if (body !== undefined && !hasContentType) {
    headers['Content-Type'] = 'application/x-www-form-urlencoded';
  }

  const response = await fetch(url, { method, headers, body });
  const text = await response.text();
  let data = text;

  try {
    data = JSON.parse(text);
  } catch {
    // Not JSON (GitHub's token endpoint answers with a form), keep the text
  }

  if (!response.ok) {
    const error = new Error('Request failed with status code ' + response.status);
    error.response = { status: response.status, data };
    throw error;
  }

  return { status: response.status, data };
}

exports.get = (url, options) => request('GET', url, undefined, options);
exports.post = (url, body, options) => request('POST', url, body, options);
