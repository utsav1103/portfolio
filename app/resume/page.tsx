import { education, skills, links, featured } from "@/lib/portfolio";
import { Print } from "./print";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Utsav Vaghela | Résumé" };
export default function Resume() {
  return (
    <main className="cv">
      <div className="cv-actions">
        <a href="/">Back to portfolio</a>
        <Print />
      </div>
      <h1>
        Utsav Vaghela<span>.</span>
      </h1>
      <p>AI/ML &amp; Full-Stack Developer · Bengaluru, India</p>
      <div className="cv-links">
        <a href={"mailto:" + links.email}>{links.email}</a>
        <a href={links.github}>github.com/utsav1103</a>
        <a href={links.linkedin}>LinkedIn</a>
      </div>
      <h2>Selected projects</h2>
      {featured.map((item) => (
        <article key={item.name}>
          <h3>
            <a href={links.github + "/" + item.name}>{item.name}</a>
          </h3>
          <p>
            {item.outcome} {item.approach}
          </p>
        </article>
      ))}
      <article>
        <h3>
          <a href={links.github + "/School_Management_System"}>
            School Management System
          </a>
        </h3>
        <p>
          Built a MERN application for academic records with role-based access,
          REST APIs and a Gemini chatbot.
        </p>
      </article>
      <h2>Technical skills</h2>
      {skills.map(([title, tools]) => (
        <p key={title}>
          <strong>{title}</strong> · {tools}
        </p>
      ))}
      <h2>Education &amp; training</h2>
      {education.map(([date, course, school]) => (
        <div className="cv-school" key={course}>
          <div>
            <strong>{course}</strong>
            <p>{school}</p>
          </div>
          <span>{date}</span>
        </div>
      ))}
      <p>MERN Stack &amp; Generative AI · Masyntech Coding School, 2025</p>
    </main>
  );
}
