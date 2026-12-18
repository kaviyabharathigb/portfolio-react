import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const curve = Array.from({ length: 300 }, (_, i) => {
  const t = i * Math.PI / 150;
  return [Math.sin(t) + 2*Math.sin(2*t), Math.cos(t) - 2*Math.cos(2*t), -Math.sin(3*t)];
});

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const pose = useRef({ yaw:0, pitch:0, time:0 });

  useEffect(() => {
    const surface = canvas.current!;
    const ctx = surface.getContext("2d")!;
    const state = pose.current;
    let frame = 0;
    let last = performance.now();
    let drag: PointerEvent | null = null;

    function draw(now: number) {
      const dt = Math.min(50, now-last)/1000;
      last = now;
      if (!paused && !drag) state.time += dt;
      const a = state.yaw + state.time * .32;
      const b = state.pitch + .42*Math.sin(state.time*.6);
      const ca=Math.cos(a), sa=Math.sin(a), cb=Math.cos(b), sb=Math.sin(b);
      const points = curve.map(([x,y,z]) => {
        const depth = z*ca - x*sa;
        return [x*ca+z*sa, y*cb-depth*sb, depth*cb+y*sb];
      });
      const rings = points.map(([x,y,z],i) => {
        const [u,v,w] = points[(i+1)%points.length];
        return {x,y,z, angle:Math.atan2(v-y,u-x), ratio:Math.abs(w-z)/Math.hypot(u-x,v-y,w-z)};
      }).sort((p,q)=>p.z-q.z);
      ctx.setTransform(1,0,0,1,0,0);
      ctx.clearRect(0,0,1080,1080);
      ctx.setTransform(134,0,0,134,540,540);
      ctx.lineWidth=.024;
      for (const r of rings) {
        ctx.beginPath();
        ctx.ellipse(r.x,r.y,.92*r.ratio,.92,r.angle,0,2*Math.PI);
        ctx.fillStyle = "hsl(230 100% " + (89+3*r.z) + "%)";
        ctx.strokeStyle = "hsl(" + (235-6*r.z) + " 85% " + (46+4*r.z) + "%)";
        ctx.fill();
        ctx.stroke();
      }
      if (!paused) frame=requestAnimationFrame(draw);
    }
    function start(e:PointerEvent) {
      surface.setPointerCapture(e.pointerId);
      drag=e;
    }
    function move(e:PointerEvent) {
      if (!drag || drag.pointerId!==e.pointerId) return;
      state.yaw+=(e.clientX-drag.clientX)*.012;
      state.pitch-=(e.clientY-drag.clientY)*.012;
      drag=e;
      if (paused) draw(performance.now());
    }
    function stop() { drag=null; }
    const observer=new IntersectionObserver(([entry])=>{
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) draw(performance.now());
    });
    observer.observe(surface);
    surface.addEventListener("pointerdown",start);
    surface.addEventListener("pointermove",move);
    surface.addEventListener("lostpointercapture",stop);
    return ()=>{
      observer.disconnect();
      cancelAnimationFrame(frame);
      surface.removeEventListener("pointerdown",start);
      surface.removeEventListener("pointermove",move);
      surface.removeEventListener("lostpointercapture",stop);
    };
  },[paused]);

  return <figure className="drawing">
    <canvas width="1080" height="1080" ref={canvas} aria-label="A blue wireframe trefoil knot"/>
    <figcaption className="flex items-center justify-between">
      <span>Fig. 01 / Drag to rotate</span>
      <button className="p-3 border rounded-full" aria-label={paused?"Play rotation":"Pause rotation"} onClick={()=>setPaused(!paused)}>
        {paused?<Play size={15}/>:<Pause size={15}/>}
      </button>
    </figcaption>
  </figure>;
}
