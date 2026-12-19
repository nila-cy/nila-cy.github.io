/* =====================================================================
   Nila — Interactive Portfolio Application
   ===================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    tryInit(initThemeSwitcher, '3D Theme Switcher');
    tryInit(initSPARouter, 'SPA Router');
    tryInit(initThreeJSBackground, 'Three.js 3D Engine');
    tryInit(initCard3DTilt, '3D Card Tilt & Glare');
    tryInit(initTypingEffect, 'Cyberpunk Typing');
    tryInit(initCommandPalette, 'Command Palette');
    tryInit(initSkillsMatrix, 'Skills Matrix');
    tryInit(initTerminal, 'Lab Terminal');
    tryInit(initContactForm, 'Contact Form');
    tryInit(initScrollReveal, 'Scroll Reveal Observer');
    tryInit(initTelemetryCounters, 'Telemetry Stat Counters');
    tryInit(initMagneticButtons, 'Magnetic CTA Buttons');
    tryInit(initCustomCursor, 'Custom Morphing Fluid Cursor');
    tryInit(initProjectModals, 'Project Expansion Modals');
    tryInit(initWebAudioSFX, 'Web Audio Synthesizer SFX Engine');
    tryInit(initMobileMenu, 'Mobile Drawer Navigation');
});

function tryInit(fn, name) {
    try {
        fn();
    } catch (err) {
        console.warn(`[Portfolio Init Warning] ${name} error:`, err);
    }
}

/* ---------------------------------------------------------------------
   0. Multi-Page Single Page Application (SPA) Hash Router
   --------------------------------------------------------------------- */
function initSPARouter() {
    window.addEventListener('hashchange', handleHashRouting);
    handleHashRouting(); // Initial route check on page load
}

function handleHashRouting() {
    let hash = window.location.hash || '#about';
    const validPages = ['#about', '#projects', '#skills', '#terminal', '#contact'];
    
    if (!validPages.includes(hash)) {
        hash = '#about';
    }

    // Hide all page sections
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active-page');
    });

    // Show selected page section
    const targetSection = document.querySelector(hash);
    if (targetSection) {
        targetSection.classList.add('active-page');
    }

    // Update Navbar link active states
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === hash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Scroll smoothly to top of main container on page change
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToPage(targetHash) {
    window.location.hash = targetHash;
    handleHashRouting();
}

/* ---------------------------------------------------------------------
   1. Three.js Interactive 3D Cosmic Particle Background
   --------------------------------------------------------------------- */
/* ---------------------------------------------------------------------
   0.1 Theme Switcher & 3D Engine State Management
   --------------------------------------------------------------------- */
let currentThemeMode = localStorage.getItem('portfolio_theme') || 'cyberpunk';
// Matrix is now the Cyberpunk HUD color palette; migrate old saved selection.
if (currentThemeMode === 'matrix') currentThemeMode = 'cyberpunk';
let switchThreeJSScene = null;

const themeInfo = {
    cyberpunk: { name: 'Cyberpunk HUD', icon: '🌌' },
    synthwave: { name: 'Synthwave Grid', icon: '🏎️' },
    constellation: { name: 'Quantum Constellation', icon: '⚛️' },
    hyperspace: { name: 'Hyperspace Warp', icon: '🚀' },
    watermelon: { name: 'Watermelon UI', icon: '🍉' }
};

function initThemeSwitcher() {
    const btn = document.getElementById('theme-btn');
    const menu = document.getElementById('theme-menu');

    if (!btn || !menu) return;

    applyTheme(currentThemeMode);

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('hidden');
    });

    document.addEventListener('click', () => {
        menu.classList.add('hidden');
    });

    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.addEventListener('click', () => {
            const selected = opt.getAttribute('data-theme');
            applyTheme(selected);
            menu.classList.add('hidden');
        });
    });
}

function applyTheme(themeMode) {
    currentThemeMode = themeMode;
    localStorage.setItem('portfolio_theme', themeMode);
    document.documentElement.setAttribute('data-theme', themeMode);

    const nameSpan = document.querySelector('.theme-current-name');
    const iconSpan = document.querySelector('.theme-icon');
    if (nameSpan && themeInfo[themeMode]) nameSpan.textContent = themeInfo[themeMode].name;
    if (iconSpan && themeInfo[themeMode]) iconSpan.textContent = themeInfo[themeMode].icon;

    document.querySelectorAll('.theme-option').forEach(opt => {
        if (opt.getAttribute('data-theme') === themeMode) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });

    if (switchThreeJSScene) {
        switchThreeJSScene(themeMode);
    }
}

/* ---------------------------------------------------------------------
   1. Multi-Mode Three.js Interactive 3D Canvas Engine
   ------------------------------------------------------/* ---------------------------------------------------------------------
   1. High-Potency Multi-Mode Three.js Interactive 3D WebGL Physics Engine
   --------------------------------------------------------------------- */
function initThreeJSBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Dynamic Cursor Tracking & Interactive Physics Vectors
    let targetMouseX = 0, targetMouseY = 0;
    let currMouseX = 0, currMouseY = 0;

    // Interactive 3D Point Light following cursor
    const mouseLight = new THREE.PointLight(0x38BDF8, 3, 800);
    scene.add(mouseLight);

    let activeMeshGroup = new THREE.Group();
    scene.add(activeMeshGroup);

    window.addEventListener('mousemove', (e) => {
        targetMouseX = (e.clientX - window.innerWidth / 2);
        targetMouseY = -(e.clientY - window.innerHeight / 2);
    });

    window.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches.length > 0) {
            targetMouseX = (e.touches[0].clientX - window.innerWidth / 2);
            targetMouseY = -(e.touches[0].clientY - window.innerHeight / 2);
        }
    }, { passive: true });

    window.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length > 0) {
            targetMouseX = (e.touches[0].clientX - window.innerWidth / 2);
            targetMouseY = -(e.touches[0].clientY - window.innerHeight / 2);
        }
    }, { passive: true });

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    let updateAnimationStep = null;
    let clock = new THREE.Clock();

    function buildScene(mode) {
        // Dispose existing geometries and materials safely
        while(activeMeshGroup.children.length > 0){ 
            const obj = activeMeshGroup.children[0];
            activeMeshGroup.remove(obj);
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
                if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
                else obj.material.dispose();
            }
        }

        if (mode === 'cyberpunk') {
            // Mode 1: Quantum Vortex Gravity Attractor & Pulsing Morphing Sphere (POINTER TRACKING)
            mouseLight.color.setHex(0x00FF66);

            const count = 1200;
            const geo = new THREE.BufferGeometry();
            const pos = new Float32Array(count * 3);
            const origPos = new Float32Array(count * 3);
            const cols = new Float32Array(count * 3);
            const c1 = new THREE.Color('#00FF66'); // Matrix neon green
            const c2 = new THREE.Color('#00CC52'); // deeper Matrix green

            for (let i = 0; i < count * 3; i += 3) {
                const radius = 250 + Math.random() * 450;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.random() * Math.PI;

                pos[i] = radius * Math.sin(phi) * Math.cos(theta);
                pos[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
                pos[i + 2] = radius * Math.cos(phi);

                origPos[i] = pos[i];
                origPos[i + 1] = pos[i + 1];
                origPos[i + 2] = pos[i + 2];

                const col = Math.random() > 0.4 ? c1 : c2;
                cols[i] = col.r; cols[i + 1] = col.g; cols[i + 2] = col.b;
            }

            geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
            geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
            const pMat = new THREE.PointsMaterial({ size: 4.2, vertexColors: true, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending });
            const pSys = new THREE.Points(geo, pMat);
            activeMeshGroup.add(pSys);

            // Morphing Wireframe Sphere Core
            const orbGeo = new THREE.IcosahedronGeometry(130, 3);
            const orbMat = new THREE.MeshBasicMaterial({ color: 0x00CC52, wireframe: true, transparent: true, opacity: 0.28 });
            const orb = new THREE.Mesh(orbGeo, orbMat);
            orb.position.set(280, 40, -150);
            activeMeshGroup.add(orb);

            // Double Gyroscope Rings
            const ring1Geo = new THREE.TorusGeometry(180, 2, 16, 100);
            const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x00FF66, wireframe: true, transparent: true, opacity: 0.38 });
            const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
            ring1.position.copy(orb.position);
            activeMeshGroup.add(ring1);

            const ring2Geo = new THREE.TorusGeometry(220, 1.8, 16, 100);
            const ring2Mat = new THREE.MeshBasicMaterial({ color: 0x008F3D, wireframe: true, transparent: true, opacity: 0.30 });
            const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
            ring2.position.copy(orb.position);
            ring2.rotation.x = Math.PI / 3;
            activeMeshGroup.add(ring2);

            updateAnimationStep = (time) => {
                pSys.rotation.y = time * 0.15;
                pSys.rotation.x = time * 0.08;

                // Vortex Gravity Pull toward Cursor
                const pArr = geo.attributes.position.array;
                for (let i = 0; i < count * 3; i += 3) {
                    const dx = currMouseX - pArr[i];
                    const dy = currMouseY - pArr[i + 1];
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 220) {
                        const force = (220 - dist) / 220;
                        pArr[i] += dx * force * 0.08;
                        pArr[i + 1] += dy * force * 0.08;
                    } else {
                        pArr[i] += (origPos[i] - pArr[i]) * 0.04;
                        pArr[i + 1] += (origPos[i + 1] - pArr[i + 1]) * 0.04;
                    }
                }
                geo.attributes.position.needsUpdate = true;

                orb.rotation.x = time * 0.4;
                orb.rotation.y = time * 0.6;
                ring1.rotation.z = -time * 0.8;
                ring2.rotation.x = time * 0.5;
            };

        } else if (mode === 'synthwave') {
            // Mode 2: Neon Sunset Horizon & Dynamic Highway Warp Grid (AUTOMATED RETROWAVE)
            mouseLight.color.setHex(0xFF007F);

            const gridGeo = new THREE.PlaneGeometry(2200, 2200, 48, 48);
            const gridMat = new THREE.MeshBasicMaterial({ color: 0xFF007F, wireframe: true, transparent: true, opacity: 0.45 });
            const grid = new THREE.Mesh(gridGeo, gridMat);
            grid.rotation.x = -Math.PI / 2.2;
            grid.position.y = -220;
            grid.position.z = -200;
            activeMeshGroup.add(grid);

            // Wireframe Horizon Sun
            const sunGeo = new THREE.SphereGeometry(180, 28, 28);
            const sunMat = new THREE.MeshBasicMaterial({ color: 0xFF007F, wireframe: true, transparent: true, opacity: 0.22 });
            const sun = new THREE.Mesh(sunGeo, sunMat);
            sun.position.set(0, 80, -650);
            activeMeshGroup.add(sun);

            // Floating Polyhedrons
            const polyGeo = new THREE.IcosahedronGeometry(95, 1);
            const polyMat = new THREE.MeshBasicMaterial({ color: 0x00F0FF, wireframe: true, transparent: true, opacity: 0.4 });
            const poly = new THREE.Mesh(polyGeo, polyMat);
            poly.position.set(-300, 110, -120);
            activeMeshGroup.add(poly);

            const knotGeo = new THREE.TorusKnotGeometry(75, 20, 80, 12);
            const knotMat = new THREE.MeshBasicMaterial({ color: 0xD946EF, wireframe: true, transparent: true, opacity: 0.35 });
            const knot = new THREE.Mesh(knotGeo, knotMat);
            knot.position.set(320, -40, -150);
            activeMeshGroup.add(knot);

            const posAttr = gridGeo.attributes.position;

            updateAnimationStep = (time) => {
                grid.position.z += 3.5;
                if (grid.position.z > 0) grid.position.z = -200;

                for (let i = 0; i < posAttr.count; i++) {
                    const x = posAttr.getX(i);
                    const y = posAttr.getY(i);
                    const z = Math.sin(x * 0.015 + time * 2.5) * 25 + Math.cos(y * 0.015 + time * 2.0) * 20;
                    posAttr.setZ(i, z);
                }
                posAttr.needsUpdate = true;

                sun.rotation.y = time * 0.1;
                poly.rotation.x = time * 0.6;
                poly.rotation.y = time * 0.8;
                knot.rotation.x = time * 0.7;
                knot.rotation.z = time * 0.5;
            };

        } else if (mode === 'constellation') {
            // Mode 3: 3D Rotating DNA Double Helix & Atomic Nucleus (AUTOMATED DNA HELIX)
            mouseLight.color.setHex(0x10B981);

            const helixNodeCount = 180;
            const helixPositions = new Float32Array(helixNodeCount * 3);
            const helixGeo = new THREE.BufferGeometry();

            // Twin DNA Strands A & B
            for (let i = 0; i < helixNodeCount / 2; i++) {
                const t = (i / (helixNodeCount / 2)) * Math.PI * 8;
                const y = (i / (helixNodeCount / 2)) * 600 - 300;
                const radius = 140;

                // Strand A
                helixPositions[i * 6] = Math.cos(t) * radius;
                helixPositions[i * 6 + 1] = y;
                helixPositions[i * 6 + 2] = Math.sin(t) * radius;

                // Strand B (opposite phase)
                helixPositions[i * 6 + 3] = Math.cos(t + Math.PI) * radius;
                helixPositions[i * 6 + 4] = y;
                helixPositions[i * 6 + 5] = Math.sin(t + Math.PI) * radius;
            }

            helixGeo.setAttribute('position', new THREE.BufferAttribute(helixPositions, 3));
            const helixMat = new THREE.PointsMaterial({ color: 0x10B981, size: 7, transparent: true, opacity: 0.95 });
            const helixPoints = new THREE.Points(helixGeo, helixMat);
            helixPoints.position.set(240, 0, -100);
            activeMeshGroup.add(helixPoints);

            // Hydrogen-bond connecting lines between Strand A and Strand B
            const linePositions = new Float32Array((helixNodeCount / 2) * 6);
            const lineGeo = new THREE.BufferGeometry();
            const lineMat = new THREE.LineBasicMaterial({ color: 0x3B82F6, transparent: true, opacity: 0.4, linewidth: 2 });
            const lineMesh = new THREE.LineSegments(lineGeo, lineMat);
            lineMesh.position.copy(helixPoints.position);
            activeMeshGroup.add(lineMesh);

            // Atomic Center Nucleus Box
            const cubeGeo = new THREE.IcosahedronGeometry(90, 1);
            const cubeMat = new THREE.MeshBasicMaterial({ color: 0x10B981, wireframe: true, transparent: true, opacity: 0.35 });
            const cube = new THREE.Mesh(cubeGeo, cubeMat);
            cube.position.set(-280, 40, -120);
            activeMeshGroup.add(cube);

            updateAnimationStep = (time) => {
                helixPoints.rotation.y = time * 0.4;
                helixPoints.rotation.z = Math.sin(time * 0.2) * 0.15;

                // Recompute line bonds
                const posArr = helixPositions;
                const lArr = linePositions;
                for (let i = 0; i < helixNodeCount / 2; i++) {
                    lArr[i * 6] = posArr[i * 6];
                    lArr[i * 6 + 1] = posArr[i * 6 + 1];
                    lArr[i * 6 + 2] = posArr[i * 6 + 2];

                    lArr[i * 6 + 3] = posArr[i * 6 + 3];
                    lArr[i * 6 + 4] = posArr[i * 6 + 4];
                    lArr[i * 6 + 5] = posArr[i * 6 + 5];
                }
                lineGeo.setAttribute('position', new THREE.BufferAttribute(lArr, 3));
                lineGeo.attributes.position.needsUpdate = true;
                lineMesh.rotation.y = helixPoints.rotation.y;
                lineMesh.rotation.z = helixPoints.rotation.z;

                cube.rotation.x = time * 0.5;
                cube.rotation.y = time * 0.6;
            };

        } else if (mode === 'hyperspace') {
            // Mode 4: 3D Concentric Hexagon Wormhole Tunnel (AUTOMATED CONCENTRIC WORMHOLE)
            mouseLight.color.setHex(0xEC4899);

            const ringCount = 20;
            const rings = [];
            const ringGroup = new THREE.Group();

            for (let i = 0; i < ringCount; i++) {
                const rGeo = new THREE.TorusGeometry(80 + i * 18, 2, 6, 6);
                const rMat = new THREE.MeshBasicMaterial({ 
                    color: i % 2 === 0 ? 0xEC4899 : 0xF59E0B, 
                    wireframe: true, 
                    transparent: true, 
                    opacity: 0.4 - (i * 0.015) 
                });
                const rMesh = new THREE.Mesh(rGeo, rMat);
                rMesh.position.z = -i * 55;
                rings.push(rMesh);
                ringGroup.add(rMesh);
            }
            ringGroup.position.set(0, 0, 100);
            activeMeshGroup.add(ringGroup);

            const prismGeo = new THREE.OctahedronGeometry(110, 0);
            const prismMat = new THREE.MeshBasicMaterial({ color: 0xF59E0B, wireframe: true, transparent: true, opacity: 0.4 });
            const prism = new THREE.Mesh(prismGeo, prismMat);
            prism.position.set(0, 0, -350);
            activeMeshGroup.add(prism);

            updateAnimationStep = (time) => {
                rings.forEach((r, idx) => {
                    r.rotation.z = time * 0.3 * (idx % 2 === 0 ? 1 : -1);
                    r.position.z += 3.0;
                    if (r.position.z > 200) r.position.z = -((ringCount - 1) * 55);
                });

                ringGroup.rotation.z = Math.sin(time * 0.2) * 0.2;
                prism.rotation.y = time * 0.8;
                prism.rotation.x = time * 0.6;
            };
        } else if (mode === 'watermelon') {
            // Mode 6: Watermelon UI Lime (Landing-01) Floating Electric Crystal Matrix
            mouseLight.color.setHex(0xA3E635);

            const wmCount = 1000;
            const wmGeo = new THREE.BufferGeometry();
            const wmPos = new Float32Array(wmCount * 3);
            for (let i = 0; i < wmCount * 3; i += 3) {
                wmPos[i] = (Math.random() - 0.5) * 1200;
                wmPos[i + 1] = (Math.random() - 0.5) * 1000;
                wmPos[i + 2] = (Math.random() - 0.5) * 700;
            }
            wmGeo.setAttribute('position', new THREE.BufferAttribute(wmPos, 3));
            const wmMat = new THREE.PointsMaterial({ color: 0xA3E635, size: 4.8, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
            const wmPoints = new THREE.Points(wmGeo, wmMat);
            activeMeshGroup.add(wmPoints);

            // Watermelon Central Crystal Octahedron
            const octGeo = new THREE.OctahedronGeometry(120, 2);
            const octMat = new THREE.MeshBasicMaterial({ color: 0x84CC16, wireframe: true, transparent: true, opacity: 0.35 });
            const crystal = new THREE.Mesh(octGeo, octMat);
            crystal.position.set(260, 40, -120);
            activeMeshGroup.add(crystal);

            const ringGeo = new THREE.TorusGeometry(190, 2, 16, 100);
            const ringMat = new THREE.MeshBasicMaterial({ color: 0xFF3B5C, wireframe: true, transparent: true, opacity: 0.3 });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.copy(crystal.position);
            ring.rotation.x = Math.PI / 3;
            activeMeshGroup.add(ring);

            updateAnimationStep = (time) => {
                wmPoints.rotation.y = time * 0.12;
                wmPoints.rotation.x = Math.sin(time * 0.2) * 0.1;

                crystal.rotation.x = time * 0.5;
                crystal.rotation.y = time * 0.7;
                ring.rotation.z = -time * 0.6;
            };
        }
    }

    let activeSceneMode = currentThemeMode;

    switchThreeJSScene = (newMode) => {
        activeSceneMode = newMode;
        buildScene(newMode);
    };

    buildScene(currentThemeMode);

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        if (activeSceneMode === 'cyberpunk') {
            // ONLY Cyberpunk HUD tracks mouse pointer movement!
            currMouseX += (targetMouseX - currMouseX) * 0.08;
            currMouseY += (targetMouseY - currMouseY) * 0.08;
            mouseLight.position.set(currMouseX, currMouseY, 150);
            camera.position.x = currMouseX * 0.25;
            camera.position.y = currMouseY * 0.25;
        } else {
            // All other 4 themes have stable automated background animations without pointer tracking
            currMouseX = 0;
            currMouseY = 0;
            mouseLight.position.set(0, 0, 250);
            camera.position.x = 0;
            camera.position.y = 0;
        }

        camera.lookAt(scene.position);

        if (updateAnimationStep) updateAnimationStep(elapsedTime);

        renderer.render(scene, camera);
    }

    animate();
}

function initCard3DTilt() {
    const cards = document.querySelectorAll('.glass-card, .project-card, .profile-card, .skill-card, .wm-bento-card');
    cards.forEach(card => {
        card.classList.add('glass-glare-card');
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--glare-x', `${(x / rect.width) * 100}%`);
            card.style.setProperty('--glare-y', `${(y / rect.height) * 100}%`);

            const centerX = x - rect.width / 2;
            const centerY = y - rect.height / 2;
            const rotateX = (-centerY / rect.height) * 10;
            const rotateY = (centerX / rect.width) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        });
    });
}

/* ---------------------------------------------------------------------
   2. Cyberpunk Typing Effect
   --------------------------------------------------------------------- */
function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const titles = [
        "Programmer",
        "Coder",
        "Developer",
        "Electronics Engineer",
        "Building Intelligent Systems"
    ];

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentTitle = titles[titleIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 30 : 65;

        if (!isDeleting && charIndex === currentTitle.length) {
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % titles.length;
            speed = 300;
        }

        setTimeout(type, speed);
    }

    type();
}

/* ---------------------------------------------------------------------
   3. Command Palette Modal Engine (Cmd + K / Ctrl + K / '/' key)
   --------------------------------------------------------------------- */
function initCommandPalette() {
    const backdrop = document.getElementById('cmd-palette-backdrop');
    const input = document.getElementById('cmd-input');
    const triggerBtns = [document.getElementById('cmd-trigger-btn'), document.getElementById('cmd-hero-btn')];

    triggerBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => toggleCommandPalette(true));
        }
    });

    if (backdrop) {
        backdrop.addEventListener('click', () => toggleCommandPalette(false));
    }

    window.addEventListener('keydown', (e) => {
        const activeTag = document.activeElement ? document.activeElement.tagName : '';
        if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') {
            if (e.key === 'Escape') toggleCommandPalette(false);
            return;
        }

        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            toggleCommandPalette(true);
        } else if (e.key === '/') {
            e.preventDefault();
            toggleCommandPalette(true);
        } else if (e.key === 'Escape') {
            toggleCommandPalette(false);
        }
    });

    if (input) {
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            document.querySelectorAll('.cmd-item').forEach(item => {
                const text = item.textContent.toLowerCase();
                item.style.display = text.includes(query) ? 'flex' : 'none';
            });
        });
    }

    document.querySelectorAll('.cmd-item').forEach(item => {
        item.addEventListener('click', () => {
            const action = item.getAttribute('data-action');
            if (action === 'nav') {
                const target = item.getAttribute('data-target');
                toggleCommandPalette(false);
                if (target) {
                    navigateToPage(target);
                }
            } else if (action === 'link') {
                const url = item.getAttribute('data-url');
                toggleCommandPalette(false);
                if (url) window.open(url, '_blank');
            } else if (action === 'copy-email') {
                toggleCommandPalette(false);
                copyTextToClipboard('x.nefle@gmail.com');
                alert('⚡ Copied x.nefle@gmail.com to clipboard!');
            }
        });
    });
}

function toggleCommandPalette(show) {
    const backdrop = document.getElementById('cmd-palette-backdrop');
    const input = document.getElementById('cmd-input');
    if (!backdrop) return;

    if (show) {
        backdrop.classList.remove('hidden');
        if (input) {
            input.value = '';
            input.focus();
        }
    } else {
        backdrop.classList.add('hidden');
    }
}

/* ---------------------------------------------------------------------
   4. Real Code Inspector Sandbox Switcher
   --------------------------------------------------------------------- */
const skillsData = [
    { name: 'Python', category: 'languages', icon: '🐍' },
    { name: 'JavaScript', category: 'languages', icon: '⚡' },
    { name: 'TypeScript', category: 'languages', icon: '📘' },
    { name: 'C / C++', category: 'languages', icon: '⚙️' },
    { name: 'Bash / Shell', category: 'languages', icon: '💻' },
    { name: 'FastAPI', category: 'ai-backend', icon: '🚀' },
    { name: 'Flask', category: 'ai-backend', icon: '🌶️' },
    { name: 'Node.js', category: 'ai-backend', icon: '🟢' },
    { name: 'Express', category: 'ai-backend', icon: '🌐' },
    { name: 'PyTorch / ML', category: 'ai-backend', icon: '🧠' },
    { name: 'React', category: 'frontend', icon: '⚛️' },
    { name: 'Next.js', category: 'frontend', icon: '▲' },
    { name: 'Vite', category: 'frontend', icon: '⚡' },
    { name: 'Three.js', category: 'frontend', icon: '📐' },
    { name: 'Tailwind CSS', category: 'frontend', icon: '🎨' },
    { name: 'PostgreSQL', category: 'devops', icon: '🐘' },
    { name: 'MongoDB', category: 'devops', icon: '🍃' },
    { name: 'Docker', category: 'devops', icon: '🐳' },
    { name: 'Git & GitHub', category: 'devops', icon: '🐙' },
    { name: 'Linux / Ubuntu', category: 'devops', icon: '🐧' }
];


function initSkillsMatrix() {
    document.querySelectorAll('.skill-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const category = tab.getAttribute('data-category');
            document.querySelectorAll('.skill-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderSkillsGrid(category);
        });
    });

    renderSkillsGrid('all');
}

function renderSkillsGrid(filterCategory) {
    const container = document.getElementById('skills-container');
    if (!container) return;

    container.innerHTML = '';
    const filtered = filterCategory === 'all' 
        ? skillsData 
        : skillsData.filter(s => s.category === filterCategory);

    filtered.forEach(skill => {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.innerHTML = `
            <span class="skill-icon">${skill.icon}</span>
            <span class="skill-name">${skill.name}</span>
        `;
        container.appendChild(card);
    });
}

/* ---------------------------------------------------------------------
   7. Upgraded Hacker Lab Terminal Engine
   --------------------------------------------------------------------- */
function initTerminal() {
    const input = document.getElementById('terminal-input');
    const body = document.getElementById('terminal-body');
    if (!input || !body) return;

    const availableCmds = ['about', 'projects', 'skills', 'contact', 'neofetch', 'sudo', 'clear', 'matrix', 'whoami', 'date', 'help'];

    body.addEventListener('click', () => {
        input.focus();
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            e.preventDefault();
            const curr = input.value.trim().toLowerCase();
            if (!curr) return;

            const matches = availableCmds.filter(c => c.startsWith(curr));
            if (matches.length === 1) {
                input.value = matches[0];
            } else if (matches.length > 1) {
                appendTerminalLine(`Matches: ${matches.join('  ')}`, 't-info');
            }
        } else if (e.key === 'Enter') {
            const command = input.value.trim();
            if (command) {
                appendTerminalLine(`nila@cyber ~ % ${command}`, 't-cmd');
                executeTerminalCommand(command);
                input.value = '';
                body.scrollTop = body.scrollHeight;
            }
        }
    });
}

function appendTerminalLine(text, className = 't-output') {
    const body = document.getElementById('terminal-body');
    if (!body) return;

    const line = document.createElement('div');
    line.className = `t-line ${className}`;
    line.innerHTML = text;
    
    const inputRow = body.querySelector('.t-input-row');
    body.insertBefore(line, inputRow);
}

function executeTerminalCommand(fullCmd) {
    const parts = fullCmd.trim().split(/\\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts[1] ? parts[1].toLowerCase() : '';
    switch (cmd) {
        case 'help':
            appendTerminalLine('Available Commands:', 't-info');
            appendTerminalLine('  about       - Display Nila profile and background', 't-output');
            appendTerminalLine('  projects    - List Nila featured projects', 't-output');
            appendTerminalLine('  skills      - Show the portfolio skills categories', 't-output');
            appendTerminalLine('  contact     - Display email address', 't-output');
            appendTerminalLine('  neofetch    - Display NILA system profile', 't-output');
            appendTerminalLine('  whoami      - Display current identity', 't-output');
            appendTerminalLine('  matrix      - Trigger hacker-style code rain', 't-output');
            appendTerminalLine('  date        - Display current system time', 't-output');
            appendTerminalLine('  sudo        - Request root permissions', 't-output');
            appendTerminalLine('  clear       - Clear terminal output', 't-output');
            break;
        case 'about':
            appendTerminalLine('Nila — Programmer, Coder, and Developer.', 't-info');
            appendTerminalLine('Field of study: Electronics.', 't-output');
            appendTerminalLine('Interested in programming, software development, intelligent systems, desktop agents, and web platforms.', 't-output');
            break;
        case 'projects':
            appendTerminalLine('1. ALBERIA — Game archive and discovery platform.', 't-output');
            appendTerminalLine('2. Gaming Currency Shop — Storefront with Telegram order-registration bot.', 't-output');
            appendTerminalLine('3. Hacker Community Platform — Collaboration, coding, and technical exchange.', 't-output');
            appendTerminalLine('4. Nila Intelligent Desktop Agent — Programming and PC assistant inspired by JARVIS.', 't-output');
            break;
        case 'skills':
            appendTerminalLine('Explore the Skills section of this portfolio for the complete technology and skills matrix.', 't-output');
            break;
        case 'contact':
            appendTerminalLine('Email: x.nefle@gmail.com', 't-output');
            break;
        case 'whoami':
            appendTerminalLine('nila — Programmer / Coder / Developer', 't-output');
            break;
        case 'neofetch':
            appendTerminalLine(`
<span class="t-cmd">       .---.       </span>  <strong style="color:var(--cyan-primary)">nila@cyber-system</strong>
<span class="t-cmd">      /     \\      </span>  -------------------
<span class="t-cmd">     |  N I  |     </span>  <strong>Identity</strong>: Nila
<span class="t-cmd">      \\  ==  /     </span>  <strong>Role</strong>: Programmer • Coder • Developer
<span class="t-cmd">       \`---'       </span>  <strong>Field</strong>: Electronics
                         <strong>Focus</strong>: Software & Intelligent Systems
                         <strong>Email</strong>: x.nefle@gmail.com
            `, 't-system');
            break;
        case 'matrix':
            appendTerminalLine('Initiating cyber code stream...', 't-cmd');
            let count = 0;
            const matrixInterval = setInterval(() => {
                const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*';
                let str = '';
                for (let i = 0; i < 45; i++) str += chars.charAt(Math.floor(Math.random() * chars.length));
                appendTerminalLine(str, 't-output');
                count++;
                if (count > 8) clearInterval(matrixInterval);
            }, 120);
            break;
        case 'date':
            appendTerminalLine(new Date().toString(), 't-output');
            break;
        case 'sudo':
            appendTerminalLine('Permission denied: root access is not available in this portfolio shell.', 't-error');
            break;
        case 'clear':
            const body = document.getElementById('terminal-body');
            if (body) body.querySelectorAll('.t-line:not(.t-input-row)').forEach(l => l.remove());
            break;
        default:
            appendTerminalLine(`zsh: command not found: ${cmd}. Type 'help' for commands.`, 't-error');
            break;
    }
}

/* ---------------------------------------------------------------------
   8. Contact Form Simulator & Utility Copy Fallback
   --------------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('form-status');
        if (!status) return;

        status.classList.remove('hidden');
        status.className = 'form-status success';
        status.textContent = '⚡ Thank you! Your message has been received. Nila will get back to you shortly.';
        
        form.reset();

        setTimeout(() => {
            status.classList.add('hidden');
        }, 5000);
    });
}

function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {
            fallbackCopyText(text);
        });
    } else {
        fallbackCopyText(text);
    }
}

function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
        document.execCommand('copy');
    } catch (err) {
        console.warn('Fallback copy failed', err);
    }
    document.body.removeChild(textarea);
}

/* ---------------------------------------------------------------------
   9. Watermelon UI Interactive AI Assistant Component
   --------------------------------------------------------------------- */
function initScrollReveal() {
    const targets = document.querySelectorAll('.wm-bento-card, .project-card, .skill-card, .arch-node, .wm-stat-item, .contact-container, .watermelon-ui-component');
    targets.forEach(el => el.classList.add('reveal-on-scroll'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    targets.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------------------
   11. Animated Telemetry Stat Counters
   --------------------------------------------------------------------- */
function initTelemetryCounters() {
    const statsContainer = document.querySelector('.wm-telemetry-strip');
    if (!statsContainer) return;

    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
            hasAnimated = true;
            document.querySelectorAll('.wm-stat-val').forEach(el => {
                const text = el.textContent.trim();
                const match = text.match(/^([\d.]+)(.*)$/);
                if (!match) return;

                const targetVal = parseFloat(match[1]);
                const suffix = match[2];
                const isFloat = match[1].includes('.');
                let startVal = 0;
                const duration = 1600;
                const startTime = performance.now();

                function updateCounter(now) {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                    const current = startVal + (targetVal - startVal) * easeProgress;

                    el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        el.textContent = text;
                    }
                }

                requestAnimationFrame(updateCounter);
            });
        }
    }, { threshold: 0.3 });

    observer.observe(statsContainer);
}

/* ---------------------------------------------------------------------
   12. Magnetic Physics CTA Buttons
   --------------------------------------------------------------------- */
function initMagneticButtons() {
    const btns = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-nav, .wm-send-btn');
    btns.forEach(btn => {
        btn.classList.add('btn-magnetic');
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });
}

/* ---------------------------------------------------------------------
   13. Custom Morphing Fluid Cursor Engine
   --------------------------------------------------------------------- */
function initCustomCursor() {
    const cursor = document.getElementById('custom-cursor');
    const dot = document.getElementById('custom-cursor-dot');
    if (!cursor || !dot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate3d(calc(${mouseX}px - 50%), calc(${mouseY}px - 50%), 0)`;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursor.style.transform = `translate3d(calc(${cursorX}px - 50%), calc(${cursorY}px - 50%), 0)`;
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverables = document.querySelectorAll('a, button, .project-card, .wm-bento-card, .skill-card, .ci-tab, .arch-tab, .cmd-item');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
    });
}

/* ---------------------------------------------------------------------
   14. Interactive Project Expansion Modals Engine
   --------------------------------------------------------------------- */
const projectDetailsMap = {
    'alberia': {
        category: 'GAME ARCHIVE PLATFORM',
        title: 'ALBERIA — Game Archive',
        description: 'A comprehensive game archive and discovery platform presenting a wide collection of video games through organized categories, detailed game pages, descriptions, and visual content.',
        stat1: 'Web Platform', stat1Lbl: 'PROJECT TYPE',
        stat2: 'Game Archive', stat2Lbl: 'CORE PURPOSE',
        stat3: 'ALBERIA', stat3Lbl: 'PROJECT',
        highlights: ['Organized catalog for a diverse collection of video games.', 'Dedicated pages to present game details, descriptions, and media.', 'Designed to make browsing and discovery clear and accessible.'],
        stack: ['Web Development', 'Catalog UI', 'Game Archive', 'UI/UX']
    },
    'gaming-shop': {
        category: 'GAMING E-COMMERCE',
        title: 'Gaming Currency Shop',
        description: 'A gaming-focused storefront for Call of Duty CP and multiple types of game currencies, gems, coins, and digital balances, connected with a Telegram bot for order registration and customer workflow.',
        stat1: 'E-Commerce', stat1Lbl: 'PROJECT TYPE',
        stat2: 'Telegram Bot', stat2Lbl: 'INTEGRATION',
        stat3: 'Order Flow', stat3Lbl: 'CORE PURPOSE',
        highlights: ['Product presentation for digital game currencies and top-ups.', 'Telegram bot integration to register customer orders.', 'Connected storefront and order-management workflow concept.'],
        stack: ['Web Store', 'Telegram Bot', 'Order Management', 'Digital Products']
    },
    'hacker-platform': {
        category: 'CYBER COLLABORATION PLATFORM',
        title: 'Hacker Community Platform',
        description: 'A collaborative platform for hackers and developers to gather, share knowledge, code together, exchange ideas, and coordinate ambitious technical projects.',
        stat1: 'Community', stat1Lbl: 'PROJECT TYPE',
        stat2: 'Collaboration', stat2Lbl: 'CORE FUNCTION',
        stat3: 'Cyber Tech', stat3Lbl: 'DOMAIN',
        highlights: ['Space for technical discussions and collective problem-solving.', 'Encourages knowledge exchange and collaborative coding.', 'Designed to help teams combine expertise on larger projects.'],
        stack: ['Community Platform', 'Programming', 'Collaboration', 'Cybersecurity']
    },
    'nila-agent': {
        category: 'AI DESKTOP AGENT',
        title: 'Nila — Intelligent Desktop Agent',
        description: 'An all-purpose computer assistant concept inspired by JARVIS from Iron Man, aimed at supporting programming, desktop workflows, task interpretation, and automation.',
        stat1: 'AI Agent', stat1Lbl: 'PROJECT TYPE',
        stat2: 'Desktop', stat2Lbl: 'ENVIRONMENT',
        stat3: 'JARVIS', stat3Lbl: 'INSPIRATION',
        highlights: ['Programming-focused assistance alongside general PC tasks.', 'Support for executing and automating repetitive workflows.', 'Vision for a flexible agent that interacts with desktop tools.'],
        stack: ['AI Agent', 'Desktop Automation', 'Programming Assistant', 'Workflow Support']
    }
};

function initProjectModals() {
    const backdrop = document.getElementById('project-modal-backdrop');
    const closeBtn = document.getElementById('pm-close-btn');
    if (!backdrop || !closeBtn) return;

    function closeModal() {
        backdrop.classList.add('hidden');
        document.body.style.overflow = '';
    }

    function openModal() {
        backdrop.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    closeBtn.addEventListener('click', closeModal);
    backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !backdrop.classList.contains('hidden')) closeModal();
    });

    document.querySelectorAll('.project-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            
            const matchedKey = card.dataset.projectId || 'alberia';

            const details = projectDetailsMap[matchedKey];
            if (!details) return;

            document.getElementById('pm-category').textContent = details.category;
            document.getElementById('pm-title').textContent = details.title;
            document.getElementById('pm-description').textContent = details.description;
            
            document.getElementById('pm-stat1').textContent = details.stat1;
            document.querySelectorAll('.pm-stat-lbl')[0].textContent = details.stat1Lbl;
            document.getElementById('pm-stat2').textContent = details.stat2;
            document.querySelectorAll('.pm-stat-lbl')[1].textContent = details.stat2Lbl;
            document.getElementById('pm-stat3').textContent = details.stat3;
            document.querySelectorAll('.pm-stat-lbl')[2].textContent = details.stat3Lbl;

            const highlightsList = document.getElementById('pm-highlights');
            highlightsList.innerHTML = details.highlights.map(h => `<li>${h}</li>`).join('');

            const stackContainer = document.getElementById('pm-stack');
            stackContainer.innerHTML = details.stack.map(s => `<span>${s}</span>`).join('');

            openModal();
        });
    });
}

/* ---------------------------------------------------------------------
   15. Web Audio Synthesizer Sci-Fi SFX Engine
   --------------------------------------------------------------------- */
function initWebAudioSFX() {
    let audioCtx = null;
    let isMuted = localStorage.getItem('portfolio_sfx_muted') === 'true';

    const toggleBtn = document.getElementById('sound-toggle-btn');
    const icon = document.getElementById('sfx-status-icon');

    function updateToggleUI() {
        if (icon) {
            icon.textContent = isMuted ? '🔇' : '🔊';
        }
        if (toggleBtn) {
            toggleBtn.setAttribute('title', isMuted ? 'Unmute Web Audio SFX' : 'Mute Web Audio SFX');
        }
    }
    updateToggleUI();

    function initCtx() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                audioCtx = new AudioContext();
            }
        }
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    window.addEventListener('pointerdown', initCtx, { once: true });
    window.addEventListener('keydown', initCtx, { once: true });

    function playTone(freq, type, duration, startGain = 0.02) {
        if (isMuted || !audioCtx) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
            
            gain.gain.setValueAtTime(startGain, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            // Ignore audio context autoplay restrictions
        }
    }

    function playHoverSFX() {
        playTone(920, 'sine', 0.04, 0.012);
    }

    function playClickSFX() {
        playTone(380, 'triangle', 0.07, 0.025);
    }

    function playTerminalBeep() {
        playTone(650, 'square', 0.03, 0.008);
    }

    function playSweepSFX() {
        if (isMuted || !audioCtx) return;
        try {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(220, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(780, audioCtx.currentTime + 0.2);

            gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.2);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + 0.2);
        } catch (e) {}
    }

    // Attach interaction listeners
    const hoverTargets = document.querySelectorAll('button, a, .project-card, .wm-bento-card, .skill-card, .ci-tab, .arch-tab');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', playHoverSFX);
        el.addEventListener('click', playClickSFX);
    });

    const termInput = document.getElementById('terminal-input');
    if (termInput) {
        termInput.addEventListener('keydown', playTerminalBeep);
    }

    document.querySelectorAll('.theme-option').forEach(opt => {
        opt.addEventListener('click', playSweepSFX);
    });

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            localStorage.setItem('portfolio_sfx_muted', isMuted);
            updateToggleUI();
            if (!isMuted) {
                initCtx();
                playTone(523.25, 'sine', 0.1, 0.03); // C5 confirmation tone
            }
        });
    }

    window.playSweepSFX = playSweepSFX;
}

/* ---------------------------------------------------------------------
   Legacy simulator removed during Nila customization
   --------------------------------------------------------------------- */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const mobileCmdBtn = document.getElementById('mobile-cmd-btn');
    const mobileSfxBtn = document.getElementById('mobile-sfx-btn');

    if (!toggleBtn || !drawer) return;

    function openDrawer() {
        toggleBtn.classList.add('active');
        drawer.classList.remove('hidden');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        toggleBtn.classList.remove('active');
        drawer.classList.add('hidden');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    toggleBtn.addEventListener('click', () => {
        if (drawer.classList.contains('hidden')) {
            openDrawer();
        } else {
            closeDrawer();
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeDrawer();
        });
    });

    if (mobileCmdBtn) {
        mobileCmdBtn.addEventListener('click', () => {
            closeDrawer();
            const cmdBtn = document.getElementById('cmd-trigger-btn');
            if (cmdBtn) cmdBtn.click();
        });
    }

    if (mobileSfxBtn) {
        mobileSfxBtn.addEventListener('click', () => {
            const sfxBtn = document.getElementById('sound-toggle-btn');
            if (sfxBtn) sfxBtn.click();
            const sfxIcon = document.getElementById('mobile-sfx-icon');
            const mainIcon = document.getElementById('sfx-status-icon');
            if (sfxIcon && mainIcon) sfxIcon.textContent = mainIcon.textContent;
        });
    }

    const mobileThemeSelect = document.getElementById('mobile-theme-select');
    if (mobileThemeSelect) {
        mobileThemeSelect.addEventListener('change', (e) => {
            const targetTheme = e.target.value;
            const themeOpt = document.querySelector(`.theme-option[data-theme="${targetTheme}"]`);
            if (themeOpt) themeOpt.click();
            closeDrawer();
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
            closeDrawer();
        }
    });
}


