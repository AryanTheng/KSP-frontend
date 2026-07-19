import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createCase } from "../lib/api";
import LookupSelect from "../components/LookupSelect";

const empty = {
  CrimeNo: "",
  CaseNo: "",
  CrimeRegisteredDate: "",
  PolicePersonID: "",
  PoliceStationID: "",
  CaseCategoryID: "",
  GravityOffenceID: "",
  CrimeMajorHeadID: "",
  CrimeMinorHeadID: "",
  CaseStatusID: "",
  CourtID: "",
  IncidentFromDate: "",
  IncidentToDate: "",
  InfoReceivedPSDate: "",
  latitude: "",
  longitude: "",
  BriefFacts: "",
};

export default function CaseNew() {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));
  const setInput = (key) => (e) => set(key)(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const payload = Object.fromEntries(
        Object.entries(form).filter(([, v]) => v !== "").map(([k, v]) => [
          k,
          ["PolicePersonID", "PoliceStationID", "CaseCategoryID", "GravityOffenceID", "CrimeMajorHeadID", "CrimeMinorHeadID", "CaseStatusID", "CourtID"].includes(k)
            ? Number(v)
            : v,
        ])
      );
      const created = await createCase(payload);
      navigate(`/cases/${created.CaseMasterID ?? created.ROWID}`);
    } catch (err) {
      setError(err.response?.data?.detail || "Could not register the FIR. Check required fields.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl mb-1">Register New FIR</h1>
      <p className="text-sm text-ink/60 mb-6">
        Creates the CaseMaster record. Complainant, victim, accused, and act/section
        details are added from the case file after registration.
      </p>

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="field-label">Crime No.</label>
            <input className="field-input font-mono" value={form.CrimeNo} onChange={setInput("CrimeNo")} placeholder="104430006202600001" required />
          </div>
          <div>
            <label className="field-label">Case No.</label>
            <input className="field-input font-mono" value={form.CaseNo} onChange={setInput("CaseNo")} placeholder="202600001" required />
          </div>
          <div>
            <label className="field-label">Crime registered date</label>
            <input type="date" className="field-input" value={form.CrimeRegisteredDate} onChange={setInput("CrimeRegisteredDate")} required />
          </div>
          <LookupSelect table="CaseStatusMaster" label="Case status" value={form.CaseStatusID} onChange={set("CaseStatusID")} required />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="field-label">Registering officer - Employee ID</label>
            <input type="number" className="field-input" value={form.PolicePersonID} onChange={setInput("PolicePersonID")} required />
          </div>
          <LookupSelect table="Unit" label="Police station" value={form.PoliceStationID} onChange={set("PoliceStationID")} required />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <LookupSelect table="CaseCategory" label="Case category" value={form.CaseCategoryID} onChange={set("CaseCategoryID")} required />
          <LookupSelect table="GravityOffence" label="Gravity of offence" value={form.GravityOffenceID} onChange={set("GravityOffenceID")} />
          <LookupSelect table="Court" label="Court" value={form.CourtID} onChange={set("CourtID")} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <LookupSelect table="CrimeHead" label="Major crime head" value={form.CrimeMajorHeadID} onChange={set("CrimeMajorHeadID")} />
          <LookupSelect table="CrimeSubHead" label="Minor crime head" value={form.CrimeMinorHeadID} onChange={set("CrimeMinorHeadID")} />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="field-label">Incident from</label>
            <input type="datetime-local" className="field-input" value={form.IncidentFromDate} onChange={setInput("IncidentFromDate")} />
          </div>
          <div>
            <label className="field-label">Incident to</label>
            <input type="datetime-local" className="field-input" value={form.IncidentToDate} onChange={setInput("IncidentToDate")} />
          </div>
          <div>
            <label className="field-label">Info received at PS</label>
            <input type="datetime-local" className="field-input" value={form.InfoReceivedPSDate} onChange={setInput("InfoReceivedPSDate")} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="field-label">Latitude</label>
            <input className="field-input" value={form.latitude} onChange={setInput("latitude")} placeholder="12.9716" />
          </div>
          <div>
            <label className="field-label">Longitude</label>
            <input className="field-input" value={form.longitude} onChange={setInput("longitude")} placeholder="77.5946" />
          </div>
        </div>

        <div>
          <label className="field-label">Brief facts</label>
          <textarea className="field-input min-h-[120px]" value={form.BriefFacts} onChange={setInput("BriefFacts")} />
        </div>

        {error && <p className="text-sm text-signal-red">{error}</p>}

        <div className="flex gap-3">
          <button type="submit" disabled={submitting} className="btn-primary disabled:opacity-50">
            {submitting ? "Registering..." : "Register FIR"}
          </button>
        </div>
      </form>
    </div>
  );
}
