"use client";

import { useEffect, useRef } from "react";
import { BoxGeometry, EdgesGeometry, LineDashedMaterial, LineSegments, Mesh,
  MeshBasicMaterial, OrthographicCamera, Scene, Vector3, WebGLRenderer } from "three";

type Point = [number, number, number];

export default function SpatialStudy() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("webgl2", {antialias: true, alpha: true});
    if (!context) return;
    const renderer = new WebGLRenderer({canvas, context, alpha: true, antialias: true});
    const scene = new Scene();
    const camera = new OrthographicCamera(-6, 6, 4.6, -4.6, .1, 70);
    camera.position.set(11, 7.6, 14);
    camera.lookAt(0, 0, 0);

    const envelope = new BoxGeometry(7.8, 3.8, 6.5);
    const guides = new LineSegments(new EdgesGeometry(envelope),
      new LineDashedMaterial({color: 0xaaaaaa, dashSize: .085, gapSize: .105}));
    guides.computeLineDistances();
    scene.add(guides);
    envelope.dispose();

    // Each plane has a fixed ink value so the axonometric drawing reads like a print.
    const cube = new BoxGeometry();
    const pieces: {mesh: Mesh; home: Vector3; offset: Vector3; delay: number}[] = [];
    function block(size: Point, center: Point, offset: Point, delay: number, tone = 0) {
      const faces = [167, 167, 243, 122, 207, 207].map(value => {
        const grey = value - tone;
        return new MeshBasicMaterial({color: grey * 0x010101});
      });
      const mesh = new Mesh(cube, faces);
      mesh.scale.set(...size);
      mesh.position.set(...center);
      scene.add(mesh);
      pieces.push({mesh, home: mesh.position.clone(), offset: new Vector3(...offset), delay});
    }
    block([5.8,.24,4.6], [0,-1.4,0], [0,-.62,0], 0);
    block([4.6,2.74,.32], [-.6,.09,-1.91], [0,.45,-1.24], .06);
    block([.52,3.14,3.6], [-2.1,.29,.05], [-1.42,.35,.1], .13, 52);
    block([3.62,.18,2.75], [-.03,-.04,.12], [0,.76,1.84], .22);
    block([.24,2.28,3.85], [1.9,-.14,.16], [1.42,0,-.46], .1, 120);
    block([2.7,.32,.52], [.67,1.16,-.68], [.5,1.24,0], .24, 12);
    block([2.6,1.14,.42], [.46,-.71,1.88], [.32,-.08,1.37], .18, 25);

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let visible = false;
    const start = performance.now();
    function render(now: number) {
      const phase = reduced.matches ? 1 : (1 - Math.cos((now - start) * Math.PI / 5000)) / 2;
      for (const {mesh, home, offset, delay} of pieces) {
        const t = Math.max(0, Math.min(1, (phase - delay) / .72));
        mesh.position.copy(home).addScaledVector(offset, 1 - t*t*(3 - 2*t));
      }
      renderer.render(scene, camera);
      canvas.dataset.ready = "true";
      if (visible && !reduced.matches) frame = requestAnimationFrame(render);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
      render(performance.now());
    }
    const resize = new ResizeObserver(refresh);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    reduced.addEventListener("change", refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      reduced.removeEventListener("change", refresh);
      cube.dispose();
      guides.geometry.dispose();
      guides.material.dispose();
      for (const {mesh} of pieces) {
        if (Array.isArray(mesh.material)) mesh.material.forEach(material => material.dispose());
      }
      renderer.dispose();
    };
  }, []);
  return <canvas ref={ref} className="spatial-study" aria-hidden="true"/>;
}
