import { useEffect, useState, useContext, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import { getConsumoService, addConsumoService, deleteConsumoService } from "../api/consumoApi";
import { getMetaService, updateMetaService } from "../api/metaApi";

import Header from "../components/Header";
import Card from "../components/Card";
import Button from "../components/Button";
import Input from "../components/Input";
import Table from "../components/Table";

import Chart from "chart.js/auto";

export default function Dashboard() {
  const navigate = useNavigate();
  const { token, logout } = useContext(AuthContext);
  const [dados, setDados] = useState([]);
  const [form, setForm] = useState({
    data: "",
    kwh: "",
    custo: "",
    observacao: "",
  });
  const [idEdicao, setIdEdicao] = useState(null);
  const [meta, setMeta] = useState(150);

  const graficoRef = useRef(null);
  const grafico = useRef(null);

  // carregar dados
  useEffect(() => {
    if (!token) return;

    async function inicializar() {
      try {
        await carregarConsumo();

        const resMeta = await getMetaService(token);
        setMeta(resMeta.meta);
      } catch (err) {
        console.error(err);
      }
    }

    inicializar();
  }, [token]);

  
  async function carregarConsumo() {
    try {
      const lista = await getConsumoService(token);
      setDados(lista);
      desenharGrafico(lista);
    } catch (err) {
      console.error(err);
      alert("Erro ao carregar consumo.");
    }
  }


  // salvar 
  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.data || !form.kwh || !form.custo) {
      alert("Preencha todos os campos obrigatórios!");
      return;
    }

    const payload = {
      data: form.data,
      kwh: parseFloat(form.kwh),
      custo: parseFloat(form.custo),
      observacao: form.observacao,
    };

    try {
      await addConsumoService(token, payload);

      alert("Registro salvo com sucesso!");
      setForm({ data: "", kwh: "", custo: "", observacao: "" });
      setIdEdicao(null);
      carregarConsumo();
    } catch (err) {
      alert("Erro ao salvar!");
    }
  }

  // excluir
  async function excluir(id) {
    if (!confirm("Confirma exclusão?")) return;

    await deleteConsumoService(token, id);
    carregarConsumo();
  }

  // grafico
  function desenharGrafico(lista) {
    if (!graficoRef.current) return;

    if (grafico.current) grafico.current.destroy();

    grafico.current = new Chart(graficoRef.current, {
      type: "bar",
      data: {
        labels: lista.map((i) => i.data),
        datasets: [
          {
            label: "Consumo (kWh)",
            data: lista.map((i) => i.kwh),
            backgroundColor: "rgba(16,185,129,0.6)",
            borderColor: "rgb(16,185,129)",
            borderWidth: 1,
          },
        ],
      },
      options: { responsive: true },
    });
  }

  // exportacoes
  function exportarCSV() {
    if (dados.length === 0) return alert("Sem dados!");

    const linhas = [["Data", "kWh", "Custo", "Observação"]];
    dados.forEach((d) =>
      linhas.push([d.data, d.kwh, d.custo, d.observacao || ""])
    );

    const csv = linhas.map((l) => l.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });

    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "relatorio.csv";
    a.click();
  }

  async function exportarPDF() {
    const { jsPDF } = await import("jspdf");
    const pdf = new jsPDF();

    pdf.text("Relatório de Consumo", 20, 20);

    let y = 35;
    dados.forEach((d) => {
      pdf.text(
        `${d.data} - ${d.kwh} kWh - R$ ${d.custo} - ${d.observacao || "-"}`,
        20,
        y
      );
      y += 8;
    });

    pdf.save("consumo.pdf");
  }

  // meta
  async function definirMeta() {
    const nova = prompt("Digite a nova meta (kWh):", meta);
    if (!nova) return;

    try {
      const r = await updateMetaService(token, parseFloat(nova));
      setMeta(r.meta);
      alert("Meta atualizada!");
    } catch (err) {
      alert("Erro ao atualizar meta.");
    }
  }
  function calcularStatus(total, meta) {
    if (total > meta) return "EXCEDIDA";
    if (total >= meta * 0.8) return "ALERTA";
    return "NORMAL";
  }
  const totalConsumido = dados.reduce((a, b) => a + b.kwh, 0);
  const porcento = Math.round((totalConsumido / meta) * 100);
  const statusMeta = calcularStatus(totalConsumido, meta);

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* header */}
      <Header onLogout={logout} />

      <main className="container mx-auto px-6 py-8">

        {/* cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <Card title="Consumo Total">
            <p className="text-3xl font-semibold text-green-600">
              Consumo Total:  {totalConsumido.toFixed(2)} kWh
            </p>
          </Card>

          <Card title="Dias Monitorados">
            <p className="text-3xl font-semibold text-green-600">
              Dias Monitorados: {dados.length}
            </p>
          </Card>

          <Card title="Meta Mensal">
            <p className="text-lg">Meta atual: {meta} kWh</p>

            <p
              className={`mt-1 font-bold ${
                totalConsumido > meta ? "text-red-600" : "text-green-600"
              }`}
            >
              {porcento}% da meta usada
            </p>
            <p
              className={`mt-1 font-bold ${
                statusMeta === "EXCEDIDA"
                  ? "text-red-600"
                  : statusMeta === "ALERTA"
                  ? "text-yellow-600"
                  : "text-green-600"
              }`}
            >
              Status da Meta: {statusMeta}
            </p>

            <Button color="green" className="mt-3" onClick={definirMeta}>
              Definir Meta
            </Button>
          </Card>

        </section>

        {/* formulario */}
        <section className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Adicionar Consumo</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">

            <Input type="date" label="Data" value={form.data}
              onChange={(e) => setForm({ ...form, data: e.target.value })}
            />

            <Input type="number" step="0.01" label="kWh" value={form.kwh}
              onChange={(e) => setForm({ ...form, kwh: e.target.value })}
            />

            <Input type="number" step="0.01" label="Custo (R$)" value={form.custo}
              onChange={(e) => setForm({ ...form, custo: e.target.value })}
            />

            <Input type="text" label="Observação" value={form.observacao} onChange={(e) =>
                setForm({ ...form, observacao: e.target.value })
              }
            />

            <Button type="submit" color="green" className="md:col-span-4">
              {idEdicao ? "Salvar" : "Adicionar"}
            </Button>
          </form>
        </section>

        {/* table */}
        <section className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Histórico</h2>

          <Table
            headers={["Data", "kWh", "Custo", "Observação", "Ações"]}
            data={dados.map((d) => [
              d.data,
              d.kwh,
              `R$ ${d.custo.toFixed(2)}`,
              d.observacao || "-",
              <>
                <Button color="yellow" size="sm" onClick={() => navigate(`/detalhes/${d.id}`)}>
                  Detalhes
                </Button>

                <Button color="red" size="sm" className="ml-2"
                  onClick={() => excluir(d.id)}
                >
                  Excluir
                </Button>
              </>,
            ])}
          />

          {/* exportacao */}
          <div className="flex gap-3 mt-4">
            <Button color="green" onClick={exportarCSV}>
              Exportar CSV
            </Button>
            <Button color="green" onClick={exportarPDF}>
              Exportar PDF
            </Button>
          </div>
        </section>

        {/* grafico */}
        <section className="bg-white p-6 rounded-xl shadow mt-8">
          <h2 className="text-xl font-semibold mb-4">Gráfico de Consumo</h2>
          <canvas ref={graficoRef} height="100" />
        </section>

      </main>
    </div>
  );
}
