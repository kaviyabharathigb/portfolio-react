import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="masthead" onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      <div className="frame flex items-center justify-between h-20">
        <a href="#" aria-label="Kaviya Bharathi home" className="brand" onClick={() => setOpen(false)}>KB<span>.</span></a>
        <nav id="navigation" className={open ? "links expanded" : "links"}>
          {["Projects", "About", "Experience", "Skills", "Education"].map(label =>
            <a key={label} href={"#" + label.toLowerCase()} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <a className="pill solid ml-auto md:ml-0" href="#contact" onClick={() => setOpen(false)}>Get in touch <ArrowUpRight size={16}/></a>
        <button className="md:hidden ml-4 p-2" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X/> : <Menu/>}
        </button>
      </div>
    </header>
  );
}
