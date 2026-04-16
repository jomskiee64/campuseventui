import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [lastUpdated, setLastUpdated] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      if (!res.ok) throw new Error("Failed");

      const data = await res.json();

      setEvents(data.slice(0, 10));
      setLastUpdated(new Date().toLocaleTimeString());
      setLoading(false);
    } catch {
      setError("Error loading data");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(fetchData, 5000);

    return () => clearInterval(interval);
  }, []);

  const filtered = events.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div>
      <h1>Events</h1>

      <input
        type="text"
        placeholder="Search Event..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Last Updated: {lastUpdated}</p>

      <div className="grid">
        {filtered.map((item) => (
          <div className="card" key={item.id}>
            <h3>{item.title}</h3>
            <Link to={`/events/${item.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;