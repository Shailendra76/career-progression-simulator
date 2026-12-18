
import type { CareerRole } from "../types/role";

interface Props {
  roles: CareerRole[];
  current: number;
  aspiration: number;
}

export default function CareerLadder({
  roles,
  current,
  aspiration,
}: Props) {
  return (
    <section className="card">
      <h2>📋 Full Career Ladder - Operator to Unit Head</h2>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Level</th>
              <th>Role</th>
              <th>Typical Experience</th>
              <th>Focus</th>
            </tr>
          </thead>

          <tbody>
            {roles.map((role, index) => (
              <tr
                key={role.level}
                className={
                  index === current || index === aspiration
                    ? "highlight"
                    : ""
                }
              >
                <td>L{role.level}</td>
                <td>{role.name}</td>
                <td>{role.exp}</td>
                <td>{role.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
