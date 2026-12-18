"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useEffect } from "react";
import * as THREE from "three";
import type { RendererProps } from "@/lib/knot";
type Props = RendererProps & { onReady: () => void; onLost: () => void };
const vertex = `
uniform float t, dpr;
uniform vec2 viewportPx, mouse;
uniform bool dark;
attribute vec4 meta;
varying vec4 tint;
void main(){
 float k=min(viewportPx.x/8.1,viewportPx.y/8.45);
 if(meta.x<0.0){
  vec2 pos=position.xy*viewportPx+vec2(4.*sin(t*.2+meta.y),5.*cos(t*.23+meta.y));
  float edge=(1.-4.*position.x*position.x)*(1.-4.*position.y*position.y);
  gl_PointSize=max(1.,(1.+position.z)*k*.011*dpr);
  gl_Position=vec4(2.*pos/viewportPx*vec2(1.,-1.),0.,1.);
  tint=vec4(dark?vec3(.74,.63,1.):vec3(.39,.19,.83),edge*(.3+.24*sin(t+meta.y))*position.z);
  return;
 }
 float az=-.34+.1*sin(t*.4)+mouse.x*.18;
 float ax=.19+.14*sin(t*.32)+mouse.y*.35;
 float ay=-.18+.18*sin(t*.28)+mouse.x*.3;
 float v=position.x*cos(ay)+position.z*sin(ay);
 float z=position.z*cos(ay)-position.x*sin(ay);
 float q=position.y*cos(ax)-z*sin(ax);
 float depth=z*cos(ax)+position.y*sin(ax);
 vec2 pos=vec2(v*cos(az)-q*sin(az),q*cos(az)+v*sin(az))*k*(1.+depth*.042);
 gl_Position=vec4(2.*pos/viewportPx*vec2(1.,-1.),0.,1.);
 gl_PointSize=max(.8,k*.019*meta.z*(1.05+depth*.12))*dpr;
 float alpha=meta.y*(.81+.19*cos(meta.w-t*1.36))*(.60+.19*depth)*1.54;
 vec3 color;
 if(dark){
 color=meta.x<.5?vec3(.96,.94,1.):meta.x<1.5?vec3(.82,.73,1.):meta.x<2.5?vec3(.6,.51,1.):vec3(.45,.59,1.);
 }else{
 color=meta.x<.5?vec3(.36,.1,.73):meta.x<1.5?vec3(.42,.19,.93):meta.x<2.5?vec3(.31,.29,.92):vec3(.1,.33,.82);
 }
 tint=vec4(color,clamp(alpha,0.,.99));
}`;
const fragment = `
varying vec4 tint;
void main(){
 float r=length(gl_PointCoord-.5);
 gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.34,.7,r)));
}`;
function Points({
  playing,
  knot,
  pointer,
  clock,
  dark,
  onReady,
  onLost,
}: Props) {
  const gl = useThree((s) => s.gl),
    invalidate = useThree((s) => s.invalidate);
  const [positions, meta] = useMemo(() => {
    const n = knot.particles.length;
    const p = new Float32Array((n + knot.dust.length) * 3),
      m = new Float32Array((n + knot.dust.length) * 4);
    knot.particles.forEach((a, i) => {
      p.set([a.x, a.y, a.z], 3 * i);
      m.set(
        [
          a.col,
          (0.36 + 0.64 * a.light) * a.weight,
          a.sz * (a.rough ? 1.22 : 1),
          7 * a.t + 3 * a.u,
        ],
        4 * i,
      );
    });
    knot.dust.forEach(([x, y, v, b], i) => {
      p.set([x, y, v], 3 * (n + i));
      m.set([-1, b, 0, 0], 4 * (n + i));
    });
    return [p, m];
  }, [knot]);
  const uniforms = useMemo(
    () => ({
      viewportPx: { value: new THREE.Vector2() },
      mouse: { value: new THREE.Vector2() },
      t: { value: 0 },
      dpr: { value: 1 },
      dark: { value: true },
    }),
    [],
  );
  useEffect(() => {
    onReady();
    gl.domElement.addEventListener("webglcontextlost", onLost);
    return () => gl.domElement.removeEventListener("webglcontextlost", onLost);
  }, [gl, onLost, onReady]);
  useEffect(() => {
    invalidate();
  }, [dark, playing, invalidate]);
  useFrame(({ size }, delta) => {
    if (playing) {
      clock.current += Math.min(delta, 0.075);
      const mouse = uniforms.mouse.value;
      mouse.x += (pointer.current.x - mouse.x) * 0.07;
      mouse.y += (pointer.current.y - mouse.y) * 0.07;
    }
    uniforms.t.value = clock.current;
    uniforms.viewportPx.value.set(size.width, size.height);
    uniforms.dpr.value = gl.getPixelRatio();
    uniforms.dark.value = dark;
  });
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-meta" args={[meta, 4]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={dark ? THREE.AdditiveBlending : THREE.NormalBlending}
      />
    </points>
  );
}
export default function WebGLKnot(props: Props) {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      frameloop={props.playing ? "always" : "demand"}
    >
      <Points {...props} />
    </Canvas>
  );
}
