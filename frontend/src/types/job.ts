import type { CrewType } from "./crew";
import type { EquipmentType } from "./equipment";

export type JobStatus = "upcoming" | "in_progress" | "completed";

export interface JobType {
  id: number;
  job_number: string;
  name: string;
  start_date: string; // ISO date string
  end_date?: string; // ISO date string or undefined
  footage?: number;
  status: JobStatus;
  is_deleted: boolean;
  crew: CrewType[]; // nested crew
  equipment: EquipmentType[]; // nested equipment
}
