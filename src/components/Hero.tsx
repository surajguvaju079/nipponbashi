import Image from "next/image";
import { Icon, type IconName } from "./Icon";
const features: { icon: IconName; title: string; text: string }[] = [
  { icon: "book", title: "Learn the language", text: "JLPT N5, N4 & N3" },
  {
    icon: "chat",
    title: "Build real confidence",
    text: "Everyday communication",
  },
  { icon: "globe", title: "Understand Japan", text: "Language meets culture" },
  {
    icon: "graduate",
    title: "Find your next step",
    text: "Study & career pathways",
  },
];
export function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="sun" /> YOUR BRIDGE FROM NEPAL TO JAPAN
            </span>
            <h1>
              Your next
              <br />
              chapter starts
              <br />
              in <em>Japan.</em>
            </h1>
            <p className="hero-sub">
              A new language. A new perspective. A world of possibilities. Build
              your Japanese with NipponBashi and take the first step towards the
              future you imagine.
            </p>
            <div className="btn-row">
              <a href="#courses" className="btn btn-primary">
                Explore our courses
              </a>
              <a href="#contact" className="btn btn-outline">
                Talk to a counsellor
              </a>
            </div>
            <div className="hero-note">
              <span className="note-symbol" lang="ja">
                あ
              </span>
              <p>
                <strong>Every journey begins with a conversation.</strong>
                <br />
                Let’s find the right place for you to start.
              </p>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image">
              <Image
                src="/images/kyoto.jpg"
                alt="Yasaka Pagoda above Kyoto’s traditional streets at sunset"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 50vw"
              />
              <div className="hero-image-caption">
                <span>THE FUTURE LOOKS A LITTLE DIFFERENT HERE.</span>
                <p>Make Japan part of your story.</p>
              </div>
            </div>
            <div className="japan-stamp">
              <span className="stamp-sun" />
              <span lang="ja">日本</span>
              <small>JAPAN AWAITS</small>
            </div>
            <div className="hero-float">
              <span className="float-icon">
                <Icon name="globe" />
              </span>
              <div>
                <strong>
                  Rooted in Nepal.
                  <br />
                  Reaching for Japan.
                </strong>
                <span>Learn. Connect. Grow.</span>
              </div>
            </div>
            <span className="hero-vertical" lang="ja" aria-hidden="true">
              新しい一歩
            </span>
          </div>
        </div>
      </section>
      <div className="feature-strip">
        <div className="wrap feature-grid">
          {features.map((feature) => (
            <div className="feature" key={feature.title}>
              <span className="feature-icon">
                <Icon name={feature.icon} />
              </span>
              <div>
                <strong>{feature.title}</strong>
                <span>{feature.text}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
