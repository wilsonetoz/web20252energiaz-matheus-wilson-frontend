
# ⚡ Sistema de Monitoramento de Consumo de Energia - Frontend

## 👥 Integrantes
- Antônio Matheus de Oliveira Lima
- José Wilson Bezerra Neto

---

## 📝 Descrição do Projeto
É um sistema web desenvolvido para registrar, monitorar e analisar o consumo de energia elétrica em diferentes períodos.  
O objetivo é permitir que usuários acompanhem seu gasto em kWh e custo estimado, auxiliando na **consciência energética e sustentabilidade**.

**Frontend** do Sistema de Monitoramento de Consumo de Energia, desenvolvido em React, responsável pela interface do usuário e consumo da API.
---

## 🧠 Tecnologias Utilizadas
- **React**
- **Vite**
- **JavaScript**
- **TailwindCSS**
- **Chart.js**

---
## Funcionalidades
- 1. Usuario se cadastra ou realiza login
- 2. Define uma meta mensal de consumo(kWh)
- 3. Registra consumos diários
- 4. O sistema calcula:
    - Consumo total
    - Percentual da meta
    - Estado da meta: *Normal, *Alerta, *Excedida
    - Grafico de consumo
- 5. Exportação de dados:
    - CSV
    - PDF

## ⚙️ Instruções para Executar o Projeto

### 1. Clone o repositório:
```bash
git clone https://github.com/wilsonetoz/web-2025-2-energiaz-Matheus-Wilson-frontend.git
cd web-2025-2-energiaz-Matheus-Wilson-frontend/
```
# 🚀 Como Rodar o Projeto

```bash
npm install
```
# rode o frontend com:

```bash
npm run dev
```


## 👤 Funcionalidades do Sistema

### 🔐 Autenticação

* Registro de usuário
* Login
* Logout
* Proteção de rotas com `ProtectedRoute`

### 📊 Dashboard

* Lista de consumos registrados
* Formulário para inserir novo consumo
* Gráfico de kWh por registro
* Meta mensal com edição
* Botão para detalhes do consumo

### 📘 Tela Detalhes

* Visualizar dados completos
* Editar registro diretamente na página
* Excluir registro
* Botão **voltar**
* Layout organizado em `card`

---

### Persistência

* **Usuários:** Armazenados no backend
* **Consumos por token:** Armazenados em backend
* **Meta por usuário:** Armazenada em backend

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
