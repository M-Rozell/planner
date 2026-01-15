import { useEffect, useState } from "react";
import { getEquipment, createEquipment } from "../api/api";

export default function Equipment() {
  const [equipment, setEquipment] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    loadEquipment();
  }, []);

  const loadEquipment = async () => {
    const data = await getEquipment();
    setEquipment(data);
  };

  const handleAddEquipment = async () => {
    if (!name) return;
    const newEquipment = { name, type };
    await createEquipment(newEquipment);
    setName("");
    setType("");
    loadEquipment();
  };

  return (
    <div>
      <h2>Equipment</h2>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Type"
        value={type}
        onChange={(e) => setType(e.target.value)}
      />
      <button onClick={handleAddEquipment}>Add Equipment</button>
      <ul>
        {equipment.map((e) => (
          <li key={e.id}>
            {e.name} {e.type && `- ${e.type}`}
          </li>
        ))}
      </ul>
    </div>
  );
}
