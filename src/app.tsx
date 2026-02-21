// src/app.tsx — Main App component
import "./index.css";
import cvData from "./data/cvData";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";

export function App() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero
          profile={cvData.profile}
          resumeDownload={cvData.contact.resumeDownload}
        />
        <About profile={cvData.profile} />
        <Experience entries={cvData.experience} />
        <Skills skills={cvData.skills} />
        <Projects projects={cvData.projects} />
        <Education entries={cvData.education} />
        <Contact contact={cvData.contact} />
      </main>
      <footer>
        <p>
          © {new Date().getFullYear()} Lam Tran — Built with Preact &amp; GSAP
        </p>
      </footer>
    </>
  );
}
