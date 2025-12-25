import React from 'react';
import { RoundedBox } from '@react-three/drei';

const Floor = ({ position, width = 3, depth = 3 }) => {
    return (
        <group position={position}>
            {/* Floor Slab (Balcony) - Clean White */}
            <RoundedBox args={[width, 0.25, depth]} radius={0.05} smoothness={4}>
                <meshStandardMaterial color="#FFFFFF" roughness={0.2} metalness={0.1} />
            </RoundedBox>

            {/* Glass Core (Interior) */}
            <RoundedBox args={[width * 0.85, 0.85, depth * 0.85]} radius={0.02} smoothness={2} position={[0, 0.55, 0]}>
                <meshStandardMaterial
                    color="#aaddff"
                    roughness={0.05}
                    metalness={0.9}
                    transparent
                    opacity={0.4}
                />
            </RoundedBox>

            {/* Dark Central Pillar (Simulated elevator/stairs) */}
            <mesh position={[0, 0.55, 0]}>
                <boxGeometry args={[width * 0.3, 0.85, depth * 0.3]} />
                <meshStandardMaterial color="#222" />
            </mesh>

            {/* Pillars/Supports - Clean White */}
            <mesh position={[width / 2 - 0.2, 0.55, depth / 2 - 0.2]}>
                <cylinderGeometry args={[0.04, 0.04, 1.1, 16]} />
                <meshStandardMaterial color="#FFFFFF" />
            </mesh>
            <mesh position={[-width / 2 + 0.2, 0.55, depth / 2 - 0.2]}>
                <cylinderGeometry args={[0.04, 0.04, 1.1, 16]} />
                <meshStandardMaterial color="#FFFFFF" />
            </mesh>
            <mesh position={[width / 2 - 0.2, 0.55, -depth / 2 + 0.2]}>
                <cylinderGeometry args={[0.04, 0.04, 1.1, 16]} />
                <meshStandardMaterial color="#FFFFFF" />
            </mesh>
            <mesh position={[-width / 2 + 0.2, 0.55, -depth / 2 + 0.2]}>
                <cylinderGeometry args={[0.04, 0.04, 1.1, 16]} />
                <meshStandardMaterial color="#FFFFFF" />
            </mesh>
        </group>
    );
};

const Plant = ({ position }) => {
    return (
        <group position={position}>
            <mesh position={[0, 0.1, 0]}>
                <cylinderGeometry args={[0.08, 0.06, 0.15, 16]} />
                <meshStandardMaterial color="#5e4033" />
            </mesh>
            <mesh position={[0, 0.25, 0]}>
                <dodecahedronGeometry args={[0.15, 0]} />
                <meshStandardMaterial color="#4caf50" />
            </mesh>
        </group>
    )
}

const Tree = ({ position }) => {
    return (
        <group position={position}>
            {/* Trunk */}
            <mesh position={[0, 0.6, 0]}>
                <cylinderGeometry args={[0.08, 0.12, 1.2, 8]} />
                <meshStandardMaterial color="#5e4033" roughness={0.9} />
            </mesh>
            {/* Leaves */}
            <mesh position={[0, 1.5, 0]}>
                <dodecahedronGeometry args={[0.6, 0]} />
                <meshStandardMaterial color="#2e7d32" roughness={0.8} />
            </mesh>
            <mesh position={[0, 2.2, 0]}>
                <dodecahedronGeometry args={[0.4, 0]} />
                <meshStandardMaterial color="#388e3c" roughness={0.8} />
            </mesh>
        </group>
    )
}

const StreetLamp = ({ position }) => {
    return (
        <group position={position}>
            {/* Pole */}
            <mesh position={[0, 1.25, 0]}>
                <cylinderGeometry args={[0.04, 0.06, 2.5, 12]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.6} roughness={0.2} />
            </mesh>
            {/* Top Cap */}
            <mesh position={[0, 2.5, 0]}>
                <cylinderGeometry args={[0.1, 0.04, 0.1, 12]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>
            {/* Light Bulb (Glowing Orange) */}
            <mesh position={[0, 2.35, 0]}>
                <sphereGeometry args={[0.12, 16, 16]} />
                <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={2} toneMapped={false} />
            </mesh>
            {/* Realistic Light Glow */}
            <pointLight position={[0, 2.2, 0]} intensity={5} distance={6} decay={2} color="#ff9900" />
        </group>
    )
}

const Street = () => {
    return (
        <group position={[0, -0.1, 0]}>
            {/* Sidewalk (Building Base) */}
            <RoundedBox args={[5, 0.2, 5]} radius={0.1} smoothness={4} position={[0, 0, 0]}>
                <meshStandardMaterial color="#dddddd" roughness={0.8} />
            </RoundedBox>

            {/* Asphalt Road */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
                <planeGeometry args={[20, 20]} />
                <meshStandardMaterial color="#333333" roughness={0.9} />
            </mesh>
        </group>
    )
}

const Building3D = (props) => {
    const floors = [0, 1, 2, 3]; // 4 Floors

    return (
        <group {...props}>
            {floors.map((floorIndex) => (
                <React.Fragment key={floorIndex}>
                    <Floor position={[0, floorIndex * 1.1, 0]} width={3.5} depth={3.5} />
                    {/* Plants */}
                    <Plant position={[1.4, floorIndex * 1.1 + 0.1, 1.4]} />
                    <Plant position={[-1.4, floorIndex * 1.1 + 0.1, 1.4]} />
                    <Plant position={[1.4, floorIndex * 1.1 + 0.1, -1.4]} />
                    <Plant position={[-1.4, floorIndex * 1.1 + 0.1, -1.4]} />
                </React.Fragment>
            ))}

            {/* Roof */}
            <RoundedBox args={[2, 0.4, 2]} radius={0.02} smoothness={4} position={[0, floors.length * 1.1, 0]}>
                <meshStandardMaterial color="#FFFFFF" />
            </RoundedBox>

            {/* Ground & Environment */}
            <Street />

            {/* Street Lamps (On Sidewalk Corners) */}
            <StreetLamp position={[2.2, -0.5, 2.2]} />
            <StreetLamp position={[-2.2, -0.5, 2.2]} />
            <StreetLamp position={[2.2, -0.5, -2.2]} />

            {/* Trees (Off the sidewalk) */}
            <Tree position={[3.5, -0.5, 1]} />
            <Tree position={[-3.5, -0.5, -1]} />
        </group>
    );
};

export default Building3D;
