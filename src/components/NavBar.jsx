import { useState } from "react";

const links = [
  {
    href: "#events",
    label: "Events",
  },
  {
    href: "#features",
    label: "Features",
  },
  {
    href: "#voices",
    label: "Voices",
  },
  {
    href: "#pricing",
    label: "Pricing",
  },
  {
    href: "#faq",
    label: "FAQ",
  },
];

function NavBar() {
  const [menu, setMenu] = useState(false);

  function handleToggle() {
    setMenu(!menu);
  }
  return (
    <header>
      <div className="px-6 py-4 border-b border-lavender md:px-8 md:py-5">
        <div className="flex flex-row justify-between items-center max-w-[1120px] mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[10px] bg-brand text-white flex justify-center items-center">
              <i className="fa-solid fa-music" aria-hidden="true"></i>
            </div>
            <p className="text-2xl font-semibold">Stagepass</p>
          </div>

          <nav
            aria-label="Main"
            className="hidden md:flex items-center gap-8 font-medium"
          >
            {links.map(function (link) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-brand"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <a
            href="#pricing"
            className="hidden md:inline-flex h-11 px-5 items-center rounded-full bg-brand text-white font-semibold transition hover:opacity-90"
          >
            Get started
          </a>

          <button
            type="button"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={handleToggle}
            className="md:hidden w-11 h-11 border-2 border-text rounded-xl cursor-pointer transition hover:bg-text hover:text-white"
          >
            <i
              className={`fa-solid ${menu ? "fa-xmark" : "fa-bars-staggered"}`}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </div>
      {menu && (
        <div className="bg-white border-b border-lavender md:hidden">
          <nav
            aria-label="Mobile"
            className="flex flex-col px-6 pt-1 pb-3 max-w-[1120px] mx-auto"
          >
            {links.map(function (link) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleToggle}
                  className="py-3.5 text-base font-medium border-b border-lavender last:border-b-0 hover:text-brand"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}

export default NavBar;
