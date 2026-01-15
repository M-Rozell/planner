

type SidebarProps = {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
};

export default function Sidebar({ currentTab, setCurrentTab }: SidebarProps) {
  const tabs = ["Jobs", "Crew", "Equipment", "Assignments", "Whiteboard"];

  return (
    <div style={{ width: "200px", padding: "1rem", borderRight: "1px solid #ccc" }}>
      <h3>Planner</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tabs.map((tab) => (
          <li key={tab} style={{ margin: "0.5rem 0" }}>
            <button
              style={{
                width: "100%",
                padding: "0.5rem",
                background: currentTab === tab ? "#007bff" : "transparent",
                color: currentTab === tab ? "#fff" : "#000",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
              }}
              onClick={() => setCurrentTab(tab)}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
