import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}`
    )
      .then((res) => res.json())
      .then((data) => setEvent(data));
  }, [id]);

  if (!event) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Event Details</h1>
      <p><b>ID:</b> {event.id}</p>
      <p><b>Title:</b> {event.title}</p>
      <p><b>Description:</b> {event.body}</p>
    </div>
  );
}

export default EventDetails;