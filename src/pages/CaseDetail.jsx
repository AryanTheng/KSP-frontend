import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  addAccused,
  addActSection,
  addArrest,
  addComplainant,
  addVictim,
  fileChargesheet,
  getFullCase,
  uploadEvidence,
} from "../lib/api";
import InlineAddForm from "../components/InlineAddForm";

const TABS = ["Overview", "Complainants", "Victims", "Accused", "Arrests/Surrenders", "Acts & Sections", "Chargesheets", "Evidence"];

export default function CaseDetail() {
  const { id } = useParams();
  const [caseFile, setCaseFile] = useState(null);
  const [tab, setTab] = useState("Overview");
  const [loading, setLoading] = useState(true);
  const [uploadMsg, setUploadMsg] = useState("");

  const reload = () => getFullCase(id).then(setCaseFile);

  useEffect(() => {
    reload().finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) return <p className="text-sm text-ink/50">Loading case file...</p>;
  if (!caseFile) return <p className="text-sm text-ink/50">Case not found.</p>;

  const handleEvidenceUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadMsg("Uploading...");
    try {
      await uploadEvidence(id, file);
      setUploadMsg(`Uploaded: ${file.name}`);
    } catch {
      setUploadMsg("Upload failed - check Catalyst File Store configuration.");
    }
  };

  return (
    <div>
      <div className="mb-6">
        <div className="text-xs uppercase tracking-wide text-ink/50">FIR / Case No. {caseFile.CaseNo}</div>
        <h1 className="font-display text-2xl mt-1">Crime No. {caseFile.CrimeNo}</h1>
        <p className="text-sm text-ink/60 mt-1">Registered {caseFile.CrimeRegisteredDate}</p>
      </div>

      <div className="flex gap-1 border-b border-line mb-6 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-2 text-sm whitespace-nowrap border-b-2 -mb-px transition-colors ${
              tab === t ? "border-ink text-ink font-medium" : "border-transparent text-ink/50 hover:text-ink"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <div className="card grid grid-cols-2 gap-6 text-sm">
          <Field label="Brief facts" value={caseFile.BriefFacts} full />
          <Field label="Incident from" value={caseFile.IncidentFromDate} />
          <Field label="Incident to" value={caseFile.IncidentToDate} />
          <Field label="Info received at PS" value={caseFile.InfoReceivedPSDate} />
          <Field label="Location" value={caseFile.latitude && caseFile.longitude ? `${caseFile.latitude}, ${caseFile.longitude}` : "—"} />
        </div>
      )}

      {tab === "Complainants" && (
        <ListCard
          rows={caseFile.ComplainantDetails}
          renderRow={(r) => `${r.ComplainantName} — age ${r.AgeYear ?? "—"}`}
          addForm={
            <InlineAddForm
              fields={[
                { name: "ComplainantName", label: "Full name", required: true },
                { name: "AgeYear", label: "Age", type: "number" },
                { name: "GenderID", label: "Gender ID", type: "number" },
              ]}
              onSubmit={(payload) => addComplainant(id, payload).then(reload)}
            />
          }
        />
      )}

      {tab === "Victims" && (
        <ListCard
          rows={caseFile.Victim}
          renderRow={(r) => `${r.VictimName} — age ${r.AgeYear ?? "—"}`}
          addForm={
            <InlineAddForm
              fields={[
                { name: "VictimName", label: "Full name", required: true },
                { name: "AgeYear", label: "Age", type: "number" },
                { name: "GenderID", label: "Gender ID", type: "number" },
              ]}
              onSubmit={(payload) => addVictim(id, payload).then(reload)}
            />
          }
        />
      )}

      {tab === "Accused" && (
        <ListCard
          rows={caseFile.Accused}
          renderRow={(r) => `${r.PersonID ?? ""} ${r.AccusedName} — age ${r.AgeYear ?? "—"}`}
          addForm={
            <InlineAddForm
              fields={[
                { name: "AccusedName", label: "Full name", required: true },
                { name: "AgeYear", label: "Age", type: "number" },
                { name: "PersonID", label: "Sort tag (A1, A2...)" },
              ]}
              onSubmit={(payload) => addAccused(id, payload).then(reload)}
            />
          }
        />
      )}

      {tab === "Arrests/Surrenders" && (
        <ListCard
          rows={caseFile.ArrestSurrender}
          renderRow={(r) => `Type ${r.ArrestSurrenderTypeID} — ${r.ArrestSurrenderDate}`}
          addForm={
            <InlineAddForm
              fields={[
                { name: "ArrestSurrenderTypeID", label: "Type ID", type: "number", required: true },
                { name: "ArrestSurrenderDate", label: "Date", type: "date", required: true },
                { name: "AccusedMasterID", label: "Accused ID", type: "number" },
                { name: "IOID", label: "Investigating officer (Employee ID)", type: "number" },
              ]}
              onSubmit={(payload) => addArrest(id, payload).then(reload)}
            />
          }
        />
      )}

      {tab === "Acts & Sections" && (
        <ListCard
          rows={caseFile.ActSectionAssociation}
          renderRow={(r) => `Act ${r.ActID} / Section ${r.SectionID}`}
          addForm={
            <InlineAddForm
              fields={[
                { name: "ActID", label: "Act code", type: "number", required: true },
                { name: "SectionID", label: "Section code", type: "number", required: true },
              ]}
              onSubmit={(payload) => addActSection(id, payload).then(reload)}
            />
          }
        />
      )}

      {tab === "Chargesheets" && (
        <ListCard
          rows={caseFile.ChargesheetDetails}
          renderRow={(r) => `${r.cstype} — filed ${r.csdate}`}
          addForm={
            <InlineAddForm
              fields={[
                { name: "csdate", label: "Chargesheet date", type: "date", required: true },
                { name: "cstype", label: "Type (A/B/C)", required: true },
                { name: "PolicePersonID", label: "Filing officer (Employee ID)", type: "number", required: true },
              ]}
              onSubmit={(payload) => fileChargesheet(id, payload).then(reload)}
            />
          }
        />
      )}

      {tab === "Evidence" && (
        <div className="card">
          <p className="text-sm text-ink/60 mb-3">
            Uploaded evidence is stored in Catalyst File Store; only metadata is written to Data Store.
          </p>
          <input type="file" onChange={handleEvidenceUpload} className="text-sm" />
          {uploadMsg && <p className="text-xs text-ink/50 mt-2">{uploadMsg}</p>}
        </div>
      )}
    </div>
  );
}

function Field({ label, value, full }) {
  return (
    <div className={full ? "col-span-2" : ""}>
      <div className="text-xs uppercase tracking-wide text-ink/50 mb-1">{label}</div>
      <div className="text-ink">{value || "—"}</div>
    </div>
  );
}

function ListCard({ rows, renderRow, addForm }) {
  return (
    <div className="card">
      {!rows || rows.length === 0 ? (
        <p className="text-sm text-ink/50">None recorded yet.</p>
      ) : (
        <ul className="divide-y divide-line/60 text-sm">
          {rows.map((r, i) => (
            <li key={i} className="py-2">{renderRow(r)}</li>
          ))}
        </ul>
      )}
      {addForm}
    </div>
  );
}
