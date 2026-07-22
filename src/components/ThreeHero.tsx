import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function ThreeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    // Check for WebGL support
    try {
      const canvas = document.createElement("canvas");
      const isSupported = !!(
        window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
      if (!isSupported) {
        setWebglSupported(false);
        return;
      }
    } catch (e) {
      setWebglSupported(false);
      return;
    }

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create Scene, Camera, Renderer
    const scene = new THREE.Scene();
    
    // Ambient fog
    scene.background = new THREE.Color("#000000");
    scene.fog = new THREE.FogExp2("#000000", 0.15);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all objects
    const sceneGroup = new THREE.Group();
    scene.add(sceneGroup);

    // Create a beautiful mechanical wireframe sphere
    const geometry = new THREE.IcosahedronGeometry(2.5, 2);
    const wireframeGeometry = new THREE.WireframeGeometry(geometry);
    
    // Cool brand technical holographic color scheme
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xf9a839,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });
    
    const wireframeMesh = new THREE.LineSegments(wireframeGeometry, lineMaterial);
    sceneGroup.add(wireframeMesh);

    // Inner glowing sphere
    const innerGeom = new THREE.IcosahedronGeometry(1.2, 1);
    const innerWire = new THREE.WireframeGeometry(innerGeom);
    const innerMaterial = new THREE.LineBasicMaterial({
      color: 0xffb957, // lighter brand accent
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending
    });
    const innerMesh = new THREE.LineSegments(innerWire, innerMaterial);
    sceneGroup.add(innerMesh);

    // Create dynamic orbital particles (stars/dust) to simulate a mathematical matrix
    const particleCount = 180;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      // Position particles in a sphere around the center
      const r = 3.5 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      // Random rotational speeds
      velocities.push((Math.random() - 0.5) * 0.02); // x rot
      velocities.push((Math.random() - 0.5) * 0.02); // y rot
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Custom circular texture via Canvas
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
      gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 16, 16);
    }
    const texture = new THREE.CanvasTexture(canvas);

    const particleMaterial = new THREE.PointsMaterial({
      color: 0xf9a839,
      size: 0.12,
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const pointCloud = new THREE.Points(particleGeometry, particleMaterial);
    sceneGroup.add(pointCloud);

    // Lighting (just in case we add solid materials later, but keeps ambient high)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // Interactivity: mouse hover effect
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      // Normalize mouse to -1 to 1
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth camera follow mouse
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      camera.position.x = targetX * 1.5;
      camera.position.y = targetY * 1.5;
      camera.lookAt(scene.position);

      // Rotate geometries
      wireframeMesh.rotation.y = elapsedTime * 0.08;
      wireframeMesh.rotation.x = elapsedTime * 0.04;

      innerMesh.rotation.y = -elapsedTime * 0.15;
      innerMesh.rotation.x = -elapsedTime * 0.08;

      // Animate particles
      pointCloud.rotation.y = -elapsedTime * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      resizeObserver.disconnect();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      // Dispose resources
      geometry.dispose();
      wireframeGeometry.dispose();
      lineMaterial.dispose();
      innerGeom.dispose();
      innerWire.dispose();
      innerMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      texture.dispose();
      renderer.dispose();
    };
  }, []);

  if (!webglSupported) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black text-brand font-mono text-xs p-6 text-center">
        <div>
          <p className="text-sm font-semibold mb-2">3D Graphic Engine Suspended</p>
          <p className="text-slate-500">WebGL acceleration is not active in this environment.</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full bg-black overflow-hidden"
      id="three-canvas-container"
    />
  );
}
