function Footer() {
  return (
    <footer className="border-t border-lavender px-6 md:px-8">
      <div className="max-w-[1120px] mx-auto">
        <div className="md:flex md:flex-row md:justify-between md:items-start md:py-6">
          <div>
            <div className="flex items-center gap-3 py-6 md:py-0">
              <div className="w-9 h-9 rounded-[10px] bg-brand text-white flex justify-center items-center">
                <i className="fa-solid fa-music" aria-hidden="true"></i>
              </div>
              <p className="text-2xl font-semibold">Stagepass</p>
            </div>
            <p className="hidden md:block mt-3 text-sm text-muted max-w-xs">
              Fan events and meetups, in one place.
            </p>
          </div>

          <nav aria-label="Footer">
            <div className="flex flex-row gap-12">
              <div>
                <h2 className="font-bold">Product</h2>
                <ul className="flex flex-col gap-3 mt-3">
                  <li>
                    <a href="#events" className="transition hover:text-brand">
                      Events
                    </a>
                  </li>
                  <li>
                    <a href="#features" className="transition hover:text-brand">
                      Features
                    </a>
                  </li>
                  <li>
                    <a href="#pricing" className="transition hover:text-brand">
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a href="#faq" className="transition hover:text-brand">
                      FAQ
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="font-bold">Company</h2>
                <ul className="flex flex-col gap-3 mt-3">
                  <li>
                    <a href="#voices" className="transition hover:text-brand">
                      Fan voices
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:abc@stagepass.gmail"
                      className="transition hover:text-brand"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>

        <p className="text-muted pt-6 pb-8 text-sm">
          &copy; Stagepass. A fictional product for a portfolio project.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
