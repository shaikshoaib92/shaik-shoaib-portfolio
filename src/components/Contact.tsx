import Link from "next/link";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <p className="text-accent font-mono text-sm mb-3">Contact</p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Get in Touch
        </h2>
        <p className="text-muted mb-8 max-w-xl mx-auto">
          Have a project in mind or want to collaborate? I&apos;d love to hear
          from you.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href={`mailto:${personalInfo.email}`}
            className="px-6 py-3 bg-accent text-accent-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Send an Email
          </Link>
          <Link
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-border rounded-lg hover:bg-card transition-colors"
          >
            <FaGithub className="w-5 h-5" />
          </Link>
          <Link
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-border rounded-lg hover:bg-card transition-colors"
          >
            <FaLinkedin className="w-5 h-5" />
          </Link>
          <Link
            href={personalInfo.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 border border-border rounded-lg hover:bg-card transition-colors"
          >
            <FaXTwitter className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
