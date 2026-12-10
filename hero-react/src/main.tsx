import { createRoot } from "react-dom/client";
import { JoaoHero } from "@/components/ui/joao-hero";
import "./index.css";

const root = document.getElementById("hero");
if (root) createRoot(root).render(<JoaoHero />);
