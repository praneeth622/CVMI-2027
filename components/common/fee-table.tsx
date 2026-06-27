import { feeRows } from "@/content/fees";

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
const usd = (n: number) => "$" + n.toLocaleString("en-US");

export function FeeTable() {
  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <thead>
          <tr className="bg-maroon text-left text-white">
            <th rowSpan={2} className="px-4 py-3 font-semibold">
              Category
            </th>
            <th colSpan={2} className="border-l border-white/20 px-4 py-2.5 text-center font-semibold">
              Indian Delegates (INR)
            </th>
            <th colSpan={2} className="border-l border-white/20 px-4 py-2.5 text-center font-semibold">
              Foreign Delegates (USD)
            </th>
          </tr>
          <tr className="bg-maroon-dark text-left text-xs text-white/90">
            <th className="border-l border-white/20 px-4 py-2 font-medium">Early Bird</th>
            <th className="px-4 py-2 font-medium">Late</th>
            <th className="border-l border-white/20 px-4 py-2 font-medium">Early Bird</th>
            <th className="px-4 py-2 font-medium">Late</th>
          </tr>
        </thead>
        <tbody>
          {feeRows.map((row, i) => (
            <tr
              key={row.category}
              className={i % 2 === 1 ? "bg-surface" : "bg-white"}
            >
              <td className="px-4 py-3 font-medium text-foreground">{row.category}</td>
              <td className="border-l border-border px-4 py-3 text-on-surface-variant">
                {inr(row.earlyInr)}
              </td>
              <td className="px-4 py-3 text-on-surface-variant">{inr(row.lateInr)}</td>
              <td className="border-l border-border px-4 py-3 text-on-surface-variant">
                {usd(row.earlyUsd)}
              </td>
              <td className="px-4 py-3 text-on-surface-variant">{usd(row.lateUsd)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
