import { useEffect, useRef } from "react";
import * as THREE from "three";
import { focus, heroDistance, scrollProgress, type LayerId } from "./scrollState";
import { themeValue } from "./theme";

/**
 * The exploded stack: one product drawn as four named plates, top to bottom the
 * interface, API, database and model. Closed behind the intro and at the end of
 * the loop; open while reading, with the plates used by whatever is on screen
 * lit up. Everything is built from primitives.
 */

const SIGNAL = 0xff5a1f;
const SIGNAL_SIDE = 0xcc4310;
const PALETTE = {
  light: { line: 0x12151c, face: 0xffffff, side: 0xd3d8e0 },
  dark: { line: 0xc3ccda, face: 0x263041, side: 0x141a25 },
};

const ORDER: LayerId[] = ["interface", "api", "database", "ai"];
const SIZE = 4;
const THICK = 0.16;
const DIAGONAL = SIZE * Math.SQRT2;
const LABELS = { interface: "Interface", api: "API", database: "Database", ai: "AI model" };
const HEIGHT_NEEDED = 9.6;

type Layer = {
  group: THREE.Group;
  top: THREE.MeshBasicMaterial;
  side: THREE.MeshBasicMaterial;
  lit: number;
};

function buildScene() {
  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(x: T) => (disposables.push(x), x);

  const line = keep(new THREE.LineBasicMaterial());
  const flat = () =>
    keep(
      new THREE.MeshBasicMaterial({
        // Nudge faces back so the edges drawn on them never flicker.
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      })
    );

  const solid = (
    parent: THREE.Object3D,
    geometry: THREE.BufferGeometry,
    material: THREE.Material | THREE.Material[],
    x = 0,
    y = 0,
    z = 0
  ) => {
    const mesh = new THREE.Mesh(keep(geometry), material);
    mesh.position.set(x, y, z);
    mesh.add(new THREE.LineSegments(keep(new THREE.EdgesGeometry(geometry, 30)), line));
    parent.add(mesh);
    return mesh;
  };

  const face = flat();
  const shade = flat();
  const ink = flat();
  // Box face order: +x, -x, +y, -y, +z, -z
  const boxMats = [shade, shade, face, shade, shade, shade];
  const block = (g: THREE.Group, w: number, h: number, d: number, x: number, z: number) =>
    solid(g, new THREE.BoxGeometry(w, h, d), boxMats, x, THICK / 2 + h / 2, z);

  const details: Record<LayerId, (g: THREE.Group) => void> = {
    interface: (g) => {
      block(g, 3.4, 0.14, 0.45, 0, -1.45);
      block(g, 0.7, 0.14, 2.5, -1.35, 0.35);
      block(g, 1.1, 0.14, 1.2, -0.2, -0.3);
      block(g, 1.1, 0.14, 1.2, 1.15, -0.3);
      block(g, 2.45, 0.14, 0.8, 0.48, 1.15);
    },
    api: (g) => {
      const nodes = [
        [-1.4, -1.1],
        [-1.4, 1.2],
        [0, 0],
        [1.4, -1.2],
        [1.3, 1.1],
      ];
      nodes.forEach(([x, z]) => {
        solid(g, new THREE.CylinderGeometry(0.26, 0.26, 0.22, 24), [shade, face, face], x, THICK / 2 + 0.11, z);
        if (x === 0 && z === 0) return;
        const wire = new THREE.Mesh(keep(new THREE.BoxGeometry(Math.hypot(x, z), 0.04, 0.05)), ink);
        wire.position.set(x / 2, THICK / 2 + 0.03, z / 2);
        wire.rotation.y = -Math.atan2(z, x);
        g.add(wire);
      });
    },
    database: (g) => {
      [-1.15, 0, 1.15].forEach((x) =>
        [-1.15, 1.15].forEach((z) =>
          [0, 1, 2].forEach((i) =>
            solid(g, new THREE.CylinderGeometry(0.44, 0.44, 0.14, 28), [shade, face, face], x, THICK / 2 + 0.09 + i * 0.17, z)
          )
        )
      );
    },
    ai: (g) => {
      const at = (i: number) => -1.5 + i * 0.75;
      const dot = keep(new THREE.SphereGeometry(0.09, 12, 10));
      const points: number[] = [];
      const y = THICK / 2 + 0.2;
      for (let i = 0; i < 5; i++) {
        for (let j = 0; j < 5; j++) {
          const node = new THREE.Mesh(dot, ink);
          node.position.set(at(i), y, at(j));
          g.add(node);
          if (i < 4) points.push(at(i), y, at(j), at(i + 1), y, at((j + i) % 5));
        }
      }
      const web = keep(new THREE.BufferGeometry());
      web.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
      g.add(new THREE.LineSegments(web, line));
    },
  };

  const scene = new THREE.Scene();
  const stack = new THREE.Group();
  scene.add(stack);

  const layers: Layer[] = ORDER.map((id) => {
    const group = new THREE.Group();
    const top = flat();
    const side = flat();
    solid(group, new THREE.BoxGeometry(SIZE, THICK, SIZE), [side, side, top, side, side, side]);
    details[id](group);
    stack.add(group);
    return { group, top, side, lit: 0 };
  });

  // Data running between the layers.
  const posts = [
    [-1.75, -1.75],
    [1.75, -1.75],
    [1.75, 1.75],
    [-1.75, 1.75],
  ];
  const postGeometry = keep(new THREE.BoxGeometry(0.025, 1, 0.025));
  const pulseGeometry = keep(new THREE.BoxGeometry(0.16, 0.16, 0.16));
  const signal = flat();
  signal.color.set(SIGNAL);
  const flows = posts.map(([x, z], i) => {
    const post = new THREE.Mesh(postGeometry, ink);
    post.position.set(x, 0, z);
    const pulse = new THREE.Mesh(pulseGeometry, signal);
    pulse.position.set(x, 0, z);
    stack.add(post, pulse);
    return { post, pulse, offset: i / posts.length };
  });

  return {
    scene,
    stack,
    layers,
    flows,
    paint: (theme: keyof typeof PALETTE) => {
      const c = PALETTE[theme];
      line.color.set(c.line);
      ink.color.set(c.line);
      face.color.set(c.face);
      shade.color.set(c.side);
    },
    dispose: () => disposables.forEach((d) => d.dispose()),
  };
}

/**
 * The block under the middle of the screen, or the nearest one, so the
 * highlight holds steady through the gaps between blocks.
 */
function blockOnScreen(): HTMLElement | null {
  const middle = window.innerHeight / 2;
  let best: HTMLElement | null = null;
  let bestDistance = Infinity;
  document.querySelectorAll<HTMLElement>("main [data-uses]").forEach((el) => {
    const r = el.getBoundingClientRect();
    const distance = Math.max(r.top - middle, middle - r.bottom, 0);
    if (distance < bestDistance) {
      best = el;
      bestDistance = distance;
    }
  });
  return best;
}

export default function StackScene() {
  const host = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.prepend(renderer.domElement);

    const { scene, stack, layers, flows, paint, dispose } = buildScene();
    paint(themeValue.get());
    const unsubscribe = themeValue.on("change", paint);

    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
    camera.position.set(10, 8.2, 10);
    camera.lookAt(0, 0, 0);

    let width = 0;
    let height = 0;
    const resize = () => {
      width = el.clientWidth;
      height = el.clientHeight;
      const wide = width >= 1024;
      // Where the stack sits across the screen, and how much of it it fills.
      const centre = wide ? 0.76 : 0.5;
      const fill = wide ? 0.28 : 0.6;
      // On phones the stack sits between the name and the intro text.
      const middle = wide ? 0.5 : 0.37;
      const unitsW = Math.max(DIAGONAL / fill, (HEIGHT_NEEDED * width) / height);
      const unitsH = (unitsW * height) / width;
      camera.left = -unitsW * centre;
      camera.right = unitsW * (1 - centre);
      camera.top = unitsH * middle;
      camera.bottom = -unitsH * (1 - middle);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    resize();
    window.addEventListener("resize", resize);

    // Screen-right edge of a plate, where its name hangs.
    const corner = new THREE.Vector3();
    const edge = new THREE.Vector3(1, 0, -1).normalize().multiplyScalar(DIAGONAL / 2 + 0.25);
    const lit = new THREE.Color(SIGNAL);
    const litSide = new THREE.Color(SIGNAL_SIDE);

    let frame = 0;
    let count = 0;
    let current: HTMLElement | null = null;
    let last = performance.now();
    let gap = 0.42;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const ease = 1 - Math.exp(-dt * 5);

      if (count++ % 8 === 0) {
        const block = blockOnScreen();
        if (block !== current) {
          current = block;
          const uses = block?.dataset.uses?.split(" ").filter(Boolean) as LayerId[] | undefined;
          focus.set(
            block && uses?.length
              ? { name: block.dataset.name ?? "", note: block.dataset.note ?? "", uses }
              : null
          );
        }
      }
      const uses = focus.get()?.uses ?? [];

      const open = heroDistance.get();
      gap += (0.42 + open * 1.33 - gap) * ease;
      // A gentle swing, out and back once per loop, so the seam is invisible.
      stack.rotation.y = Math.sin(scrollProgress.get() * Math.PI * 2) * 0.2;

      const palette = PALETTE[themeValue.get()];
      layers.forEach((layer, i) => {
        layer.group.position.y = (1.5 - i) * gap;
        layer.lit += ((uses.includes(ORDER[i]) ? 1 : 0) - layer.lit) * ease;
        layer.top.color.set(palette.face).lerp(lit, layer.lit);
        layer.side.color.set(palette.side).lerp(litSide, layer.lit);

        const label = labels.current[i];
        if (!label) return;
        corner.copy(edge);
        corner.y = layer.group.position.y;
        corner.project(camera);
        const x = ((corner.x + 1) / 2) * width;
        const y = ((1 - corner.y) / 2) * height;
        label.style.transform = `translate(${x}px, ${y}px) translateY(-50%)`;
        // Names appear as the stack opens and there is room for them.
        label.style.opacity = String(Math.min(1, open * 2));
        label.dataset.lit = String(uses.includes(ORDER[i]));
      });

      // Data flows between layers only when more than one is in use.
      const span = gap * 3;
      flows.forEach(({ post, pulse, offset }) => {
        post.scale.y = span;
        const t = (now / 3200 + offset) % 1;
        pulse.position.y = span / 2 - t * span;
        pulse.visible = uses.length !== 1;
      });

      renderer.render(scene, camera);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      unsubscribe();
      focus.set(null);
      dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={host} className="absolute inset-0">
      {ORDER.map((id, i) => (
        <span
          key={id}
          ref={(node) => {
            labels.current[i] = node;
          }}
          className="absolute left-0 top-0 hidden whitespace-nowrap border border-ink/30 bg-surface px-2 py-1 text-sm font-semibold opacity-0 data-[lit=true]:border-signal data-[lit=true]:bg-signal data-[lit=true]:text-[#12151c] lg:block"
        >
          {LABELS[id]}
        </span>
      ))}
    </div>
  );
}
