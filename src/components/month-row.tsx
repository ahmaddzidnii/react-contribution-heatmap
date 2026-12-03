import type { MonthColumn } from "../types";

interface MonthRowProps {
  months: MonthColumn[];
}

export function MonthRow({ months }: MonthRowProps) {
  return (
    <thead>
      <tr className="rch__months-row">
        <td className="rch__day-label-spacer">
          <span className="rch__sr-only">Day of Week</span>
        </td>
        {months.map((month, index) => {
          const isFirstNarrow = index === 0 && month.colSpan <= 2;
          const isLastNarrow = index === months.length - 1 && month.colSpan <= 1;
          const hideLabel = isFirstNarrow || isLastNarrow;

          return (
            <td key={`${month.name}-${month.year}`} colSpan={month.colSpan} className="rch__month">
              <span className="rch__sr-only">{month.name}</span>
              {!hideLabel && (
                <span aria-hidden="true" className="rch__month-label">
                  {month.name.slice(0, 3)}
                </span>
              )}
            </td>
          );
        })}
      </tr>
    </thead>
  );
}
