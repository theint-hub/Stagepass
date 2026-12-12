import { useState } from "react";

function NewsLetter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email.includes("@") || !email.includes(".")) {
      setError("Enter an email like you@example.com.");
      return;
    }

    setError("");
    setDone(true);
    setEmail("");
  }
  return (
    <div className="px-6 py-5 md:px-8 md:py-20">
      <div className="max-w-[1120px] mx-auto">
        <div className="bg-purple border border-lavender px-4 py-5 rounded-3xl md:flex md:flex-row md:items-center md:gap-8 md:p-10">
          <div className="md:flex-1">
            <h2 className="font-bold text-2xl md:text-3xl">
              Get the weekly events list
            </h2>
            <p className="text-muted">New events in your city, once a week.</p>
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col mt-3 gap-1 md:mt-0 md:flex-1"
            noValidate
          >
            <label htmlFor="email" className="font-semibold text-lg">
              Email address
            </label>
            <div className="flex flex-col gap-3 mt-1 md:flex-row">
              <input
                type="email"
                id="email"
                value={email}
                onChange={function (e) {
                  setEmail(e.target.value);
                  setError("");
                  setDone(false);
                }}
                aria-invalid={error ? true : false}
                placeholder="you@example.com"
                className={`bg-white border p-3 rounded-full placeholder:text-muted outline-brand md:flex-1 ${error ? "border-2 border-brand outline-4 outline-offset-1" : "border-dark-purple"}`}
              />
              <button
                type="submit"
                className="bg-brand p-4 rounded-full text-white font-semibold text-lg cursor-pointer md:px-7 transition hover:opacity-90 active:scale-[0.97]"
              >
                Subscribe
              </button>
            </div>
            {error && (
              <p role="alert" className="text-brand mt-2">
                {error}
              </p>
            )}
            {done && (
              <p role="status" className="mt-2 font-semibold text-dark-purple">
                You're on the list.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default NewsLetter;
