import { useEffect, useState } from "react";
import { getAssignments, createAssignment, getJobs, getCrew, getEquipment } from "../api/api";

export default function Assignments() {
  const [assignments, setAssignments] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);
  const [crew, setCrew] = useState<any[]>([]);
  const [equipment, setEquipment] = useState<any[]>([]);

  const [jobId, setJobId] = useState<number | "">("");
  const [crewId, setCrewId] = useState<number | "">("");
  const [equipmentId, setEquipmentId] = useState<number | "">("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setAssignments(await getAssignments());
    setJobs(await getJobs());
    setCrew(await getCrew());
    setEquipment(await getEquipment());
  };

  const handleAddAssignment = async () => {
    if (!jobId) return;
    const newAssignment = {
      job_id: jobId,
      crew_id: crewId || null,
      equipment_id: equipmentId || null,
    };
    await createAssignment(newAssignment);
    setJobId("");
    setCrewId("");
    setEquipmentId("");
    loadData();
  };

  return (
    <div>
      <h2>Assignments</h2>
      <div>
        <select value={jobId} onChange={(e) => setJobId(Number(e.target.value))}>
          <option value="">Select Job</option>
          {jobs.map((j) => (
            <option key={j.id} value={j.id}>{j.name}</option>
          ))}
        </select>

        <select value={crewId} onChange={(e) => setCrewId(Number(e.target.value))}>
          <option value="">Select Crew</option>
          {crew.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>

        <select value={equipmentId} onChange={(e) => setEquipmentId(Number(e.target.value))}>
          <option value="">Select Equipment</option>
          {equipment.map((eq) => (
            <option key={eq.id} value={eq.id}>{eq.name}</option>
          ))}
        </select>

        <button onClick={handleAddAssignment}>Add Assignment</button>
      </div>
      <ul>
        {assignments.map((a) => (
          <li key={a.id}>
            Job: {jobs.find((j) => j.id === a.job_id)?.name || "Unknown"} | 
            Crew: {crew.find((c) => c.id === a.crew_id)?.name || "None"} | 
            Equipment: {equipment.find((e) => e.id === a.equipment_id)?.name || "None"}
          </li>
        ))}
      </ul>
    </div>
  );
}
