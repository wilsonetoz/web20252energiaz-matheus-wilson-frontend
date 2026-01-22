function loadMetaMock() {
  const saved = localStorage.getItem("metaMock");
  return saved ? JSON.parse(saved) : {};
}
function saveMetaMock(data) {
  localStorage.setItem("metaMock", JSON.stringify(data));
}
let metaMock = loadMetaMock();

export function getMetaMock(token) {
  if (!metaMock[token]) metaMock[token] = 150;
  return metaMock[token];
}

export function updateMetaMock(token, meta) {
  metaMock[token] = meta;
  saveMetaMock(metaMock);
  return metaMock[token];
}
