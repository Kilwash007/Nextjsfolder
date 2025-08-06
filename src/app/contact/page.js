// src/app/contact/page.js

export default function ContactPage() {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Contact Me</h1>
      <p className="mb-4">
        Feel free to reach out via email or social media. I am open to freelance
        opportunities, collaboration, or just a good tech chat!
      </p>
      <ul className="space-y-2">
        <li>
          Email:{" "}
          <a
            href="kilwanda.josh@roadrimz.com"
            className="text-blue-600 underline"
          >
            kilwanda.josh@roadrimz.com
          </a>
        </li>
        <li>
          LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/joshua-ong-ondo-77a0a9124/"
            className="text-blue-600 underline"
          >
            linkedin.com
          </a>
        </li>
        <li>
          GitHub:{" "}
          <a
            href="https://github.com/Kilwash007?tab=repositories"
            className="text-blue-600 underline"
          >
            github.com
          </a>
        </li>
      </ul>
    </div>
  );
}
