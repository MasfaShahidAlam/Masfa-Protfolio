import { RevealOnScroll } from "../RevealOnScroll";
export default function AboutMe() {

const skills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "Bootstrap", level: 80 },
  { name: "JavaScript", level: 75 },
  { name: "React", level: 45 },
];

function SkillBar({ name, level, delay }) {
  return (
    <div className={`animate-fade-up ${delay}`}>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

function Keyword({ children }) {
  return (
    <span className="text-highlight font-semibold relative inline-block transition-colors duration-300 hover:text-accent cursor-default">
      {children}
    </span>
  );
}


 return (
  <section className="min-h-screen bg-background py-20 px-4 sm:px-6 lg:px-8" id="about">
    <div className="max-w-6xl mx-auto">

      {/* Section Heading (CENTER FIXED) */}
      <div className="text-center mb-16 animate-fade-up transition-all duration-700">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading tracking-tight">
          <span className="text-primary drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]">
            About Me
          </span>
        </h1>
        <div className="mt-4 h-1 w-20 mx-auto rounded-full bg-gradient-to-r from-primary to-accent animate-pulse" />
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

        {/* LEFT SIDE - TEXT (UNCHANGED CONTENT) */}
        <div className="space-y-7 animate-fade-right animation-delay-400 transition-all duration-700">

          <h2 className="text-2xl sm:text-3xl font-bold font-heading">
            Aspiring <Keyword>AI Developer</Keyword> &amp; <Keyword>Web Developer</Keyword>
          </h2>

          <p className="text-surface-foreground leading-relaxed text-base sm:text-lg">
            I'm currently pursuing a <Keyword>Bachelor's degree in Artificial Intelligence</Keyword>,
            building a strong foundation in the technologies shaping tomorrow. My journey into tech
            is fueled by an unrelenting passion for innovation and a hunger to create impactful
            digital experiences.
          </p>

          <p className="text-surface-foreground leading-relaxed text-base sm:text-lg">
            I've completed a comprehensive <Keyword>Web &amp; App Development</Keyword> course from
            <Keyword> Saylani Mass IT Training</Keyword>, where I honed my skills in
            <Keyword> HTML</Keyword>, <Keyword>CSS</Keyword>, <Keyword>Bootstrap</Keyword>, and
            <Keyword> JavaScript</Keyword>. I'm currently leveling up by learning
            <Keyword> React</Keyword> — the library that powers the modern web.
          </p>

          <p className="text-surface-foreground leading-relaxed text-base sm:text-lg">
            What sets me apart? I combine traditional development skills with cutting-edge
            <Keyword> AI tools</Keyword> to build modern, intelligent websites faster and smarter.
            I'm passionate, motivated, and always eager to embrace new technologies.
          </p>

          {/* CTA */}
          <div className="pt-2 animate-fade-up animation-delay-800">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold text-lg shadow-lg transition-all duration-500 hover:scale-105 hover:-translate-y-1 cursor-pointer">
              <span>Let's Build Something Great Together</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - SKILLS (PROPER ALIGNMENT) */}
        <div className="space-y-6 w-full max-w-md mx-auto animate-fade-up">

          <h3 className="text-2xl font-bold text-center">
            My <span className="text-blue-400">Skills</span>
          </h3>

          {skills.map((skill, i) => (
            <div
              key={i}
              className="space-y-1 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex justify-between text-sm">
                <span className="transition-colors duration-300 hover:text-blue-400">
                  {skill.name}
                </span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>

              <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* TRAITS (UNCHANGED) */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 animate-fade-up animation-delay-600">

        {[
          { icon: "🔥", title: "Passionate", desc: "Driven by a love for technology and innovation" },
          { icon: "🚀", title: "Motivated", desc: "Always pushing boundaries and setting higher goals" },
          { icon: "📚", title: "Lifelong Learner", desc: "Constantly evolving with the latest tech trends" },
        ].map((trait) => (
          <div
            key={trait.title}
            className="group p-6 rounded-xl bg-card border border-border/50 text-center transition-all duration-500 hover:border-primary/60 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.03]"
          >
            <div className="text-4xl mb-3 transition-all duration-500 group-hover:scale-125 group-hover:rotate-6">
              {trait.icon}
            </div>

            <h4 className="text-lg font-semibold text-foreground mb-1">
              {trait.title}
            </h4>

            <p className="text-sm text-muted-foreground">
              {trait.desc}
            </p>
          </div>
        ))}

      </div>

    </div>
  </section>
);
}