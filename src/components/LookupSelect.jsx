import { useEffect, useState } from "react";
import { listLookupValues } from "../lib/api";

// Maps a lookup table to its display column + id column, since each master
// table in the ER diagram names these slightly differently.
const LOOKUP_FIELDS = {
  CaseCategory: { id: "CaseCategoryID", label: "LookupValue" },
  GravityOffence: { id: "GravityOffenceID", label: "LookupValue" },
  CaseStatusMaster: { id: "CaseStatusID", label: "CaseStatusName" },
  CrimeHead: { id: "CrimeHeadID", label: "CrimeGroupName" },
  CrimeSubHead: { id: "CrimeSubHeadID", label: "CrimeHeadName" },
  CasteMaster: { id: "caste_master_id", label: "caste_master_name" },
  ReligionMaster: { id: "ReligionID", label: "ReligionName" },
  OccupationMaster: { id: "OccupationID", label: "OccupationName" },
  Court: { id: "CourtID", label: "CourtName" },
  District: { id: "DistrictID", label: "DistrictName" },
  State: { id: "StateID", label: "StateName" },
  Unit: { id: "UnitID", label: "UnitName" },
  UnitType: { id: "UnitTypeID", label: "UnitTypeName" },
  Rank: { id: "RankID", label: "RankName" },
  Designation: { id: "DesignationID", label: "DesignationName" },
  Act: { id: "ActCode", label: "ActDescription" },
  Section: { id: "SectionCode", label: "SectionDescription" },
};

export default function LookupSelect({ table, value, onChange, label, required }) {
  const [options, setOptions] = useState([]);
  const fields = LOOKUP_FIELDS[table];

  useEffect(() => {
    listLookupValues(table).then(setOptions).catch(() => setOptions([]));
  }, [table]);

  return (
    <div>
      {label && <label className="field-label">{label}</label>}
      <select className="field-input" value={value ?? ""} onChange={(e) => onChange(e.target.value)} required={required}>
        <option value="" disabled>
          Select {label || table}
        </option>
        {options.map((opt) => (
          <option key={opt[fields.id]} value={opt[fields.id]}>
            {opt[fields.label]}
          </option>
        ))}
      </select>
    </div>
  );
}
