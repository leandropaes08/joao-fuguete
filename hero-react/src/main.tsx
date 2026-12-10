import { createRoot } from "react-dom/client";
import { JoaoHero } from "@/components/ui/joao-hero";
import AnimatedWaveFooter from "@/components/ui/animated-wave-footer";
import "./index.css";

const root = document.getElementById("hero");
if (root) createRoot(root).render(<JoaoHero />);

const footer = document.getElementById("footer");
if (footer) createRoot(footer).render(<AnimatedWaveFooter />);
