'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';
import { type Scene, rotation } from './orbit-data';

// The camera uses CSS pixels, while the shader sizes points in device pixels.
const vertexShader = `
 attribute vec3 signal;
 uniform float density;
 uniform float clockTime;
 uniform float sphere;
 uniform float paper;
 varying vec4 tint;
 void main(){
   vec3 p=(modelMatrix * vec4(position,1.)).xyz;
   vec3 n=p/length(modelMatrix[0].xyz);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   float v=clamp(.5+.48*n.x-.45*n.y,0.,1.);
   vec3 rgb=mix(vec3(.21,.93,1.),vec3(.48,.56,1.),smoothstep(.02,.55,v));
   rgb=mix(rgb,vec3(.88,.38,1.),smoothstep(.46,1.,v));
   float shine=pow(max(0.,cos(n.y*7.-clockTime*1.6+n.x*3.)),7.)*.52;
   float back=mix(1.,smoothstep(-.15,.13,n.z)*.9+.1,sphere);
   float pulse=signal.z>0.?pow(max(0.,cos(signal.z*6.283-clockTime*2.)),12.):0.;
   float size = signal.y+2.8*pulse;
   rgb=mix(rgb,vec3(.92,1.,1.),min(1.,pulse+shine+max(0.,signal.x-.72)*.86));
   rgb=mix(rgb,vec3(.07,.13,.55)+.38*rgb,paper);
   gl_PointSize=max(1.,density*size);
   tint=vec4(rgb,back*min(1.,signal.x*1.4+pulse));
 }`;
const fragmentShader = `
 varying vec4 tint;
 void main(){
  float d=length(gl_PointCoord-vec2(.5));
  gl_FragColor=vec4(tint.rgb,tint.a*(1.-smoothstep(.26,.50,d)));
 }`;
function Field({ cloud, steering, globe, light, paused }: Scene) {
  const mesh =
    useRef<THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>>(null);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    if (paused) invalidate();
  });
  const size = useThree((s) => s.size.width),
    dpr = useThree((s) => s.viewport.dpr);
  const uniforms = useMemo(
    () => ({
      density: { value: (dpr * size) / 450 },
      sphere: { value: +globe },
      paper: { value: +light },
      clockTime: { value: 0 },
    }),
    [size, dpr, globe, light],
  );
  useFrame((_, dt) => {
    const p = mesh.current;
    if (!p) return;
    if (!paused && !steering.dragging) steering.time += Math.min(dt, 0.05);
    p.material.uniforms.clockTime.value = steering.time;
    const [x, y] = rotation(steering, globe);
    const ease = paused || steering.dragging ? 1 : 1 - Math.exp(-dt * 10);
    p.rotation.set(
      THREE.MathUtils.lerp(p.rotation.x, x, ease),
      THREE.MathUtils.lerp(p.rotation.y, y, ease),
      0,
      'XYZ',
    );
  });
  return (
    <points
      ref={mesh}
      key={globe ? 'earth' : 'relief'}
      scale={size / 2}
      frustumCulled={false}
    >
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[cloud.xyz, 3]} />
        <bufferAttribute attach="attributes-signal" args={[cloud.style, 3]} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        depthTest={false}
      />
    </points>
  );
}
function Monitor({ ready, failed }: { ready: () => void; failed: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const el = gl.domElement;
    el.addEventListener('webglcontextlost', failed);
    return () => el.removeEventListener('webglcontextlost', failed);
  }, [gl, failed]);
  const notified = useRef(false);
  useFrame(() => {
    if (!notified.current) {
      notified.current = true;
      ready();
    }
  });
  return null;
}
export default function Stage(
  props: Scene & { ready: () => void; failed: () => void },
) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 650], near: 1, far: 1500 }}
      frameloop={props.paused ? 'demand' : 'always'}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
    >
      <Field {...props} />
      <Monitor ready={props.ready} failed={props.failed} />
    </Canvas>
  );
}
