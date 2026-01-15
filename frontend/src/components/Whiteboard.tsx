import { useState } from "react";
import type { JobType } from "../types/job";
import type { CrewType } from "../types/crew";
import type { EquipmentType } from "../types/equipment";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";

interface WhiteboardProps {
  initialJobs: JobType[];
  jobPool: JobType[];
  crewPool: CrewType[];
  equipmentPool: EquipmentType[];
}

export default function Whiteboard({
  initialJobs,
  jobPool: initialJobPool,
  crewPool: initialCrewPool,
  equipmentPool: initialEquipmentPool,
}: WhiteboardProps) {
  const [boardJobs, setBoardJobs] = useState<JobType[]>(initialJobs);
  const [jobPool, setJobPool] = useState<JobType[]>(initialJobPool);
  const [crewPool, setCrewPool] = useState<CrewType[]>(initialCrewPool);
  const [equipmentPool, setEquipmentPool] = useState<EquipmentType[]>(initialEquipmentPool);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id.toString();
    const overId = over.id.toString();

    const [type, idStr] = activeId.split("-");
    const id = Number(idStr);

    // --- Drag job → board ---
    if (type === "job" && overId === "board") {
      const job = jobPool.find((j) => j.id === id);
      if (!job) return;

      // Add job to board with empty crew array
      setBoardJobs([...boardJobs, { ...job, crew: [] }]);
      setJobPool(jobPool.filter((j) => j.id !== id));
    }

    // --- Drag crew → job ---
    if (type === "crew" && overId.startsWith("crew-drop-")) {
      const jobId = Number(overId.replace("crew-drop-", ""));
      const crew = crewPool.find((c) => c.id === id);
      if (!crew) return;

      setBoardJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? { ...j, crew: [...(j.crew || []), { ...crew, equipment: [] }] }
            : j
        )
      );
      setCrewPool(crewPool.filter((c) => c.id !== id));
    }

    // --- Drag equipment → crew ---
    if (type === "equipment" && overId.startsWith("equipment-drop-")) {
      const [jobIdStr, crewIdStr] = overId.replace("equipment-drop-", "").split("-");
      const jobId = Number(jobIdStr);
      const crewId = Number(crewIdStr);
      const eq = equipmentPool.find((e) => e.id === id);
      if (!eq) return;

      setBoardJobs((prev) =>
        prev.map((j) =>
          j.id === jobId
            ? {
                ...j,
                crew: j.crew.map((c) =>
                  c.id === crewId ? { ...c, equipment: [...(c.equipment || []), eq] } : c
                ),
              }
            : j
        )
      );
      setEquipmentPool(equipmentPool.filter((e) => e.id !== id));
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className="flex gap-4">
        {/* LEFT: Whiteboard */}
        <div className="flex-1 border p-2 min-h-[400px]" id="board">
          {boardJobs.map((job) => (
            <div key={job.id} className="border-b p-2 mb-2">
              {/* Column A: Job info */}
              <div>
                <strong>{job.job_number || "—"}</strong> {job.name}{" "}
                {job.footage ? `— ${job.footage} sqft` : ""} [{job.status}]
              </div>
              {/* Column B: Date */}
              <div>
                {job.start_date} {job.end_date ? `– ${job.end_date}` : ""}
              </div>
              {/* Column C: Crew + Equipment */}
              <div id={`crew-drop-${job.id}`} className="mt-2 space-y-2">
                {(job.crew || []).map((crew) => (
                  <div
                    key={crew.id}
                    id={`crew-card-${job.id}-${crew.id}`}
                    className="border p-1 rounded bg-gray-100"
                  >
                    {crew.name} {crew.role ? `(${crew.role})` : ""}
                    <div id={`equipment-drop-${job.id}-${crew.id}`} className="pl-2 mt-1 space-y-1">
                      {(crew.equipment || []).map((eq) => (
                        <div key={eq.id} className="text-sm border p-1 rounded bg-white">
                          {eq.name}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT: Pools */}
        <div className="w-64 space-y-4">
          {/* Job Pool */}
          <div className="border p-2">
            <h3>Upcoming Jobs</h3>
            {jobPool.map((job) => (
              <div
                key={job.id}
                id={`job-${job.id}`}
                className="border p-1 rounded bg-blue-100 cursor-grab"
              >
                {job.name}
              </div>
            ))}
          </div>

          {/* Crew Pool */}
          <div className="border p-2">
            <h3>Crew</h3>
            {crewPool.map((crew) => (
              <div
                key={crew.id}
                id={`crew-${crew.id}`}
                className="border p-1 rounded bg-green-100 cursor-grab"
              >
                {crew.name} {crew.role ? `(${crew.role})` : ""}
              </div>
            ))}
          </div>

          {/* Equipment Pool */}
          <div className="border p-2">
            <h3>Equipment</h3>
            {equipmentPool.map((eq) => (
              <div
                key={eq.id}
                id={`equipment-${eq.id}`}
                className="border p-1 rounded bg-yellow-100 cursor-grab"
              >
                {eq.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DndContext>
  );
}
