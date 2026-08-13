import Link from "next/link";
import Wordmark from "@/components/brand/Wordmark";

const COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how-it-works" },
      { label: "Legislation tracker", href: "/legislation" },
      { label: "Regulations tracker", href: "/regulations" },
      { label: "Executive orders tracker", href: "/executive-orders" },
    ],
  },
  {
    title: "Data",
    links: [
      { label: "Data sources", href: "/data-sources" },
      { label: "Methodology", href: "/methodology" },
      { label: "Coverage", href: "/coverage" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
    ],
  },
];

const CONTACT_EMAIL = "info@policybureau.co";

export default function Footer() {
  return (
    <footer className="border-t border-rule bg-surface">
      <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold text-ink">{column.title}</h2>
              <ul className="mt-3 flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate transition-colors hover:text-bureau"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-sm font-semibold text-ink">Contact</h2>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-sm text-slate transition-colors hover:text-bureau"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5">
            <Wordmark />
            <p className="text-xs text-slate">
              The Policy Bureau is the property of Pipeline Bee. All rights reserved.
            </p>
            <p className="text-xs text-slate">&copy; 2026 Pipeline Bee</p>
          </div>
          <p className="max-w-md text-xs text-slate sm:text-right">
            An independent, nonpartisan source. Not affiliated with the U.S.
            government.
          </p>
        </div>
      </div>
    </footer>
  );
}
