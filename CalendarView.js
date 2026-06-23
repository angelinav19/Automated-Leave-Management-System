import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import { useEffect, useState } from "react";
import API from "../api";
import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

export default function CalendarView() {
  const [events, setEvents] = useState([]);
  const [date, setDate] = useState(new Date()); // ✅ CONTROL DATE

  useEffect(() => {
    API.get("/leave/my")
      .then(res => {
        const formatted = res.data.map(l => ({
          title: `${l.type} (${l.status})`,
          start: new Date(l.fromDate),
          end: new Date(l.toDate),
          allDay: true
        }));
        setEvents(formatted);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ height: "85vh" }}>
      <Calendar
        localizer={localizer}
        events={events}
        date={date}                 // ✅ CONTROLLED DATE
        onNavigate={(newDate) => setDate(newDate)} // ✅ FIX NAVIGATION

        startAccessor="start"
        endAccessor="end"

        views={["month", "week", "day"]}
        defaultView="month"
        toolbar={true}
      />
    </div>
  );
}