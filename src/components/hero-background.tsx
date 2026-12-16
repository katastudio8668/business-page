"use client";
import { useEffect, useRef } from "react";

// Same fragment shader as the Three.js version, drawn with raw WebGL on a
// fullscreen triangle. Three.js was only wrapping this one quad, so dropping
// it removes its ~727KB chunk (the 163KiB "unused JavaScript" PageSpeed
// flagged) and lets the animated background start at first idle instead of
// waiting out a 9s defer. Visual output is unchanged.
const FRAGMENT = `
  precision mediump float;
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
  }`;
const VERTEX = "attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.0,1.0);}";

export function HeroBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};
    const start = () => {
      if (disposed) return;
      const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
      if (!gl) return; // static placeholder image stays visible
      const compile = (type: number, src: string) => {
        const shader = gl.createShader(type)!;
        gl.shaderSource(shader, src);
        gl.compileShader(shader);
        return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERTEX);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
      if (!vs || !fs) return;
      const program = gl.createProgram()!;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(program, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      const uTime = gl.getUniformLocation(program, "uTime");
      const uLight = gl.getUniformLocation(program, "uLight");
      const uRes = gl.getUniformLocation(program, "uRes");
      const resize = () => {
        const w = canvas.clientWidth || innerWidth;
        const h = canvas.clientHeight || innerHeight;
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      };
      resize();
      addEventListener("resize", resize);
      let light = document.documentElement.dataset.theme === "light" ? 1 : 0;
      const draw = (seconds: number) => {
        light += ((document.documentElement.dataset.theme === "light" ? 1 : 0) - light) * 0.04;
        gl.uniform1f(uTime, seconds);
        gl.uniform1f(uLight, light);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      let raf = 0;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        draw(0);
      } else {
        const t0 = performance.now();
        let last = 0;
        const loop = (now: number) => {
          raf = requestAnimationFrame(loop);
          if (now - last < 33 || document.hidden) return;
          last = now;
          draw((now - t0) / 1000);
        };
        raf = requestAnimationFrame(loop);
      }
      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener("resize", resize);
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    };
    const useIdle = typeof window.requestIdleCallback === "function";
    const idle = useIdle
      ? window.requestIdleCallback(start, { timeout: 2500 })
      : window.setTimeout(start, 1200);
    return () => {
      disposed = true;
      if (useIdle) cancelIdleCallback(idle as number);
      else clearTimeout(idle as number);
      cleanup();
    };
  }, []);
  return <canvas ref={ref} className="hero-three" aria-hidden="true" />;
}
