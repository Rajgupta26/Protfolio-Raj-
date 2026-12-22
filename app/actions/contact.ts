"use server";

import nodemailer from "nodemailer";
import { person } from "@/lib/content";

// Gmail SMTP with an app password.
//   GMAIL_USER          the Gmail account that sends (it signs in to SMTP)
//   GMAIL_APP_PASSWORD  a Google app password for that account
//   CONTACT_TO          optional; where messages go (defaults to person.email)

export type ContactField = "name" | "email" | "message";

export type ContactState = {
  status: "idle" | "sent" | "error";
  message: string;
  errors?: Partial<Record<ContactField, string>>;
};

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();

export async function sendMessage(_prev: ContactState, form: FormData): Promise<ContactState> {
  const name = oneLine(String(form.get("name") ?? "")).slice(0, 120);
  const email = oneLine(String(form.get("email") ?? "")).slice(0, 200);
  const subject = oneLine(String(form.get("subject") ?? "")).slice(0, 160);
  const message = String(form.get("message") ?? "").trim();

  // Honeypot: hidden from people, so anything in it came from a bot. Pretend it worked.
  if (String(form.get("company") ?? "") !== "") {
    return { status: "sent", message: "Thanks, your message is on its way." };
  }

  const errors: ContactState["errors"] = {};
  if (!name) errors.name = "Tell me your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "That email doesn't look right.";
  if (message.length < 10) errors.message = "A little more detail, please.";
  if (message.length > 5000) errors.message = "Please keep it under 5,000 characters.";
  if (Object.keys(errors).length) {
    return { status: "error", message: "Please check the highlighted fields.", errors };
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("Contact form: GMAIL_USER / GMAIL_APP_PASSWORD are not set.");
    return {
      status: "error",
      message: `The form isn't connected to email yet. Please write to ${person.email} directly.`,
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user, pass },
    });
    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;color:#1f2a44">
        <h2 style="margin:0 0 16px;font-size:20px">New message from your portfolio</h2>
        <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(subject || "(none)")}</p>
        <div style="padding:16px;background:#e8dcc8;border-left:4px solid #1f2a44;line-height:1.6">
          ${escapeHtml(message).replace(/\n/g, "<br>")}
        </div>
        <p style="margin-top:16px;font-size:12px;color:#4b556b">Reply to this email to answer ${escapeHtml(name)} directly.</p>
      </div>`;
    await transporter.sendMail({
      from: { name: `${person.firstName}'s portfolio`, address: user },
      to: process.env.CONTACT_TO || person.email,
      replyTo: { name, address: email },
      subject: `Portfolio: ${subject || "New message"} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "(none)"}\n\n${message}`,
      html,
    });
    return { status: "sent", message: "Thanks, your message is on its way. I'll reply within a couple of days." };
  } catch (err) {
    console.error("Contact form: sending failed", err);
    return {
      status: "error",
      message: `Something went wrong sending that. Please write to ${person.email} directly.`,
    };
  }
}
