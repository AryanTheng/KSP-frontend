import { useState } from "react";
import { askQuery } from "../lib/api";

export default function AIQuery() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await askQuery(question);
      setResult(res);
      setHistory((h) => [{ question, ...res }, ...h]);
      setQuestion("");
    } catch (err) {
      setError(err.response?.data?.detail || "Could not process that question.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl mb-1">Ask the Record</h1>
      <p className="text-sm text-ink/60 mb-6">
        Natural-language questions over the FIR database. The Intent LLM only ever
        produces a query plan; retrieval always runs through the Repository Layer.
      </p>

      <form onSubmit={handleAsk} className="card flex gap-3">
        <input
          className="field-input"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. How many FIRs were registered under CaseCategory FIR this month?"
        />
        <button type="submit" disabled={loading} className="btn-primary shrink-0 disabled:opacity-50">
          {loading ? "Thinking..." : "Ask"}
        </button>
      </form>

      {error && <p className="text-sm text-signal-red mt-4">{error}</p>}

      {history.map((item, i) => (
        <div key={i} className="card mt-4">
          <div className="text-xs uppercase tracking-wide text-ink/50 mb-2">{item.question}</div>
          <p className="text-sm text-ink whitespace-pre-wrap mb-3">{item.answer}</p>
          <details className="text-xs text-ink/50">
            <summary className="cursor-pointer">Query plan</summary>
            <pre className="mt-2 bg-paper rounded-sm p-3 overflow-x-auto">{JSON.stringify(item.query_plan, null, 2)}</pre>
          </details>
        </div>
      ))}
    </div>
  );
}
