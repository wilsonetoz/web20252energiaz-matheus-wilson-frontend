const API_URL = "http://127.0.0.1:8000/meta";

export async function getMetaService(token) {
  const response = await fetch(`${API_URL}/`, {
    method: "GET",
    headers: {
      token: token,
    },
  });

  if (!response.ok) {
    throw new Error("Erro ao carregar meta");
  }

  return response.json();
}

export async function updateMetaService(token, meta) {
  const response = await fetch(`${API_URL}/`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token: token,
    },
    body: JSON.stringify({ meta }),
  });

  if (!response.ok) {
    throw new Error("Erro ao atualizar meta");
  }

  return response.json();
}
