import React, { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; 

const Particle: React.FC = () => {
    const [init, setInit] = useState(false);

    useEffect(() => {
        initParticlesEngine(async (engine) => {
            await loadSlim(engine);
        }).then(() => setInit(true));
    }, []);

    const options:any = useMemo(
        () => ({
            background: {
                color: {
                    value: "transparent",
                },

            },
            style: {
                height: "411px",
                width: "100%",
                position: "absolute",
                top: "10px"
            },
            fpsLimit: 120,
            interactivity: {
                events: {
                    onClick: { enable: false, mode: "repulse" },
                    onHover: { enable: true, mode: "grab" },
                },
                modes: {
                    push: {
                        distance: 200,
                        duration: 15,
                    },
                    grab: {
                        distance: 250,
                    },
                },
            },
            particles: {
                color: { value: "#FFA500" },
                links: {
                    color: "#FFA500",
                    distance: 140,
                    enable: true,
                    opacity: 0.5,
                    width: 1,
                },
               
                move: {
                    direction: "none",
                    enable: true,
                    outModes: {
                        default: "bounce",
                    },
                    random: false,
                    speed: 3,
                    straight: false,
                },
                number: { value: 550, density: { enable: true, area: 100 } },
                opacity: { value: 0.5 },
                shape: { type: "circle" },
                size: { value: { min: 1, max: 2 } },
            },
            detectRetina: true,
        }),
        []
    );

    if (!init) return null;

    return <Particles id="tsparticles" options={options} />;
};

export default Particle;