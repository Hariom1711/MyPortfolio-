'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface SpaceStarfieldProps {
  scrollVelocity: number; // passed from page scroll hook
}

export function SpaceStarfield({ scrollVelocity }: SpaceStarfieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const velocityRef = useRef(scrollVelocity);

  useEffect(() => {
    velocityRef.current = scrollVelocity;
  }, [scrollVelocity]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene & Camera Setup
    const width = container.clientWidth;
    const height = container.clientHeight;
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0f, 0.0012);

    const camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 1000);
    camera.position.z = 200;

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Particle Tunnel Geometry
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const blueColor = new THREE.Color('#4E85BF');
    const lightBlueColor = new THREE.Color('#89AACC');
    const bgDarkColor = new THREE.Color('#0e121a');

    for (let i = 0; i < particleCount; i++) {
      // Cylindrical distribution down the Z-axis
      const theta = Math.random() * Math.PI * 2;
      const radius = Math.random() * 80 + 10; // cylinder wall radius
      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius;
      const z = Math.random() * 1000 - 500; // Z spread (-500 to 500)

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Color variation
      const rVal = Math.random();
      let color = blueColor;
      if (rVal > 0.7) color = lightBlueColor;
      else if (rVal < 0.2) color = bgDarkColor;

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle material with soft circle texture simulation
    const material = new THREE.PointsMaterial({
      size: 1.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // 4. Parallax & Motion Helpers
    let mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX - window.innerWidth / 2) * 0.05;
      mouse.targetY = (e.clientY - window.innerHeight / 2) * 0.05;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // 5. Animation Loop
    let animationFrameId: number;
    const animate = () => {
      // Parallax easing
      mouse.x += (mouse.targetX - mouse.x) * 0.06;
      mouse.y += (mouse.targetY - mouse.y) * 0.06;

      particles.rotation.z += 0.0008; // slow roll
      
      // Pivot scene slightly based on mouse
      particles.rotation.x = mouse.y * 0.005;
      particles.rotation.y = mouse.x * 0.005;

      // Update particle positions
      const positionsArr = geometry.attributes.position.array as Float32Array;
      
      // Scroll velocity scales the speed (warp travel effect)
      // Normal float speed is ~0.4, warp speed scales up to 10+ based on scroll
      const travelSpeed = 0.5 + Math.abs(velocityRef.current) * 0.45;

      for (let i = 0; i < particleCount; i++) {
        // Move particle towards camera (increasing Z)
        positionsArr[i * 3 + 2] += travelSpeed;

        // Reset particle to background when it flies past camera
        if (positionsArr[i * 3 + 2] > 300) {
          positionsArr[i * 3 + 2] = -700;
        }
      }
      
      geometry.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 6. Resize Listener
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // 7. Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      
      // Memory cleanup
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 w-full h-full -z-40 bg-[#030306] overflow-hidden pointer-events-none"
    />
  );
}
