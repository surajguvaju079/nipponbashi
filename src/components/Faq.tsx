const questions = [
  {
    question: "I’m a complete beginner. Where should I start?",
    answer:
      "JLPT N5 is the starting point for new learners. You’ll begin with hiragana, katakana, essential vocabulary, and simple grammar, then put them together in everyday conversation. If you’ve already studied some Japanese, contact us to discuss the most suitable level.",
  },
  {
    question: "What’s the difference between JLPT and JFT-Basic?",
    answer:
      "JLPT assesses Japanese proficiency across five levels, from N5 to N1. JFT-Basic focuses on the Japanese needed for everyday life. Your choice depends on your study or work plans and the requirements of the organisation you’re applying to. Talk to us about your goals before choosing a preparation route.",
  },
  {
    question: "Can I explore studying or working in Japan?",
    answer:
      "Yes. You can enquire about language preparation for further study, the Specified Skilled Worker pathway, or technical training. Requirements differ by route, sector, and applicant. A conversation with the institute will help clarify which preparation and guidance are currently available.",
  },
  {
    question: "How long does a course take, and what does it cost?",
    answer:
      "Course duration and fees depend on the level, class format, and current intake. Contact NipponBashi for the latest schedule, fee details, and any available options. We recommend confirming these directly before enrolling.",
  },
  {
    question: "Will the lessons help me speak Japanese in daily life?",
    answer:
      "The language pathway combines vocabulary, grammar, reading, and listening with practical conversation. As you progress, you’ll connect the language with everyday situations and learn the cultural context that helps you communicate appropriately.",
  },
  {
    question: "Where is NipponBashi, and how can I visit?",
    answer:
      "You’ll find us at Pandubazaar, Suryabinayak, Bhaktapur, near Everest Bank. Call 01-5708096 or 9841113804 to confirm a convenient time to visit. You can also use the map link in our contact section to plan your route.",
  },
];
export function Faq() {
  return (
    <section className="faq section" id="faq">
      <div className="wrap faq-grid">
        <div className="section-heading">
          <span className="eyebrow">A LITTLE CLARITY GOES A LONG WAY</span>
          <h2>
            Big dreams.
            <br />
            <span className="serif-accent">Real questions.</span>
          </h2>
          <p>
            Starting something new comes with questions. Here are a few we can
            help with.
          </p>
          <a href="#contact" className="text-link">
            Have something else in mind? Let’s talk.
          </a>
        </div>
        <div className="faq-list">
          {questions.map((item, index) => (
            <details key={item.question} name="faq" open={index === 0}>
              <summary>
                {item.question}
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
