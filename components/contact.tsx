"use client";
import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { links } from "@/lib/portfolio";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Icon } from "./icons";
export function Contact() {
  const [status, update] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(links.email);
      update("Email address copied.");
    } catch {
      update("Select the email address above to copy it.");
    }
  }
  return (
    <section className="wrap lower split" id="contact">
      <div>
        <h2>
          Let’s talk<span>.</span>
        </h2>
        <p className="mt-5">Have a project or a role in mind?</p>
        <div className="contact-line">
          <a href={"mailto:" + links.email}>{links.email}</a>
          <button type="button" onClick={copy} aria-label="Copy email address">
            {status.startsWith("Email") ? <Check /> : <Copy />}
          </button>
        </div>
        <a className="textlink" href={links.linkedin}>
          <Icon name="linkedin" />
          Connect on LinkedIn
        </a>
      </div>
      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const name = String(data.get("name")).trim(),
            message = String(data.get("message")).trim();
          if (!name || !message) {
            update("Enter your name and message.");
            return;
          }
          const address = String(data.get("email")).trim();
          const subject = encodeURIComponent("Portfolio enquiry from " + name);
          const body = encodeURIComponent(
            message + "\n\n" + name + "\n" + address,
          );
          update(
            "Send the draft in your email app. If it didn’t open, use the address shown here.",
          );
          window.location.href =
            "mailto:" + links.email + "?subject=" + subject + "&body=" + body;
        }}
      >
        <div className="fields">
          <label>
            Name
            <Input
              autoComplete="name"
              name="name"
              placeholder="Your name"
              maxLength={80}
              required
            />
          </label>
          <label>
            Email
            <Input
              autoComplete="email"
              name="email"
              placeholder="you@example.com"
              type="email"
              required
              maxLength={160}
            />
          </label>
        </div>
        <label>
          Message
          <Textarea
            rows={4}
            name="message"
            placeholder="What would you like to work on?"
            maxLength={1200}
            required
          />
        </label>
        <Button type="submit" className="cta">
          <Mail />
          Open email draft
        </Button>
        <p aria-live="polite">
          {status || "Review and send the message in your email app."}
        </p>
      </form>
    </section>
  );
}
