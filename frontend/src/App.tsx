import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Jobs from "./components/Jobs";
import Crew from "./components/Crew";
import Equipment from "./components/Equipment";
import Assignments from "./components/Assignments";
import Whiteboard from "./components/Whiteboard";
import type { JobType } from "./types/job";
import type { CrewType } from "./types/crew";
import type { EquipmentType } from "./types/equipment";

export default function App() {
  const [currentTab, setCurrentTab] = useState("Jobs");

  const renderTab = () => {
    switch (currentTab) {
      case "Jobs":
        return <Jobs />;
      case "Crew":
        return <Crew />;
      case "Equipment":
        return <Equipment />;
      case "Assignments":
        return <Assignments />;
      case "Whiteboard":
      // Example dummy data for testing
      const jobs: JobType[] = [
        { id: 1, job_number: "123", name: "Job 123", start_date: "2026-01-15", end_date: "2026-01-17", status: "upcoming", is_deleted: false, crew: [], equipment: [] },
      ];
      const crew: CrewType[] = [
        { id: 1, name: "John", role: "Operator", equipment: [] },
        { id: 2, name: "Sarah", role: "Technician", equipment: [] }
      ];
      const equipment: EquipmentType[] = [
        { id: 1, name: "Truck 2", type: "vehicle", model: "Ford F-150", is_available: true },
        { id: 2, name: "Camera 1", type: "camera", model: "Canon EOS R5", is_available: false }
      ];

      return (
        <Whiteboard
          initialJobs={[]}
          jobPool={jobs}
          crewPool={crew}
          equipmentPool={equipment}
        />
      );
    default:
      return <Jobs />;
  }
};

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      <Header wsUrl="ws://127.0.0.1:8000/ws" />
      <div style={{ display: "flex", flex: 1 }}>
        <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />
        <div style={{ flex: 1, padding: "1rem", overflowY: "auto" }}>
          {renderTab()}
        </div>
      </div>
    </div>
  );
}


