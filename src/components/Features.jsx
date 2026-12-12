function Features() {
  return (
    <div className="bg-white px-6 py-10 md:px-8 md:py-20" id="features">
      <div className="flex flex-col gap-5 max-w-[1120px] mx-auto">
        <h2 className="font-bold text-3xl md:text-4xl">
          Plan the whole season in one place
        </h2>
        <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6">
          <div className="bg-span p-5 rounded-2xl flex flex-col gap-2 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="bg-brand w-8 h-8 flex justify-center items-center text-white rounded-lg text-base">
              <i className="fa-regular fa-calendar" aria-hidden="true"></i>
            </div>
            <h3 className="font-semibold text-xl">Sale reminders</h3>
            <p className="text-base text-muted">
              Follow an artist and get a nudge before ticket sales open.
            </p>
          </div>
          <div className="bg-purple p-5 rounded-2xl flex flex-col gap-2 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="bg-brand w-8 h-8 flex justify-center items-center text-white rounded-lg text-base">
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
            </div>
            <h3 className="font-semibold text-xl">Events near you</h3>
            <p className="text-base text-muted">
              See concerts and fan meetups in your city, sorted by date.
            </p>
          </div>
          <div className="bg-span p-5 rounded-2xl flex flex-col gap-2 transition hover:-translate-y-1 hover:shadow-lg">
            <div className="bg-brand w-8 h-8 flex justify-center items-center text-white rounded-lg text-base">
              <i className="fa-solid fa-users" aria-hidden="true"></i>
            </div>
            <h3 className="font-semibold text-xl">Plan with friends</h3>
            <p className="text-base text-muted">
              Share a plan page with your group, so everyone sees the same
              details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
