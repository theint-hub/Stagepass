function Hero() {
  return (
    <div className="px-6 py-10 md:px-8 md:py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-14 max-w-[1120px] mx-auto">
        <div className="flex flex-col gap-4 md:flex-1">
          <span className="self-start px-3 py-1 text-[15px] text-center rounded-2xl bg-span text-sub font-semibold">
            Fan events and meetups
          </span>
          <h1 className="text-4xl font-extrabold md:text-6xl">
            Never miss the <span className="text-brand">night</span> you waited
            for.
          </h1>
          <p className="text-muted">
            Follow your favorite artists, get a reminder before ticket sales
            open, and find fan meetups near you.
          </p>
          <div className="flex flex-col gap-3 md:flex-row">
            <a
              href="#pricing"
              className="bg-pink p-3 rounded-3xl text-center cursor-pointer transition hover:opacity-90 active:scale-[0.97] md:px-7"
            >
              Get started free
            </a>
            <a
              href="#features"
              className="border border-text rounded-3xl p-3 text-center cursor-pointer transition hover:bg-text hover:text-white active:scale-[0.97] md:px-7"
            >
              See how it works
            </a>
          </div>
        </div>

        <div className="bg-card rounded-3xl flex flex-col md:flex-1">
          <div className="bg-pink rounded-t-3xl py-5 px-4">
            <p className="text-xs font-bold tracking-wider text-white">SAT</p>
            <div className="flex justify-between items-end">
              <p className="text-4xl font-extrabold text-white">14 MAR</p>
              <span className="bg-white rounded-2xl px-3 py-1 text-center text-pink text-sm font-semibold">
                Fan club first
              </span>
            </div>
          </div>
          <div className="p-3">
            <h2 className="font-semibold text-xl">Spring Fan Meetup</h2>
            <p className="text-muted text-lg flex items-center gap-2">
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
              Riverside Hall, Bangkok
            </p>
            <p className="text-muted text-lg flex items-center gap-2">
              <i className="fa-regular fa-calendar" aria-hidden="true"></i>Doors
              open 18:00
            </p>
          </div>
          <div className="flex justify-center p-4">
            <button
              type="button"
              className="bg-text text-white p-3 w-40 rounded-4xl cursor-pointer transition hover:bg-brand active:scale-[0.97]"
            >
              Remind me
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
