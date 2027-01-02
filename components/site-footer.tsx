import { PROFILE } from "@/data/portfolio";
import { CurrentYear } from "./current-year";

export function SiteFooter() {
  return (
    <footer className="text-muted">
      © <CurrentYear /> {PROFILE.name}
    </footer>
  );
}
