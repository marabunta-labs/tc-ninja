import Link from "next/link";
import { PLATFORM_IDS } from "../config/platforms";

// Server-rendered text for crawlers and first-time visitors. ChatApp only shows it while the chat is empty.
export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="w-full max-w-2xl text-left text-sm leading-relaxed text-zinc-400 space-y-8 pt-6 border-t border-zinc-800/60"
    >
      <div className="space-y-3">
        <h2 id="about-title" className="text-lg font-bold text-zinc-200">
          What is T&amp;C Ninja?
        </h2>
        <p>
          T&amp;C Ninja is a free chatbot that answers questions about the Terms &amp; Conditions and privacy policies of
          social media platforms. Instead of reading dozens of pages of legal text, you ask something like &ldquo;who
          owns the photos I upload?&rdquo; and get an answer in plain language, based on the text of the policies
          themselves.
        </p>
        <p>
          Answers are written in English or Spanish. You can ask about one platform, several at once, or let the app
          detect which ones your question is about.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-200">How it works</h2>
        <ol className="list-decimal pl-5 space-y-2">
          <li>Terms, privacy policies and community guidelines are collected from each platform&apos;s official pages and split into passages.</li>
          <li>When you ask a question, the app searches those passages for the ones that best match it, using a combination of keyword and semantic search.</li>
          <li>An AI model (Google Gemini) writes the answer using only the passages found, and cites the source documents.</li>
          <li>Choose &ldquo;Simple&rdquo; for an everyday explanation or &ldquo;Technical&rdquo; for stricter legal wording.</li>
        </ol>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-200">Supported platforms</h2>
        <p>{PLATFORM_IDS.join(", ")}.</p>
        <p>
          Select several platforms to compare them, for example which one protects your privacy best or which one
          makes it hardest to delete your account.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="text-lg font-bold text-zinc-200">Limits</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>It is not legal advice. For decisions with legal consequences, consult a lawyer.</li>
          <li>It only knows the documents it has collected. Platforms change their terms, so check the official text for anything important.</li>
          <li>AI answers can contain mistakes or miss context.</li>
          <li>Each message can be up to 4,000 characters, and only the most recent turns of the conversation are used as context.</li>
        </ul>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-zinc-200">Frequently asked questions</h2>
        <div>
          <h3 className="font-semibold text-zinc-300">Do I need an account?</h3>
          <p>No. You can ask questions without signing up.</p>
        </div>
        <div>
          <h3 className="font-semibold text-zinc-300">Are my questions stored?</h3>
          <p>
            The app does not save your questions or build a profile of you. They are sent to the Google Gemini API to
            produce the answer. See the <Link className="underline underline-offset-2 hover:text-zinc-200" href="/privacy">privacy policy</Link> for details.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-zinc-300">Which languages does it support?</h3>
          <p>The interface and the answers are available in English and Spanish. Use the language selector at the top right.</p>
        </div>
        <div>
          <h3 className="font-semibold text-zinc-300">Can it replace reading the terms?</h3>
          <p>No. It helps you find and understand the relevant clauses faster, but the official text is the one that counts.</p>
        </div>
        <div>
          <h3 className="font-semibold text-zinc-300">Does it cost anything?</h3>
          <p>No, it is free to use.</p>
        </div>
      </div>
    </section>
  );
}
