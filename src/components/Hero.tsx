import { ArrowDown, Download } from "lucide-react";

import Sculpture from "./Sculpture";
export default function Hero() {
  return (
    <section className="intro frame">
      <div>
        <p className="eyebrow">Full stack developer &nbsp; / &nbsp; Applied AI</p>
        <h1><b>Kaviya</b><b>Bharathi<span>.</span></b></h1>
        <p className="summary">I build web applications and AI tools with Python, Django and React. Over the past five years, I've worked on everything from online marketplaces to incident investigation.</p>
        <div className="flex flex-wrap gap-3">
          <a className="pill solid" href="#projects">View work <ArrowDown size={17}/></a>
          <a className="pill" href="/resume/Kaviya_Bharathi_Balaji_B.pdf" download>Résumé <Download size={17}/></a>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
