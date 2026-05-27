import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
/** Mock: active practice days this week */
const ACTIVE_DAYS = new Set(["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]);

export function WeeklyGoalsCard() {
  const solved = 12;
  const goal = 20;
  const percent = (solved / goal) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Goals</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div>
          <p className="mb-2 text-sm text-[var(--text)]">
            Problems Solved:{" "}
            <span className="font-semibold">
              {solved}/{goal}
            </span>{" "}
            this week
          </p>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--primary-light)]">
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-all duration-500 ease-in-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
        <div className="flex justify-between gap-1">
          {DAYS.map((day) => {
            const active = ACTIVE_DAYS.has(day);
            return (
              <div key={day} className="flex flex-col items-center gap-1.5">
                <div
                  className={`h-9 w-9 rounded-full border-2 transition-colors ${
                    active
                      ? "border-[var(--primary)] bg-[var(--primary)]"
                      : "border-[var(--border)] bg-[var(--surface)]"
                  }`}
                  title={active ? `${day}: activity` : `${day}: no activity`}
                  aria-label={`${day}${active ? ", active" : ", inactive"}`}
                />
                <span className="text-xs text-[var(--text-muted)]">{day}</span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
