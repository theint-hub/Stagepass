import { useState } from "react";

function FaqItem({ question, answer }) {
  const [toggle, setToggle] = useState(false);

  function handleToggle() {
    setToggle(!toggle);
  }

  return (
    <div className="bg-white border border-lavender p-4 rounded-2xl transition hover:border-brand">
      <div className="flex justify-between items-center gap-3">
        <p className="font-semibold text-lg">{question}</p>
        <button
          type="button"
          aria-label={toggle ? "Close answer" : "Open answer"}
          aria-expanded={toggle}
          onClick={handleToggle}
          className="cursor-pointer"
        >
          <i
            className={`fa-solid ${toggle ? "fa-minus" : "fa-plus"} text-brand`}
            aria-hidden="true"
          ></i>
        </button>
      </div>
      {toggle && <p className="text-[17px] mt-3 text-muted">{answer}</p>}
    </div>
  );
}

function FAQ() {
  const faqs = [
    {
      question: "Is Stagepass a ticket seller?",
      answer:
        "No. Stagepass helps you find events and tells you when sales open. You buy from the official seller.",
    },
    {
      question: "How do reminders work?",
      answer:
        "Follow an artist, and we send a reminder before their ticket sales open.",
    },
    {
      question: "Can I plan with friends?",
      answer: "Yes, Superfan plans include a shared plan page for your group.",
    },
    {
      question: "Can I cancel any time?",
      answer: "Yes. Cancel from your account settings.",
    },
  ];
  return (
    <div className="flex flex-col gap-6 px-6 py-10 md:px-8 md:py-20" id="faq">
      <h2 className="text-2xl font-semibold text-center md:text-4xl md:font-bold">
        Questions, answered
      </h2>
      <div className="flex flex-col gap-3 w-full max-w-3xl mx-auto">
        {faqs.map(function (item) {
          return (
            <FaqItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          );
        })}
      </div>
    </div>
  );
}

export default FAQ;
