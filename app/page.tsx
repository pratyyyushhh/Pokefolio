"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Download,
  Sparkles,
  Rocket,
  Gamepad2,
  ChevronRight,
  Star,
  Zap,
  Shield,
  Award,
} from "lucide-react"

// ————————————————————————————————————————————
// Enhanced Pokémon-styled Portfolio — Single-file React Component
// Tech: TailwindCSS + shadcn/ui + Framer Motion + Lucide Icons
// Enhanced with Pokemon imagery and improved aesthetics
// ————————————————————————————————————————————

const Section = ({ id, title, subtitle, children, icon: Icon = Gamepad2 }) => (
  <section id={id} className="scroll-mt-24 py-16">
    <div className="max-w-6xl mx-auto px-4">
      <div className="mb-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight flex items-center gap-3"
        >
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-secondary to-accent text-secondary-foreground shadow-lg pulse-glow">
            <Icon className="w-6 h-6" />
          </span>
          {title}
        </motion.h2>
        {subtitle && <p className="text-muted-foreground mt-2 text-lg">{subtitle}</p>}
      </div>
      {children}
    </div>
  </section>
)

const SkillTag = ({ name, type = "default" }) => {
  const getTypeColor = (type) => {
    switch (type) {
      case "fire":
        return "bg-gradient-to-r from-red-500 to-orange-500"
      case "water":
        return "bg-gradient-to-r from-blue-500 to-cyan-500"
      case "electric":
        return "bg-gradient-to-r from-yellow-400 to-yellow-600"
      case "grass":
        return "bg-gradient-to-r from-green-500 to-emerald-500"
      case "psychic":
        return "bg-gradient-to-r from-purple-500 to-pink-500"
      default:
        return "bg-secondary"
    }
  }

  return (
    <Badge
      className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getTypeColor(type)} hover:scale-105 transition-transform`}
    >
      {name}
    </Badge>
  )
}

const ProjectCard = ({ name, timeframe, stack, bullets, link, pokemonType = "normal" }) => {
  const getTypeGradient = (type) => {
    switch (type) {
      case "fire":
        return "from-red-500/20 to-orange-500/20"
      case "water":
        return "from-blue-500/20 to-cyan-500/20"
      case "electric":
        return "from-yellow-400/20 to-yellow-600/20"
      case "grass":
        return "from-green-500/20 to-emerald-500/20"
      default:
        return "from-secondary/20 to-accent/20"
    }
  }

  return (
    <motion.div whileHover={{ y: -5, scale: 1.02 }} transition={{ duration: 0.3 }}>
      <Card
        className={`group hover:shadow-2xl transition-all duration-300 rounded-2xl border border-border/60 bg-gradient-to-br ${getTypeGradient(pokemonType)} backdrop-blur-sm`}
      >
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-3">
            <span className="text-lg font-bold text-card-foreground">{name}</span>
            <Badge className="bg-gradient-to-br from-chart-4 to-chart-5 text-black font-semibold">{timeframe}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {stack.map((s, i) => (
              <SkillTag key={i} name={s} type={i % 2 === 0 ? "electric" : "water"} />
            ))}
          </div>
          <ul className="list-disc pl-5 space-y-2 text-sm text-card-foreground">
            {bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
          {link && (
            <Button
              asChild
              variant="outline"
              className="group/btn hover:bg-secondary hover:text-secondary-foreground bg-transparent"
            >
              <a href={link} target="_blank" rel="noreferrer">
                View Project{" "}
                <ChevronRight className="w-4 h-4 ml-1 inline-block group-hover/btn:translate-x-0.5 transition" />
              </a>
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

const TrainerBadge = ({ label, icon: Icon = Star }) => (
  <Badge className="bg-gradient-to-br from-accent to-secondary text-accent-foreground rounded-full px-3 py-1 text-xs shadow-lg hover:scale-105 transition-transform">
    <Icon className="w-3 h-3 mr-1" />
    {label}
  </Badge>
)

export default function PokemonPortfolio() {
  const [filter, setFilter] = useState("")

  // ——— Profile Data (pre-filled from your resume; tweak freely) ———
  const profile = {
    name: "Pratyush Sharma",
    role: "Software Developer · CSE",
    summary:
      "Full‑stack developer with hands‑on CI/CD, microservices, and AI/NLP integrations. I love building reliable systems and playful UIs (like this Pokédex!).",
    phone: "+91-8899908878",
    email: "pratyyyushhh@gmail.com",
    github: "https://github.com/pratyyyushhh/",
    linkedin: "https://linkedin.com/in/pratyyyushhh/",
    location: "India",
  }

  const experience = [
    {
      org: "IIT Mandi iHub and HCi Foundation",
      title: "Software Developer Intern",
      when: "Jun 2024 – Aug 2024 · Mandi",
      highlights: [
        "Automated CI/CD pipeline with Jenkins; cut deployment errors by ~50%.",
        "Patched 15+ critical bugs in Python/Django microservices; reduced downtime by ~20%.",
        "Optimized prompt engineering & NLP tuning; reduced drone response time by ~20% and improved command reliability by ~35%.",
      ],
    },
  ]

  const projects = [
    {
      name: "Climate Control Agriculture (Smart Farming)",
      timeframe: "Jun 2024 – Sep 2024",
      stack: ["HTML", "CSS", "JavaScript", "Node.js", "Docker", "CI/CD"],
      bullets: [
        "Responsive interface for 500+ users to visualize real‑time climate data.",
        "Integrated IoT streams (temp, humidity, soil moisture) with <1s latency.",
        "Automated deployments; ~40% faster releases and better uptime.",
      ],
      link: "https://github.com/pratyyyushhh/CCA",
      pokemonType: "grass",
    },
    {
      name: "Drone Control with GPT API",
      timeframe: "Aug 2024 – May 2025",
      stack: ["OpenAI", "Python", "AirSim", "Unreal Engine", "Voice/NLP", "Vision"],
      bullets: [
        "Natural‑language flight commands with >90% accuracy; fewer manual interventions (~40%).",
        "Google Voice + advanced NLP for real‑time control; ~20% faster response, ~30% better accuracy.",
        "Mid‑flight visual analysis via ChatGPT Vision; ~85%+ relevant scene descriptions.",
      ],
      link: "https://github.com/pratyyyushhh/Major_project",
      pokemonType: "electric",
    },
        {
      name: "Earthquake Visualizer",
      timeframe: "Aug 2025",
stack: ["React", "React-Leaflet", "Leaflet.js", "OpenStreetMap", "USGS Earthquake API"],
bullets: [
  "Built a React + Leaflet.js web app that visualizes 100+ real-time earthquake events daily using the USGS Earthquake API, improving data accessibility and awareness.",
  "Engineered interactive features dark/light mode, city search, magnitude filters, auto-fit view, top-10 recent quakes that enhanced user navigation efficiency by ~45%.",
  "Optimized map rendering and responsiveness with OpenStreetMap integration, achieving <2s load time andensuring seamless performance across devices.",
],
link: "https://my-app-mu-ebon.vercel.app/",
pokemonType: "Fire",
    }, 
     {
  name: "Fake-News-Detection",
  timeframe: "Aug 2024",
  stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "NLTK", "Scikit-learn", "Pickle", "Joblib"],
  bullets: [
    "Developed a Python-based Fake News Detection system leveraging Scikit-learn and NLTK to classify 40K+ news articles as real or fake with ~90% accuracy.",
    "Engineered preprocessing pipeline with tokenization, stopword removal, TF-IDF vectorization, and feature extraction, improving model consistency and performance.",
    "Trained and compared Logistic Regression, Decision Tree, and Random Forest classifiers, visualizing results with Matplotlib, Seaborn, and WordCloud for interpretability.",
    "Deployed reusable models using Pickle/Joblib, enabling real-time predictions on new headlines and scalable integration into future web apps.",
  ],
  link: "https://github.com/pratyyyushhh/Fake-News-Detection",
  pokemonType: "poison", // use lowercase for consistency
},
  ]

  const skills = {
    languages: ["C++", "Python", "C", "JavaScript", "TypeScript", "SQL", "HTML", "CSS"],
    frameworks: ["React", "Node.js", "NestJS","Express.js", "Docker", "Kubernetes", "Git", "GitHub", "Azure", "OpenAI APIs"],
    concepts: ["OOP", "DBMS", "OS", "Algorithms", "Data Structures", "Machine Learning"],
  }

  const education = [
    {
      school: "Jaypee University Of Information Technology",
      detail: "B.Tech — Computer Science (Aug 2021 – May 2025) · Solan",
    },
    { school: "Army Public School", detail: "Class 12 — CBSE (Apr 2020 – Jul 2021) · Udhampur" },
  ]

    const certifications = [
    { name: "Introduction to Artificial Intelligence — Infosys (Dec 2024)" },
    { name: "Introduction to NoSQL databases - Infosys (Dec 2022)" },
    { name: "Mastering Python - Infosys (Nov 2022)" },
    { name: "Associate in IT Foundation Skills (Python) - Infosys (Dec 2022)" }, 
    { name: "The Complete Full-Stack Web Development Bootcamp - Udemy (Sep 2025)" },
  ]

  const filteredProjects = projects.filter((p) =>
    [p.name, ...(p.stack || []), ...(p.bullets || [])].join(" ").toLowerCase().includes(filter.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
      {/* Background Pokemon Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <img
          src="/pikachu-silhouette-floating.png"
          alt=""
          className="absolute top-20 right-10 w-32 h-32 opacity-5 float-animation"
        />
        <img
          src="/pokeball-outline.png"
          alt=""
          className="absolute bottom-20 left-10 w-24 h-24 opacity-5 float-animation"
          style={{ animationDelay: "1s" }}
        />
        <img
          src="/charizard-silhouette.png"
          alt=""
          className="absolute top-1/2 left-20 w-28 h-28 opacity-5 float-animation"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* ——— Nav / Header ——— */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div className="flex items-center gap-3" whileHover={{ scale: 1.05 }}>
            <span className="w-10 h-10 rounded-full bg-gradient-to-br from-secondary to-accent shadow-lg pulse-glow inline-flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-secondary-foreground" />
            </span>
            <span className="font-extrabold tracking-tight text-xl">Pratyush · Pokéfolio</span>
          </motion.div>
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <a href="#trainer" className="hover:text-secondary transition-colors">
              Trainer
            </a>
            <a href="#experience" className="hover:text-secondary transition-colors">
              Gym Battles
            </a>
            <a href="#projects" className="hover:text-secondary transition-colors">
              Pokédex
            </a>
            <a href="#skills" className="hover:text-secondary transition-colors">
              Moveset
            </a>
            <a href="#education" className="hover:text-secondary transition-colors">
              Academy
            </a>
            <a href="#contact" className="hover:text-secondary transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* ——— Hero ——— */}
      <div className="relative overflow-hidden py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-accent/10"></div>
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="md:col-span-2"
            >
              <Card className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-2xl">
                <CardContent className="p-8 md:p-10">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src="/pokemon-trainer-avatar-with-cap.png"
                      alt="Trainer Avatar"
                      className="w-20 h-20 rounded-full border-4 border-secondary shadow-lg"
                    />
                    <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-card-foreground">
                        {profile.name}
                      </h1>
                      <p className="mt-2 text-xl text-secondary font-semibold">{profile.role}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg mb-8">{profile.summary}</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Button asChild size="lg" className="rounded-full bg-secondary hover:bg-secondary/90">
                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        <Github className="w-5 h-5" /> GitHub
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent">
                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2"
                      >
                        <Linkedin className="w-5 h-5" /> LinkedIn
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="secondary" className="rounded-full">
                      <a href="https://drive.google.com/file/d/1rj0bm_zuexjcyZxgQHRhM197PScseSG3/view" className="inline-flex items-center gap-2">
                        <Download className="w-5 h-5" /> Download Resume
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Enhanced Trainer Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Card
                id="trainer"
                className="rounded-2xl border border-border bg-gradient-to-br from-card to-card/80 backdrop-blur-sm shadow-2xl"
              >
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4">
                    <img src="/pokemon-trainer-card-badge-with-pokeball.png" alt="Trainer Badge" className="w-24 h-24 mx-auto" />
                  </div>
                  <CardTitle className="flex items-center justify-between">
                    <span className="text-card-foreground">Trainer Card</span>
                    <Badge className="bg-gradient-to-br from-chart-5 to-chart-1 text-black font-bold">#001</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Region</span>
                    <span className="font-semibold text-card-foreground">{profile.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Contact</span>
                    <span className="font-semibold inline-flex items-center gap-2 text-card-foreground">
                      <Phone className="w-4 h-4" /> {profile.phone}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Mail</span>
                    <a
                      className="font-semibold hover:text-secondary transition-colors text-card-foreground"
                      href={`mailto:${profile.email}`}
                    >
                      {profile.email}
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-4">
                    <TrainerBadge label="Full‑Stack" icon={Shield} />
                    <TrainerBadge label="CI/CD" icon={Zap} />
                    <TrainerBadge label="NLP" icon={Star} />
                    <TrainerBadge label="Microservices" icon={Award} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ——— Experience ——— */}
      <Section id="experience" title="Gym Battles" subtitle="Real‑world experience & wins" icon={Shield}>
        <div className="grid md:grid-cols-2 gap-8">
          {experience.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Card className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <img src="/gym-badge-fire-type.png" alt="Gym Badge" className="w-10 h-10" />
                    <div className="flex-1">
                      <CardTitle className="text-lg text-card-foreground">{exp.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{exp.org}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {exp.when}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-card-foreground">
                    {exp.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ——— Projects ——— */}
      <Section id="projects" title="Pokédex" subtitle="Signature builds (searchable)" icon={Gamepad2}>
        <div className="mb-6 max-w-md">
          <Input
            placeholder="Search projects, stacks, features..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-input border-border rounded-full px-4 py-2"
          />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
          {filteredProjects.length === 0 && (
            <Card className="rounded-2xl border-dashed border-2 border-border/50">
              <CardContent className="p-8 text-center">
                <img src="/confused-pokemon-psyduck.png" alt="No results" className="w-20 h-20 mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground">No matches found. Try a different move!</p>
              </CardContent>
            </Card>
          )}
        </div>
      </Section>

      {/* ——— Skills ——— */}
      <Section id="skills" title="Moveset" subtitle="Languages · Frameworks · Concepts" icon={Zap}>
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Card className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-xl">
              <CardHeader className="text-center">
                <img src="/fire-type-pokemon-symbol.png" alt="Programming" className="w-16 h-16 mx-auto mb-2" />
                <CardTitle className="text-card-foreground">Programming Languages</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {skills.languages.map((s, i) => (
                  <SkillTag key={i} name={s} type="fire" />
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-xl">
              <CardHeader className="text-center">
                <img src="/water-type-pokemon-symbol.png" alt="Frameworks" className="w-16 h-16 mx-auto mb-2" />
                <CardTitle className="text-card-foreground">Frameworks & Tools</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {skills.frameworks.map((s, i) => (
                  <SkillTag key={i} name={s} type="water" />
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-xl">
              <CardHeader className="text-center">
                <img src="/psychic-type-pokemon-symbol.png" alt="Concepts" className="w-16 h-16 mx-auto mb-2" />
                <CardTitle className="text-card-foreground">Concepts</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {skills.concepts.map((s, i) => (
                  <SkillTag key={i} name={s} type="psychic" />
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* ——— Education ——— */}
      <Section id="education" title="Academy" subtitle="Where I trained" icon={Award}>
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Card className="rounded-2xl border border-border bg-card/50 backdrop-blur-sm shadow-xl">
                <CardHeader className="flex flex-row items-center gap-4">
                  <img src="/pokemon-academy-building.png" alt="Academy" className="w-12 h-12" />
                  <CardTitle className="text-card-foreground">{e.school}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">{e.detail}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ——— Certifications ——— */}
      <Section id="certs" title="Gym Badges" subtitle="Certifications & Achievements" icon={Star}>
        <div className="flex flex-wrap gap-4">
          {certifications.map((c, i) => (
            <motion.div key={i} whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>
              <Badge className="bg-gradient-to-br from-chart-1 to-chart-2 text-white font-semibold rounded-full px-4 py-2 text-sm shadow-lg">
                <Award className="w-4 h-4 mr-2" />
                {c.name}
              </Badge>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* ——— Contact ——— */}
      <Section id="contact" title="Contact the Trainer" subtitle="Let's team up for the next adventure!" icon={Mail}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Card className="rounded-2xl border border-border bg-gradient-to-br from-card to-card/80 backdrop-blur-sm shadow-2xl">
            <CardContent className="p-8">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <img src="/pokemon-center-healing-machine.png" alt="Contact" className="w-20 h-20" />
                  <div>
                    <h3 className="text-2xl font-bold text-card-foreground">
                      Open to Software / AI roles & internships
                    </h3>
                    <p className="text-muted-foreground mt-2">Based in India · Remote/Onsite</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Button asChild size="lg" className="rounded-full bg-secondary hover:bg-secondary/90">
                    <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2">
                      <Mail className="w-5 h-5" /> Email
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent">
                    <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-2">
                      <Phone className="w-5 h-5" /> Call
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="rounded-full">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2"
                    >
                      <Linkedin className="w-5 h-5" /> Connect
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </Section>

      {/* ——— Footer ——— */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <img src="/pokeball-icon.png" alt="Pokeball" className="w-6 h-6" />
              <span>
                © {new Date().getFullYear()} {profile.name}.PokéFolio.
              </span>
            </div>
            <span className="inline-flex items-center gap-2">
              <Rocket className="w-4 h-4" />
    
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
