"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion, useScroll, useTransform } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Download, Mail, Linkedin, Github, MessageCircle, ExternalLink, User, Briefcase, Code, Award,
  GraduationCap, Phone, MapPin, Building, Sparkles, Heart, Coffee, Music, Palette, Target, Lightbulb, Clock,
  ChevronDown
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "projects",
        "about",
        "skills",
        "experience",
        "achievements",
        "certifications",
        "contact",
      ]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,rgba(221,214,254,0.15),rgba(255,255,255,0.9)),radial-gradient(ellipse_at_bottom_left,rgba(251,207,232,0.1),rgba(255,255,255,0.95))]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-pink-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl text-gray-800">HAWARIZMI UMMUL ADZKIA</div>
            <div className="hidden md:flex space-x-8">
              {[
                { id: "home", label: "Home" },
                { id: "projects", label: "Work" },
                { id: "about", label: "About" },
                { id: "skills", label: "Skills" },
                { id: "experience", label: "Experience" },
                { id: "achievements", label: "Achievements" },
                { id: "certifications", label: "Certification" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors hover:text-purple-600 ${activeSection === item.id ? "text-purple-600" : "text-gray-600"
                    }`}
                >
                  {item.label}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-purple-300 to-pink-300 hover:from-purple-400 hover:to-pink-400 text-white rounded-xl px-6"
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-6 relative overflow-hidden">
        {/* Gradient Background */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 bg-gradient-to-br from-purple-100/20 to-slate-100/20 -z-10"
        />
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* LEFT: Text */}
            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-purple-600 mb-6 font-medium"
              >
                Hi I'm Hawa 👋
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl font-bold text-slate-800 mb-6 leading-tight"
              >
                Discover my work in{" "}
                <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  data science
                </span>{" "}
                and application development
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg"
              >
                Informatics Engineering graduate with experience in data analysis, machine learning, and application development through academic and industry projects.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button
                  onClick={() => scrollToSection("projects")}
                  className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-3 text-base font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  View My Work
                </Button>
                <a
                  href="https://drive.google.com/file/d/1Lkb0PVCabUtA_SxeGwkU17dyC0uZA3-B/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-slate-300 text-slate-700 hover:bg-slate-50 rounded-full px-8 py-3 text-base font-medium flex items-center border transition-colors duration-200"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </a>
              </motion.div>

              {/* LOGO SOCIAL BAR (dari kode lama, copy aja baris ini) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex space-x-6 mt-8"
              >
                <Link href="https://linkedin.com/in/hawarizmiummuladzkia" className="text-gray-600 hover:text-purple-600 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </Link>
                <Link href="https://wa.me/6285720919231" className="text-gray-600 hover:text-green-600 transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </Link>
                <Link href="https://github.com/hawadz" className="text-gray-600 hover:text-gray-900 transition-colors">
                  <Github className="w-6 h-6" />
                </Link>
                <Link href="mailto:hawarizmiummul11@gmail.com" className="text-gray-600 hover:text-red-600 transition-colors">
                  <Mail className="w-6 h-6" />
                </Link>
              </motion.div>
            </motion.div>

            {/* RIGHT: Photo & Floating Icon */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative">
                {/* BG animasi */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute -inset-4 bg-gradient-to-r from-purple-200/50 to-slate-200/50 rounded-full blur-xl"
                />
                <div className="relative w-80 h-80 mx-auto">
                  <div className="w-full h-full bg-gradient-to-br from-purple-100 to-slate-100 rounded-full flex items-center justify-center shadow-2xl">
                    <div className="w-72 h-72 bg-white rounded-full flex items-center justify-center shadow-inner overflow-hidden">
                      <img
                        src="/images/profile.png" // Ganti dengan file yang kamu upload, misal /3abeabc8-e7aa-496b-9cd7-fe029e2dffd3.png (rename file ke public/profil.png)
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  {/* Floating Elements */}
                  <motion.div
                    animate={{ y: [-10, 10, -10] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                    className="absolute top-4 right-6 w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center shadow-lg"
                  >
                    <span className="text-xl">📊</span>
                  </motion.div>
                  <motion.div
                    animate={{ y: [10, -10, 10] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                    className="absolute bottom-4 left-6 w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center shadow-lg"
                  >
                    <span className="text-xl">🤖</span>
                  </motion.div>
                  <motion.div
                    animate={{ y: [-8, 8, -8] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
                    className="absolute top-1/2 -translate-y-1/2 -left-10 w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center shadow-lg"
                  >
                    <span className="text-xl">💡</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              className="flex flex-col items-center text-slate-400"
            >
              <span className="text-sm mb-2">Scroll to explore</span>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Briefcase className="w-8 h-8 text-purple-600" />
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-800">Featured Projects</h2>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore a selection of my projects, where creative ideas meet digital solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Synapse: Internship Platform",
                description:
                  "A digital platform connecting students with internship opportunities at Telkom Indonesia. Students can browse available positions, apply online, track progress, and receive feedback and certificates all in one place.",
                image: "/images/intermify.png",
                tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript"],
                type: "Internship Project",
                links: { demo: "https://webmagang.my.id/", github: "https://github.com/hawadz" },
              },
              {
                title: "SmartFit: Outfit Recommendation App",
                description:
                  "A mobile app that uses machine learning to recommend clothing and color palettes based on your skin tone. Simply upload your photo and get personalized style suggestions making shopping easier and more relevant for everyone.",
                image: "/images/smartfit-app.png",
                tags: ["React Native", "AI/ML", "TensorFlow", "UI/UX Design", "Mobile Dev"],
                type: "Capstone Project",
                links: { demo: "https://github.com/auriorajaa/smartfit-final-capstone-bangkit/tree/machine-learning-repo", github: "https://github.com/hawadz" },
              },
              {
                title: "SciTech Camp: Interactive Learning Platform",
                description:
                  "A web app that supports virtual classrooms, assignment submissions, and progress tracking designed to make learning and collaboration easier for SciTech Camp participants.",
                image: "/images/scitech.png",
                tags: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
                type: "Personal Project",
                links: { demo: "https://github.com/hawadz/Scitech", github: "https://github.com/hawadz" },
              },
              {
                title: "NutriFitGuide: Health and Nutrition Application",
                description:
                  "Created a health and nutrition application that helps users track their diet and exercise routines. The app provides personalized meal plans and fitness recommendations based on user inputs.",
                image: "/images/nutrifit.png",
                tags: ["React.js", "Node.js", "MongoDB"],
                type: "Academic Project",
                links: { demo: "https://github.com/hawadz/Nutrifit-Guide", github: "https://github.com/hawadz" },
              },
              {
                title: "Color Detection Using Python",
                description: "Developed a Python script to detect and identify colors in images for computer vision projects.",
                image: "/images/color_detection.png",
                tags: ["Python", "OpenCV"],
                type: "Academic Project",
                links: { demo: "https://github.com/hawadz/Color-Detection", github: "https://github.com/hawadz" },
              },
              {
                title: "CeritaCamu: Book Recommendation App",
                description:
                  "CeritaCamu is a mobile application that helps users discover and get personalized book recommendations. Features include AI-powered suggestions, search by genre, bookmarking favorites, and user reviews to help you find your next best read.",
                image: "/images/ceritacamu.png",
                tags: ["React.js", "Firebase", "Mobile", "Recommendation System"],
                type: "Academic Project",
                links: { demo: "https://github.com/ohyuna56na/CeritaCamu", github: "https://github.com/hawadz" },
              },
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
              >
                <Card className="bg-white/70 backdrop-blur-sm border border-purple-100/30 shadow-lg shadow-purple-200/10 hover:shadow-xl hover:shadow-purple-200/20 rounded-xl">
                  <CardHeader className="p-0">
                    <div className="relative overflow-hidden rounded-t-xl h-48">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={400}
                        height={200}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <Badge className="absolute top-4 left-4 bg-purple-500 text-white font-semibold px-3 py-1">
                        {project.type}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors">
                      {project.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 mb-4 leading-relaxed">
                      {project.description}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag, tagIndex) => (
                        <Badge key={tagIndex} className="bg-pink-50 text-purple-700 hover:bg-pink-100 transition-colors">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex space-x-3">
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-105"
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Project
                        </Button>
                      </a>
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-2 border-pink-200 text-purple-600 hover:bg-pink-50 rounded-xl font-semibold transition-all duration-300"
                        >
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Me - Animated Redesign */}
      <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 items-start max-w-7xl mx-auto">
          {/* LEFT: Foto utama + gallery bulat ke bawah */}
          <motion.div
            className="flex flex-col items-center md:items-start gap-7 relative col-span-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Foto utama */}
            <div className="relative mb-3 z-10">
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="absolute inset-0 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full blur-2xl"
              />
              <div className="relative w-72 h-72 rounded-full border-2 border-purple-100/50 shadow-2xl overflow-hidden bg-white/90 p-2">
                <img
                  src="/images/profile.png"
                  alt="Hawarizmi Ummul Adzkia"
                  width={288}
                  height={288}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            {/* Gallery: dua foto bulat di bawahnya */}
            <div className="flex flex-col gap-8 mt-2 relative">
              <motion.div
                whileHover={{ scale: 1.09 }}
                className="rounded-full border-2 border-purple-100/50 shadow-xl overflow-hidden bg-white/90 w-56 h-56 ml-12"
              >
                <img src="/images/mastaka.png" alt="Gallery 2" className="w-full h-full object-cover rounded-full" />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.09 }}
                className="rounded-full border-2 border-purple-100/50 shadow-xl overflow-hidden bg-white/90 w-48 h-48 ml-24"
              >
                <img src="/images/sitasma.png" alt="Gallery 3" className="w-full h-full object-cover rounded-full" />
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT: Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
            className="col-span-2 w-full"
          >
            <Card className="bg-gradient-to-br from-white/70 via-purple-50/30 to-pink-50/20 border border-purple-100/30 shadow-lg hover:shadow-2xl transition-all duration-300 rounded-xl p-10 hover:scale-105">
              <div className="space-y-8">
                {/* Header Info */}
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold text-gray-800">Hawarizmi Ummul Adzkia</h3>
                  <p className="text-xl text-purple-500 font-semibold">Informatics Engineering Graduate</p>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <MapPin className="w-5 h-5 text-purple-400" />
                    <span>Sukabumi, Indonesia</span>
                  </div>
                </div>

                {/* My Journey */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Target className="w-6 h-6 text-purple-400" />
                    <h4 className="text-xl font-bold text-gray-800">My Journey</h4>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    As an Informatics Engineering fresh graduate, I have experience working on academic and industry projects involving data analysis, web development, and machine learning. I am accustomed to understanding requirements and translating them into practical digital solutions that support real needs.
                  </p>
                </div>

                {/* What Drives Me */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Sparkles className="w-6 h-6 text-purple-400" />
                    <h4 className="text-xl font-bold text-gray-800">What Drives Me</h4>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    I aim to use technology to address real-world challenges by developing practical and reliable solutions. My work focuses on building web applications and applying machine learning techniques to support needs that deliver clear and meaningful value.</p>
                </div>

                {/* Currently */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Lightbulb className="w-6 h-6 text-purple-400" />
                    <h4 className="text-xl font-bold text-gray-800">Currently</h4>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    I am currently seeking entry-level opportunities or project collaborations in data analysis, artificial intelligence, or software development. I am interested in learning from industry professionals while contributing to projects that have clear objectives and practical impact.
                  </p>
                </div>

                {/* What I Love Outside Tech */}
                <div className="space-y-5">
                  <h4 className="text-lg font-bold text-gray-800">Beyond Tech</h4>
                  <div className="grid grid-cols-3 gap-4">
                    <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center space-y-3 p-4 bg-white/60 rounded-xl border border-purple-100/30 shadow-sm cursor-pointer">
                      <Music className="w-6 h-6 text-purple-400" />
                      <span className="text-sm font-medium text-gray-700 text-center">Music & Sound</span>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center space-y-3 p-4 bg-white/60 rounded-xl border border-purple-100/30 shadow-sm cursor-pointer">
                      <Palette className="w-6 h-6 text-pink-400" />
                      <span className="text-sm font-medium text-gray-700 text-center">UI/UX Design</span>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} className="flex flex-col items-center space-y-3 p-4 bg-white/60 rounded-xl border border-purple-100/30 shadow-sm cursor-pointer">
                      <Coffee className="w-6 h-6 text-orange-400" />
                      <span className="text-sm font-medium text-gray-700 text-center">Coffee & Talks</span>
                    </motion.div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section >

      {/* Skills & Tools */}
      < section id="skills" className="py-24 px-4 sm:px-6 lg:px-8" >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Code className="w-8 h-8 text-purple-600" />
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-800">Skills & Tools</h2>
              <span className="text-4xl">🛠️</span>
            </div>
            <p className="text-xl text-gray-600">Technologies I work with to bring ideas to life</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                category: "Programming Languages",
                skills: ["Python ", "JavaScript ", "C/C++ ", "SQL ", "PHP "],
              },
              {
                category: "Web Development",
                skills: ["React ", "Laravel ", "HTML/CSS ", "Tailwind ", "Bootstrap "],
              },
              {
                category: "ML/Data Science",
                skills: ["TensorFlow ", "Pandas ", "Scikit-learn ", "NumPy ", "Matplotlib "],
              },
              {
                category: "Tools & Others",
                skills: ["Git ", "AWS ", "Figma ", "Linux ", "Docker "],
              },
            ].map((category, index) => (
              <Card
                key={index}
                className="bg-white/70 backdrop-blur-sm border border-purple-100/30 shadow-lg shadow-purple-200/10 hover:shadow-xl hover:shadow-purple-200/20 rounded-xl"
              >
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg font-bold text-gray-800">{category.category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        className="bg-pink-50 text-purple-700 hover:bg-pink-100 transition-all duration-300 hover:scale-105 cursor-pointer"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section >

      {/* Experience - Clean Timeline */}
      < section id="experience" className="py-24 px-4 sm:px-6 lg:px-8" >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Building className="w-8 h-8 text-purple-600" />
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-800">Experience</h2>
              <span className="text-4xl">🏢</span>
            </div>
            <p className="text-xl text-gray-600">My professional journey and key contributions</p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-200 to-pink-200 hidden md:block"></div>

            <div className="space-y-8">
              {[
                {
                  company: "PT Telkom Indonesia",
                  role: "Fullstack Developer",
                  period: "May 2025 - July 2025",
                  location: "Sukabumi, Indonesia",
                  icon: "💻",
                  status: "Past",
                  achievements: [
                    "Developed and launched a robust internship dashboard using Laravel",
                    "Managed end-to-end development, from frontend UI to backend API integration",
                    "Oversaw hosting and deployment, ensuring 99% uptime and seamless access",
                    "Collaborated with cross-functional teams to deliver user-focused features",
                  ],
                },
                {
                  company: "PT Telkom Indonesia",
                  role: "Data Scientist",
                  period: "February 2025 - March 2025",
                  location: "Jakarta, Indonesia",
                  icon: "📈",
                  status: "Past",
                  achievements: [
                    "Analyzed digital product reports and processed 100+ support tickets",
                    "Conducted trend analysis to generate actionable insights for product improvement",
                    "Streamlined reporting workflows, reducing analysis time by 40%",
                    "Provided data-driven recommendations to support ongoing product development",
                  ],
                },
                {
                  company: "Bangkit Academy",
                  role: "Machine Learning Student",
                  period: "September 2024 - January 2025",
                  location: "Remote",
                  icon: "🧠",
                  status: "Past",
                  achievements: [
                    "Completed an industry-driven machine learning curriculum mentored by leading tech professionals",
                    "Built end-to-end ML pipelines to solve real-world AI challenges",
                    "Gained expertise in supervised and unsupervised learning and model deployment",
                    "Collaborated on peer-based projects and completed multiple machine learning assignments within the program",
                  ],
                },
              ].map((exp, index) => (
                <div key={index} className="relative">
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full border-4 border-white shadow-lg hidden md:block"></div>

                  {/* Experience Card */}
                  <div className="md:ml-20">
                    <Card className="bg-white/70 backdrop-blur-sm border border-purple-100/30 shadow-lg shadow-purple-200/10 hover:shadow-xl hover:shadow-purple-200/20 rounded-xl p-8 hover:transform hover:-translate-y-1 transition-all duration-300">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-start space-x-5">
                          <div className="text-3xl">{exp.icon}</div>
                          <div className="space-y-2">
                            <h3 className="text-xl font-bold text-gray-800">{exp.role}</h3>
                            <p className="text-lg font-semibold text-purple-500">{exp.company}</p>
                            <div className="flex items-center space-x-6 text-gray-600 mt-2">
                              <div className="flex items-center space-x-2">
                                <Clock className="w-4 h-4 text-purple-400" />
                                <span className="text-sm">{exp.period}</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-purple-400" />
                                <span className="text-sm">{exp.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <Badge
                          className={`${exp.status === "Current" ? "bg-green-50 text-green-700" : "bg-gray-50 text-gray-600"
                            } font-medium text-sm px-3 py-1`}
                        >
                          {exp.status}
                        </Badge>
                      </div>

                      <div className="space-y-3 mt-6">
                        {exp.achievements.map((achievement, achIndex) => (
                          <div key={achIndex} className="flex items-start space-x-4">
                            <div className="w-1.5 h-1.5 bg-purple-300 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-gray-600 leading-relaxed">{achievement}</p>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section >

      <section id="achievements" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Award className="w-8 h-8 text-purple-600" />
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-800">Key Achievements</h2>
            </div>
            <p className="text-xl text-gray-600">Showcasing my journey through notable accomplishments.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Project Officer – SAINTEK SPARK",
                description:
                  "Led the organization of the faculty’s largest scientific festival, overseeing logistics, team coordination, and seamless event execution.",
                image: "/images/saintekspark.jpg",
                badge: "Leadership",
                icon: "🏆",
              },
              {
                title: "Master of Ceremony – SITASMA",
                description:
                  "Served as MC and coordinator for a regional academic event, ensuring an engaging program flow and managing speaker sessions professionally.",
                image: "/images/mcsitasma.png",
                badge: "Communication",
                icon: "🎤",
              },
              {
                title: "Event Organizer – Masa Ta'aruf",
                description:
                  "Planned and executed freshman orientation events, managing activities, guest speakers, and participant engagement for over 900 new students.",
                image: "/images/mcmastaka.JPG",
                badge: "Organization",
                icon: "🎯",
              },
              {
                title: "Bangkit Machine Learning Graduate",
                description:
                  "Selected to share my experiences and reflections in the official closing video for Bangkit 2024 Batch 2. Grateful for the opportunity to represent Universitas Muhammadiyah Sukabumi and the Informatics cohort at the end of this national program.",
                image: "/images/bangkit.png",
                badge: "Education",
                icon: "🎓",
              },
              {
                title: "Digistar Intern — Telkom Indonesia",
                description:
                  "Selected as a Data Scientist intern in Telkom Indonesia’s Digistar Class Intern 2025 program one of 253 mentees chosen from more than 9,000 applicants.",
                image: "/images/digistar.jpg",
                badge: "Internship",
                icon: "💻",
              },
              {
                title: "MC – Sidang Senat",
                description:
                  "Appointed as the official MC for the university’s graduation senate session, leading ceremonial protocols and delivering public addresses to academic leaders.",
                image: "/images/mcsenat.png",
                badge: "Public Speaking",
                icon: "🎤",
              },
            ].map((achievement, index) => (
              <Card
                key={index}
                className="bg-white/70 backdrop-blur-sm border border-purple-100/30 shadow-lg shadow-purple-200/10 hover:shadow-xl hover:shadow-purple-200/20 rounded-xl"
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-xl">
                    <Image
                      src={achievement.image || "/placeholder.svg"}
                      alt={achievement.title}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <Badge className="bg-purple-500 text-white absolute top-4 left-4 px-3 py-1 font-semibold">
                      {achievement.badge}
                    </Badge>
                    <div className="absolute top-4 right-4 text-3xl bg-white/80 backdrop-blur-sm rounded-full p-2">
                      {achievement.icon}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="text-xl font-bold text-gray-800 mb-3">{achievement.title}</CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">{achievement.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-24 px-4 sm:px-6 lg:px-8 bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center space-x-3 mb-5">
              <GraduationCap className="w-7 h-7 text-purple-600" />
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Certifications</h2>
              <span className="text-3xl">📜</span>
            </div>
            <p className="text-lg text-gray-600">Continuous learning through professional certifications</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "Machine Learning Specialization",
                issuer: "DeepLearning.AI",
                year: "2024",
                color: "bg-blue-100 text-blue-800",
                link: "https://coursera.org/share/5f2e6efd861db65d84ba6938bfb4b964"
              },
              {
                title: "Crash Course on Python",
                issuer: "Google",
                year: "2024",
                color: "bg-green-100 text-green-800",
                link: "https://coursera.org/share/4cf897f3c68c0c08b90503c484469a66"
              },
              {
                title: "Convolutional Neural Networks in TensorFlow",
                issuer: "Google",
                year: "2024",
                color: "bg-blue-100 text-blue-800",
                link: "https://coursera.org/share/17a614e87f76a9ac7edcdaf2218ee899"
              },
              {
                title: "DeepLearning.AI TensorFlow Developer",
                issuer: "DeepLearning.AI",
                year: "2024",
                color: "bg-blue-100 text-blue-800",
                link: "https://coursera.org/share/525685e2a45e9248b1caf6be6f028c60"
              },
              {
                title: "Device-based Models with TensorFlow Lite",
                issuer: "DeepLearning.AI",
                year: "2024",
                color: "bg-blue-100 text-blue-800",
                link: "https://coursera.org/share/ab0b12948b27fbeb535173ecbdbb8819"
              },
              {
                title: "Generative AI for Everyone",
                issuer: "DeepLearning.AI",
                year: "2024",
                color: "bg-blue-100 text-blue-800",
                link: "https://coursera.org/share/126d49b08ae873f3bf97a934f2845c3e"
              },
              {
                title: "SQL Intermediate",
                issuer: "HackerRank",
                year: "2023",
                color: "bg-orange-100 text-orange-800",
                link: "https://www.hackerrank.com/certificates/c4b9dfa34d7a"
              },
              {
                title: "Cloud Practitioner Essentials",
                issuer: "Dicoding",
                year: "2023",
                color: "bg-purple-100 text-purple-800",
                link: "https://www.dicoding.com/certificates/1RXY633Y1ZVM"
              },
              {
                title: "Linear Algebra for Machine Learning and Data Science",
                issuer: "DeepLearning.AI",
                year: "2024",
                color: "bg-purple-100 text-purple-800",
                link: "https://coursera.org/share/381a52a769e208feb290ed9557881776"
              },
            ].map((cert, index) => (
              <Card
                key={index}
                className="bg-white/80 backdrop-blur-sm border border-purple-100/40 rounded-xl p-5 shadow transition-all hover:shadow-xl hover:border-purple-300/80"
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <Badge className={`${cert.color} font-semibold px-2 py-1`}>{cert.year}</Badge>
                    <GraduationCap className="w-6 h-6 text-purple-600" />
                  </div>
                  {cert.link ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-gray-800 mb-2 leading-tight text-lg hover:text-purple-600 transition-colors underline"
                    >
                      {cert.title}
                    </a>
                  ) : (
                    <h3 className="font-bold text-gray-800 mb-3 leading-tight text-lg">{cert.title}</h3>
                  )}
                  <p className="text-purple-600 font-semibold">{cert.issuer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      < section id="contact" className="py-24 px-4 sm:px-6 lg:px-8" >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <MessageCircle className="w-8 h-8 text-purple-600" />
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-800">Let's Connect!</h2>
              <span className="text-4xl">💬</span>
            </div>
            <p className="text-xl text-gray-600">
              Ready to collaborate or just want to say hi? I'd love to hear from you!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <Card className="bg-white/70 backdrop-blur-sm border border-purple-100/30 shadow-lg shadow-purple-200/10 hover:shadow-xl hover:shadow-purple-200/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-pink-50/50 rounded-xl">
                    <Mail className="w-6 h-6 text-purple-400" />
                    <Link
                      href="mailto:hawarizmiummul11@gmail.com"
                      className="text-gray-600 hover:text-purple-600 transition-colors font-medium"
                    >
                      hawarizmiummul11@gmail.com
                    </Link>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-pink-50/50 rounded-xl">
                    <Phone className="w-6 h-6 text-purple-400" />
                    <Link
                      href="tel:+6285720919231"
                      className="text-gray-600 hover:text-purple-600 transition-colors font-medium"
                    >
                      +62 857-2091-9231
                    </Link>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-pink-50/50 rounded-xl">
                    <Linkedin className="w-6 h-6 text-purple-400" />
                    <Link
                      href="https://linkedin.com/in/hawarizmiummuladzkia"
                      className="text-gray-600 hover:text-purple-600 transition-colors font-medium"
                    >
                      LinkedIn Profile
                    </Link>
                  </div>
                  <div className="flex items-center space-x-4 p-4 bg-pink-50/50 rounded-xl">
                    <MapPin className="w-6 h-6 text-purple-400" />
                    <span className="text-gray-600 font-medium">Sukabumi, Indonesia</span>
                  </div>
                </div>
              </Card>

              <div className="flex space-x-4">
                <Button asChild className="flex-1 bg-green-600 hover:bg-green-700 text-white rounded-xl py-4">
                  <Link href="https://wa.me/6285720919231">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    WhatsApp
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="flex-1 border-2 border-pink-200 text-purple-600 hover:bg-pink-50 rounded-xl py-4"
                >
                  <Link href="mailto:hawarizmiummul11@gmail.com">
                    <Mail className="w-5 h-5 mr-2" />
                    Email
                  </Link>
                </Button>
              </div>
            </div>

            <Card className="bg-white/70 backdrop-blur-sm border border-purple-100/30 shadow-lg shadow-purple-200/10 hover:shadow-xl hover:shadow-purple-200/20 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h3>
              <form className="space-y-4">
                <div>
                  <Input
                    placeholder="Your Name"
                    className="rounded-xl border-pink-200 focus:border-purple-400 focus:ring-purple-400 bg-pink-50/30"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    className="rounded-xl border-pink-200 focus:border-purple-400 focus:ring-purple-400 bg-pink-50/30"
                  />
                </div>
                <div>
                  <Textarea
                    placeholder="Your Message"
                    rows={4}
                    className="rounded-xl border-pink-200 focus:border-purple-400 focus:ring-purple-400 bg-pink-50/30"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-300 to-pink-300 hover:from-purple-400 hover:to-pink-400 text-white rounded-xl py-4 font-semibold transition-all duration-300 hover:scale-105"
                >
                  Send Message ✨
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section >

      {/* Footer */}
      < footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white/60 backdrop-blur-sm border-t border-pink-100/50" >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-600 mb-4 md:mb-0 font-medium">
              © 2025 Hawarizmi Ummul Adzkia.
            </div>
            <div className="flex space-x-6">
              <Link
                href="https://linkedin.com/in/hawarizmiummuladzkia"
                className="text-gray-600 hover:text-purple-600 transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </Link>
              <Link href="https://github.com/hawadz" className="text-gray-600 hover:text-gray-900 transition-colors">
                <Github className="w-6 h-6" />
              </Link>
              <Link
                href="mailto:hawarizmiummul11@gmail.com"
                className="text-gray-600 hover:text-red-600 transition-colors"
              >
                <Mail className="w-6 h-6" />
              </Link>
              <Link href="https://wa.me/6285720919231" className="text-gray-600 hover:text-green-600 transition-colors">
                <MessageCircle className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </footer >
    </div >
  )
}
