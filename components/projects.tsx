"use client";
import { motion, useReducedMotion } from "framer-motion";
import { Icon } from "./icons";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { featured, links } from "@/lib/portfolio";
function Cover({ kind }: { kind: string }) {
  return kind === "fraud" ? (
    <>
      <span className="radar" />
      <span className="wordmark">
        <svg viewBox="0 0 32 36">
          <path d="M16 2 29 7v10q0 10-13 17Q3 27 3 17V7Z" />
          <path d="M1 18h9l4-7 4 13 4-6h9" />
        </svg>
        FraudGuard<span>AI</span>
      </span>
    </>
  ) : (
    <>
      <span className="pages">
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="wordmark">
        <svg viewBox="0 0 36 36">
          <path d="M18 32Q13 26 2 27V6q9-1 16 6 7-7 16-6v21q-10-1-16 5Zm0 0V12M7 2q7 0 11 5 4-5 11-5" />
        </svg>
        ResearchMind
      </span>
    </>
  );
}
export function Projects() {
  const reduced = useReducedMotion();
  return (
    <div className="cards">
      {featured.map((project, index) => (
        <motion.article
          key={project.kind}
          initial={false}
          whileInView={reduced ? undefined : { y: [16, 0], opacity: [0.65, 1] }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.55, delay: index * 0.08 }}
        >
          <Dialog>
            <DialogTrigger
              className={"cover " + project.kind}
              aria-label={"Explore " + project.name}
            >
              <Cover kind={project.kind} />
            </DialogTrigger>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="tags">{project.tools.join("  /  ")}</div>
            <DialogContent data-lenis-prevent="" className="project-dialog">
              <div className="kicker">Project overview</div>
              <DialogTitle>{project.name}</DialogTitle>
              <DialogDescription>{project.challenge}</DialogDescription>
              <p>{project.approach}</p>
              <Button asChild className="cta">
                <a
                  href={links.github + "/" + project.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="github" />
                  View on GitHub
                </a>
              </Button>
            </DialogContent>
          </Dialog>
        </motion.article>
      ))}
    </div>
  );
}
