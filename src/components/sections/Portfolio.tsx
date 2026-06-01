import { useState, memo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import w1 from "@/assets/work-1.jpg";
import w2 from "@/assets/work-2.jpg";
import w3 from "@/assets/work-3.jpg";
import w4 from "@/assets/work-4.jpg";
import w5 from "@/assets/work-5.jpg";
import w6 from "@/assets/work-6.jpg";
import w7 from "@/assets/work-7.jpg";
import w8 from "@/assets/work-8.jpg";
import w9 from "@/assets/work-9.jpg";
import w11 from "@/assets/work-11.jpg";
import w12 from "@/assets/work-12.jpg";
import w13 from "@/assets/work-13.jpg";
import w14 from "@/assets/work-14.jpg";
import w15 from "@/assets/work-15.jpg";
import w16 from "@/assets/work-16.jpg";
import w17 from "@/assets/work-17.jpg";
import brasta from "@/assets/brasta.jpg";
import likeAaniSubscribe from "@/assets/like-aani-subscribe.jpg";
import binLagunaatiGaach from "@/assets/bin-lagunaati-gaach.jpg";
import ashki from "@/assets/ashki.jpg";
import vinayakPandit from "@/assets/vinayak-pandit.jpg";
import saapla from "@/assets/saapla.jpg";
import swopna5 from "@/assets/swopna-5.jpg";
import jaiBhimJaiSavitri from "@/assets/jai-bhim-jai-savitri.jpg";
import jyoti from "@/assets/jyoti.jpg";
type Cat = "All" | "Feature Films" | "Short Films" | "Podcasts" | "Music" | "Corporate";

interface Project {
  title: string;
  category: Exclude<Cat, "All">;
  img: string;
  span: string;
  desc: string;
}

const imageMap: Record<string, string> = {
  "Institutional Building": "/images/corporate-building-1.jpg",
  "Heritage Landmark": "/images/corporate-building-2.jpg",
  "FinoLex Pipes": "/images/corporate-finolex.jpg",
  "Music Album": "/images/music-album-1.jpg",
  "Weekend": "/images/shortfilm-weekend.jpg",
  "Dilemma": "/images/shortfilm-dilemma.jpg",
  "Snovel +91": "/images/podcast-snovel.jpg",
  "Vashat": "/images/shortfilm-vashat.jpg",
  "Swopna": "/images/music-swopna.jpg",
  "Braatanage": "/images/shortfilm-braatanage.jpg",
  "Farzand": "/images/ff-farzand.jpg",
  "Jawani Fiqband": "/images/ff-jawani.jpg",
  "Sri Kashinath Bankar": "/images/ff-kashinath.jpg",
  "Suraksha Ek Kodi": "/images/ff-suraksha.jpg",
  "Lolbagichi Rani": "/images/ff-lolbagichi.jpg",
  "Rajkumar": "/images/ff-rajkumar.jpg",
  "Raan": "/images/ff-raan.jpg",
};

const rawProjects: Omit<Project, "img" | "span">[] = [
  // Feature Films
  { title: "Farzand", category: "Feature Films", desc: "Complete audio post-production and music production for this acclaimed historical epic." },
  { title: "Jawani Fiqband", category: "Feature Films", desc: "Full dubbing and audio post-production for this romantic Marathi drama." },
  { title: "Sri Kashinath Bankar", category: "Feature Films", desc: "Complete audio post-production for this family drama feature film." },
  { title: "Suraksha Ek Kodi", category: "Feature Films", desc: "Audio engineering and mixing for this intense thriller production." },
  { title: "Lolbagichi Rani", category: "Feature Films", desc: "Full production support and audio post-production for this Marathi comedy." },
  { title: "Rajkumar", category: "Feature Films", desc: "Music production and dubbing for this acclaimed historical epic feature." },
  { title: "Raan", category: "Feature Films", desc: "Complete audio post-production and sound design for this psychological thriller." },
  
  // Corporate Films
  { title: "Institutional Building", category: "Corporate", desc: "Architectural documentary capturing the grandeur and design of an institutional landmark." },
  { title: "Heritage Landmark", category: "Corporate", desc: "Corporate showcase of historic architectural excellence and cultural significance." },
  { title: "FinoLex Pipes", category: "Corporate", desc: "Product documentation showcasing premium piping solutions and manufacturing excellence." },
  
  // Music
  { title: "Music Album", category: "Music", desc: "Music production and album documentation capturing creative collaboration and artistry." },
  { title: "Swopna", category: "Music", desc: "Musical journey and sound production capturing artistic expression and creativity." },
  
  // Short Films
  { title: "Weekend", category: "Short Films", desc: "Award-winning short film exploring human relationships and emotional connections." },
  { title: "Dilemma", category: "Short Films", desc: "Horror short film with official selections from multiple international film festivals." },
  { title: "Vashat", category: "Short Films", desc: "Award-winning atmospheric short film with compelling visual storytelling." },
  { title: "Braatanage", category: "Short Films", desc: "Short film production capturing compelling narratives and cinematic excellence." },
  
  // Podcasts
  { title: "Snovel +91", category: "Podcasts", desc: "Global podcast series connecting diverse voices and perspectives across continents." },
];

const projects: Project[] = rawProjects.map((p) => ({
  ...p,
  img: imageMap[p.title] || "",
  span: "",
}));

const filters: Cat[] = ["Feature Films", "Short Films", "Podcasts", "Music", "Corporate"];

const Portfolio = memo(() => {
  const [active, setActive] = useState<Cat>("Feature Films");
  const [open, setOpen] = useState<Project | null>(null);

  const visible = projects.filter((p) => p.category === active);
  const handleOpen = useCallback((p: Project) => setOpen(p), []);
  const handleClose = useCallback(() => setOpen(null), []);

  return (
    <section id="work" className="relative py-20 md:py-32 bg-black">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black via-black to-background pointer-events-none" />
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-[0.4em] text-primary mb-8 font-medium">
              ▸ Selected Work
            </p>
            <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight leading-none">
              THE <span className="text-primary">REEL.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-wrap gap-2"
          >
            {filters.map((f, i) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.25em] border transition-all ${active === f
                  ? "bg-primary text-black border-primary"
                  : "border-white/20 text-white hover:border-primary hover:text-primary"
                  }`}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.button
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.15) }}
                onClick={() => handleOpen(p)}
                className={`group relative overflow-hidden text-left w-full ${p.span}`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 border border-transparent group-hover:border-primary transition-colors" />
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary/0 border border-foreground/20 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-primary group-hover:border-primary transition-all">
                  <Play size={14} className="text-primary-foreground ml-0.5" />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-card border border-border rounded-sm overflow-hidden"
            >
              <button
                onClick={handleClose}
                className="absolute -top-12 right-0 text-muted-foreground hover:text-primary transition-colors"
                aria-label="Close project details"
              >
                <X />
              </button>
              <div className="aspect-video relative bg-background-elevated overflow-hidden">
                <img src={open.img} alt={open.title} className="absolute inset-0 w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                    <Play size={28} className="text-primary-foreground ml-1" />
                  </div>
                </div>
              </div>
              <div className="p-8">
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary">{open.category}</span>
                <h3 className="font-display text-3xl uppercase tracking-wide mt-2 mb-4">{open.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{open.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

Portfolio.displayName = "Portfolio";
export default Portfolio;
