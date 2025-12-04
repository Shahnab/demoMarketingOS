import React, { useState, useEffect, useRef } from 'react';
import { VaultFile } from '../../types';
import { MOCK_FILES } from '../../constants';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- 3D View Component (Three.js Implementation) ---
const Vault3DView: React.FC<{ 
    files: VaultFile[]; 
    onNodeClick: (fileId: string) => void;
    selectedFileId: string | null;
}> = ({ files, onNodeClick, selectedFileId }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
    const sceneRef = useRef<THREE.Scene | null>(null);
    const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
    const controlsRef = useRef<OrbitControls | null>(null);
    const nodesRef = useRef<{ mesh: THREE.Group, fileId: string }[]>([]); 
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const [hoveredNode, setHoveredNode] = useState<{ x: number, y: number, file: VaultFile } | null>(null);

    // Premium Dark Mode Palette
    const CATEGORY_COLORS: Record<string, number> = {
        'Business': 0x3b82f6, // Electric Blue
        'Market': 0x10b981,   // Neon Green
        'Brand': 0xd946ef,    // Magenta
        'Creative': 0xf59e0b, // Amber
        'Default': 0x94a3b8   // Slate
    };

    const CLUSTER_CENTERS: Record<string, THREE.Vector3> = {
        'Business': new THREE.Vector3(15, 5, 5),
        'Market': new THREE.Vector3(-15, 5, -5),
        'Brand': new THREE.Vector3(0, -10, 5),
        'Creative': new THREE.Vector3(8, -5, -15)
    };

    useEffect(() => {
        if (!containerRef.current) return;

        // --- Init Scene ---
        const scene = new THREE.Scene();
        // Deep fog for endless space feel
        scene.fog = new THREE.FogExp2(0x050505, 0.015); 
        sceneRef.current = scene;

        // --- Init Camera ---
        const camera = new THREE.PerspectiveCamera(75, containerRef.current.clientWidth / containerRef.current.clientHeight, 0.1, 1000);
        camera.position.set(0, 5, 45); // Slightly elevated view
        cameraRef.current = camera;

        // --- Init Renderer ---
        const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setClearColor(0x000000, 0); // Transparent to let CSS background show
        containerRef.current.appendChild(renderer.domElement);
        rendererRef.current = renderer;

        // --- Init Controls ---
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.rotateSpeed = 0.4;
        controls.minDistance = 10;
        controls.maxDistance = 90;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.3;
        controlsRef.current = controls;

        // --- Lighting ---
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); 
        scene.add(ambientLight);
        
        // Dynamic Point Lights for Glow
        const lights = [
            { color: 0x3b82f6, pos: [20, 20, 20] },
            { color: 0xd946ef, pos: [-20, -10, 10] },
            { color: 0xf59e0b, pos: [0, 15, -20] }
        ];

        lights.forEach(l => {
            const light = new THREE.PointLight(l.color, 2.0, 100);
            light.position.set(l.pos[0], l.pos[1], l.pos[2]);
            scene.add(light);
        });

        // --- Spatial Grids (The "Cyber" Look) ---
        // 1. Floor Grid
        const gridFloor = new THREE.GridHelper(100, 40, 0x333333, 0x111111);
        gridFloor.position.y = -15;
        (gridFloor.material as THREE.Material).transparent = true;
        (gridFloor.material as THREE.Material).opacity = 0.2;
        scene.add(gridFloor);

        // 2. Ceiling Grid (Faint reflection)
        const gridCeil = new THREE.GridHelper(100, 20, 0x222222, 0x050505);
        gridCeil.position.y = 25;
        (gridCeil.material as THREE.Material).transparent = true;
        (gridCeil.material as THREE.Material).opacity = 0.1;
        scene.add(gridCeil);

        // --- Background Particles (Data Dust) ---
        const particlesGeo = new THREE.BufferGeometry();
        const particleCount = 400;
        const posArray = new Float32Array(particleCount * 3);
        
        for(let i=0; i<particleCount * 3; i++) {
            posArray[i] = (Math.random() - 0.5) * 120;
        }
        
        particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        const particlesMat = new THREE.PointsMaterial({
            size: 0.15,
            color: 0x444444, // Dark grey dust
            transparent: true,
            opacity: 0.4,
            blending: THREE.AdditiveBlending
        });
        const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
        scene.add(particlesMesh);


        // --- Create Nodes & Sub-nodes ---
        const nodeGroups: { mesh: THREE.Group, fileId: string }[] = [];
        const filesByCategory: Record<string, THREE.Vector3[]> = {};

        files.forEach((file) => {
            const group = new THREE.Group();
            const color = CATEGORY_COLORS[file.category] || CATEGORY_COLORS['Default'];
            
            // 1. Main Sphere (Glassy Look)
            const geometry = new THREE.SphereGeometry(0.7, 32, 32);
            const material = new THREE.MeshPhysicalMaterial({ 
                color: color,
                emissive: color,
                emissiveIntensity: 0.4,
                metalness: 0.9,
                roughness: 0.1,
                clearcoat: 1.0,
                clearcoatRoughness: 0.1,
                transmission: 0.2, // Glass-like
                opacity: 0.9,
                transparent: true
            });
            const mainMesh = new THREE.Mesh(geometry, material);
            mainMesh.userData = { id: file.id, file: file, isMain: true }; 
            group.add(mainMesh);

            // 2. Inner Core (Glow)
            const coreGeo = new THREE.SphereGeometry(0.3, 16, 16);
            const coreMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
            const coreMesh = new THREE.Mesh(coreGeo, coreMat);
            group.add(coreMesh);

            // 3. Sub-nodes (Data Satellites)
            const subNodeCount = Math.floor(Math.random() * 3) + 2;
            const subGeometry = new THREE.SphereGeometry(0.12, 16, 16);
            const subMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 });
            
            for(let i=0; i<subNodeCount; i++) {
                const subMesh = new THREE.Mesh(subGeometry, subMaterial);
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.random() * Math.PI;
                const radius = 1.4 + Math.random() * 0.8;
                
                subMesh.position.set(
                    radius * Math.sin(phi) * Math.cos(theta),
                    radius * Math.sin(phi) * Math.sin(theta),
                    radius * Math.cos(phi)
                );
                
                // Laser Connection
                const lineGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,0,0), subMesh.position]);
                const lineMat = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: 0.2 });
                const line = new THREE.Line(lineGeo, lineMat);
                
                group.add(subMesh);
                group.add(line);
                
                subMesh.userData = { 
                    orbitSpeed: 0.005 + Math.random() * 0.015, 
                    orbitAxis: new THREE.Vector3(Math.random(), Math.random(), Math.random()).normalize(),
                };
            }

            // Position Group
            const center = CLUSTER_CENTERS[file.category] || new THREE.Vector3(0,0,0);
            const spread = 12;
            group.position.set(
                center.x + (Math.random() - 0.5) * spread,
                center.y + (Math.random() - 0.5) * spread,
                center.z + (Math.random() - 0.5) * spread
            );

            if (!filesByCategory[file.category]) filesByCategory[file.category] = [];
            filesByCategory[file.category].push(group.position);

            scene.add(group);
            nodeGroups.push({ mesh: group, fileId: file.id });
        });
        nodesRef.current = nodeGroups;

        // --- Create Connections (Neural Web) ---
        Object.entries(filesByCategory).forEach(([category, positions]) => {
             const color = CATEGORY_COLORS[category] || 0xffffff;
             const lineMat = new THREE.LineBasicMaterial({ 
                 color: color, 
                 transparent: true, 
                 opacity: 0.15,
                 blending: THREE.AdditiveBlending
             });

             const lineGeo = new THREE.BufferGeometry();
             const points: number[] = [];
             
             for(let i=0; i<positions.length; i++) {
                 // Connect to nearest neighbors for cleaner graph
                 for(let j=i+1; j<Math.min(i+3, positions.length); j++) {
                     points.push(positions[i].x, positions[i].y, positions[i].z);
                     points.push(positions[j].x, positions[j].y, positions[j].z);
                 }
             }
             
             lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
             const lines = new THREE.LineSegments(lineGeo, lineMat);
             scene.add(lines);
        });

        // --- Animation Loop ---
        const animate = () => {
            requestAnimationFrame(animate);
            if (controlsRef.current) controlsRef.current.update();
            
            // Rotate particles slowly
            particlesMesh.rotation.y += 0.0005;

            nodeGroups.forEach(node => {
                 const group = node.mesh;
                 const isSelected = node.fileId === selectedFileId;

                 // Pulse Main Node
                 const mainMesh = group.children[0] as THREE.Mesh;
                 if (isSelected) {
                     const scale = 1.3 + Math.sin(Date.now() * 0.005) * 0.1;
                     mainMesh.scale.set(scale, scale, scale);
                     // @ts-ignore
                     if(mainMesh.material.emissiveIntensity) mainMesh.material.emissiveIntensity = 2.0; 
                 } else {
                     mainMesh.scale.set(1, 1, 1);
                     // @ts-ignore
                     if(mainMesh.material.emissiveIntensity) mainMesh.material.emissiveIntensity = 0.4;
                 }

                 // Orbit Sub-nodes
                 group.children.forEach((child, idx) => {
                     if (idx > 1 && child instanceof THREE.Mesh) { // Skip main & core
                         const data = child.userData;
                         if (data.orbitAxis) {
                             child.position.applyAxisAngle(data.orbitAxis, data.orbitSpeed);
                         }
                     }
                 });
                 
                 // Float effect
                 group.position.y += Math.sin(Date.now() * 0.001 + group.id) * 0.005;
                 group.rotation.y += 0.001;
            });

            if (rendererRef.current && sceneRef.current && cameraRef.current) {
                rendererRef.current.render(sceneRef.current, cameraRef.current);
            }
        };
        animate();

        // --- Cleanup ---
        const handleResize = () => {
            if (containerRef.current && cameraRef.current && rendererRef.current) {
                const w = containerRef.current.clientWidth;
                const h = containerRef.current.clientHeight;
                cameraRef.current.aspect = w / h;
                cameraRef.current.updateProjectionMatrix();
                rendererRef.current.setSize(w, h);
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (containerRef.current && rendererRef.current) {
                containerRef.current.removeChild(rendererRef.current.domElement);
            }
            rendererRef.current?.dispose();
        };
    }, [files]); 

    // --- Interaction Handlers ---
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current || !cameraRef.current) return;
        
        const rect = containerRef.current.getBoundingClientRect();
        mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, cameraRef.current);
        const mainMeshes = nodesRef.current.map(n => n.mesh.children[0]); // Raycast against main sphere
        const intersects = raycaster.intersectObjects(mainMeshes);

        if (intersects.length > 0) {
            const object = intersects[0].object;
            const file = object.userData.file as VaultFile;
            
            if(controlsRef.current) controlsRef.current.autoRotate = false;

            setHoveredNode({
                x: e.clientX,
                y: e.clientY,
                file: file
            });
            document.body.style.cursor = 'pointer';
        } else {
            if(controlsRef.current) controlsRef.current.autoRotate = true;
            setHoveredNode(null);
            document.body.style.cursor = 'default';
        }
    };

    const handleClick = (e: React.MouseEvent) => {
        if (!containerRef.current || !cameraRef.current) return;
         const rect = containerRef.current.getBoundingClientRect();
         mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
         mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
 
         raycaster.setFromCamera(mouse, cameraRef.current);
         const mainMeshes = nodesRef.current.map(n => n.mesh.children[0]);
         const intersects = raycaster.intersectObjects(mainMeshes);
 
         if (intersects.length > 0) {
             const object = intersects[0].object;
             const fileId = object.userData.id;
             onNodeClick(fileId);
         }
    };

    return (
        <div 
            ref={containerRef} 
            className="flex-1 relative overflow-hidden bg-[#050505]" // Deep Dark Background
            onMouseMove={handleMouseMove}
            onClick={handleClick}
        >
             {/* Premium Radial Background */}
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1e1b4b_0%,_#020617_80%)] pointer-events-none opacity-40"></div>
             
             {/* Grid Overlay for Texture */}
             <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

             {/* HUD Elements */}
             <div className="absolute bottom-6 left-6 pointer-events-none bg-black/60 backdrop-blur-xl p-4 rounded-2xl border border-white/10 max-w-xs shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                    <div className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Semantic Space</div>
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <div className="text-xs text-neutral-300 font-light leading-relaxed">
                    Visualizing <span className="text-white font-medium">{files.length}</span> active data nodes.
                    <br/>
                    Clusters represent contextual similarity.
                </div>
             </div>

             {/* Hover Tooltip (Glassmorphism) */}
             {hoveredNode && (
                 <div 
                    className="fixed z-50 pointer-events-none bg-black/80 border border-white/20 p-4 rounded-xl backdrop-blur-xl shadow-[0_0_30px_rgba(59,130,246,0.3)] transform -translate-x-1/2 -translate-y-[130%]"
                    style={{ left: hoveredNode.x, top: hoveredNode.y }}
                 >
                     <div className="flex items-center gap-2 mb-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#' + CATEGORY_COLORS[hoveredNode.file.category].toString(16), boxShadow: `0 0 10px #${CATEGORY_COLORS[hoveredNode.file.category].toString(16)}` }}></span>
                        <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">{hoveredNode.file.category}</div>
                     </div>
                     <div className="text-sm text-white font-medium tracking-wide">{hoveredNode.file.name}</div>
                     <div className="text-[10px] text-neutral-500 mt-1 flex gap-2">
                        {hoveredNode.file.tags.slice(0, 2).map(tag => (
                            <span key={tag} className="bg-white/10 px-1.5 py-0.5 rounded text-white/80">{tag}</span>
                        ))}
                     </div>
                 </div>
             )}
        </div>
    );
};


export const VaultApp: React.FC = () => {
  const [files, setFiles] = useState<VaultFile[]>(MOCK_FILES);
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | '3d'>('list');

  const selectedFile = files.find(f => f.id === selectedFileId);

  // Calculate readiness score
  const readinessScore = Math.min(100, files.length * 20 + 15);

  const getExtendedAnalysis = (file: VaultFile) => {
      // Mock generator for detailed analysis cards
      const categoryTheme = {
          'Business': { color: 'text-blue-400', bg: 'bg-blue-500' },
          'Market': { color: 'text-green-400', bg: 'bg-green-500' },
          'Brand': { color: 'text-purple-400', bg: 'bg-purple-500' },
          'Creative': { color: 'text-amber-400', bg: 'bg-amber-500' }
      }[file.category] || { color: 'text-neutral-400', bg: 'bg-neutral-500' };

      return [
          {
              title: "Strategic Context",
              color: categoryTheme.color,
              dot: categoryTheme.bg,
              points: [
                  "High relevance to Q4 objectives",
                  "Aligns with core brand pillars",
                  "Critical for upcoming board review",
                  "Supports cross-functional synergy"
              ]
          },
          {
              title: "Detected Entities",
              color: "text-white",
              dot: "bg-white",
              points: [
                  "Competitor: TechGiant Corp",
                  "Market Segment: Gen Z",
                  "Location: North America / APAC",
                  "Key Stakeholder: CMO"
              ]
          },
          {
              title: "Action Plan",
              color: "text-amber-500",
              dot: "bg-amber-500",
              points: [
                  "Integrate findings into Q1 roadmap",
                  "Schedule deep-dive with product team",
                  "Update financial forecast model",
                  "Flag potential compliance risks"
              ]
          }
      ];
  };

  const FileIcon = ({ type }: { type: string }) => {
    // Metallic/Monochromatic Gradient Bases
    const gradients: Record<string, string> = {
        pdf: 'from-slate-700 to-slate-900 border-slate-600',
        doc: 'from-zinc-700 to-zinc-900 border-zinc-600',
        xls: 'from-stone-700 to-stone-900 border-stone-600',
        img: 'from-neutral-700 to-neutral-900 border-neutral-600',
        default: 'from-gray-700 to-gray-900 border-gray-600'
    };

    const gradientClass = gradients[type.toLowerCase()] || gradients.default;

    // Distinct Inner Graphics
    const renderInnerGraphic = (t: string) => {
        switch(t.toLowerCase()) {
            case 'pdf':
                return (
                    <svg className="w-8 h-8 text-slate-400 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 10h6" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 14h6" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18h4" />
                    </svg>
                );
            case 'xls':
                return (
                     <svg className="w-8 h-8 text-stone-400 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                );
            case 'img':
                return (
                    <svg className="w-8 h-8 text-neutral-400 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                );
            case 'doc':
            default:
                return (
                     <svg className="w-8 h-8 text-zinc-400 drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                );
        }
    }

    return (
        <div className={`w-14 h-16 bg-gradient-to-br ${gradientClass} border rounded-lg flex flex-col items-center justify-center relative shadow-xl group-hover:scale-105 transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]`}>
             {/* Folded Corner Effect */}
             <div className="absolute top-0 right-0 w-4 h-4">
                 <div className="absolute top-0 right-0 w-0 h-0 border-l-[16px] border-b-[16px] border-l-transparent border-b-white/10 transform rotate-90"></div>
             </div>
             
             {/* Inner Icon */}
             <div className="scale-75 opacity-90">
                 {renderInnerGraphic(type)}
             </div>

             {/* Type Badge */}
             <div className="absolute -bottom-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-md rounded text-[9px] font-bold text-white/80 border border-white/10 shadow-sm uppercase tracking-wider">
                 {type}
             </div>
        </div>
    );
  };

  return (
    <div className="flex h-full bg-[#1c1c1e]/20 text-neutral-200 font-sans selection:bg-amber-900/40 selection:text-amber-100">
      {/* Sidebar - Reduced width for better layout */}
      <div className="w-64 flex-shrink-0 flex flex-col border-r border-white/10 bg-[#000000]/30 backdrop-blur-lg">
        <div className="p-6">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-6">Library</h3>
            <nav className="space-y-2">
                {['All Files', 'Business', 'Creative', 'Market Data'].map((item, i) => (
                    <div key={item} className={`px-4 py-3 text-sm rounded-xl transition-all cursor-pointer font-medium ${
                        i === 0 
                        ? 'bg-white/10 text-white border border-white/10 shadow-lg backdrop-blur-sm' 
                        : 'hover:bg-white/5 text-neutral-400 hover:text-white'
                    }`}>
                        {item}
                    </div>
                ))}
            </nav>
        </div>
        
        <div className="mt-auto p-6 border-t border-white/10">
             <div className="p-5 bg-black/40 rounded-2xl border border-white/5 shadow-inner">
                <div className="flex justify-between items-end mb-3">
                    <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Readiness</span>
                    <span className="text-xl font-light text-amber-500">{readinessScore}%</span>
                </div>
                <div className="w-full h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full shadow-[0_0_15px_rgba(245,158,11,0.6)]" style={{ width: `${readinessScore}%` }}></div>
                </div>
             </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-transparent min-w-[400px]">
        {/* Toolbar */}
        <div className="h-20 border-b border-white/10 flex items-center px-8 justify-between bg-white/5 backdrop-blur-xl">
            <div className="flex gap-4">
                <button className="px-6 py-2.5 text-xs uppercase tracking-wider font-bold text-black bg-white hover:bg-neutral-200 rounded-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all">
                    + Upload
                </button>
            </div>
            
            <div className="flex items-center gap-4">
                {/* View Toggle */}
                <div className="bg-black/40 border border-white/10 rounded-lg p-1 flex">
                    <button 
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-white'}`}
                        title="List View"
                    >
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                    <button 
                        onClick={() => setViewMode('3d')}
                        className={`p-2 rounded-md transition-all ${viewMode === '3d' ? 'bg-amber-500/20 text-amber-500' : 'text-neutral-500 hover:text-white'}`}
                        title="3D Embedding Space"
                    >
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                    </button>
                </div>

                <div className="relative group w-64">
                     <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                     <input 
                        type="text" 
                        placeholder="Search Vault..." 
                        className="w-full bg-black/30 border border-white/10 rounded-full pl-12 pr-6 py-2.5 text-sm text-neutral-200 focus:outline-none focus:border-white/30 transition-colors placeholder:text-neutral-600 focus:bg-black/50 shadow-inner"
                     />
                </div>
            </div>
        </div>

        {/* Content Area - Toggle between Table and 3D */}
        {viewMode === 'list' ? (
             <div className="flex-1 overflow-auto custom-scrollbar">
                <table className="w-full text-left border-collapse">
                    <thead className="text-xs text-neutral-400 uppercase tracking-widest font-bold border-b border-white/10 bg-black/10 sticky top-0 z-10 backdrop-blur-md">
                        <tr>
                            <th className="px-6 py-4 font-bold">Document Name</th>
                            <th className="px-6 py-4 font-bold">Uploaded</th>
                            <th className="px-6 py-4 font-bold">Status</th>
                            <th className="px-6 py-4 font-bold text-right">Size</th>
                        </tr>
                    </thead>
                    <tbody className="text-base">
                        {files.map(file => (
                            <tr 
                                key={file.id}
                                onClick={() => setSelectedFileId(file.id)}
                                className={`group cursor-pointer border-b border-white/5 transition-all ${
                                    selectedFileId === file.id 
                                        ? 'bg-white/10 border-white/10 backdrop-blur-md' 
                                        : 'hover:bg-white/5'
                                }`}
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0">
                                             <FileIcon type={file.type} />
                                        </div>
                                        <div>
                                            <div className={`font-medium mb-1 text-base tracking-wide ${selectedFileId === file.id ? 'text-white' : 'text-neutral-300'}`}>{file.name}</div>
                                            <div className="flex gap-2">
                                                {file.tags.map(tag => (
                                                    <span key={tag} className="text-[10px] px-2 py-1 rounded bg-white/5 text-neutral-400 border border-white/10 uppercase tracking-wide">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-neutral-400 font-mono text-xs">{file.uploadDate}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <span className={`w-2 h-2 rounded-full ${
                                            file.status === 'analyzed' ? 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.8)]' : 'bg-neutral-600'
                                        }`}></span>
                                        <span className={`text-xs font-medium uppercase tracking-wide ${file.status === 'analyzed' ? 'text-amber-500' : 'text-neutral-500'}`}>{file.status}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right text-neutral-400 font-mono text-xs">2.4 MB</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        ) : (
            <Vault3DView 
                files={files} 
                onNodeClick={setSelectedFileId} 
                selectedFileId={selectedFileId} 
            />
        )}
      </div>

      {/* Details Pane - Reduced width */}
      {selectedFile && (
        <div className="w-[450px] flex-shrink-0 bg-[#000000]/60 border-l border-white/10 p-8 overflow-auto backdrop-blur-2xl relative shadow-2xl">
            <button 
                onClick={() => setSelectedFileId(null)}
                className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white hover:bg-white/10 rounded-full transition-colors z-20 group"
                title="Close Preview"
            >
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <div className="flex flex-col items-center mb-10 pt-8">
                <div className="scale-125 mb-8 opacity-100 shadow-2xl transition-transform hover:scale-150 duration-500">
                    <FileIcon type={selectedFile.type} />
                </div>
                <h4 className="font-medium text-white text-center text-xl break-words leading-snug drop-shadow-lg px-4">{selectedFile.name}</h4>
                <div className="h-px w-16 bg-white/20 my-6"></div>
                <p className="text-[10px] text-neutral-500 uppercase tracking-[0.3em] font-semibold">By {selectedFile.uploadedBy}</p>
            </div>

            <div className="space-y-6">
                {/* 1. Key Signals (Existing) */}
                <div className="bg-[#0f0f0f]/80 rounded-2xl p-6 border border-white/5 shadow-lg backdrop-blur-md">
                    <h5 className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-4 flex items-center gap-3">
                        <span className="w-2 h-2 bg-amber-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span> 
                        Key Signals
                    </h5>
                    <div className="space-y-4">
                        {selectedFile.status === 'analyzed' ? (
                            selectedFile.insights?.map((insight, idx) => (
                                <p key={idx} className="text-sm text-neutral-300 leading-relaxed pl-4 border-l-2 border-amber-500/30">
                                    {insight}
                                </p>
                            ))
                        ) : (
                            <div className="text-sm text-neutral-500 italic flex items-center gap-3">
                                <span className="w-4 h-4 border-2 border-neutral-600 border-t-neutral-400 rounded-full animate-spin"></span>
                                Processing...
                            </div>
                        )}
                    </div>
                </div>

                {/* 2. Extended Analysis Cards */}
                {selectedFile.status === 'analyzed' && getExtendedAnalysis(selectedFile).map((section, idx) => (
                    <div key={idx} className="bg-[#0f0f0f]/80 rounded-2xl p-6 border border-white/5 shadow-lg backdrop-blur-md transition-all hover:border-white/10">
                        <h5 className={`text-xs font-bold ${section.color} uppercase tracking-widest mb-4 flex items-center gap-3`}>
                            <span className={`w-2 h-2 ${section.dot} rounded-full`}></span> 
                            {section.title}
                        </h5>
                        <ul className="space-y-3">
                            {section.points.map((point, pIdx) => (
                                <li key={pIdx} className="text-sm text-neutral-400 flex items-start gap-3 leading-relaxed">
                                    <span className="text-[10px] mt-1.5 opacity-50">●</span>
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};