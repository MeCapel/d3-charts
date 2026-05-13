import { LineChart } from "./LineChart";
import { PieChart } from "./PieChart";

export default function App() {
  const projectData = [
    { name: "Finalizados", value: 8 },
    { name: "Em andamento", value: 2 },
    { name: "Pausados", value: 1 },
    { name: "Desativados", value: 2 },
  ];

  const usersData = [
    { date: new Date("2026-01-01"), value: 10 },
    { date: new Date("2026-01-02"), value: 12 },
    { date: new Date("2026-01-03"), value: 11 },
    { date: new Date("2026-01-04"), value: 15 },
    { date: new Date("2026-01-05"), value: 20 },
    { date: new Date("2026-01-06"), value: 18 },
    { date: new Date("2026-01-07"), value: 25 },
  ];

  return (
    <div style={{ padding: 40, display: "flex", alignItems: "center", justifyContent: "center", gap: "3rem", flexWrap: "wrap" }}>

      <div className="" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3rem" }}>
        <h1>Projetos</h1>
          <PieChart
            data={projectData}
            width={450}
            height={450}
            />
        </div>

      <div className="" style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "3rem" }}>
        <h1>Usuários registrados</h1>
        <LineChart
          data={usersData}
          width={450}
          height={450}
        />
      </div>
    </div>
  );
}