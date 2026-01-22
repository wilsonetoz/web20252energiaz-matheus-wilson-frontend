const API_URL = "http://127.0.0.1:8000/consumo";

export async function getConsumoService(token) {
  const res = await fetch(`${API_URL}/`, {
    headers: {
      token: token,
    },
  });

  if (!res.ok) throw new Error("Erro ao carregar consumo");
  return res.json();
}

export async function getConsumoById(token, id) {
  const res = await fetch(`${API_URL}/${id}`, {
    headers: {
      token: token,
    },
  });

  if (!res.ok) throw new Error("Erro ao carregar consumo");
  return res.json();
}

export async function addConsumoService(token, obj) {
  const res = await fetch(`${API_URL}/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token,
    },
    body: JSON.stringify(obj),
  });

  if (!res.ok) throw new Error("Erro ao criar consumo");
  return res.json();
}

export async function updateConsumoService(token, id, obj) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      token: token,
    },
    body: JSON.stringify(obj),
  });

  if (!res.ok) throw new Error("Erro ao atualizar consumo");
  return res.json();
}

export async function deleteConsumoService(token, id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      token: token,
    },
  });

  if (!res.ok) throw new Error("Erro ao excluir consumo");
  return res.json();
}
