"use client"

import { useCallback } from "react"

export default function ResumePage() {
  const onPrint = useCallback(() => {
    if (typeof window !== "undefined") window.print()
  }, [])

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 md:py-14">
      {/* Header */}
      <header className="mb-6 md:mb-8">
        <h1 className="text-pretty text-2xl font-extrabold md:text-3xl">VAIBHAV GAUTAM</h1>
        <p className="mt-1 text-sm text-foreground/70">
          +91 7770867042 • Indore, Madhya Pradesh •{" "}
          <a href="mailto:vaibhavgautam1707@gmail.com" className="underline hover:text-sky-500">
            vaibhavgautam1707@gmail.com
          </a>
        </p>
        <p className="text-sm text-foreground/70">
          <a
            href="https://www.linkedin.com/in/vaibhav-gautam-a79418234"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-sky-500"
          >
            LinkedIn
          </a>{" "}
          •{" "}
          <a
            href="https://github.com/vaibhav-1707"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-sky-500"
          >
            GitHub
          </a>
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={onPrint}
            className="rounded-full bg-black/70 px-4 py-2 text-xs text-white ring-1 ring-white/10 backdrop-blur hover:bg-black/80"
          >
            Print / Save as PDF
          </button>
        </div>
      </header>

      {/* Objective */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold">Objective</h2>
        <p className="mt-1 text-sm text-foreground/80">
          To secure a challenging role in software development, leveraging my skills in Java, full‑stack development,
          machine learning, and web technologies to contribute to innovative projects and grow as a professional in a
          dynamic environment.
        </p>
      </section>

      {/* Education */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold">Education</h2>
        <div className="mt-2 space-y-2 text-sm">
          <div>
            <div className="flex items-center justify-between">
              <p className="font-medium">Bachelor of Technology (CSE), Shri Vaishnav Vidyapeeth Vishwavidyalaya</p>
              <span className="text-foreground/60">Aug 2021 – May 2025</span>
            </div>
            <p className="text-foreground/70">
              Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Web Development,
              Databases, Operating Systems, Computer Networks
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="font-medium">HSC (CISCE), St. Joseph Hr. Sec. School</p>
            <span className="text-foreground/60">Jun 2020 – May 2021</span>
          </div>
          <div className="flex items-center justify-between">
            <p className="font-medium">SSC (CISCE), St. Joseph Hr. Sec. School</p>
            <span className="text-foreground/60">Jun 2018 – May 2019</span>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold">Technical Skills</h2>
        <div className="mt-2 grid grid-cols-1 gap-4 text-sm md:grid-cols-2">
          <div>
            <p className="font-medium">Programming Languages</p>
            <p className="text-foreground/80">Java (Proficient), Python (Beginner), Go (Beginner)</p>
          </div>
          <div>
            <p className="font-medium">Web Technologies</p>
            <p className="text-foreground/80">HTML, CSS</p>
          </div>
          <div>
            <p className="font-medium">Frameworks & Libraries</p>
            <p className="text-foreground/80">
              Spring Boot, Flask, Next.js, React.js, Express.js, Scikit-learn, Pandas, NumPy
            </p>
          </div>
          <div>
            <p className="font-medium">Databases</p>
            <p className="text-foreground/80">PostgreSQL, MySQL</p>
          </div>
          <div>
            <p className="font-medium">Developer Tools</p>
            <p className="text-foreground/80">Git, GitHub, Docker, Render, VS Code, Cursor, IntelliJ IDEA</p>
          </div>
          <div>
            <p className="font-medium">Core Concepts</p>
            <p className="text-foreground/80">OOP, DSA, OS, Computer Networks, JWT Auth, REST APIs</p>
          </div>
          <div>
            <p className="font-medium">Soft Skills</p>
            <p className="text-foreground/80">Communication, Team Collaboration, Adaptability, Problem Solving</p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold">Experience</h2>
        <div className="mt-2 text-sm">
          <div className="flex items-start justify-between">
            <p className="font-medium">AI/ML Intern — BluCursor Infotech Pvt. Ltd., Indore</p>
            <span className="text-foreground/60">Jan 2025 – May 2025</span>
          </div>
          <ul className="mt-1 list-disc space-y-1 pl-6 text-foreground/80">
            <li>
              Assisted in data preprocessing, model training, and evaluation using Python, Pandas, and Scikit‑learn.
            </li>
            <li>Worked on NLP and classification tasks under mentor guidance.</li>
            <li>Gained hands-on experience with ML workflows, model evaluation metrics, and deployment concepts.</li>
            <li>Led a small team of interns to streamline task workflows and deliver timely project updates.</li>
          </ul>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-6">
        <h2 className="text-lg font-semibold">Projects</h2>
        <div className="mt-2 space-y-3 text-sm">
          <div>
            <p className="font-medium">
              Online Banking Application —{" "}
              <a href="#" className="underline hover:text-sky-500" aria-label="Online Banking Application GitHub">
                GitHub
              </a>
            </p>
            <p className="text-foreground/80">
              Java-based console banking system implementing account creation, balance management, and transactions
              using object-oriented principles. Technologies: Java, OOP
            </p>
          </div>
          <div>
            <p className="font-medium">
              Placement Prediction App —{" "}
              <a href="#" className="underline hover:text-sky-500" aria-label="Placement Prediction App GitHub">
                GitHub
              </a>
            </p>
            <p className="text-foreground/80">
              Predicts student placement chances based on CGPA/IQ inputs through a web interface. Technologies: Python,
              Flask, Scikit‑learn, Pandas, HTML/CSS
            </p>
          </div>
          <div>
            <p className="font-medium">
              Itech Universal Website —{" "}
              <a href="#" className="underline hover:text-sky-500" aria-label="Itech Universal Website GitHub">
                GitHub
              </a>
            </p>
            <p className="text-foreground/80">
              Business website displaying Amazon FBA wholesale/private label services in UAE and Europe with responsive
              design. Technologies: Next.js, React.js, HTML, CSS, JavaScript, SEO optimization
            </p>
          </div>
          <div>
            <p className="font-medium">
              AI Interview Mocker (Group Project) —{" "}
              <a href="#" className="underline hover:text-sky-500" aria-label="AI Interview Mocker GitHub">
                GitHub
              </a>
            </p>
            <p className="text-foreground/80">
              Web-based AI interview simulator providing feedback using NLP models. Built with Express.js + React and
              integrated with Gemini API. Technologies: Express.js, React.js, Gemini API, Node.js, HTML/CSS
            </p>
          </div>
        </div>
      </section>

      {/* Extra-Curricular & Leadership */}
      <section className="mb-10">
        <h2 className="text-lg font-semibold">Additional</h2>
        <ul className="mt-2 list-disc space-y-1 pl-6 text-sm text-foreground/80">
          <li>Built personal projects in software development and ML to apply concepts in real-world scenarios.</li>
          <li>
            Led a group of interns at BluCursor Infotech to streamline workflows and deliver timely project updates.
          </li>
        </ul>
      </section>
    </main>
  )
}
