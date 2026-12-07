"use client";
import { useRef, useState } from "react";
import {
  japaneseLanguageCourses,
  preparationCourses,
  type Course,
} from "@/data/courses";
import { Icon } from "./Icon";
export function Courses({ onEnquire }: { onEnquire: (topic: string) => void }) {
  const [tab, setTab] = useState("language");
  const [selected, setSelected] = useState<Course | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const courses =
    tab === "language" ? japaneseLanguageCourses : preparationCourses;
  const showCourse = (course: Course) => {
    setSelected(course);
    dialog.current?.showModal();
  };
  return (
    <section className="courses section" id="courses">
      <div className="wrap">
        <div className="section-heading centered">
          <span className="eyebrow">FIND YOUR STARTING POINT</span>
          <h2>
            A small step today.
            <br />
            <span className="serif-accent">A whole new world tomorrow.</span>
          </h2>
          <p>
            Build your Japanese, prepare for an exam, or get ready for what’s
            next.
            <br className="desktop-break" /> Your goals set the direction. We
            help you find the path.
          </p>
        </div>
        <div
          className="course-tabs"
          role="tablist"
          aria-label="Course categories"
        >
          {[
            { id: "language", label: "Japanese language" },
            { id: "preparation", label: "Exam & career preparation" },
          ].map((item, index) => (
            <button
              type="button"
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={tab === item.id}
              aria-controls="course-panel"
              tabIndex={tab === item.id ? 0 : -1}
              onClick={() => setTab(item.id)}
              onKeyDown={(event) => {
                if (
                  ["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)
                ) {
                  event.preventDefault();
                  const nextIndex =
                    event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? 1
                        : 1 - index;
                  setTab(nextIndex === 0 ? "language" : "preparation");
                  tabRefs.current[nextIndex]?.focus();
                }
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div
          className="course-grid"
          id="course-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
        >
          {courses.map((course) => (
            <article
              className={`course-card ${course.level === "N4" ? "course-featured" : ""}`}
              key={course.title}
            >
              <div className="course-card-top">
                <span className="level-badge">{course.level}</span>
                <Icon name="book" />
              </div>
              <span className="course-label">{course.label}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="course-tags">
                {course.topics.slice(0, 3).map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
              <button
                className="course-detail-button"
                onClick={() => showCourse(course)}
              >
                Explore course <span aria-hidden="true">+</span>
              </button>
            </article>
          ))}
        </div>
        <p className="courses-note">
          <Icon name="chat" /> Not sure where you fit?{" "}
          <a href="#contact">Let’s find your level together.</a>
        </p>
      </div>
      <dialog
        className="course-dialog"
        ref={dialog}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-labelledby="course-dialog-title"
      >
        <div className="dialog-inner">
          <button
            className="dialog-close"
            aria-label="Close course details"
            onClick={() => dialog.current?.close()}
          >
            <Icon name="close" />
          </button>
          {selected && (
            <>
              <span className="eyebrow">{selected.shortTitle}</span>
              <h2 id="course-dialog-title">{selected.title}</h2>
              <p>{selected.description}</p>
              <h3>Who it’s for</h3>
              <p>{selected.audience}</p>
              <h3>What you’ll explore</h3>
              <ul className="check-list">
                {selected.topics.map((topic) => (
                  <li key={topic}>
                    <Icon name="check" />
                    {topic}
                  </li>
                ))}
              </ul>
              <h3>Your next step</h3>
              <p>{selected.outcome}</p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  dialog.current?.close();
                  onEnquire(selected.shortTitle);
                }}
              >
                Enquire about this course
              </button>
              <small>
                Contact us for current class availability, fees, and schedules.
              </small>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
