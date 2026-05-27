import { ReadinessCircle } from "@/components/dashboard/ReadinessCircle";
import { SkillBreakdownRadar } from "@/components/dashboard/SkillBreakdownRadar";
import { ContinuePracticeCard } from "@/components/dashboard/ContinuePracticeCard";
import { WeeklyGoalsCard } from "@/components/dashboard/WeeklyGoalsCard";
import { UpcomingAssessmentsCard } from "@/components/dashboard/UpcomingAssessmentsCard";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import "./DashboardHome.css";

export function DashboardHome() {
  return (
    <div className="dashboard-grid">
      <Card>
        <CardHeader>
          <CardTitle>Overall Readiness</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center pb-2">
          <ReadinessCircle score={72} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Skill Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <SkillBreakdownRadar />
        </CardContent>
      </Card>

      <ContinuePracticeCard />
      <WeeklyGoalsCard />
      <UpcomingAssessmentsCard />
    </div>
  );
}
