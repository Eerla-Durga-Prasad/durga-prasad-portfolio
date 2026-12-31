"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface IridescentBlobMeshProps {
  scale?: number;
  detail?: number;
  scrollProgressRef?: React.MutableRefObject<number>;
  pointerReactive?: boolean;
  speed?: number;
  positionOffset?: [number, number, number];
}

export function IridescentBlobMesh({
  scale = 1.65,
  detail = 36,
  scrollProgressRef,
  pointerReactive = true,
  speed = 0.45,
  positionOffset = [0, 0, 0],
}: IridescentBlobMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.SphereGeometry(1, detail, detail);
    const mat = new THREE.MeshPhysicalMaterial({
      color: "#0a0a10",
      emissive: "#07050f",
      emissiveIntensity: 0.45,
      roughness: 0.08,
      metalness: 0.18,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      iridescence: 1,
      iridescenceIOR: 1.55,
      iridescenceThicknessRange: [140, 520],
      ior: 1.48,
      reflectivity: 0.95,
      envMapIntensity: 1.6,
    });
    return { geometry: geo, material: mat };
  }, [detail]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    const t = state.clock.getElapsedTime() * speed;
    const scrollProgress = scrollProgressRef ? scrollProgressRef.current : 0;

    // Gentle organic breathing via cheap GPU scale transforms (zero CPU vertex loop)
    const sx = scale * (1 + Math.sin(t * 1.1) * 0.04);
    const sy = scale * (1 + Math.cos(t * 0.9) * 0.04);
    const sz = scale * (1 + Math.sin(t * 0.8 + 1) * 0.04);
    mesh.scale.set(sx, sy, sz);

    const targetRotY =
      t * 0.28 + scrollProgress * Math.PI * 1.4 + (pointerReactive ? pointer.x * 0.45 : 0);
    const targetRotX =
      Math.sin(t * 0.4) * 0.2 +
      scrollProgress * 0.8 +
      (pointerReactive ? -pointer.y * 0.35 : 0);

    mesh.rotation.y = THREE.MathUtils.lerp(mesh.rotation.y, targetRotY, 0.06);
    mesh.rotation.x = THREE.MathUtils.lerp(mesh.rotation.x, targetRotX, 0.06);

    const targetX = positionOffset[0] + (pointerReactive ? pointer.x * 0.22 : 0);
    const targetY =
      positionOffset[1] +
      Math.sin(t * 0.7) * 0.08 +
      (pointerReactive ? pointer.y * 0.18 : 0);

    mesh.position.x = THREE.MathUtils.lerp(mesh.position.x, targetX, 0.06);
    mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, targetY, 0.06);
    mesh.position.z = positionOffset[2];
  });

  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 3, 3]} intensity={2.4} color="#FF4D00" />
      <directionalLight position={[-4, -2, 2]} intensity={2.2} color="#5B7CFF" />
      <pointLight position={[0, 4, -2]} intensity={1.8} color="#8B5CF6" />
      <pointLight position={[2, -3, 2]} intensity={1.4} color="#FF9A1F" />

      <Environment resolution={64}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={4.5}
            color="#FF4D00"
            scale={[6, 2, 1]}
            position={[3, 2, -2]}
          />
          <Lightformer
            form="rect"
            intensity={3.5}
            color="#FF9A1F"
            scale={[4, 1.5, 1]}
            position={[2, 3, 2]}
          />
          <Lightformer
            form="rect"
            intensity={4.0}
            color="#5B7CFF"
            scale={[6, 2, 1]}
            position={[-3, -2, 1]}
          />
          <Lightformer
            form="ring"
            intensity={2.5}
            color="#8B5CF6"
            scale={4}
            position={[-2, 2, -3]}
          />
          <Lightformer
            form="circle"
            intensity={1.5}
            color="#F5F5F7"
            scale={2.5}
            position={[0, 4, 2]}
          />
        </group>
      </Environment>

      <mesh ref={meshRef} geometry={geometry} material={material} scale={scale} />
    </>
  );
}
