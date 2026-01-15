import { useEffect, useState } from "react";
import type { Job, JobStatus } from "../types/job";
import { getJobs, createJob, updateJobStatus, deleteJob } from "../api/api";
import { useWebSocket } from "../context/WebSocketContext";

const JOB_STATUSES: JobStatus[] = ["upcoming", "in_progress", "completed"];

export default function Jobs() {
  const [jobsByStatus, setJobsByStatus] = useState<Record<JobStatus, Job[]>>({
    upcoming: [],
    in_progress: [],
    completed: [],
  });

  // Add Job form state
  const [jobName, setJobName] = useState("");
  const [jobNumber, setJobNumber] = useState("");
  const [startDate, setStartDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState("");
  const [footage, setFootage] = useState("");
  const [status, setStatus] = useState<JobStatus>("upcoming");

  const { messages, sendMessage } = useWebSocket();

  // Load all jobs and group by status
  const loadJobs = async () => {
    const allJobs: Job[] = await getJobs();
    const grouped: Record<JobStatus, Job[]> = {
      upcoming: [],
      in_progress: [],
      completed: [],
    };
    allJobs.forEach((job) => {
      if (!job.is_deleted) grouped[job.status].push(job);
    });
    setJobsByStatus(grouped);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  useEffect(() => {
    const newJobMessages = messages.filter((m) => m.type === "job_update");
    if (newJobMessages.length > 0) loadJobs();
  }, [messages]);

  // Add Job
  const handleAddJob = async () => {
  if (!jobName.trim()) {
    alert("Job Name is required");
    return;
  }

  const payload: Partial<Job> = {
    name: jobName.trim(),
    start_date: startDate,
  };

  if (jobNumber.trim()) payload.job_number = jobNumber.trim();
  if (endDate.trim()) payload.end_date = endDate.trim();
  if (footage) payload.footage = Number(footage);
  if (status) payload.status = status;

  try {
    await createJob(payload);
    sendMessage({ type: "job_update", text: `New job added: ${jobName}` });

    setJobName("");
    setJobNumber("");
    setEndDate("");
    setFootage("");
    setStatus("upcoming");
    setStartDate(new Date().toISOString().split("T")[0]);

    loadJobs();
  } catch (err) {
    console.error("Failed to add job:", err);
    alert("Error adding job. Check console for details.");
  }
};


  // Update job status
  const handleStatusChange = async (jobId: number, newStatus: JobStatus) => {
    await updateJobStatus(jobId, newStatus);
    sendMessage({ type: "job_update", text: `Job ${jobId} moved to ${newStatus}` });
    loadJobs();
  };

  // Delete job
  const handleDelete = async (jobId: number) => {
    if (!window.confirm("Delete this job?")) return;
    await deleteJob(jobId);
    sendMessage({ type: "job_update", text: `Job ${jobId} deleted` });
    loadJobs();
  };

  // Render single job card
  const renderJob = (job: Job) => (
    <div key={job.id} className="border p-2 my-1 rounded shadow-sm">
      <div>
        <strong>{job.job_number || "—"}</strong>: {job.name}
        {job.footage != null ? ` — ${job.footage} sqft` : ""}
      </div>
      <div className="mt-1 flex items-center gap-2">
        <select
          value={job.status}
          onChange={(e) =>
            handleStatusChange(job.id, e.target.value as JobStatus)
          }
          className="border rounded p-1"
        >
          {JOB_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace("_", " ")}
            </option>
          ))}
        </select>
        <button onClick={() => handleDelete(job.id)} className="text-red-600">
          Delete
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <h2>Jobs</h2>

      {/* Add Job Form */}
      <div className="mb-4 flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Job Name *"
          value={jobName}
          onChange={(e) => setJobName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Job Number (optional)"
          value={jobNumber}
          onChange={(e) => setJobNumber(e.target.value)}
        />
        <input
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <input
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <input
          type="number"
          placeholder="Footage (optional)"
          value={footage}
          onChange={(e) => setFootage(e.target.value)}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as JobStatus)}
          className="border rounded p-1"
        >
          {JOB_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s.replace("_", " ")}
            </option>
          ))}
        </select>
        <button onClick={handleAddJob}>Add Job</button>
      </div>

      {/* Jobs grouped by status */}
      <div className="flex gap-4">
        {JOB_STATUSES.map((statusKey) => (
          <div key={statusKey} className="flex-1">
            <h3 className="font-semibold">{statusKey.replace("_", " ")}</h3>
            {jobsByStatus[statusKey].map(renderJob)}
          </div>
        ))}
      </div>
    </div>
  );
}
