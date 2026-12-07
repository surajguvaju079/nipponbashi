"use client";
import { useState } from "react";
import { enquiryOptions } from "@/data/courses";
import { Icon } from "./Icon";
export function Contact({
  topic,
  onTopicChange,
}: {
  topic: string;
  onTopicChange: (topic: string) => void;
}) {
  const [status, setStatus] = useState("");
  return (
    <section className="contact section" id="contact">
      <div className="wrap">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="eyebrow">LET’S MAKE A BEGINNING</span>
            <h2>
              Your Japan journey
              <br />
              starts with
              <br />
              <em>hello.</em>
            </h2>
            <p>
              Tell us where you want to go. We’ll help you understand where to
              start.
            </p>
            <div className="contact-item">
              <Icon name="pin" />
              <div>
                <h3>Come say hello</h3>
                <address>
                  Pandubazaar, Suryabinayak, Bhaktapur
                  <br />
                  Near Everest Bank
                </address>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=NipponBashi+Japanese+Language+Institute+Pandubazaar+Suryabinayak+Bhaktapur"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find us on Google Maps
                </a>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="phone" />
              <div>
                <h3>Give us a call</h3>
                <a href="tel:+97715708096">01-5708096</a>
                <span className="phone-separator"> / </span>
                <a href="tel:+9779841113804">9841113804</a>
                <div className="extra-phones">
                  <a href="tel:+9779768519494">9768519494</a>
                  <span> / </span>
                  <a href="tel:+9779768519405">9768519405</a>
                </div>
              </div>
            </div>
            <div className="contact-item">
              <Icon name="mail" />
              <div>
                <h3>Drop us a line</h3>
                <a href="mailto:nipponbashi05@gmail.com">
                  nipponbashi05@gmail.com
                </a>
              </div>
            </div>
            <div className="contact-signoff">
              <span className="sun" />
              <span>FROM BHAKTAPUR, WITH POSSIBILITY.</span>
            </div>
          </div>
          <form
            className="enquiry-form"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const subject = `NipponBashi enquiry: ${topic}`;
              const body = `Name: ${String(data.get("name")).trim()}\nEmail: ${String(data.get("email")).trim()}\nPhone: ${String(data.get("phone") || "Not provided").trim()}\nInterested in: ${topic}\n\n${String(data.get("message")).trim()}`;
              window.location.href = `mailto:nipponbashi05@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              setStatus(
                "Your enquiry is ready in your email app. Please send it there to complete your enquiry. If an email app didn’t open, email nipponbashi05@gmail.com or call 01-5708096.",
              );
            }}
          >
            <h3>A conversation is a great first step.</h3>
            <p>Share a few details and email your enquiry to our team.</p>
            <div className="form-row">
              <div>
                <label htmlFor="enquiry-name">
                  Your name <span>*</span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  placeholder="Full name"
                />
              </div>
              <div>
                <label htmlFor="enquiry-phone">Phone number</label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  placeholder="Your contact number"
                />
              </div>
            </div>
            <label htmlFor="enquiry-email">
              Email address <span>*</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
              placeholder="you@example.com"
            />
            <label htmlFor="enquiry-topic">I’m interested in</label>
            <div className="select-wrap">
              <select
                id="enquiry-topic"
                name="topic"
                value={topic}
                onChange={(event) => {
                  onTopicChange(event.target.value);
                  setStatus("");
                }}
              >
                {enquiryOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
              <Icon name="chevron" />
            </div>
            <label htmlFor="enquiry-message">
              A little about your plans <span>*</span>
            </label>
            <textarea
              id="enquiry-message"
              name="message"
              required
              maxLength={3000}
              rows={4}
              placeholder="Tell us about your goals, your Japanese level, or anything you’d like to ask…"
            />
            <button type="submit" className="btn btn-primary">
              Email your enquiry
            </button>
            <small className="form-note">
              <Icon name="mail" /> Opens your email app with your details filled
              in.
            </small>
            <p className="form-status" role="status">
              {status}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
