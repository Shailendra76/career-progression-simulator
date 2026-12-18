
import type { CareerRole } from "../types/role";

interface Props {
  roles: CareerRole[];
  current: number;
  aspiration: number;
  onCurrentChange: (index: number) => void;
  onAspirationChange: (index: number) => void;
}

export default function RoleSelector({
  roles,
  current,
  aspiration,
  onCurrentChange,
  onAspirationChange,
}: Props) {
  return (
    <section className="card">
      <h2>Step 1: Tumhara Current Role Kya Hai?</h2>

      <label>Select Current Role</label>

      <select
        value={current}
        onChange={(e) => onCurrentChange(Number(e.target.value))}
      >
        {roles.map((role, index) => (
          <option key={role.level} value={index}>
            {role.name}
          </option>
        ))}
      </select>

      <p className="hint">
        Step 2: Neeche apna Aspiration wala role click karo 👇
      </p>

      <div className="ladder">
        {roles.map((role, index) => (
          <button
            key={role.level}
            className={`step ${
              index === current ? "current" : ""
            } ${
              index === aspiration ? "active" : ""
            } ${
              index < current ? "disabled" : ""
            }`}
            disabled={index <= current}
            onClick={() => onAspirationChange(index)}
          >
            {role.name}

            <small>
              {index === current
                ? "You are here"
                : index === aspiration
                ? "Aspiration"
                : `L${role.level}`}
            </small>
          </button>
        ))}
      </div>
    </section>
  );
}
