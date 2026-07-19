import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listCases } from "../lib/api";
import LookupSelect from "../components/LookupSelect";

export default function CaseList() {
  const [cases, setCases] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = statusFilter ? { case_status_id: statusFilter } : undefined;
    listCases(params).then(setCases).finally(() => setLoading(false));
  }, [statusFilter]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl mb-1">FIR Register</h1>
          <p className="text-sm text-ink/60">All cases registered under Data Store CaseMaster.</p>
        </div>
        <Link to="/cases/new" className="btn-primary">Register New FIR</Link>
      </div>

      <div className="card mb-6 flex items-end gap-4">
        <div className="w-64">
          <LookupSelect table="CaseStatusMaster" label="Filter by status" value={statusFilter} onChange={setStatusFilter} />
        </div>
        {statusFilter && (
          <button className="btn-secondary text-xs" onClick={() => setStatusFilter("")}>
            Clear filter
          </button>
        )}
      </div>

      <div className="card">
        {loading ? (
          <p className="text-sm text-ink/50 py-6">Loading...</p>
        ) : cases.length === 0 ? (
          <p className="text-sm text-ink/50 py-6">No FIRs match this filter.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink/50 border-b border-line">
                <th className="py-2 font-medium">Crime No.</th>
                <th className="py-2 font-medium">Case No.</th>
                <th className="py-2 font-medium">Registered</th>
                <th className="py-2 font-medium">Incident from</th>
                <th className="py-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c) => (
                <tr key={c.CaseMasterID} className="border-b border-line/60 last:border-0">
                  <td className="py-2 font-mono text-xs">{c.CrimeNo}</td>
                  <td className="py-2 font-mono text-xs">{c.CaseNo}</td>
                  <td className="py-2">{c.CrimeRegisteredDate}</td>
                  <td className="py-2">{c.IncidentFromDate?.slice(0, 10) || "—"}</td>
                  <td className="py-2 text-right">
                    <Link to={`/cases/${c.CaseMasterID}`} className="text-xs text-ink/70 hover:text-ink underline">
                      Open case file
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
