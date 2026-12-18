import { Symbols, Icon, Logo } from "@/components/icons";
import { Navigation } from "@/components/navigation";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Sculpture } from "@/components/sculpture";
import { links, archive, education, skills } from "@/lib/portfolio";
import { Button } from "@/components/ui/button";
export default function Portfolio() {
  return (
    <>
      <Symbols />
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Navigation />
      <main>
        <section id="home" className="wrap hero">
          <div className="intro">
            <div className="kicker">AI/ML &amp; Full-Stack Developer</div>
            <h1>
              Utsav
              <br />
              Vaghela<span>.</span>
            </h1>
            <p>
              I build machine learning models and web apps, from fraud detection
              to AI research tools.
            </p>
            <div className="actions">
              <Button asChild className="cta">
                <a href="#work">View my work</a>
              </Button>
              <div className="socials">
                {(["github", "linkedin", "x"] as const).map((key, index) => (
                  <a
                    key={key}
                    href={links[key]}
                    aria-label={["GitHub", "LinkedIn", "X"][index]}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name={key} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <Sculpture />
        </section>
        <section id="work" className="wrap lower">
          <div className="section-heading">
            <h2>
              Selected work<span>.</span>
            </h2>
            <a className="textlink" href={links.github + "?tab=repositories"}>
              <Icon name="github" />
              All repositories
            </a>
          </div>
          <Projects />
          <details>
            <summary>
              More projects <span />
            </summary>
            <div className="archive">
              {archive.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </details>
        </section>
        <section id="about" className="wrap lower">
          <div className="split">
            <h2>
              About me<span>.</span>
            </h2>
            <div>
              <p>
                I’m Utsav, a developer from Ratlam, India. I started with
                JavaScript and the MERN stack, building projects like a school
                management system with a Gemini chatbot.
              </p>
              <p>
                At C-DAC Bengaluru, I’m studying artificial intelligence. I like
                working on both sides of a project, from evaluating a model to
                building the interface people use to explore its results.
              </p>
              <dl>
                {skills.map(([title, tools]) => (
                  <div className="contents" key={title}>
                    <dt>{title}</dt>
                    <dd>{tools}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="split studies">
            <h3>Education &amp; training</h3>
            <ol>
              {education.map(([date, course, school]) => (
                <li key={course}>
                  <div className="tags">{date}</div>
                  <h4>{course}</h4>
                  <p>{school}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="wrap">
        <Logo />
        <span>© {new Date().getFullYear()} Utsav Vaghela</span>
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
