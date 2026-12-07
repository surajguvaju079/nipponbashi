import Image from "next/image";
import { Icon } from "./Icon";
export function Philosophy() {
  return (
    <section className="about section" id="philosophy">
      <div className="wrap about-grid">
        <div className="about-visual">
          <div className="about-image">
            <Image
              src="/images/japan.jpg"
              alt="Mount Fuji and Chureito Pagoda above the city of Fujiyoshida"
              fill
              sizes="(max-width: 700px) 100vw, 45vw"
            />
          </div>
          <div className="about-label">
            <span lang="ja">日本橋</span>
            <div>
              <strong>NipponBashi</strong>
              <span>A bridge to new beginnings.</span>
            </div>
          </div>
          <div className="image-corner" aria-hidden="true" />
        </div>
        <div className="about-copy">
          <span className="eyebrow">A LITTLE ABOUT US</span>
          <h2>
            More than a language.
            <br />A connection to
            <br />
            <span className="serif-accent">what comes next.</span>
          </h2>
          <p>
            At NipponBashi Japanese Language Institute, we believe learning
            Japanese should open doors. From your first hiragana to a confident
            conversation, each lesson is a step towards a bigger world.
          </p>
          <p>
            Based in Suryabinayak, Bhaktapur, we bring language, culture, and
            practical communication together. Whether your goal is further
            study, a career, or simply a love for Japan, your journey has a
            place here.
          </p>
          <ul className="check-list">
            <li>
              <Icon name="check" /> A connected learning path from N5 to N3
            </li>
            <li>
              <Icon name="check" /> A balance of language skills and everyday
              practice
            </li>
            <li>
              <Icon name="check" /> Preparation shaped around your next step
            </li>
          </ul>
          <a href="#method" className="text-link">
            Get to know our approach
          </a>
        </div>
      </div>
    </section>
  );
}
