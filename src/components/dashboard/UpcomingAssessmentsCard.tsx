import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const assessments = [
  { title: "DSA Mock Test", when: "Tomorrow, 10:00 AM" },
  { title: "System Design Review", when: "Wed, 2:00 PM" },
  { title: "HR Interview Prep", when: "Friday, 11:00 AM" },
] as const;

export function UpcomingAssessmentsCard() {
  return (
    <Card className="md:col-span-2">
      <CardHeader>
        <CardTitle>Upcoming Assessments</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-[var(--border)]">
          {assessments.map(({ title, when }) => (
            <li
              key={title}
              className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
            >
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--primary-light)] text-[var(--primary)]">
                <Calendar size={18} aria-hidden="true" />
              </div>
              <div>
                <p className="font-medium text-[var(--text)]">{title}</p>
                <p className="text-sm text-[var(--text-muted)]">{when}</p>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
