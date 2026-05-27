import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ContinuePracticeCard() {
  const completed = 3;
  const total = 10;
  const percent = (completed / total) * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Continue Practice</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <p className="text-lg font-semibold text-[var(--text)]">
            Dynamic Programming
          </p>
          <p className="text-sm text-[var(--text-muted)]">Last topic</p>
        </div>
        <div>
          <div className="mb-2 flex justify-between text-sm text-[var(--text-muted)]">
            <span>Progress</span>
            <span>
              {completed}/{total} completed
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--primary-light)]">
            <div
              className="h-full rounded-full bg-[var(--primary)] transition-all duration-500 ease-in-out"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          className="w-full rounded-[var(--radius)] bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
        >
          Continue
        </button>
      </CardContent>
    </Card>
  );
}
