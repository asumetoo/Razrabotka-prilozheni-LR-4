export async function requestAirlines(url, {method = "GET", airline} = {}) {
    const options = {method, signal: AbortSignal.timeout(10000)};
    if (airline !== undefined) {
        options.headers = {"Content-Type": "application/json"};
        options.body = JSON.stringify(airline);
    }
    const response = await fetch(url, options);
    if (response.status === 204) return null;
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error || "HTTP " + response.status);
    return data;
}
