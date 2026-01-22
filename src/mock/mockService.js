function loadMock(key, defaultValue) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : defaultValue;
}

function saveMock(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

let consumoMock = loadMock("consumoMock", {});

export async function getConsumoMock(token) {
  if (!consumoMock[token]) consumoMock[token] = [];
  return consumoMock[token];
}

export async function getConsumoByIdMock(token, id) {
  if (!consumoMock[token]) consumoMock[token] = [];
  return consumoMock[token].find((item) => String(item.id) === String(id));
}

export async function addConsumoMock(token, obj) {
  if (!consumoMock[token]) consumoMock[token] = [];

  const novo = {
    id: Date.now(),
    ...obj,
  };

  consumoMock[token].push(novo);
  saveMock("consumoMock", consumoMock);

  return novo;
}

export async function updateConsumoMock(token, id, novoObj) {
  if (!consumoMock[token]) consumoMock[token] = [];

  consumoMock[token] = consumoMock[token].map((item) =>
    String(item.id) === String(id) ? { ...item, ...novoObj } : item
  );

  saveMock("consumoMock", consumoMock);
  return { ok: true };
}

export async function deleteConsumoMock(token, id) {
  if (!consumoMock[token]) consumoMock[token] = [];
  consumoMock[token] = consumoMock[token].filter(
    (item) => String(item.id) !== String(id)
  );

  saveMock("consumoMock", consumoMock);
  return { ok: true };
}
