import { useState } from "react";

function Pricing() {
  const [billing, setBilling] = useState("monthly");

  const prices = {
    fan: {
      monthly: "$5",
      yearly: "$48",
    },
    superfan: {
      monthly: "$12",
      yearly: "$115",
    },
  };
  return (
    <div className="bg-white px-6 py-10 md:px-8 md:py-20" id="pricing">
      <div className="flex flex-col gap-5 max-w-[1120px] mx-auto">
        <h2 className="text-3xl font-bold text-center md:text-4xl">
          Choose how you go
        </h2>
        <div className="flex flex-col gap-5">
          <div className="flex p-1 bg-span rounded-full w-fit mx-auto">
            <button
              type="button"
              onClick={function () {
                setBilling("monthly");
              }}
              aria-pressed={billing === "monthly"}
              className={`px-5 py-2 rounded-full font-semibold cursor-pointer transition ${billing === "monthly" ? "bg-brand text-white" : "hover:text-brand"}`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={function () {
                setBilling("yearly");
              }}
              aria-pressed={billing === "yearly"}
              className={`px-5 py-2 rounded-full font-semibold cursor-pointer transition ${billing === "yearly" ? "bg-brand text-white" : "hover:text-brand"}`}
            >
              Yearly
            </button>
          </div>

          <div className="flex flex-col gap-5 md:grid md:grid-cols-3 md:gap-6">
            <div className="bg-bg border border-lavender p-6 rounded-3xl flex flex-col transition hover:-translate-y-1 hover:shadow-lg">
              <p className="font-semibold">Free</p>
              <div className="flex items-end gap-3">
                <p className="font-bold text-4xl">$0</p>
                <p className="text-muted">free forever</p>
              </div>
              <ul className="flex flex-col gap-3 my-5 flex-1">
                <li className="flex items-center gap-2">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Browse all events
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Follow up to 3 artists
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Email reminders
                </li>
              </ul>
              <button
                type="button"
                className="border border-text w-full h-12 rounded-3xl font-semibold cursor-pointer transition hover:bg-text hover:text-white active:scale-[0.97]"
              >
                Get started
              </button>
            </div>

            <div className="bg-text p-6 rounded-3xl flex flex-col transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-white">Fan</p>
                <p className="bg-brand text-white text-sm font-semibold rounded-full px-3 py-1">
                  Most popular
                </p>
              </div>
              <div className="flex items-end gap-3">
                <p className="font-bold text-4xl text-white">
                  {prices.fan[billing]}
                </p>
                <p className="text-white">
                  {billing === "yearly" ? "per year" : "per month"}
                </p>
              </div>
              <ul className="flex flex-col gap-3 my-5 flex-1">
                <li className="flex items-center gap-2 text-white">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Follow unlimited artists
                </li>
                <li className="flex items-center gap-2 text-white">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Easy sale alerts
                </li>
                <li className="flex items-center gap-2 text-white">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Calendar sync
                </li>
                <li className="flex items-center gap-2 text-white">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Push notifications
                </li>
              </ul>
              <button
                type="button"
                className="bg-brand text-white w-full h-12 rounded-3xl font-semibold cursor-pointer transition hover:opacity-90 active:scale-[0.97]"
              >
                Choose Fan
              </button>
            </div>

            <div className="bg-bg border border-lavender p-6 rounded-3xl flex flex-col transition hover:-translate-y-1 hover:shadow-lg">
              <p className="font-semibold">Superfan</p>
              <div className="flex items-end gap-3">
                <p className="font-bold text-4xl">{prices.superfan[billing]}</p>
                <p className="text-muted">
                  {billing === "yearly" ? "per year" : "per month"}
                </p>
              </div>
              <ul className="flex flex-col gap-3 my-5 flex-1">
                <li className="flex items-center gap-2">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Everything in Fan
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Shared plan pages
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Group of up to 8
                </li>
                <li className="flex items-center gap-2">
                  <i
                    className="fa-solid fa-check text-brand"
                    aria-hidden="true"
                  ></i>
                  Priority support
                </li>
              </ul>
              <button
                type="button"
                className="border border-text w-full h-12 rounded-3xl font-semibold cursor-pointer transition hover:bg-text hover:text-white active:scale-[0.97]"
              >
                Choose Superfan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
