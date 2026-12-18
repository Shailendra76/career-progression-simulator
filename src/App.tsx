
import { useEffect, useState } from "react";

import Header from "./components/Header";
import RoleSelector from "./components/RoleSelector";
import CareerResult from "./components/CareerResult";
import CareerLadder from "./components/CareerLadder";

import type { CareerRole } from "./types/role";

import "./styles/global.css";

function App() {
  const [roles, setRoles] = useState<CareerRole[]>([]);
  const [current, setCurrent] = useState(0);
  const [aspiration, setAspiration] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchRoles() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/roles"
        );

        if (!response.ok) {
          throw new Error("Unable to fetch career roles");
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.roles)) {
          throw new Error("Invalid response from server");
        }

        setRoles(data.roles);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchRoles();
  }, []);

  function changeCurrent(index: number) {
    setCurrent(index);
    setAspiration(Math.min(index + 1, roles.length - 1));
  }

  if (loading) {
    return <div className="container"><h2>Loading career roles...</h2></div>;
  }

  if (error) {
    return (
      <div className="container">
        <h2>Unable to load career data</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  if (roles.length === 0) {
    return <div className="container"><h2>No career roles found.</h2></div>;
  }

  return (
    <>
      <Header />

      <main className="container">
        <RoleSelector
          roles={roles}
          current={current}
          aspiration={aspiration}
          onCurrentChange={changeCurrent}
          onAspirationChange={setAspiration}
        />

        {current === roles.length - 1 ? (
          <section className="card">
            <h2>🏆 You Are Already Unit Head</h2>
            <p>Focus on succession, culture and legacy building.</p>
          </section>
        ) : (
          <CareerResult
            roles={roles}
            current={current}
            aspiration={aspiration}
          />
        )}

        <CareerLadder
          roles={roles}
          current={current}
          aspiration={aspiration}
        />

        <footer>
          Made for Manufacturing / Plant HR & L&D
          <br />
          Functional + Behavioural Competency Model
        </footer>
      </main>
    </>
  );
}

export default App;
