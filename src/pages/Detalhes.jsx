import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

import Header from "../components/Header";
import Card from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";

import { getConsumoById, deleteConsumoService, updateConsumoService } from "../api/consumoApi";

export default function Detalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {token, logout } = useContext(AuthContext);

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(false);

  const [form, setForm] = useState({
    data: "",
    kwh: "",
    custo: "",
    observacao: "",
  });

  async function carregar() {
    setLoading(true);
    try {
      const dados = await getConsumoById(token, id);
      setItem(dados);

      setForm({
        data: dados.data,
        kwh: dados.kwh,
        custo: dados.custo,
        observacao: dados.observacao || "",
      });
    } catch (err) {
      console.error("Erro ao carregar consumo:", err);
      alert("Erro ao carregar consumo. Voltando ao dashboard.");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    if (!token) return;
    carregar();
  }, [id, token]);


  async function excluir() {
  if (!confirm("Deseja realmente excluir este registro?")) return;

  try {
    await deleteConsumoService(token, id);
    alert("Registro excluído com sucesso");
    navigate("/dashboard");
  } catch (err) {
    console.error("Erro ao excluir:", err);
    alert("Erro ao excluir o registro");
  }
}


  async function salvarEdicao() {
    if (!form.data || !form.kwh || !form.custo) {
      return alert("Preencha todos os campos obrigatórios");
    }

    const payload = {
      data: form.data,
      kwh: parseFloat(form.kwh),
      custo: parseFloat(form.custo),
      observacao: form.observacao,
    };

    try {
      await updateConsumoService(token, id, payload);
      alert("Registro atualizado com sucesso");
      setEditando(false);
      carregar();
    } catch (err) {
      console.error("Erro ao salvar edição:", err);
      alert("Erro ao salvar alteração");
    }
  }


  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Header onLogout={() => { logout(); navigate("/"); }} />
        <main className="container mx-auto px-6 py-8">
          <p>Carregando...</p>
        </main>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Header onLogout={() => { logout(); navigate("/"); }} />
        <main className="container mx-auto px-6 py-8">
          <p>Registro não encontrado.</p>
          <Button onClick={() => navigate("/dashboard")}>Voltar</Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onLogout={() => { logout(); navigate("/"); }} />

      <main className="container mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            <Button color="gray" size="sm" onClick={() => navigate("/dashboard")}>
              Voltar
            </Button>

            <Button color="red" size="sm" onClick={excluir}>
              Excluir
            </Button>
          </div>

          <h1 className="text-2xl font-semibold">Detalhes do Consumo</h1>

          <div>
            {!editando ? (
              <Button color="yellow" size="sm" onClick={() => setEditando(true)}>
                Editar
              </Button>
            ) : (
              <Button color="gray" size="sm" onClick={() => setEditando(false)}>
                Cancelar edição
              </Button>
            )}
          </div>
        </div>

        <Card>
          {!editando ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600">Data</label>
                <p className="mt-1 text-lg">{item.data}</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600">kWh</label>
                <p className="mt-1 text-lg">{item.kwh}</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600">Custo (R$)</label>
                <p className="mt-1 text-lg">R$ {Number(item.custo).toFixed(2)}</p>
              </div>

              <div>
                <label className="block text-sm text-gray-600">Observação</label>
                <p className="mt-1 text-lg">{item.observacao || "-"}</p>
              </div>
            </div>
          ) : (
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={(e) => { e.preventDefault(); salvarEdicao(); }}>
              <Input label="Data" type="date" value={form.data}
                onChange={(e) => setForm({ ...form, data: e.target.value })}
                required
              />

              <Input label="kWh" type="number" step="0.01" value={form.kwh}
                onChange={(e) => setForm({ ...form, kwh: e.target.value })}
                required
              />

              <Input label="Custo (R$)" type="number" step="0.01" value={form.custo}
                onChange={(e) => setForm({ ...form, custo: e.target.value })}
                required
              />

              <Input label="Observação" type="text" value={form.observacao}
                onChange={(e) => setForm({ ...form, observacao: e.target.value })}
              />

              <div className="md:col-span-2 flex gap-3 mt-2">
                <Button type="submit" color="green">Salvar</Button>
                <Button color="gray" onClick={() => { setEditando(false); setForm({
                  data: item.data, kwh: item.kwh, custo: item.custo, observacao: item.observacao || ""
                }); }}>
                  Cancelar
                </Button>
              </div>
            </form>
          )}
        </Card>
      </main>
    </div>
  );
}
