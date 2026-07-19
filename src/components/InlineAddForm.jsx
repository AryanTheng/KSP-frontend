import { useState } from "react";

export default function InlineAddForm({ fields, onSubmit, submitLabel = "Add" }) {
  const initial = Object.fromEntries(fields.map((f) => [f.name, ""]));
  const [values, setValues] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = Object.fromEntries(
        Object.entries(values)
          .filter(([, v]) => v !== "")
          .map(([k, v]) => {
            const field = fields.find((f) => f.name === k);
            return [k, field?.type === "number" ? Number(v) : v];
          })
      );
      await onSubmit(payload);
      setValues(initial);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 items-end border-t border-line pt-4 mt-4">
      {fields.map((f) => (
        <div key={f.name}>
          <label className="field-label">{f.label}</label>
          <input
            type={f.type || "text"}
            className="field-input"
            value={values[f.name]}
            onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
            required={f.required}
          />
        </div>
      ))}
      <div className="col-span-2">
        <button type="submit" disabled={submitting} className="btn-secondary text-xs disabled:opacity-50">
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
