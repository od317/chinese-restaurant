// components/3d/RamenModel.tsx
"use client";

import { useRef, useEffect, useState, JSX } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Group, Material, MeshStandardMaterial, Box3, Vector3 } from 'three';
import { GLTF } from 'three-stdlib';

interface RamenGLTF extends GLTF {
  materials: {
    Ramen_Bake: Material;
  };
  nodes: {
    Object_2: any;
    Object_3: any;
    // Add other nodes if needed
  };
}

export function RamenModel(props: JSX.IntrinsicElements['group']) {
  const group = useRef<Group>(null);
  const modelGroup = useRef<Group>(null);
  
  // Load the 3D model
  const { nodes, materials, scene } = useGLTF('/models/ramen_noodles.glb') as RamenGLTF;
  
  // Center the model after it loads
  useEffect(() => {
    if (modelGroup.current && scene) {
      const box = new Box3().setFromObject(scene);
      const center = new Vector3();
      box.getCenter(center);
      
      // Center the model
      modelGroup.current.position.x = -center.x;
      modelGroup.current.position.y = -center.y;
      modelGroup.current.position.z = -center.z;
    }
  }, [scene]);

  // Add rotation animation
  useFrame((state, delta) => {
    if (group.current) {
      // Continuous rotation around Y axis only
      group.current.rotation.y += delta * 0.3;
      
      // Subtle floating/bobbing effect
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  // Check if nodes are available before accessing them
  if (!nodes || Object.keys(nodes).length === 0) {
    return (
      <group ref={group} {...props}>
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="hotpink" />
        </mesh>
      </group>
    );
  }

  return (
    <group 
      ref={group} 
      {...props} 
      dispose={null}
      scale={[1.2, 1.2, 1.2]} // Slightly larger scale
      rotation={[0.2, 0, 0]} // Slight forward tilt (about 11.5 degrees)
    >
      {/* Group for centering the model */}
      <group ref={modelGroup}>
        {/* Rotate the entire model to make it stand upright */}
        <group rotation={[-Math.PI / 2, 0, 0]}> {/* Rotate -90 degrees around X axis */}
          {/* Use the actual node names from your model */}
          {nodes.Object_2?.geometry && (
            <mesh
              geometry={nodes.Object_2.geometry}
              material={materials.Ramen_Bake || new MeshStandardMaterial({ color: '#ffaa00' })}
            />
          )}
          
          {nodes.Object_3?.geometry && (
            <mesh
              geometry={nodes.Object_3.geometry}
              material={materials.Ramen_Bake || new MeshStandardMaterial({ color: '#cccccc' })}
            />
          )}
        </group>
      </group>
    </group>
  );
}

useGLTF.preload('/models/ramen_noodles.glb');