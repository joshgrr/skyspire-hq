export default function ExecutiveDashboard() {
  const stageColors: Record<string, string> = {
    Active: "bg-[#16a34a]",
    Structuring: "bg-[#ffdf00]",
    Testing: "bg-[#ffdf00]",
    Launching: "bg-[#3b82f6]",
    Scaling: "bg-[#0ea5e9]",
    Revenue: "bg-[#0f172a]",
    Fundraising: "bg-[#1e3a8a]",
    Incubating: "bg-gray-300",
    Parked: "bg-gray-200",
    Archived: "bg-slate-400",
  };

  const capitalData = [
    { year: 2026, secured: 260000, target: 333772 },
    { year: 2027, secured: 100000, target: 467281 },
    { year: 2028, secured: 25000, target: 654193 },
    { year: 2029, secured: 0, target: 915870 },
  ];

  const formatCurrency = (num: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(num);

  return (
    <div className="space-y-16">

      {/* Studio Priority */}
      <section>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight leading-snug text-slate-950">
              Studio Priority
            </h2>
            <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-slate-600">
              Focus Window: Jan 1, 2026 – Mar 31, 2026
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${stageColors["Active"]}`} />
            <span className="text-sm font-normal text-slate-700">
              Active
            </span>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-600">
            Dear Black Girl
          </p>
          <h3 className="mt-2 text-lg font-medium leading-snug text-slate-900">
            Major Donor Engine
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            30 prospects mapped. Donor system infrastructure structured.
          </p>
        </div>
      </section>

      {/* DBG Capital Tracker */}
      <section>
        <h2 className="text-2xl font-semibold tracking-tight leading-snug text-slate-950">
          DBG Capital Tracker (2026–2029)
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {capitalData.map((item) => {
            const percent = Math.min(
              100,
              Math.round((item.secured / item.target) * 100)
            );
            const remaining = item.target - item.secured;

            return (
              <div
                key={item.year}
                className="rounded-xl border border-slate-200 p-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium leading-snug text-slate-900">
                    {item.year}
                  </h3>
                  <span className="text-sm text-slate-500">
                    {percent}% funded
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between text-sm text-slate-700">
                    <span>{formatCurrency(item.secured)} secured</span>
                    <span>{formatCurrency(item.target)} target</span>
                  </div>

                  <div className="mt-3 h-2 w-full rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-[#1e3a8a]"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    Remaining gap: {formatCurrency(remaining)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Portfolio Overview */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold tracking-tight leading-snug text-slate-950">
            Portfolio Overview
          </h2>
          <a
            href="/portfolio"
            className="text-sm font-medium text-slate-500 hover:text-slate-900"
          >
            View Full Portfolio →
          </a>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200">
          {/* Header */}
          <div className="grid grid-cols-[1.5fr_1fr_1.5fr_1.5fr] px-6 py-4 text-[11px] font-semibold uppercase tracking-widest text-slate-600">
            <div>Venture</div>
            <div>Stage</div>
            <div>Current Focus</div>
            <div>Next Milestone</div>
          </div>

          {/* Rows */}
          {[
            {
              name: "Dear Black Girl",
              stage: "Active",
              focus: "Major Donor System",
              next: "30 Prospects Mapped",
            },
            {
              name: "AI Fundraising",
              stage: "Structuring",
              focus: "Offer Definition",
              next: "ICP Locked",
            },
            {
              name: "Pupfluencer",
              stage: "Parked",
              focus: "Validation Brief",
              next: "Pending Criteria",
            },
            {
              name: "Leonard Teaches AI",
              stage: "Testing",
              focus: "Audience Definition",
              next: "Pilot Content",
            },
            {
              name: "Black History Game",
              stage: "Parked",
              focus: "Core Mechanic Defined",
              next: "Concept Refinement",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="grid grid-cols-[1.5fr_1fr_1.5fr_1.5fr] items-center border-t border-slate-100 px-6 py-4 text-sm"
            >
              <div className="font-medium text-slate-900">
                {item.name}
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className={`h-2 w-2 rounded-full ${stageColors[item.stage]}`} />
                {item.stage}
              </div>
              <div className="text-slate-700">{item.focus}</div>
              <div className="text-slate-700">{item.next}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 90-Day Roadmap */}
      <section>
        <h2 className="text-2xl font-semibold tracking-tight leading-snug text-slate-950">
          90-Day Roadmap
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-medium leading-snug text-slate-900">
              DBG — Major Donor Engine
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Jan 1, 2026 – Mar 31, 2026
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 p-6">
            <h3 className="text-lg font-medium leading-snug text-slate-900">
              AI Fundraising — Offer Definition
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Feb 1, 2026 – Apr 30, 2026
            </p>
          </div>
        </div>
      </section>

      {/* Recent Recap */}
      <section>
        <h2 className="text-2xl font-semibold tracking-tight leading-snug text-slate-950">
          Recent Cross-Project Recap
        </h2>

        <div className="mt-8 space-y-6">
          {[
            {
              title: "Dear Black Girl",
              date: "Feb 14, 2026",
              note: "Major donor engine structured. Prospect mapping initiated.",
            },
            {
              title: "AI Fundraising",
              date: "Feb 13, 2026",
              note: "Offer concept drafted and ICP discussion started.",
            },
          ].map((item) => (
            <div key={item.title} className="border-b border-slate-100 pb-4">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-slate-900">
                  {item.title}
                </span>
                <span className="text-slate-500">
                  {item.date}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {item.note}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
