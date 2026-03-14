const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8090";

async function handleResponse(response) {
  if (!response.ok) {
    let message = "Erro na requisição";
    try {
      const data = await response.json();
      if (data?.message) {
        message = data.message;
      }
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(message);
  }
  return response.json();
}

export async function fetchSummaries(params = {}) {
  const query = new URLSearchParams();

  if (params.tribunal) query.set("tribunal", params.tribunal);
  if (params.year) query.set("year", params.year);
  if (params.month) query.set("month", params.month);
  if (params.search) query.set("search", params.search);
  if (params.page) query.set("page", String(params.page));
  if (params.perPage) query.set("perPage", String(params.perPage));

  const url = `${API_BASE_URL}/summaries?${query.toString()}`;
  const res = await fetch(url);
  return handleResponse(res);
}

export async function fetchSummaryById(id) {
  const res = await fetch(`${API_BASE_URL}/summaries/${id}`);
  return handleResponse(res);
}

export async function fetchSummariesStats() {
  const res = await fetch(`${API_BASE_URL}/summaries-stats`);
  return handleResponse(res);
}

