"use client";
import { useEffect, useRef } from "react";

export function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const idle = window.requestIdleCallback ? window.requestIdleCallback(start, { timeout: 3500 }) : window.setTimeout(start, 2500);
    async function start() {
      const THREE = await import("three");
      if (disposed || !ref.current) return;
      const renderer = new THREE.WebGLRenderer({ canvas: ref.current, alpha: true, antialias: false });
      renderer.setPixelRatio(1);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = { uTime: { value: 0 }, uLight: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) } };
      const material = new THREE.ShaderMaterial({
        uniforms, transparent: true,
        vertexShader: "void main(){gl_Position=vec4(position,1.0);}",
        fragmentShader: `
          uniform float uTime; uniform float uLight; uniform vec2 uRes;
          float noise(vec2 p){return sin(p.x)*sin(p.y);}
          void main(){
            vec2 uv=gl_FragCoord.xy/uRes; vec2 p=uv*vec2(uRes.x/uRes.y,1.0);
            float t=uTime*0.045;
            float wave=sin(p.x*2.2+t+sin(p.y*3.0-t)*1.4)*0.5+0.5;
            float wave2=sin((p.x+p.y)*1.7-t*1.3+sin(p.x*2.0+t)*1.2)*0.5+0.5;
            float smoke=smoothstep(0.25,0.95,wave*0.62+wave2*0.48);
            vec3 dark=mix(vec3(0.03,0.05,0.05),vec3(0.45,0.52,0.18),smoke);
            dark=mix(dark,vec3(0.85,0.62,0.28),pow(wave2,3.0)*0.45);
            vec3 light=mix(vec3(0.97,0.94,0.87),vec3(0.88,0.80,0.58),smoke);
            light=mix(light,vec3(0.72,0.62,0.85),pow(wave,3.0)*0.28);
            vec3 col=mix(dark,light,uLight);
            float alpha=mix(0.88,0.75,uLight);
            gl_FragColor=vec4(col,alpha);
          }`,
      });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
      const resize = () => {
        const w = ref.current?.clientWidth || innerWidth;
        const h = ref.current?.clientHeight || innerHeight;
        renderer.setSize(w, h, false);
        uniforms.uRes.value.set(w * renderer.getPixelRatio(), h * renderer.getPixelRatio());
      };
      resize(); addEventListener("resize", resize);
      let raf = 0; const t0 = performance.now(); let last = 0;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (now - last < 33 || document.hidden) return;
        last = now;
        uniforms.uTime.value = (performance.now() - t0) / 1000;
        uniforms.uLight.value += ((document.documentElement.dataset.theme === "light" ? 1 : 0) - uniforms.uLight.value) * 0.04;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(loop);
      cleanup = () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); renderer.dispose(); material.dispose(); };
    }
    return () => { disposed = true; cancelIdleCallback(idle as number); cleanup(); };
  }, []);
  return <canvas ref={ref} className="hero-three" aria-hidden="true" />;
}
