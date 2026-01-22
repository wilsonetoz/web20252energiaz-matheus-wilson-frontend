import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ username: "", password: "" });
  const [erro, setErro] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErro("");

    if (!form.username || !form.password) {
      setErro("Preencha todos os campos.");
      return;
    }

    try {
      await login(form.username, form.password);
      navigate("/dashboard");
    } catch (error) {
      setErro("Usuário ou senha inválidos!");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <Card className="max-w-md w-full p-8">

        <h1 className="text-2xl font-semibold text-green-700 text-center mb-6">
          Energiaz — Login
        </h1>

        {erro && (
          <p className="bg-red-100 text-red-700 p-2 rounded mb-4 text-center">
            {erro}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <Input
            label="Usuário"
            type="text"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
          />

          <Input
            label="Senha"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <Button color="green" className="w-full mt-2" type="submit">
            Entrar
          </Button>

        </form>

        <div className="text-center mt-4">
          <p className="text-sm text-gray-600">
            Não tem conta?
            <button
              className="text-green-600 font-semibold ml-1 hover:underline"
              onClick={() => navigate("/register")}
            >
              Registrar
            </button>
          </p>
        </div>

      </Card>
    </div>
  );
}
