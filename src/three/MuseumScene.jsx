import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export default function MuseumScene({ restoredCount = 0 }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05060f, 0.05);

    const camera = new THREE.PerspectiveCamera(
      55,
      mount.clientWidth / mount.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 1.4, 7);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    // Anneau temporel
    const ringGeometry = new THREE.TorusGeometry(2.4, 0.04, 16, 128);
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2.6;
    scene.add(ring);

    const ringInner = new THREE.Mesh(
      new THREE.TorusGeometry(1.7, 0.02, 12, 96),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    ringInner.rotation.x = Math.PI / 3;
    ringInner.rotation.z = 0.4;
    scene.add(ringInner);

    // Fragments de souvenirs
    const fragmentCount = 40;
    const fragments = new THREE.Group();
    const fragmentGeometry = new THREE.IcosahedronGeometry(0.06, 0);
    const fragmentMaterial = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });

    for (let i = 0; i < fragmentCount; i += 1) {
      const mesh = new THREE.Mesh(fragmentGeometry, fragmentMaterial);
      const radius = 2.8 + Math.random() * 1.6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      mesh.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.6,
        radius * Math.sin(phi) * Math.sin(theta)
      );
      mesh.userData.speed = 0.2 + Math.random() * 0.6;
      fragments.add(mesh);
    }
    scene.add(fragments);

    scene.add(new THREE.AmbientLight(0x8899ff, 0.6));

    let animationId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    const animate = () => {
      if (disposed) return;
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      ring.rotation.z += 0.0025;
      ringInner.rotation.z -= 0.0035;
      fragments.rotation.y = elapsed * 0.05;

      fragments.children.forEach((fragment, index) => {
        fragment.rotation.x += 0.01 * fragment.userData.speed;
        fragment.rotation.y += 0.008 * fragment.userData.speed;
        const pulse = 1 + Math.sin(elapsed * 2 + index) * 0.15;
        fragment.scale.setScalar(pulse);
      });

      if (fragments.children.length > 0) {
        const highlight = Math.min(restoredCount, fragments.children.length);
        fragments.children.forEach((fragment, index) => {
          if (index < highlight) {
            fragment.material = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
          }
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    // Tentative non bloquante de charger le GLB
    const loader = new GLTFLoader();
    loader.load(
      "/models/voyageur-2046.glb",
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        model.scale.setScalar(0.9);
        model.position.set(0, -1.2, 0);
        scene.add(model);
      },
      undefined,
      () => {
        // Repli silencieux : la scène géométrique reste affichée.
      }
    );

    const handleResize = () => {
      if (!mount) return;
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);

      fragments.children.forEach((fragment) => {
        if (fragment.material && fragment.material !== fragmentMaterial) {
          fragment.material.dispose();
        }
      });
      fragmentGeometry.dispose();
      fragmentMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      ringInner.geometry.dispose();
      ringInner.material.dispose();

      scene.traverse((obj) => {
        if (obj.isMesh && obj.geometry) obj.geometry.dispose?.();
        if (obj.isMesh && obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => m.dispose?.());
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [restoredCount]);

  return (
    <div
      ref={mountRef}
      className="h-64 w-full overflow-hidden rounded-2xl border border-night-600/60 bg-night-800/40 md:h-80"
      aria-hidden="true"
    />
  );
}