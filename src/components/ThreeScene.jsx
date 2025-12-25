import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { PresentationControls, Environment, ContactShadows } from '@react-three/drei';
import Building3D from './Building3D';

const ThreeScene = () => {
    const [cameraPosition, setCameraPosition] = useState([0, 2, 9]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                // Mobile: Move camera back
                setCameraPosition([0, 2, 14]);
            } else if (window.innerWidth < 1024) {
                // Tablet
                setCameraPosition([0, 2, 11]);
            } else {
                // Desktop
                setCameraPosition([0, 2, 9]);
            }
        };

        // Initial check
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, zIndex: 0 }}>
            {/* Set gl={{ alpha: true }} to ensure canvas is transparent */}
            <Canvas shadows camera={{ position: cameraPosition, fov: 40 }} gl={{ alpha: true }}>
                {/* Lights */}
                <ambientLight intensity={0.4} /> {/* Lower ambient to make street lamps pop */}
                <spotLight position={[10, 15, 10]} angle={0.2} penumbra={1} intensity={0.8} castShadow />

                {/* Environment - Night/Dusk feel to show off lights? Or just clean city */}
                <Environment preset="city" />

                <PresentationControls
                    global={false}
                    cursor={true}
                    snap={true}
                    speed={1.5}
                    zoom={1}
                    rotation={[0, 0, 0]}
                    polar={[-0.1, 0.1]}
                    azimuth={[-0.5, 0.5]}
                    config={{ mass: 1, tension: 170, friction: 26 }}
                >
                    <group position={[0, -2, 0]}>
                        <Building3D />
                    </group>
                </PresentationControls>

                {/* Shadows: Softer and larger to avoid "box" look */}
                <ContactShadows position={[0, -2.1, 0]} opacity={0.3} scale={30} blur={3} far={10} color="#000000" />
            </Canvas>
        </div>
    );
};

export default ThreeScene;
