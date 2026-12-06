import type { ComparisonTableData } from "@/types/seo";

interface ComparisonTableProps {
  table: ComparisonTableData;
}

export function ComparisonTable({ table }: ComparisonTableProps) {
  return (
    <section id="comparativa" className="max-w-full scroll-mt-24">
      <div className="w-full max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <caption className="border-b border-slate-200 bg-slate-100 px-5 py-4 text-left text-base sm:text-lg font-extrabold text-slate-900">
            {table.caption}
          </caption>
          <thead className="bg-slate-100 text-xs uppercase tracking-wide text-slate-600 border-b border-slate-200">
            <tr>
              {table.headers.map((header) => (
                <th key={header} scope="col" className="px-4 py-3.5 font-bold whitespace-nowrap">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={
                  row.highlighted
                    ? "bg-amber-50/70 font-medium text-slate-900"
                    : "bg-white hover:bg-slate-50 text-slate-600 transition-colors"
                }
              >
                {row.cells.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3.5 ${cellIndex === 0 ? "font-semibold text-slate-900" : ""}`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote ? (
        <p className="mt-2.5 text-xs text-slate-600">{table.footnote}</p>
      ) : null}
    </section>
  );
}
