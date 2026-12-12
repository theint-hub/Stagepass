import { useState } from "react";

const tones = {
  pink: {
    top: "bg-brand text-white",
    chip: "bg-white text-brand",
  },
  dark: {
    top: "bg-text text-white",
    chip: "bg-pink text-text",
  },
  lav: {
    top: "bg-purple text-dark-purple",
    chip: "bg-white text-dark-purple",
  },
};

function Events() {
  const events = [
    {
      id: "spring",
      date: "14 MAR",
      month: "March",
      title: "Spring Fan Meetup",
      venue: "Riverside Hall",
      city: "Bangkok",
      when: "Sat, 18:00",
      type: "fanclub",
      tag: "Fan club first",
      tone: "pink",
    },
    {
      id: "lightstick",
      date: "20 MAR",
      month: "March",
      title: "Lightstick Night",
      venue: "Metro Arena",
      city: "Bangkok",
      when: "Fri, 19:30",
      type: "concert",
      tag: "Concert",
      tone: "dark",
    },
    {
      id: "dance",
      date: "22 MAR",
      month: "March",
      title: "Cover Dance Day",
      venue: "Studio 9",
      city: "Chiang Mai",
      when: "Sun, 14:00",
      type: "meetup",
      tag: "Fan meetup",
      tone: "lav",
    },
    {
      id: "cafe",
      date: "28 MAR",
      month: "March",
      title: "Birthday Cafe Pop-up",
      venue: "Sweet Corner Cafe",
      city: "Bangkok",
      when: "Sat and Sun, 11:00",
      type: "meetup",
      tag: "Fan project",
      tone: "lav",
    },
    {
      id: "acoustic",
      date: "03 APR",
      month: "April",
      title: "Acoustic Sessions",
      venue: "Garden Theater",
      city: "Phuket",
      when: "Fri, 20:00",
      type: "concert",
      tag: "Concert",
      tone: "dark",
    },
    {
      id: "artmarket",
      date: "05 APR",
      month: "April",
      title: "Fan Art Market",
      venue: "Old Town Hall",
      city: "Bangkok",
      when: "Sun, 10:00",
      type: "meetup",
      tag: "Fan meetup",
      tone: "pink",
    },
  ];

  const [type, setType] = useState("all");
  const [city, setCity] = useState("All cities");
  const [month, setMonth] = useState("Any month");
  const [search, setSearch] = useState("");

  const shownEvents = events.filter(function (event) {
    const matchType = type === "all" || event.type === type;
    const matchCity = city === "All cities" || event.city === city;
    const matchMonth = month === "Any month" || event.month === month;
    const matchSearch =
      event.title.toLowerCase().includes(search.toLowerCase()) ||
      event.venue.toLowerCase().includes(search.toLowerCase());

    return matchType && matchCity && matchMonth && matchSearch;
  });

  return (
    <div className="px-6 py-10 md:px-8 md:py-20" id="events">
      <div className="flex flex-col gap-5 max-w-[1120px] mx-auto">
        <h2 className="font-bold text-3xl md:text-4xl">Events near you</h2>
        <p className="text-muted text-lg">
          Fan meetups, concerts and fan club events. Pick a city, a month, or
          just search.
        </p>
        <form className="flex flex-col gap-3 md:flex-row md:gap-5">
          <div className="relative flex-1">
            <i
              className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-muted"
              aria-hidden="true"
            ></i>
            <input
              type="text"
              value={search}
              placeholder="Search by event name or venue"
              aria-label="Search events"
              onChange={function (e) {
                setSearch(e.target.value);
              }}
              className="bg-white p-4 pl-12 w-full border border-purple rounded-full focus:outline-4 focus:outline-offset-2 focus:outline-brand"
            />
          </div>

          <select
            name="cities"
            id="cities"
            onChange={function (e) {
              setCity(e.target.value);
            }}
            value={city}
            aria-label="City"
            className="bg-white border border-purple rounded-full p-4 focus:outline-4 focus:outline-offset-2 focus:outline-brand"
          >
            <option value="All cities">All cities</option>
            <option value="Bangkok">Bangkok</option>
            <option value="Chiang Mai">Chiang Mai</option>
            <option value="Phuket">Phuket</option>
          </select>

          <select
            name="month"
            id="month"
            value={month}
            onChange={function (e) {
              setMonth(e.target.value);
            }}
            aria-label="Month"
            className="bg-white border border-purple rounded-full p-4 focus:outline-4 focus:outline-offset-2 focus:outline-brand"
          >
            <option value="Any month">Any month</option>
            <option value="March">March</option>
            <option value="April">April</option>
          </select>
        </form>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            aria-pressed={type === "all"}
            className={`border border-purple px-7 py-2 rounded-full cursor-pointer transition ${type === "all" ? "bg-text text-white" : "bg-white hover:bg-text hover:text-white"}`}
            onClick={function () {
              setType("all");
            }}
          >
            All
          </button>
          <button
            type="button"
            aria-pressed={type === "concert"}
            className={`border border-purple px-7 py-2 rounded-full cursor-pointer transition ${type === "concert" ? "bg-text text-white" : "bg-white hover:bg-text hover:text-white"}`}
            onClick={function () {
              setType("concert");
            }}
          >
            Concerts
          </button>
          <button
            type="button"
            aria-pressed={type === "meetup"}
            className={`border border-purple px-7 py-2 rounded-full cursor-pointer transition ${type === "meetup" ? "bg-text text-white" : "bg-white hover:bg-text hover:text-white"}`}
            onClick={function () {
              setType("meetup");
            }}
          >
            Fan meetups
          </button>
          <button
            type="button"
            aria-pressed={type === "fanclub"}
            className={`border border-purple px-7 py-2 rounded-full cursor-pointer transition ${type === "fanclub" ? "bg-text text-white" : "bg-white hover:bg-text hover:text-white"}`}
            onClick={function () {
              setType("fanclub");
            }}
          >
            Fan club first
          </button>
        </div>
        <p className="text-muted text-lg">
          {shownEvents.length} {shownEvents.length === 1 ? "event" : "events"}{" "}
          found
        </p>

        <div className="flex flex-col gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6">
          {shownEvents.length === 0 && (
            <p className="text-muted text-lg md:col-span-full">
              No events match. Try another city, month or type.
            </p>
          )}
          {shownEvents.map(function (event) {
            return (
              <div
                key={event.id}
                className="bg-card rounded-3xl flex flex-col transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`rounded-t-3xl py-5 px-4 ${tones[event.tone].top}`}
                >
                  <div className="flex justify-between items-end gap-3">
                    <p className="text-4xl lg:text-3xl xl:text-4xl font-extrabold whitespace-nowrap">
                      {event.date}
                    </p>
                    <span
                      className={`rounded-2xl px-3 py-1 text-center text-sm font-semibold whitespace-nowrap ${tones[event.tone].chip}`}
                    >
                      {event.tag}
                    </span>
                  </div>
                </div>
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <h3 className="font-semibold text-xl">{event.title}</h3>
                  <p className="text-muted text-lg">
                    {event.venue}, {event.city}
                  </p>
                  <p className="text-muted text-lg">{event.when}</p>
                </div>
                <div className="p-4">
                  <button
                    type="button"
                    className="bg-card text-black border-2 p-3 w-full rounded-4xl cursor-pointer flex items-center justify-center gap-2 transition hover:bg-text hover:text-white active:scale-[0.97]"
                  >
                    <i className="fa-regular fa-bell" aria-hidden="true"></i>
                    Remind me
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Events;
