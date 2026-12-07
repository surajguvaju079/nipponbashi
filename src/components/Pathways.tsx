import { Icon, type IconName } from "./Icon";
const pathways: {
  icon: IconName;
  tag: string;
  title: string;
  text: string;
  items: string[];
  topic: string;
}[] = [
  {
    icon: "graduate",
    tag: "STUDY & DISCOVER",
    title: "Study in Japan",
    text: "Make language learning the foundation of your education journey. Understand your study goals and the preparation ahead.",
    items: [
      "Language school & study planning",
      "Application & document enquiries",
      "Culture & everyday life",
    ],
    topic: "Study in Japan enquiry",
  },
  {
    icon: "briefcase",
    tag: "BUILD YOUR CAREER",
    title: "Specified Skilled Worker",
    text: "Explore the SSW route and how language skills, sector knowledge, and interview preparation fit into your plans.",
    items: [
      "JFT-Basic & JLPT preparation",
      "Sector-specific skills enquiries",
      "Workplace communication",
    ],
    topic: "SSW pathway enquiry",
  },
  {
    icon: "globe",
    tag: "LEARN THROUGH EXPERIENCE",
    title: "Technical Intern Training",
    text: "Understand the language and cultural preparation involved in a technical training journey, and discuss your next steps.",
    items: [
      "Practical Japanese foundations",
      "Interview & cultural preparation",
      "Current pathway enquiries",
    ],
    topic: "TITP pathway enquiry",
  },
];
export function Pathways({
  onEnquire,
}: {
  onEnquire: (topic: string) => void;
}) {
  return (
    <section className="pathways section" id="pathways">
      <div className="wrap">
        <div className="section-heading heading-split">
          <div>
            <span className="eyebrow">
              ONE DESTINATION. YOUR OWN DIRECTION.
            </span>
            <h2>
              Find your way
              <br />
              <span className="serif-accent">to Japan.</span>
            </h2>
          </div>
          <p>
            There’s more than one way to begin your Japan story. Explore the
            possibilities and talk to us about the preparation that makes sense
            for you.
          </p>
        </div>
        <div className="pathway-grid">
          {pathways.map((path) => (
            <article className="pathway-card" key={path.title}>
              <span className="pathway-icon">
                <Icon name={path.icon} />
              </span>
              <span className="course-label">{path.tag}</span>
              <h3>{path.title}</h3>
              <p>{path.text}</p>
              <ul>
                {path.items.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onEnquire(path.topic)}
                className="text-link"
              >
                Discuss this pathway
              </button>
            </article>
          ))}
        </div>
        <div className="document-note">
          <Icon name="file" />
          <p>
            <strong>Have questions about documents or visa preparation?</strong>
            <span>
              Ask about the application process and the support available for
              your plans.
            </span>
          </p>
          <button
            className="text-link"
            onClick={() => onEnquire("Documentation & visa guidance enquiry")}
          >
            Talk it through
          </button>
        </div>
      </div>
    </section>
  );
}
