import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listCases } from "../lib/api";

export default function Dashboard() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listCases({ limit: 20 })
      .then(setCases)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl mb-1">Dashboard</h1>
      <p className="text-sm text-ink/60 mb-8">Recent FIRs registered across the district.</p>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium uppercase tracking-wide text-ink/60">Recent FIRs</h2>
          <Link to="/cases/new" className="btn-secondary text-xs">Register New FIR</Link>
        </div>

        {loading ? (
          <p className="text-sm text-ink/50 py-6">Loading cases...</p>
        ) : cases.length === 0 ? (
          <p className="text-sm text-ink/50 py-6">No FIRs registered yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-ink/50 border-b border-line">
                <th className="py-2 font-medium">Crime No.</th>
                <th className="py-2 font-medium">Case No.</th>
                <th className="py-2 font-medium">Registered</th>
                <th className="py-2 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {cases.map((c) => (
                <tr key={c.CaseMasterID} className="border-b border-line/60 last:border-0">
                  <td className="py-2 font-mono text-xs">{c.CrimeNo}</td>
                  <td className="py-2 font-mono text-xs">{c.CaseNo}</td>
                  <td className="py-2">{c.CrimeRegisteredDate}</td>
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
