import { Link } from "react-router-dom";
import { BarChart3, Code2, Video } from "lucide-react";
import "./LandingPage.css";

const features = [
  {
    icon: Code2,
    title: "Practice Problems",
    description: "Solve curated coding challenges by topic and difficulty.",
  },
  {
    icon: Video,
    title: "Mock Interviews",
    description: "Simulate real interviews with timed sessions and feedback.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description: "Monitor streaks, scores, and readiness in one dashboard.",
  },
] as const;

export function LandingPage() {
  return (
    <div className="landing">
      <header className="landing__nav">
        <span className="landing__logo">Placement Ready</span>
        <Link to="/dashboard" className="landing__nav-link">
          Sign in
        </Link>
      </header>

      <section className="landing__hero">
        <h1 className="landing__heading">Ace Your Placement</h1>
        <p className="landing__subheading">
          Practice, assess, and prepare for your dream job
        </p>
        <Link to="/dashboard" className="landing__cta">
          Get Started
        </Link>
      </section>

      <section className="landing__features">
        <div className="landing__features-grid">
          {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="landing__card">
              <div className="landing__card-icon" aria-hidden="true">
                <Icon size={28} strokeWidth={1.75} />
              </div>
              <h3 className="landing__card-title">{title}</h3>
              <p className="landing__card-desc">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="landing__footer">
        <p>© {new Date().getFullYear()} Placement Ready. All rights reserved.</p>
      </footer>
    </div>
  );
}
