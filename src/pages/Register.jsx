import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const navigate = useNavigate();
  const { register, login } = useContext(AuthContext);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirm: "",
  });

  async function handleSubmit(e) {
    e.preventDefault();

    if (!form.username || !form.email || !form.password) {
      alert("Preencha todos os campos!");
      return;
    }

    if (form.password !== form.confirm) {
      alert("As senhas não coincidem!");
      return;
    }

    try {
      const data = await register(
        form.username,
        form.email,
        form.password
      );

      await login(form.username, form.password);

      navigate("/dashboard");

    } catch (error) {
      alert("Erro ao registrar: " + error.message);
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <Card className="max-w-md w-full">
        <h1 className="text-2xl font-semibold text-center mb-4 text-green-700">
          Criar Conta
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Usuário"
            placeholder="Digite seu usuário"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />

          <Input
            label="E-mail"
            type="email"
            placeholder="email@exemplo.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <Input
            label="Senha"
            type="password"
            placeholder="Digite uma senha"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <Input
            label="Confirmar Senha"
            type="password"
            placeholder="Repita a senha"
            value={form.confirm}
            onChange={(e) => setForm({ ...form, confirm: e.target.value })}
          />

          <Button color="green" className="w-full">
            Registrar
          </Button>
        </form>

        <p className="text-center text-sm mt-4">
          Já tem conta?{" "}
          <Link className="text-green-700 underline" to="/login">
            Faça login
          </Link>
        </p>
      </Card>
    </div>
  );
}
