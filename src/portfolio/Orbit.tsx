import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function wallpaper() {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 800;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#071312";
  c.fillRect(0, 0, 1280, 800);
  for (let i = 0; i < 180; i++) {
    const t = i / 180;
    const grad = c.createLinearGradient(0, 0, 1280, 0);
    grad.addColorStop(0, "#3dfcd9");
    grad.addColorStop(0.3, "#006659");
    grad.addColorStop(0.56, "#17d5ba");
    grad.addColorStop(0.8, "#bffff4");
    grad.addColorStop(1, "#04b3a8");
    c.strokeStyle = grad;
    c.lineWidth = 2.5;
    c.globalAlpha = 0.16 + 0.84 * Math.pow(Math.cos(t * 6), 2);
    c.beginPath();
    c.moveTo(-20, 90 + 750 * t);
    c.bezierCurveTo(
      460,
      980 - 700 * t,
      760,
      1170 - 1440 * t,
      1300,
      210 - 450 * t,
    );
    c.stroke();
  }
  c.globalAlpha = 1;
  c.fillStyle = "#fff9eb";
  c.font = '900 190px "Playfair Display Variable", Georgia, serif';
  c.textBaseline = "middle";
  c.textAlign = "right";
  c.fillStyle = "#32e2cc";
  c.fillText("K", 635, 400);
  c.textAlign = "left";
  c.fillStyle = "#fff9eb";
  c.fillText("B", 645, 400);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function buildLaptop(scene: THREE.Scene) {
  const body = new THREE.Group();
  scene.add(body);
  function group(parent = body) {
    const layer = new THREE.Group();
    parent.add(layer);
    return layer;
  }
  const lid = group(),
    deck = group(),
    keys = group(),
    board = group(),
    base = group();
  const alloy = new THREE.MeshStandardMaterial({
    color: 0xb8b5b2,
    metalness: 0.38,
    roughness: 0.35,
  });
  const dark = new THREE.MeshStandardMaterial({
    color: 0x222224,
    roughness: 0.55,
  });
  const black = new THREE.MeshStandardMaterial({ color: 0x09090a });
  const teal = new THREE.MeshBasicMaterial({ color: 0x32e2cc });
  const light = new THREE.MeshBasicMaterial({ color: 0xe4dcd5 });
  const map = wallpaper();
  const display = new THREE.MeshBasicMaterial({ map });
  function box(
    parent: THREE.Group,
    mat: THREE.Material,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    r = 0.025,
  ) {
    const part = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat);
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }
  lid.position.z = -1.39;
  lid.rotation.x = -0.24;
  box(lid, alloy, 4.5, 2.91, 0.1, 0, 1.455, 0, 0.05);
  box(lid, black, 4.47, 2.88, 0.036, 0, 1.455, 0.049);
  box(lid, display, 4.28, 2.652, 0.012, 0, 1.48, 0.068, 0.004);
  box(lid, dark, 0.075, 0.048, 0.01, 0, 2.846, 0.07);
  box(deck, alloy, 4.5, 0.105, 2.97, 0, 0, 0, 0.052);
  box(deck, black, 3.93, 0.02, 1.55, 0, 0.054, -0.445);
  box(deck, dark, 1.62, 0.012, 0.94, 0, 0.054, 0.885);
  box(deck, alloy, 1.6, 0.015, 0.92, 0, 0.055, 0.885);
  box(deck, dark, 3.7, 0.09, 0.12, 0, 0.063, -1.38);
  const cap = new RoundedBoxGeometry(0.258, 0.055, 0.219, 2, 0.021);
  const keypad = new THREE.InstancedMesh(cap, dark, 84);
  const transform = new THREE.Object3D();
  let k = 0;
  for (let j = 0; j < 6; j++) {
    for (let i = 0; i < 14; i++) {
      const x = (i - 6.5) * 0.278,
        z = -1.065 + j * 0.248;
      if (j === 5 && i >= 4 && i <= 9) continue;
      if ((j === 0 && i === 0) || (j === 3 && i === 13)) {
        box(keys, teal, 0.257, 0.055, 0.219, x, 0.088, z);
        continue;
      }
      transform.position.set(x, 0.088, z);
      transform.updateMatrix();
      keypad.setMatrixAt(k++, transform.matrix);
    }
  }
  keypad.count = k;
  keys.add(keypad);
  box(keys, dark, 1.65, 0.055, 0.218, 0, 0.088, 0.175);
  box(base, alloy, 4.5, 0.087, 2.97, 0, -0.165, 0, 0.04);
  box(base, dark, 4.3, 0.028, 2.8, 0, -0.115, 0);
  box(board, black, 4.46, 0.061, 2.92, 0, -0.085, 0);
  for (const side of [-1, 1]) {
    box(board, dark, 1.96, 0.043, 1.06, side * 1.035, -0.045, 0.76);
    box(board, teal, 1.84, 0.012, 0.017, side * 1.035, -0.017, 0.32);
    for (let j = 0; j < 4; j++)
      box(
        board,
        light,
        0.032,
        0.012,
        0.19,
        side * (0.38 + 0.066 * j),
        -0.017,
        0.8,
      );
    const fan = new THREE.Mesh(
      new THREE.CylinderGeometry(0.49, 0.49, 0.04, 40),
      dark,
    );
    fan.position.set(side * 1.5, -0.035, -0.66);
    board.add(fan);
    const blades = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.31, 0.012, 0.038),
      alloy,
      24,
    );
    for (let i = 0; i < 24; i++) {
      const a = (i * Math.PI) / 12;
      transform.position.set(
        fan.position.x + 0.31 * Math.cos(a),
        -0.01,
        -0.66 + 0.31 * Math.sin(a),
      );
      transform.rotation.y = -a + 0.28;
      transform.updateMatrix();
      blades.setMatrixAt(i, transform.matrix);
    }
    board.add(blades);
    for (let i = 0; i < 4; i++)
      box(
        board,
        dark,
        0.15,
        0.06,
        0.43,
        side * (0.3 + 0.18 * i),
        -0.035,
        -0.18,
      );
  }
  box(board, teal, 1.53, 0.05, 0.13, 0, -0.015, -0.92);
  box(board, alloy, 0.65, 0.075, 0.61, 0, 0.01, -0.84);
  box(board, black, 0.52, 0.02, 0.48, 0, 0.054, -0.84);
  box(board, teal, 0.28, 0.01, 0.25, 0, 0.07, -0.84);
  scene.add(new THREE.HemisphereLight(0xfff8f0, 0x405756, 1.45));
  const key = new THREE.DirectionalLight(0xfff9ed, 2.4);
  key.position.set(-4, 7, 3);
  const rim = new THREE.DirectionalLight(0x15dbbf, 4);
  rim.position.set(6, 1, -4);
  scene.add(key, rim);
  const covers = deck.children.map((part) => {
    const mesh = part as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
    mesh.material = mesh.material.clone();
    mesh.material.transparent = true;
    return mesh.material;
  });
  return {
    body,
    lid,
    deck,
    keys,
    board,
    base,
    covers,
    dispose() {
      covers.forEach((m) => m.dispose());
      body.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose();
        if (o instanceof THREE.InstancedMesh) o.dispose();
      });
      [alloy, dark, black, teal, light, display, map].forEach((m) =>
        m.dispose(),
      );
    },
  };
}
export default function Orbit({ still }: { still: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current!;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
    });
    if (!context) return;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      context,
      alpha: true,
      antialias: true,
    });
    renderer.setClearColor(0, 0);
    el.append(canvas);
    const mobile = matchMedia("(max-width: 760px)").matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.15 : 1.65));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 50);
    const laptop = buildLaptop(scene);
    const { body, lid, keys, board, base, deck } = laptop;
    const intro = el.closest("section")!;
    let assemblyDistance = 1;
    let x = 0,
      y = 0,
      time = 0,
      frame = 0,
      visible = false,
      last = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX / innerWidth - 0.5;
      y = e.clientY / innerHeight - 0.5;
    };
    function draw(now: number) {
      if (!still) time += Math.min(50, now - last) * 0.001;
      last = now;
      const t = still
        ? 1
        : THREE.MathUtils.clamp(window.scrollY / assemblyDistance, 0, 1);
      const p = still ? 0 : (1 - t) * (1 - t * t);
      body.rotation.x += (0.36 + 0.09 * p + y * 0.26 - body.rotation.x) * 0.08;
      body.rotation.y +=
        (0.5 -
          0.28 * p +
          x * 0.48 +
          0.05 * Math.sin(time * 0.65) -
          body.rotation.y) *
        0.08;
      body.rotation.z = -0.105 + 0.065 * p;
      body.position.set(
        0.12,
        -1.18 + 0.065 * Math.sin(time * 1.2) + 0.48 * p,
        0,
      );
      lid.position.y = 0.062 + 0.48 * p;
      lid.rotation.x = -0.24 - 0.12 * p;
      keys.position.y = 0.37 * p;
      deck.position.y = -0.08 * p;
      laptop.covers.forEach((m) => {
        m.opacity = 1 - 0.83 * p;
      });
      body.scale.setScalar(1 - 0.21 * p);
      board.position.y = -1.01 * p;
      base.position.y = -1.73 * p;
      renderer.render(scene, camera);
      el.style.background = "none";
      if (visible && !still) frame = requestAnimationFrame(draw);
    }
    body.rotation.set(0.36, 0.5, -0.105);
    const resize = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = el;
      if (!w || !h) return;
      assemblyDistance = Math.max(
        intro.offsetHeight -
          el.closest<HTMLElement>(".hero-stage")!.offsetHeight,
        innerHeight * 0.32,
      );
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z =
        (w < 500 && mobile ? 8.45 : 9.85) / Math.min(1, w / h);
      camera.updateProjectionMatrix();
      cancelAnimationFrame(frame);
      draw(performance.now());
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) draw(performance.now());
    });
    resize.observe(el);
    resize.observe(intro);
    observer.observe(el);
    if (!still && !mobile) window.addEventListener("pointermove", move);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      laptop.dispose();
      renderer.dispose();
      canvas.remove();
    };
  }, [still]);
  return <div ref={host} className="orbit" />;
}
