import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const now = new Date();
  const day = now.getDate();
  const month = now.getMonth() + 1;
  const API = `/api/${month}/${day}`;

  const [events, setEvents] = useState([]);

  async function GetEvents() {
    try {
      const response = await fetch(API);
      const result = await response.json();
      setEvents([...result.data.Events].reverse());
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    GetEvents();
  }, []);

  return (
    <>
      <h1>Todays Events</h1>
      {events.map((event, index) => (
        <p key={index}>{event.text}</p>
      ))}
    </>
  )
}

export default App