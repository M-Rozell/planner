import axios from "axios";
import type { Job, JobStatus } from "../types/job";
import type { Assignment } from "../types/assignment";
import type { Equipment } from "../types/equipment";
import type { Crew } from "../types/crew";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000", // FastAPI backend
});



// --- JOBS ---
export const getJobs = async (status?: JobStatus): Promise<Job[]> => {
  const url = status ? `/jobs/?status=${status}` : "/jobs/";
  const response = await API.get(url);
  return response.data;
};

export const createJob = async (job: Partial<Job>): Promise<Job> => {
  const response = await API.post("/jobs/", job);
  return response.data;
};

export const updateJobStatus = async (jobId: number, status: JobStatus): Promise<Job> => {
  const response = await API.put(`/jobs/${jobId}/status`, { status });
  return response.data;
};

export const deleteJob = async (jobId: number): Promise<void> => {
  await API.delete(`/jobs/${jobId}`);
};




// --- CREW ---
export const getCrew = async (): Promise<Crew[]> => {
  const response = await API.get("/crew/");
  return response.data;
};

export const createCrew = async (crew: Partial<Crew>): Promise<Crew> => {
  const response = await API.post("/crew/", crew);
  return response.data;
};





// --- EQUIPMENT ---
export const getEquipment = async (): Promise<Equipment[]> => {
  const response = await API.get("/equipment/");
  return response.data;
};

export const createEquipment = async (equipment: Partial<Equipment>): Promise<Equipment> => {
  const response = await API.post("/equipment/", equipment);
  return response.data;
};






// --- ASSIGNMENTS ---
export const getAssignments = async (): Promise<Assignment[]> => {
  const response = await API.get("/assignments/");
  return response.data;
};

export const createAssignment = async (assignment: Partial<Assignment>): Promise<Assignment> => {
  const response = await API.post("/assignments/", assignment);
  return response.data;
};
