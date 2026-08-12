import type { Project } from "@/lib/projects";
import Apartment from "./experiences/Apartment";
import Coffee from "./experiences/Coffee";
import Concert from "./experiences/Concert";
import Garden from "./experiences/Garden";
import GitHubIssue from "./experiences/GitHubIssue";
import Interview from "./experiences/Interview";
import Jobs from "./experiences/Jobs";
import MCPAssistant from "./experiences/MCPAssistant";
import Outfit from "./experiences/Outfit";
import Resale from "./experiences/Resale";
import Spending from "./experiences/Spending";
import Study from "./experiences/Study";
import Trail from "./experiences/Trail";
import Travel from "./experiences/Travel";
import WorldCup from "./experiences/WorldCup";

const experiences = {
  "world-cup-recap": WorldCup,
  "apartment-hunter": Apartment,
  "spending-analyzer": Spending,
  "outfit-planner": Outfit,
  "job-search-agent": Jobs,
  "github-issue-agent": GitHubIssue,
  "personal-mcp-assistant": MCPAssistant,
  "interview-coach": Interview,
  "secondhand-search": Resale,
  "travel-planner": Travel,
  "study-spot-finder": Study,
  "habit-garden": Garden,
  "concert-finder": Concert,
  "coffee-finder": Coffee,
  "trail-explorer": Trail,
} as const;

export default function DistinctExperience({ project }: { project: Project }) {
  const Experience = experiences[project.slug as keyof typeof experiences];
  return Experience ? <Experience /> : null;
}
