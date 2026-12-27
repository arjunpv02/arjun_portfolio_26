import LetterGlitch from "./LetterGlitch";
import { useState } from "react";

const CategoryIcons = {
  "ERP Development & Migration": (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="var(--sec)" strokeWidth="1.6"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 13h18"/></svg>
  ),
  "Web & Mobile Applications": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-app-window-mac text-[var(--sec)]"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01"/><path d="M10 8h.01"/><path d="M14 8h.01"/></svg>
  ),
  "Workflow Automation": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-tablet-smartphone text-[var(--sec)]"><rect width="10" height="14" x="3" y="8" rx="2"/><path d="M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4"/><path d="M8 18h.01"/></svg>
  ),
  "Product Development": (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-spline-pointer text-[var(--sec)]"><path d="M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"/><path d="M5 17A12 12 0 0 1 17 5"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/></svg>
  ),
};

const services = {
  "ERP Development & Migration": [
    "Map how orders, stock and payments move through your business before configuring Odoo.",
    "Build custom modules for manufacturing, fleet operations and subscription billing.",
    "Move records and business rules between ERP systems, then reconcile stock and account balances.",
    "Troubleshoot existing modules and support your team after rollout.",
  ],
  "Workflow Automation": [
    "Connect sales, inventory and accounting so a confirmed order updates each team’s records.",
    "Use AI to extract order details from emails and flag uncertain entries for review.",
    "Automate recurring invoices, renewal reminders and payment follow-ups.",
    "Connect external apps to Odoo through APIs so teams can stop copying data between systems.",
  ],
  "Product Development": [
    "Turn a business idea into a focused first release by identifying the tasks customers need most.",
    "Prototype the core workflow and refine it with feedback from the people who will use it.",
    "Build the database, APIs and access controls behind a SaaS product or internal tool.",
    "Add dashboards that show where orders stall, stock runs low or subscriptions need attention.",
  ],
  "Web & Mobile Applications": [
    "Build responsive websites and customer portals for bookings, orders and service requests.",
    "Develop mobile apps for field teams to record installations and track equipment on site.",
    "Connect online stores to inventory and billing so customers can follow an order through delivery.",
    "Handle backend integration, deployment and ongoing fixes as your app grows.",
  ],
};

type Service = keyof typeof services;
const names = Object.keys(services) as Service[];

export default function SkillsList() {
  const [active, setActive] = useState<Service | null>(null);

  return (
    <div className="text-left pt-3 md:pt-9" onKeyDown={event => {
      if (event.key === "Escape") setActive(null);
    }}>
      <h2 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        What I do?
      </h2>
      <div className="flex flex-col lg:flex-row items-center gap-8 mt-4">
        <ul className="w-full md:w-[400px] shrink-0 space-y-4 text-lg">
          {names.map((name, index) => (
            <li key={name}>
              <button
                type="button"
                aria-controls={`service-${index}`}
                aria-expanded={active === name}
                onPointerEnter={event => {
                  if (event.pointerType === "mouse") setActive(name);
                }}
                onPointerLeave={event => {
                  if (event.pointerType === "mouse") setActive(null);
                }}
                onClick={event => {
                  if (event.currentTarget.matches(":hover") && matchMedia("(hover: hover)").matches && event.detail) {
                    setActive(name);
                  } else {
                    setActive(previous => previous === name ? null : name);
                  }
                }}
                onBlur={() => setActive(null)}
                className={`flex items-center gap-3 p-4 w-full bg-[#1414149c] rounded-2xl text-left transition-colors border border-[var(--white-icon-tr)] cursor-pointer text-lg ${active === name ? "text-[var(--sec)]" : "text-[var(--white)]"}`}
              >
                <span className="shrink-0">{CategoryIcons[name]}</span>
                {name}
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 ml-auto shrink-0 -rotate-90">
                  <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
        <div className="grid relative min-h-[292px] w-full min-w-0 lg:ml-16">
          <div aria-hidden="true" className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${active ? "opacity-10" : "opacity-100"}`}>
            <LetterGlitch glitchColors={["#5e4491", "#A476FF", "#241a38"]} glitchSpeed={33}
              centerVignette={false} outerVignette={true} smooth={true} />
          </div>
          {names.map((name, index) => (
            <div key={name} id={`service-${index}`} aria-hidden={active !== name}
              className={`relative col-start-1 row-start-1 self-center px-4 transition-all duration-300 motion-reduce:transition-none ${active === name ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3 pointer-events-none select-none"}`}>
              <h3 className="text-lg text-[var(--sec)] mb-4">{name}</h3>
              <ul className="space-y-2 text-[var(--white-icon)] text-sm list-disc pl-4">
                {services[name].map(point => <li key={point}>{point}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
