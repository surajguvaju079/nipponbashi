import { Icon, type IconName } from "./Icon";
const pillars: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chat",
    title: "Language you can use",
    text: "Conversation belongs alongside grammar. Practice the words and expressions that connect you with people.",
  },
  {
    icon: "book",
    title: "A clear way forward",
    text: "Move from foundational writing systems to intermediate Japanese, with each stage building on the last.",
  },
  {
    icon: "globe",
    title: "Culture in every conversation",
    text: "Understand the everyday customs, polite expressions, and social context behind the language.",
  },
  {
    icon: "spark",
    title: "Your goal at the centre",
    text: "Connect your course choice with what you want to do next, from a proficiency exam to your plans for Japan.",
  },
];
export function Pillars() {
  return (
    <section className="method section" id="method">
      <div className="wrap method-grid">
        <div className="method-intro">
          <span className="eyebrow">THE NIPPONBASHI APPROACH</span>
          <h2>
            Learn with purpose.
            <br />
            <em>
              Move forward
              <br />
              with confidence.
            </em>
          </h2>
          <p>
            Good language learning goes beyond memorising a textbook. It helps
            you understand, connect, and feel ready to take your next step.
          </p>
          <a href="#contact" className="btn btn-light">
            Find your starting point
          </a>
          <span className="method-jp" lang="ja" aria-hidden="true">
            一歩ずつ。
          </span>
        </div>
        <div className="method-features">
          {pillars.map((pillar) => (
            <article key={pillar.title}>
              <Icon name={pillar.icon} />
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
