import Link from "next/link";
import { SKILL_GROUPS, getProjectsForSkill } from "@/data/portfolio";

export function SkillList({ className = "" }: { className?: string }) {
  return (
    <dl className={`divide-y divide-border ${className}`}>
      {SKILL_GROUPS.map((group) => (
        <div
          key={group.id}
          className="grid gap-x-8 py-4 first:pt-0 sm:grid-cols-[12rem_1fr]"
        >
          <dt className="py-1.5 font-medium">{group.category}</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-5">
              {group.items.map((skill) => (
                <li key={skill} className="text-muted">
                  {getProjectsForSkill(skill).length > 0 ? (
                    <Link
                      href={`/work?tech=${encodeURIComponent(skill)}`}
                      transitionTypes={["nav-forward"]}
                      className="inline-block py-1.5 underline decoration-border-control decoration-1 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {skill}
                    </Link>
                  ) : (
                    <span className="inline-block py-1.5">{skill}</span>
                  )}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}
