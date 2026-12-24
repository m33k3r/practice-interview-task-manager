import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { request } from "./api";
import * as domain from "./domain";
import "./style.css";

const endpoint = "/api/tasks";
function App() {
  const [items, setItems] = useState<domain.Task[]>([]);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(true);
  const [view, setView] = useState("all");
  async function refresh() {
    setBusy(true);
    setError("");
    try {
      setItems(await request(endpoint + "?view=" + view));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  useEffect(() => {
    void refresh();
  }, []);
  async function save(id: number, data?: object) {
    setBusy(true);
    setError("");
    try {
      await request(endpoint + "/" + id + "/toggle", "PATCH", data);
      await refresh();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main>
      <header>
        <small>Relay</small>
        <h1>Launch checklist</h1>
        <p>Review launch tasks and mark work complete.</p>
      </header>
      <section>
        <select
          aria-label="View"
          value={view}
          onChange={(e) => setView(e.target.value)}
        >
          <option value="all">All tasks</option>
          <option value="open">Open only</option>
        </select>
        <button disabled={busy} onClick={refresh}>
          Apply
        </button>
        <strong>{items.length} open</strong>
      </section>
      {error && <p role="alert">{error}</p>}
      {busy && <p role="status">Updating…</p>}
      {!busy && !error && !items.length && <p>No results.</p>}
      {items.map((item) => (
        <article key={item.id}>
          <div>
            <strong>{item.title}</strong>
            <p>
              {item.owner} · {domain.label(item.done)}
            </p>
          </div>
          <button disabled={busy} onClick={() => save(item.id)}>
            {item.done ? "Reopen" : "Complete"}
          </button>
        </article>
      ))}
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
