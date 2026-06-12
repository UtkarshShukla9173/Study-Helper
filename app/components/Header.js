import { GraduationCap } from "lucide-react";

export default function Header() {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-blue-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600 text-white shadow-sm">
            <GraduationCap aria-hidden="true" size={24} />
          </span>
          <div>
            <p className="text-lg font-extrabold tracking-normal text-slate-950">AI Study Helper</p>
            <p className="text-xs font-medium text-slate-500">Simple notes for smarter revision</p>
          </div>
        </div>
        <a
          href="#study-form"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200"
        >
          Start
        </a>
      </div>
    </header>
  );
}
