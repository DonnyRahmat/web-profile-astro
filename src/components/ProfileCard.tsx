import { useState, useEffect } from 'react';
import { 
  Mail, 
  Code2, 
  Briefcase, 
  User, 
  ChevronRight,
  Download,
  Terminal,
  Cpu,
  Globe,
  Server,
  Cloud,
  Code,
  Brush,
  Layers,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  Drawer,
  DrawerContent,
  DrawerTrigger,
  DrawerClose,
} from '@/components/ui/drawer';
import { Carousel } from '@/components/ui/carousel';

const Github = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: any) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function ProfileCard() {
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { id: 'about', name: 'About', icon: User },
    { id: 'projects', name: 'Projects', icon: Briefcase },
    { id: 'skills', name: 'Skills & Tech', icon: Code2 },
    { id: 'blog', name: 'Blog', icon: BookOpen },
  ];

  const stats = [
    { label: 'Years Experience', value: '3+' },
    { label: 'Production Apps', value: '5+' },
    { label: 'Enterprises', value: '5+' }
  ];

  const projects = [
    {
      title: "IDX Pipeline Automation",
      company: "Indonesia Stock Exchange",
      year: "2024",
      duration: "6 Months",
      category: "DevOps / CI-CD",
      description: "Automated production deployment pipelines for Indonesia Stock Exchange core subsystems using ArgoCD, Jenkins, and Kubernetes orchestration.",
      tags: ["Kubernetes", "ArgoCD", "Jenkins", "Prometheus"],
      images: [
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590204/ss_project/idx_dev_server/Untitled2_oq0qur.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590202/ss_project/idx_dev_server/Untitled3_uywrin.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590215/ss_project/idx_dev_server/Untitled4_odmbfr.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590201/ss_project/idx_dev_server/Untitled5_mhrd3x.png"
      ]
    },
    {
      title: "XBRL feature for IDX",
      company: "Indonesia Stock Exchange",
      year: "2023",
      duration: "8 Months",
      category: "Backend Development",
      description: "Reengineered a legacy Java monolith into a modern Golang microservices system, integrating external IDX APIs for efficient XBRL data processing. Developed a responsive frontend using React and TypeScript, significantly improving system scalability and performance.",
      tags: ["Postgres", "Golang", "Keycloak", "React TypeScript", "Radix UI", "TanStack"],
      images: [
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590133/ss_project/xbrl/1-_List_nz8igx.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590131/ss_project/xbrl/2_-_Informasi_Emiten_mqusfq.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590146/ss_project/xbrl/3_-_Detail_Tindak_Lanjut_qmlppb.png",
      ]
    },    
    {
      title: "HRIS Vesperia (CSA)",
      company: "Corporate Services Agency",
      year: "2022",
      duration: "1 Year",
      category: "Backend Development",
      description: "Developed an enterprise Human Resource Information System to centralize employee records, assets, and vendor data. Automated core HR workflows, streamlining attendance tracking, payroll processing, and administrative operations. ",
      tags: ["Laravel PHP", "PostgreSQL", "Apache", "React TypeScript", "Radix UI", "TanStack", "Leaflet", "Docker"],
      images: [
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590068/ss_project/csa/Screenshot_15_yykxam.png",
        // "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590066/ss_project/csa/Screenshot_14_bgg55z.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590064/ss_project/csa/Screenshot_13_k6te41.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590063/ss_project/csa/Screenshot_12_p60dww.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590061/ss_project/csa/Screenshot_11_x9liqs.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590060/ss_project/csa/Screenshot_10_kdvd9x.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590059/ss_project/csa/Screenshot_9_f3exzm.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590057/ss_project/csa/Screenshot_8_hj81np.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590056/ss_project/csa/Screenshot_7_tshbfb.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590055/ss_project/csa/Screenshot_6_l2dlhq.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590053/ss_project/csa/Screenshot_5_tn0dwf.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590052/ss_project/csa/Screenshot_4_ucg2w8.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590051/ss_project/csa/Screenshot_3_tpgg8x.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590049/ss_project/csa/Screenshot_2_r2uneh.png",
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590048/ss_project/csa/Screenshot_1_leafje.png"
      ]
    },    
    {
      title: "KITB CRM Development & Infrastructure",
      company: "Kawasan Industri Terpadu Batang",
      year: "2021",
      duration: "6 Months",
      category: "Backend Development",
      description: "Developed the CRM system for Kawasan Industri Terpadu Batang, including both backend development and cloud infrastructure setup using Docker and Nginx.",
      tags: ["Docker", "Nginx", "Linux Server", "Portainer"],
      images: [
        "https://res.cloudinary.com/dbcqrmdpc/image/upload/f_auto,q_auto/v1780590020/ss_project/kitb/1_jxqfnc.png",
      ]
    },
    {
      title: "Resolve Collaboration",
      company: "Freelance",
      year: "2020",
      duration: "4 Months",
      category: "Freelance Backend Development",
      description: "Developed a customer broadcasting portal using CakePHP, Mustache, and MySQL for managing OBS and YouTube streams. Built an internal AWS transcoder management tool via PHP and AWS SDK, and successfully audited and corrected legacy database calculation errors to restore financial and data accuracy.",
      tags: ["MySQL", "CakePHP", "AWS", "AWS SDK", "Mustache", "JavaScript", "CSS"],
      images: [
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1629654297299-c8506221ca97?q=80&w=500&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500&auto=format&fit=crop",
      ]
    }
  ];

  const skills = [
    { name: "Backend Development (PHP, Golang)", icon: Code, years: "5+ Years" },
    { name: "Frontend Development (HTML, CSS, React, TypeScript)", icon: Brush, years: "5+ Years" },
    { name: "Containerization & Orchestration (K8s, Docker)", icon: Server, years: "3+ Years" },
    { name: "CI/CD & GitOps Automation (ArgoCD, Jenkins)", icon: Layers, years: "1+ Years" },
    { name: "Cloud Infrastructure Management", icon: Cloud, years: "2+ Years" },
    { name: "System Administration & Linux Architecture", icon: Cpu, years: "3+ Years" },
    { name: "Automation Scripting (Python, Go, Bash)", icon: Terminal, years: "1+ Years" },
    { name: "Monitoring & Observability Stack", icon: Globe, years: "1+ Years" }
  ];

  return (
    <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-12 pb-12 space-y-24">
      {/* HEADER NAVIGATION */}
      <nav className={cn(
        "sticky top-4 z-50 flex items-center justify-between p-4 rounded-2xl border border-slate-800/80 backdrop-blur-md transition-all duration-300",
        scrolled ? "bg-slate-950/80 shadow-2xl shadow-blue-500/5 border-blue-500/20" : "bg-slate-900/40"
      )}>
        <div className="flex items-center gap-3">
          <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm font-mono tracking-wider font-semibold text-slate-200">MDRK // OPS</span>
        </div>
        
        <div className="flex gap-1 bg-slate-950/60 p-1 rounded-xl border border-slate-800/40">
          {navigation.map(item => (
            <button
            key={item.id}
            onClick={() => {
              if (item.id === 'blog') {
                window.location.href = '/blog';
              } else {
                setActiveSection(item.id);
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }
            }}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
              activeSection === item.id 
                ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/20" 
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
            )}
            >
              <item.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{item.name}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4">
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-mono">
              <Terminal className="w-3 h-3" /> Ready for Deployment
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">M. Donny Rahmat K</span>
            </h1>
            <p className="text-xl font-medium text-slate-300">
              Cloud Engineer & DevOps Specialist
            </p>
            <p className="text-slate-400 text-base max-w-2xl leading-relaxed">
              I architect, secure, and automate mission-critical infrastructure deployments. Specializing in high-availability container clustering, end-to-end continuous orchestration, and system optimization layers.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a 
              href="mailto:rahmatdonny70@gmail.com"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-950 font-semibold hover:bg-slate-200 transition-colors shadow-lg shadow-white/5"
            >
              <Mail className="w-4 h-4" /> Contact Me
            </a>
            <a 
              href="/cv.pdf" 
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-800 bg-slate-900/50 text-slate-200 font-semibold hover:border-slate-700 hover:bg-slate-800/50 transition-all"
            >
              <Download className="w-4 h-4" /> Download CV
            </a>
          </div>

          <div className="flex gap-4 pt-2">
            <a href="https://github.com/DonnyRahmat" className="p-3 rounded-xl border border-slate-800 bg-slate-900/30 text-slate-400 hover:text-white hover:border-slate-700 transition-all">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/m-donny-rahmat-kurniawan/" className="p-3 rounded-xl border border-slate-800 bg-slate-900/30 text-slate-400 hover:text-white hover:border-slate-700 transition-all">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative group w-72 h-72 sm:w-96 sm:h-96">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-3xl opacity-20 blur-2xl group-hover:opacity-30 transition-opacity duration-700" />
            <div className="absolute inset-0 border border-slate-800 rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500 bg-slate-900/20" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-900">
              <img 
                src="/photo-profile.webp" 
                alt="M. Donny Rahmat K" 
                fetchPriority="high"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS INFRASTRUCTURE */}
      <section className="grid grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
        {stats.map(stat => (
          <div key={stat.label} className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/30 backdrop-blur-sm space-y-1">
            <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 font-mono">
              {stat.value}
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-400 tracking-wide">
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* PROJECTS PIPELINE */}
      <section id="projects" className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Production Projects</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">Proven operational case-studies architectural diagrams deployed in real-time server node environments.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(project => (
            <Drawer key={project.title}>
              <DrawerTrigger asChild>
                <button className="group flex flex-col h-full rounded-3xl border border-slate-800/80 bg-slate-900/20 overflow-hidden hover:border-slate-700 transition-all duration-300 shadow-xl text-left">
                  <div className="relative h-15 overflow-hidden bg-slate-950 w-full">
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-md bg-slate-950/80 border border-slate-800 text-xs font-medium text-slate-300 font-mono">
                      {project.category}
                    </div>
                  </div>
                  
                  <div className="p-6 flex flex-col flex-grow space-y-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono font-medium text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </DrawerTrigger>
              <DrawerContent className="p-6 bg-slate-950 border-t border-slate-800">
                <div className="max-w-3xl mx-auto w-full space-y-6">
                  <Carousel images={project.images} className='pt-5'/>
                  <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-white">{project.title}</h2>
                    <p className="text-slate-400 font-medium">{project.company} • {project.year} • {project.duration}</p>
                  </div>
                  <p className="text-slate-300 leading-relaxed">{project.description}</p>
                  <DrawerClose className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-500 transition-colors">
                    Close
                  </DrawerClose>
                </div>
              </DrawerContent>
            </Drawer>
          ))}
        </div>
      </section>

      {/* SKILLS & TECHNOLOGY MATRIX */}
      <section id="skills" className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Core Technology Stack</h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">Operational mastery over development pipelines, infrastructure systems, and clustering environments.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-2 bg-slate-900/20 rounded-3xl border border-slate-800/80 p-6 sm:p-8 space-y-6">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-blue-500" /> Operational Principles
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Immutable Architecture", desc: "Configuration management via structural IaC patterns minimizing node drift deployment anomalies." },
                { title: "High-Availability Layouts", desc: "Design schemes targeted towards absolute resilience layers, redundant active load distributions." },
                { title: "Automated Continuous Delivery", desc: "Declarative GitOps application delivery patterns keeping environment statuses highly synchronized." },
                { title: "Observability Diagnostics", desc: "Constructing distributed log streaming dashboards metric scraping instances tracking system health profiles." }
              ].map(principle => (
                <div key={principle.title} className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/60 space-y-2 hover:border-slate-700/60 transition-colors">
                  <h5 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                    <ChevronRight className="w-4 h-4 text-emerald-500" /> {principle.title}
                  </h5>
                  <p className="text-xs text-slate-400 leading-relaxed pl-6">{principle.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-2 bg-slate-900/20 p-6 sm:p-8 rounded-3xl border border-slate-800/80 space-y-8 h-fit">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-emerald-500" /> Skills & Experience
            </h4>
            <div className="space-y-4">
              {skills.map(skill => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-slate-300 group-hover:text-blue-400 transition-colors">
                      <skill.icon className="w-4 h-4 text-slate-400 group-hover:text-blue-400" />
                      {skill.name}
                    </div>
                    <span className="text-xs text-slate-500 font-mono">{skill.years}</span>
                  </div>
                  <div className="w-full bg-slate-800/40 h-1.5 rounded-full overflow-hidden border border-slate-800/20">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full group-hover:opacity-80 transition-opacity" 
                      style={{ width: skill.years.includes('5') ? '75%' : skill.years.includes('3') ? '50%' : skill.years.includes('2') ? '30%' : '10%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
