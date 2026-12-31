"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

interface HeroSphereMeshProps {
  detail?: number;
  pointerReactive?: boolean;
}

export function HeroSphereMesh({
  detail = 42,
  pointerReactive = true,
}: HeroSphereMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const glintsRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const resources = useMemo(() => {
    const sphereGeo = new THREE.SphereGeometry(1, detail, detail);
    const wireGeo = new THREE.IcosahedronGeometry(1, 1);
    const glintGeo = new THREE.SphereGeometry(0.04, 10, 10);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#07070c",
      emissive: "#050408",
      emissiveIntensity: 0.35,
      roughness: 0.12,
      metalness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.48,
      iridescenceThicknessRange: [140, 440],
      reflectivity: 0.95,
      envMapIntensity: 1.5,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: "#FF4D00",
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });

    const orangeGlintMat = new THREE.MeshBasicMaterial({ color: "#FF4D00" });
    const blueGlintMat = new THREE.MeshBasicMaterial({ color: "#5B7CFF" });

    return { sphereGeo, wireGeo, glintGeo, glassMat, wireMat, orangeGlintMat, blueGlintMat };
  }, [detail]);

  useEffect(() => {
    return () => {
      resources.sphereGeo.dispose();
      resources.wireGeo.dispose();
      resources.glintGeo.dispose();
      resources.glassMat.dispose();
      resources.wireMat.dispose();
      resources.orangeGlintMat.dispose();
      resources.blueGlintMat.dispose();
    };
  }, [resources]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      const maxAngle = 0.14; // ~8 deg gentle mouse parallax
      const targetY = pointerReactive ? pointer.x * maxAngle : 0;
      const targetX = pointerReactive ? -pointer.y * maxAngle : 0;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.07
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.07
      );
    }

    if (wireRef.current) {
      wireRef.current.rotation.y += dt * 0.16;
      wireRef.current.rotation.x += dt * 0.08;
    }

    if (glintsRef.current) {
      const t = state.clock.getElapsedTime();
      glintsRef.current.rotation.z = t * 0.14;
      glintsRef.current.rotation.y = Math.sin(t * 0.25) * 0.25;
    }
  });

  return (
    <>
      <ambientLight intensity={0.22} />
      <directionalLight position={[4, 3, 3]} intensity={2.4} color="#FF4D00" />
      <directionalLight position={[-4, -2, 2]} intensity={2.0} color="#5B7CFF" />
      <pointLight position={[0, 3.5, -1.5]} intensity={1.5} color="#FF7A1F" />

      <Environment resolution={64}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={4.2}
            color="#FF4D00"
            scale={[5, 1.8, 1]}
            position={[3, 2, -2]}
          />
          <Lightformer
            form="rect"
            intensity={3.0}
            color="#FF7A1F"
            scale={[3.5, 1.2, 1]}
            position={[2, 3, 2]}
          />
          <Lightformer
            form="rect"
            intensity={3.4}
            color="#5B7CFF"
            scale={[5, 1.8, 1]}
            position={[-3, -2, 1]}
          />
          <Lightformer
            form="circle"
            intensity={1.2}
            color="#F5F5F7"
            scale={2}
            position={[0, 4, 2]}
          />
        </group>
      </Environment>

      <group ref={groupRef}>
        <mesh
          geometry={resources.sphereGeo}
          material={resources.glassMat}
          scale={1.36}
        />

        <mesh
          ref={wireRef}
          geometry={resources.wireGeo}
          material={resources.wireMat}
          scale={1.52}
        />

        <group ref={glintsRef}>
          <mesh
            geometry={resources.glintGeo}
            material={resources.orangeGlintMat}
            position={[1.14, 0.84, 0.72]}
          />
          <mesh
            geometry={resources.glintGeo}
            material={resources.blueGlintMat}
            position={[-1.06, -0.76, 0.86]}
            scale={0.85}
          />
          <mesh
            geometry={resources.glintGeo}
            material={resources.orangeGlintMat}
            position={[0.42, -1.18, 0.92]}
            scale={0.7}
          />
        </group>
      </group>
    </>
  );
}
