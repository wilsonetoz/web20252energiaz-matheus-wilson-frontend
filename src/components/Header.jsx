import Button from "./Button";


export default function Header({ onLogout }) {
  return (
    <header className="bg-emerald-700 text-white py-4 shadow">
      <div className="container mx-auto flex justify-between items-center px-6">
        <h1 className="text-2xl font-semibold">Energiaz</h1>

        <Button color="red" size="sm" onClick={onLogout}>
          Sair
        </Button>
      </div>
    </header>
  );
}
