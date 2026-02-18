import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail, ExternalLink, Database, BarChart2, TrendingUp, Cpu } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroScene } from "@/components/3d/HeroScene";
import { SectionHeading } from "@/components/ui/section-heading";
import { useContactForm } from "@/hooks/use-contact";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { insertMessageSchema } from "@shared/schema";

// --- Components for Sections ---

function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <HeroScene />
      
      <motion.div 
        style={{ y: y1, opacity }}
        className="z-10 container px-4 text-center"
      >
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-primary font-mono mb-4 tracking-[0.2em] uppercase text-sm md:text-base"
        >
          Portfolio Management Undergraduate
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-9xl font-display font-bold text-white mb-6 tracking-tight"
        >
          SHUBHAM
          <span className="text-primary animate-pulse">_</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-muted-foreground max-w-2xl mx-auto text-lg md:text-xl font-light mb-10 leading-relaxed"
        >
          Engineering robust financial strategies through data analysis and volatility-based modeling.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex justify-center gap-4"
        >
          <a 
            href="#projects" 
            className="group relative px-8 py-4 bg-transparent overflow-hidden border border-primary text-primary font-mono text-sm uppercase tracking-wider hover:text-black transition-colors"
          >
            <span className="absolute inset-0 w-0 bg-primary transition-all duration-300 ease-out group-hover:w-full"></span>
            <span className="relative z-10">View Work</span>
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 text-white font-mono text-sm uppercase tracking-wider hover:bg-white/10 transition-all"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>
      
      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 bg-black relative">
      <div className="container px-4 mx-auto">
        <SectionHeading title="About Me" subtitle="The Persona" />
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="glass-panel p-8 rounded-lg relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
              <Cpu className="w-16 h-16 text-primary" />
            </div>
            <p className="text-gray-300 leading-loose mb-6 font-light text-lg">
              I am a <strong className="text-white">Portfolio Management undergraduate</strong> with a deep passion for financial markets and quantitative analysis.
              My approach combines rigorous academic theory with practical application in volatility strategies.
            </p>
            <p className="text-gray-300 leading-loose font-light text-lg">
              Currently pursuing my <strong className="text-white">Bachelor of Financial Markets</strong> at K.P.B Hinduja College of Commerce, I specialize in building systematic trading models and analyzing market structures.
            </p>
            
            <div className="mt-8 flex gap-4">
              <div className="flex flex-col">
                <span className="text-primary font-display text-4xl font-bold">2027</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Graduation Year</span>
              </div>
              <div className="w-px bg-white/10 mx-4"></div>
              <div className="flex flex-col">
                <span className="text-primary font-display text-4xl font-bold">3+</span>
                <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Years Analysis</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Python", icon: <Database className="w-8 h-8 mb-4 text-primary" /> },
              { label: "Excel", icon: <BarChart2 className="w-8 h-8 mb-4 text-primary" /> },
              { label: "Power BI", icon: <TrendingUp className="w-8 h-8 mb-4 text-primary" /> },
              { label: "SQL", icon: <Cpu className="w-8 h-8 mb-4 text-primary" /> },
            ].map((skill, i) => (
              <motion.div 
                key={skill.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-zinc-900/50 border border-white/5 p-6 rounded-lg hover:border-primary/50 hover:bg-zinc-900 transition-all group"
              >
                {skill.icon}
                <h3 className="text-white font-mono text-sm tracking-wider group-hover:text-primary transition-colors">{skill.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const experiences = [
    {
      company: "ZestMoney",
      role: "Portfolio Manager",
      period: "2023 - Present",
      description: "Managing diverse investment portfolios and implementing risk mitigation strategies.",
      tech: ["Risk Management", "Portfolio Balancing", "Client Relations"]
    },
    {
      company: "Smart Grow Capital",
      role: "Financial Analyst Intern",
      period: "2022 - 2023",
      description: "Conducted equity research and developed financial models for emerging market sectors.",
      tech: ["Equity Research", "Financial Modeling", "Market Analysis"]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-black relative">
      {/* Decorative background line */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent hidden md:block"></div>
      
      <div className="container px-4 mx-auto relative z-10">
        <SectionHeading title="Experience" subtitle="Career Trajectory" align="center" />
        
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="flex-1 md:text-right">
                <div className={`glass-panel p-8 rounded-xl border-l-4 ${index % 2 === 0 ? "md:border-l-0 md:border-r-4" : ""} border-primary hover:border-white transition-colors`}>
                  <span className="text-primary font-mono text-xs uppercase tracking-widest mb-2 block">{exp.period}</span>
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-lg text-muted-foreground mb-4 font-display">{exp.company}</h4>
                  <p className="text-gray-400 mb-6 font-light">{exp.description}</p>
                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? "md:justify-end" : ""}`}>
                    {exp.tech.map(t => (
                      <span key={t} className="px-3 py-1 bg-white/5 text-xs text-primary/80 font-mono rounded-full border border-white/5">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:flex items-center justify-center w-12 relative">
                <div className="w-4 h-4 rounded-full bg-black border-2 border-primary z-10"></div>
              </div>
              <div className="flex-1"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "Financial Sector Research",
      description: "Comprehensive analysis of banking sector trends post-2023 regulatory changes. Utilized Python for data scraping and sentiment analysis.",
      tags: ["Python", "Pandas", "Sentiment Analysis"],
      link: "#"
    },
    {
      title: "Volatility Strategy Engine",
      description: "Automated trading system based on VIX index correlations. Backtested over 5 years of market data with Sharpe ratio > 1.5.",
      tags: ["Quantitative Finance", "Backtesting", "Python"],
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-zinc-950">
      <div className="container px-4 mx-auto">
        <SectionHeading title="Selected Works" subtitle="System Output" />
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="group relative bg-black border border-white/10 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <ExternalLink className="w-6 h-6 text-primary" />
              </div>
              
              <div className="h-48 bg-gradient-to-br from-zinc-900 to-black p-8 flex items-center justify-center border-b border-white/5 group-hover:bg-zinc-900/50 transition-colors">
                <BarChart2 className="w-20 h-20 text-white/10 group-hover:text-primary/20 transition-colors transform group-hover:scale-110 duration-500" />
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6 leading-relaxed text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono text-primary/70 px-2 py-1 bg-primary/5 border border-primary/10 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { mutate, isPending } = useContactForm();
  
  const form = useForm<z.infer<typeof insertMessageSchema>>({
    resolver: zodResolver(insertMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  function onSubmit(data: z.infer<typeof insertMessageSchema>) {
    mutate(data, {
      onSuccess: () => form.reset()
    });
  }

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="container px-4 mx-auto relative z-10">
        <SectionHeading title="Initiate Contact" subtitle="Secure Channel" align="center" />
        
        <div className="max-w-2xl mx-auto glass-panel p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl shadow-primary/5">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white font-mono uppercase text-xs tracking-wider">Identity</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="John Doe" 
                          {...field} 
                          className="bg-zinc-900/50 border-white/10 text-white focus:border-primary/50 focus:ring-primary/20 h-12" 
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white font-mono uppercase text-xs tracking-wider">Frequency (Email)</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="john@example.com" 
                          {...field} 
                          className="bg-zinc-900/50 border-white/10 text-white focus:border-primary/50 focus:ring-primary/20 h-12" 
                        />
                      </FormControl>
                      <FormMessage className="text-red-400 text-xs" />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white font-mono uppercase text-xs tracking-wider">Transmission</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Project details or inquiry..." 
                        {...field} 
                        className="bg-zinc-900/50 border-white/10 text-white focus:border-primary/50 focus:ring-primary/20 min-h-[150px]" 
                      />
                    </FormControl>
                    <FormMessage className="text-red-400 text-xs" />
                  </FormItem>
                )}
              />
              
              <button
                type="submit"
                disabled={isPending}
                className="w-full py-4 bg-primary text-black font-bold font-mono uppercase tracking-widest hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed clip-path-polygon"
              >
                {isPending ? "Transmitting..." : "Send Signal"}
              </button>
            </form>
          </Form>
        </div>
        
        <div className="mt-16 flex justify-center gap-8">
          {[
            { icon: <Github className="w-6 h-6" />, href: "https://github.com", label: "GitHub" },
            { icon: <Linkedin className="w-6 h-6" />, href: "https://linkedin.com", label: "LinkedIn" },
            { icon: <Mail className="w-6 h-6" />, href: "mailto:shubham@example.com", label: "Email" },
          ].map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-full bg-white/5 border border-white/10 text-white hover:text-primary hover:border-primary/50 hover:bg-white/10 transition-all duration-300"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
        
        <footer className="mt-24 text-center border-t border-white/5 pt-8">
          <p className="text-muted-foreground font-mono text-xs">
            © {new Date().getFullYear()} SHUBHAM. All systems operational.
          </p>
        </footer>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </div>
  );
}
