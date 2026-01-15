import { useEffect, useState } from "react";
import { getCrew, createCrew } from "../api/api";

export default function Crew() {
  const [crew, setCrew] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    loadCrew();
  }, []);

  const loadCrew = async () => {
    const data = await getCrew();
    setCrew(data);
  };

  const handleAddCrew = async () => {
    if (!name) return;
    const newCrew = { name, role };
    await createCrew(newCrew);
    setName("");
    setRole("");
    loadCrew();
  };

  return (
    <div>
      <h2>Crew</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />
      <button onClick={handleAddCrew}>Add Crew</button>
      <ul>
        {crew.map((c) => (
          <li key={c.id}>
            {c.name} {c.role && `- ${c.role}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
