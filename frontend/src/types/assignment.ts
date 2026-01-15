import type { JobType } from "./job";
import type { CrewType } from "./crew";
import type { EquipmentType } from "./equipment";

export interface Assignment {
  id: number;
  job_id: number;
  job?: JobType;               // reference the Job type here
  crew_id?: number;
  crew?: CrewType;             // optional full crew object
  equipment_id?: number;
  equipment?: EquipmentType;   // optional full equipment object
  start_date?: string;
  end_date?: string;
  notes?: string;
}
