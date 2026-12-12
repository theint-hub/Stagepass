function FanVoices() {
  return (
    <div className="px-6 py-10 md:px-8 md:py-20" id="voices">
      <div className="flex flex-col gap-5 max-w-[1120px] mx-auto">
        <h2 className="font-bold text-3xl md:text-4xl">Fan voices</h2>
        <div className="flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6">
          <div className="flex flex-col bg-white p-6 rounded-3xl gap-4 transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-xl">
              "I got the reminder five minutes before sales opened. I would have
              missed it."
            </p>
            <div className="flex gap-2 mt-auto">
              <span
                aria-hidden="true"
                className="bg-span w-12 h-12 shrink-0 flex justify-center items-center rounded-full text-brand font-semibold"
              >
                NS
              </span>
              <div className="flex flex-col">
                <span className="font-semibold text-lg">Nok Suwan</span>
                <span className="text-base">Fan since 2019</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col bg-white p-6 gap-4 rounded-3xl transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-xl">
              "The shared plan page ended our group chat chaos. Everyone knew
              where to meet."
            </p>
            <div className="flex gap-2 mt-auto">
              <span className="bg-purple w-12 h-12 shrink-0 flex justify-center items-center rounded-full text-dark-purple font-semibold">
                JT
              </span>
              <div className="flex flex-col">
                <span className="font-semibold text-lg">Jamie Tran</span>
                <span className="text-base">Group organizer</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col bg-white p-6 gap-4 rounded-3xl transition hover:-translate-y-1 hover:shadow-lg">
            <p className="text-xl">
              "I found a small meetup in my own city that I did not know
              existed."
            </p>
            <div className="flex gap-2 mt-auto">
              <span className="bg-span w-12 h-12 shrink-0 flex justify-center items-center rounded-full text-brand font-semibold">
                PK
              </span>
              <div className="flex flex-col">
                <span className="font-semibold text-lg">Prim Kaewta</span>
                <span className="text-base">New fan</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FanVoices;
