import type { EquipmentType } from "./equipment";

export interface CrewType {
  id: number;
  name: string;
  role?: string;
  equipment: EquipmentType[]; // nested inside crew
}
