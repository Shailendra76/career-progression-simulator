
import type { CareerRole } from "../types/role";

interface Props {
  roles: CareerRole[];
  current: number;
  aspiration: number;
}

export default function CareerResult({
  roles,
  current,
  aspiration,
}: Props) {
  const from = roles[current];
  const to = roles[aspiration];

  if (!from || !to) return null;

  const gap = aspiration - current;
  const progress = Math.round(
    ((current + 1) / (aspiration + 1)) * 100
  );

  return (
    <>
      <section className="card">
        <h2>🎯 {from.name} → {to.name}</h2>

        <label>
          Ladder Progress ({current + 1} of {aspiration + 1} levels)
        </label>

        <div className="bar">
          <i style={{ width: `${progress}%` }} />
        </div>

        <div className="gap-box">
          <b>Gap:</b> {gap} levels ahead.
          <br />
          Typical experience: <b>{from.exp}</b> to <b>{to.exp}</b>.
          <br />
          Focus shift: <b>{from.focus}</b> → <b>{to.focus}</b>.
        </div>
      </section>

      <div className="result-grid">
        <section className="card">
          <h2>⚙️ Functional Competencies</h2>
          {to.func.map((item) => (
            <span className="pill orange" key={item}>
              {item}
            </span>
          ))}
        </section>

        <section className="card">
          <h2>🤝 Behavioural Competencies</h2>
          {to.beh.map((item) => (
            <span className="pill brown" key={item}>
              {item}
            </span>
          ))}
        </section>

        <section className="card">
          <h2>🎓 Training, Workshop & OJT</h2>
          <ul>
            {to.train.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2>🗺️ Roadmap - OJT Stages</h2>

          <div className="road">
            {roles.slice(current + 1, aspiration + 1).map((role) => (
              <div key={role.level}>
                <b>L{role.level} - {role.name}</b>
                <br />
                {role.train.find((item) => item.startsWith("OJT")) ||
                  "OJT details not available"}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
