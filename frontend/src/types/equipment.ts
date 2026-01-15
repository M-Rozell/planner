
export interface EquipmentType {
  id: number;
  name: string;
  type: string; // e.g., "Camera", "Laser", etc.
  model?: string; // optional model information
  is_available: boolean;
}
