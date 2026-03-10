const { useState, useEffect, useRef } = React;
const createIcon = (paths) => ({ className, onClick }) => (
    <svg onClick={onClick} className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: paths }} />
);

const Play = createIcon('<polygon points="5 3 19 12 5 21 5 3" />');
const Pause = createIcon('<rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" />');
const Layers = createIcon('<polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 12 12 17 22 12" /><polyline points="2 17 12 22 22 17" />');
const Award = createIcon('<circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />');
const Cpu = createIcon('<rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" />');
const Mail = createIcon('<rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />');
const Linkedin = createIcon('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />');
const ChevronRight = createIcon('<path d="m9 18 6-6-6-6" />');
const Monitor = createIcon('<rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />');
const Zap = createIcon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />');
const ShieldCheck = createIcon('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" /><path d="m9 12 2 2 4-4" />');
const Film = createIcon('<rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" /><line x1="7" y1="2" x2="7" y2="22" /><line x1="17" y1="2" x2="17" y2="22" /><line x1="2" y1="12" x2="22" y2="12" /><line x1="2" y1="7" x2="7" y2="7" /><line x1="2" y1="17" x2="7" y2="17" /><line x1="17" y1="17" x2="22" y2="17" /><line x1="17" y1="7" x2="22" y2="7" />');
const Info = createIcon('<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />');
const Sparkles = createIcon('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />');
const ArrowLeft = createIcon('<line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />');
const X = createIcon('<line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />');
const Maximize = createIcon('<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />');
const Volume2 = createIcon('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" />');
const AlertCircle = createIcon('<circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />');
const Clock = createIcon('<circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />');

// Animated Floating Background Icons Component
const FloatingBackground = () => {
    // We render multiple icons absolutely positioned over the screen
    const icons = [<Sparkles />, <Cpu />, <Monitor />, <Film />, <Zap />, <Layers />];

    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden opacity-30">
            {/* Deep Purple Atmosphere Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-purple-900 rounded-full mix-blend-screen filter blur-[150px] animate-blob"></div>
            <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-indigo-900 rounded-full mix-blend-screen filter blur-[150px] animate-blob animation-delay-2000"></div>

            {/* Floating 3D-feeling Icons */}
            <div className="absolute top-[10%] left-[15%] w-16 h-16 text-yellow-500/20 animate-pulse rotate-12"><Cpu /></div>
            <div className="absolute top-[40%] right-[10%] w-24 h-24 text-purple-400/20 animate-bounce -rotate-12"><Film /></div>
            <div className="absolute bottom-[20%] left-[5%] w-20 h-20 text-yellow-300/10 animate-[blob_10s_infinite] rotate-45"><Sparkles /></div>
            <div className="absolute bottom-[10%] right-[20%] w-16 h-16 text-pink-500/20 animate-pulse -rotate-45"><Zap /></div>
            <div className="absolute top-[60%] left-[30%] w-12 h-12 text-indigo-400/20 animate-bounce rotate-90"><Layers /></div>
            <div className="absolute top-[25%] right-[25%] w-10 h-10 text-white/10 animate-pulse rotate-180"><Play /></div>
            <div className="absolute bottom-[35%] left-[15%] w-14 h-14 text-purple-300/10 animate-bounce"><Maximize /></div>
            <div className="absolute top-[75%] right-[35%] w-8 h-8 text-yellow-400/10 animate-pulse rotate-45"><Clock /></div>
            <div className="absolute top-[15%] left-[45%] w-20 h-20 text-indigo-500/10 animate-[bounce_6s_infinite] -rotate-12"><Award /></div>
        </div>
    );
};

// Custom Interactive Cursor Component
const CustomCursor = () => {
    const cursorRef = useRef(null);
    const cursorDotRef = useRef(null);

    useEffect(() => {
        const moveCursor = (e) => {
            if (cursorRef.current && cursorDotRef.current) {
                // Smooth follow for the outer ring using transform
                cursorRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${e.clientY - 16}px, 0)`;
                // Instant follow for the inner dot
                cursorDotRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
            }
        };

        const handleHover = () => cursorRef.current?.classList.add('scale-150', 'bg-yellow-400/20', 'border-yellow-400');
        const handleLeave = () => cursorRef.current?.classList.remove('scale-150', 'bg-yellow-400/20', 'border-yellow-400');

        window.addEventListener('mousemove', moveCursor);

        // Add hover effect to all clickable elements
        const clickables = document.querySelectorAll('button, a, input, select, textarea, .cursor-pointer');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', handleHover);
            el.addEventListener('mouseleave', handleLeave);
        });

        // Add a class to body to hide default cursor
        document.body.classList.add('hide-default-cursor');

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            clickables.forEach(el => {
                el.removeEventListener('mouseenter', handleHover);
                el.removeEventListener('mouseleave', handleLeave);
            });
            document.body.classList.remove('hide-default-cursor');
        };
    }, []);

    return (
        <div className="pointer-events-none fixed inset-0 z-[100000] overflow-hidden hidden md:block">
            <div ref={cursorRef} className="absolute top-0 left-0 w-8 h-8 rounded-full border border-purple-500 bg-purple-500/10 transition-transform duration-150 ease-out will-change-transform shadow-[0_0_15px_rgba(168,85,247,0.5)] flex items-center justify-center mixing-blend-screen backdrop-blur-[2px]"></div>
            <div ref={cursorDotRef} className="absolute top-0 left-0 w-2 h-2 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,1)] transition-transform duration-0 will-change-transform"></div>
        </div>
    );
};

const App = () => {
    const [currentView, setCurrentView] = useState('home');
    const [activeTab, setActiveTab] = useState('all');
    const [scrolled, setScrolled] = useState(false);
    const [activeVideo, setActiveVideo] = useState(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [videoError, setVideoError] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (activeVideo) {
            document.body.style.overflow = 'hidden';
            setIsPlaying(true);
            setVideoError(false);
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [activeVideo]);

    const formatDriveLink = (url) => {
        if (!url || url.trim() === "") return "";
        if (url.includes('drive.google.com')) {
            const match = url.match(/\/d\/(.+?)\//) || url.match(/id=(.+?)(&|$)/);
            if (match && match[1]) {
                return `https://drive.google.com/file/d/${match[1]}/preview`;
            }
        }
        return url;
    };

    const getDriveVideoThumbnail = (url) => {
        if (!url || url.trim() === "") return null;
        if (url.includes('drive.google.com')) {
            const match = url.match(/\/d\/(.+?)\//) || url.match(/id=(.+?)(&|$)/);
            if (match && match[1]) {
                return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
            }
        }
        return null;
    };

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    const handleNavigation = (view) => {
        setCurrentView(view);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const projects = [
        {
            id: 1,
            title: "Therikadu (Porunai Museum)",
            category: "heritage",
            tag: "Environmental Glimpse",
            desc: "Cinematic reconstruction of the ancient red sand desert. Focused on hyper-realistic textures and historical atmospheric depth.",
            videoUrl: "https://drive.google.com/file/d/1bIpPEbGjsYvkzztWcFb12rEXB5FqR_1V/view?usp=sharing",
            color: "from-red-900/40 to-orange-900/40"
        },
        {
            id: 2,
            title: "Hopscotch Game History",
            category: "heritage",
            tag: "Cinematic Narrative",
            desc: "A Porunai Museum project exploring the evolution of traditional games through high-end cinematic visual storytelling.",
            videoUrl: "https://drive.google.com/file/d/1p6KhX0SYDdjA0Mud1LkQ5Rbw4hFDT9kZ/view?usp=sharing",
            color: "from-amber-900/40 to-yellow-900/40"
        },
        {
            id: 4,
            title: "History of Chhatrapati Shivaji",
            category: "heritage",
            tag: "Historical Glimpse",
            desc: "Bringing Maratha history to life through narrative-driven cinematic sequences and period-accurate world-building.",
            videoUrl: "https://drive.google.com/file/d/1iFk50igVd9O6UGaJELEaLfAzEJG1rlQp/view?usp=drive_link",
            color: "from-orange-900/40 to-red-800/40"
        },
        {
            id: 5,
            title: "Corporate Identity: MMW",
            category: "corporate",
            tag: "Brand Elevation",
            desc: "Sophisticated cinematic visuals for Madras Mindworks, blending executive identity with futuristic environments.",
            videoUrl: "https://drive.google.com/file/d/1oWE-Xw19l4tvsWWtUoIZAnW57Y0M4VGu/view?usp=drive_link",
            color: "from-gray-900/40 to-blue-950/40"
        },
        {
            id: 6,
            title: "3D Animation AI Production",
            category: "animation",
            tag: "VFX Glimpse",
            desc: "Experimental fusion of traditional 3D animation principles with generative video engines for fluid character motion.",
            videoUrl: "https://drive.google.com/file/d/1qLPYkOHp3QHyVnZJuU9K_FgLecJVeHz8/view?usp=drive_link",
            color: "from-emerald-900/40 to-teal-900/40"
        },
        {
            id: 7,
            title: "Cinematic Lighting Robotic Narrative",
            category: "future",
            tag: "Robotics Glimpse",
            desc: "Mixed Reality visualization of advanced robotics, focusing on precision, scale, and technical integration.",
            videoUrl: "https://drive.google.com/file/d/1D1ZzyChMAf2pP9vOrJ__EcaQULCGPY10/view?usp=drive_link",
            color: "from-purple-900/40 to-slate-900/40"
        }
    ];

    const filteredProjects = activeTab === 'all'
        ? projects
        : projects.filter(p => p.category === activeTab);

    return (
        <div className="min-h-screen bg-[#070113] text-white font-sans overflow-x-hidden relative flex flex-col">
            <CustomCursor />
            <FloatingBackground />

            {activeVideo && (
                <div className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center p-0 md:p-10 animate-fade-in">

                    <div className="absolute top-0 left-0 w-full p-6 md:p-10 flex justify-between items-center z-[10001] bg-gradient-to-b from-black/80 to-transparent">
                        <button
                            onClick={() => setActiveVideo(null)}
                            className="flex items-center gap-2 px-5 py-2.5 bg-white text-black rounded-full text-xs font-black uppercase tracking-widest transition-all hover:bg-purple-600 hover:text-white group"
                        >
                            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                            Back to Portfolio
                        </button>

                        <button
                            onClick={() => setActiveVideo(null)}
                            className="w-10 h-10 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full flex items-center justify-center transition-all"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="w-full h-full md:max-w-6xl md:h-auto md:aspect-video bg-zinc-950 md:rounded-2xl border-y md:border border-white/10 relative overflow-hidden shadow-2xl flex flex-col items-center justify-center group">
                        {activeVideo.videoUrl && activeVideo.videoUrl.trim() !== "" && !videoError ? (
                            <iframe
                                src={formatDriveLink(activeVideo.videoUrl)}
                                className="w-full h-full object-contain rounded-2xl"
                                allow="autoplay; fullscreen"
                                frameBorder="0"
                                onLoad={() => setIsPlaying(true)}
                                onError={() => setVideoError(true)}
                            />
                        ) : (
                            <>
                                <div className={`absolute inset-0 bg-gradient-to-br ${activeVideo.color} opacity-40`} />
                                <div className="relative z-10 flex flex-col items-center text-center px-10">
                                    {videoError ? (
                                        <AlertCircle className="w-16 h-16 text-red-500 mb-6" />
                                    ) : (
                                        <div className="w-24 h-24 rounded-full bg-white/5 backdrop-blur-md flex items-center justify-center border border-white/20 mb-8 animate-pulse shadow-2xl">
                                            <Clock className="w-10 h-10 text-purple-400" />
                                        </div>
                                    )}

                                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">{activeVideo.title}</h2>

                                    <div className="mb-8">
                                        <span className="px-4 py-2 bg-purple-600/20 text-purple-400 border border-purple-600/30 text-[10px] font-black uppercase tracking-widest rounded-xl backdrop-blur-sm">
                                            {videoError ? "Source Link Error" : "Production Content Coming Soon"}
                                        </span>
                                    </div>

                                    <div className="p-5 rounded-2xl bg-black/80 border border-white/10 text-gray-400 text-xs max-w-lg backdrop-blur-md">
                                        <p className="font-bold flex items-center justify-center gap-2 uppercase tracking-widest mb-2 text-white">
                                            <ShieldCheck className="w-4 h-4 text-purple-400" /> Production Confidentiality
                                        </p>
                                        <p className="opacity-80 leading-relaxed font-light italic">
                                            {videoError
                                                ? "Drive link access illai. Share setting 'Anyone with the link' kudukkavum."
                                                : "Neenga Drive link-ai code-la paste panna piragu, intha video inge play aagum."}
                                        </p>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Player UI Controls are disabled because iframe controls are native to Google Drive */}
                    </div>
                </div>
            )}

            <nav className={`fixed w-full z-50 transition-all duration-500 px-6 py-4 ${scrolled ? 'bg-[#070113]/80 backdrop-blur-xl border-b border-purple-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)]' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2 group cursor-pointer" onClick={() => handleNavigation('home')}>
                        <Film className="w-6 h-6 text-yellow-500 group-hover:text-yellow-400 transition-colors drop-shadow-[0_0_8px_rgba(234,179,8,0.8)]" />
                        <span className="font-bold tracking-tighter text-xl uppercase group-hover:text-yellow-400 transition-colors">Thamarai Selvi</span>
                    </div>
                    <div className="hidden md:flex gap-8 text-sm font-semibold uppercase tracking-widest text-gray-300 drop-shadow-md">
                        <button onClick={() => handleNavigation('work')} className={`hover:text-yellow-400 hover:-translate-y-0.5 transition-all duration-300 ${currentView === 'work' ? 'text-yellow-400' : ''}`}>Work</button>
                        <button onClick={() => handleNavigation('workflow')} className={`hover:text-yellow-400 hover:-translate-y-0.5 transition-all duration-300 ${currentView === 'workflow' ? 'text-yellow-400' : ''}`}>Workflow</button>
                        <button onClick={() => handleNavigation('awards')} className={`hover:text-yellow-400 hover:-translate-y-0.5 transition-all duration-300 ${currentView === 'awards' ? 'text-yellow-400' : ''}`}>Recognition</button>
                    </div>
                </div>
            </nav>

            {currentView === 'home' && (
                <section className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden pt-20">
                    <div className="relative z-10 text-center max-w-5xl group perspective-1000 animate-fade-in-up">
                        <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-white/5 border border-yellow-500/30 mb-8 backdrop-blur-md hover:bg-yellow-500/10 transition-colors cursor-pointer shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                            <Sparkles className="w-4 h-4 text-yellow-400 animate-pulse" />
                            <span className="text-[10px] font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600">Generative Experience Designer</span>
                        </div>
                        <h1 className="text-6xl md:text-8xl lg:text-[140px] font-black tracking-tighter mb-8 leading-non uppercase drop-shadow-[0_0_25px_rgba(168,85,247,0.4)] transition-transform duration-700 hover:scale-[1.02]">
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">CINEMATIC AI</span> <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-600 to-white">STRATEGIST</span>
                        </h1>
                        <button
                            onClick={() => handleNavigation('work')}
                            className="relative overflow-hidden group/btn bg-yellow-500 text-[#070113] px-12 py-5 rounded-full font-black uppercase text-xs tracking-[0.2em] transition-all duration-500 hover:scale-110 shadow-[0_0_40px_-5px_rgba(234,179,8,0.6)] cursor-pointer"
                        >
                            <span className="relative z-10 flex items-center gap-2">Explore Experiences <ChevronRight className="w-5 h-5 group-hover/btn:translate-x-2 transition-transform duration-300" /></span>
                            <div className="absolute inset-0 bg-yellow-400 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                        </button>
                    </div>
                </section>
            )}

            {currentView === 'work' && (
                <section id="work" className="flex-1 pt-32 pb-20 px-6 relative z-10 animate-fade-in mt-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-20">
                            <h2 className="text-4xl font-bold uppercase tracking-tighter mb-2">Project Glimpses</h2>
                            <p className="text-gray-400 text-[10px] uppercase tracking-[0.2em] max-w-xl mb-10 leading-relaxed border-l border-purple-500 pl-4">
                                For privacy concerns, audio is muted. This showcase highlights <span className="text-white font-bold">cinematic thinking</span>, creative direction, and precision in <span className="text-white font-bold">character-consistent AI workflows</span>.
                            </p>
                            <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
                                {['all', 'heritage', 'future', 'corporate', 'animation'].map(t => (
                                    <button
                                        key={t}
                                        onClick={() => setActiveTab(t)}
                                        className={`px-8 py-3 rounded-full border text-[10px] font-black uppercase tracking-widest transition-all duration-300 cursor-pointer ${activeTab === t ? 'bg-yellow-500 text-[#070113] border-transparent shadow-[0_0_20px_rgba(234,179,8,0.5)] scale-105' : 'bg-white/5 border-purple-500/30 text-gray-300 hover:bg-purple-500/20 hover:text-yellow-400 hover:border-yellow-500/50 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)]'}`}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProjects.map((project) => (
                                <div
                                    key={project.id}
                                    onClick={() => setActiveVideo(project)}
                                    className="group cursor-pointer flex flex-col h-full bg-white/[0.02] backdrop-blur-2xl border border-purple-500/20 rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-4 hover:shadow-[0_20px_50px_-10px_rgba(168,85,247,0.4)] relative 3d-card perspective-1000"
                                    onMouseMove={(e) => {
                                        // 3D Tilt effect
                                        const card = e.currentTarget;
                                        const rect = card.getBoundingClientRect();
                                        const x = e.clientX - rect.left;
                                        const y = e.clientY - rect.top;
                                        const centerX = rect.width / 2;
                                        const centerY = rect.height / 2;
                                        const rotateX = ((y - centerY) / centerY) * -15;
                                        const rotateY = ((x - centerX) / centerX) * 15;

                                        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

                                        // Highlight glow effect
                                        const glow = card.querySelector('.glow-effect');
                                        if (glow) glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.2) 0%, rgba(234,179,8,0.1) 30%, transparent 60%)`;
                                    }}
                                    onMouseLeave={(e) => {
                                        const card = e.currentTarget;
                                        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                                        const glow = card.querySelector('.glow-effect');
                                        if (glow) glow.style.background = 'transparent';
                                    }}
                                >
                                    <div className="glow-effect absolute inset-0 z-30 pointer-events-none transition-background duration-200 rounded-[2rem] mix-blend-overlay" />
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#070113]/80 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="aspect-video w-full relative flex items-center justify-center overflow-hidden">
                                        {getDriveVideoThumbnail(project.videoUrl) ? (
                                            <img src={getDriveVideoThumbnail(project.videoUrl)} alt={project.title} referrerPolicy="no-referrer" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                        ) : (
                                            <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
                                        )}
                                        <div className="absolute inset-0 bg-[#070113]/40 group-hover:bg-transparent transition-all duration-700 glass-shine" />
                                        <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-xl border border-yellow-500/30 flex items-center justify-center group-hover:scale-125 group-hover:bg-yellow-500/20 group-hover:border-yellow-400 group-hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] transition-all duration-500 z-20 shadow-2xl relative overflow-hidden ring-1 ring-white/10 group-hover:ring-yellow-400">
                                            <Play className="w-6 h-6 fill-white group-hover:fill-yellow-400 transition-colors drop-shadow-md ml-1" />
                                        </div>
                                        <div className="absolute top-5 left-5 z-20">
                                            <span className="px-4 py-1.5 bg-[#070113]/80 text-[9px] font-black uppercase tracking-widest rounded-full border border-purple-500/50 backdrop-blur-md text-gray-200 group-hover:border-yellow-400 group-hover:text-yellow-400 group-hover:shadow-[0_0_10px_rgba(234,179,8,0.3)] transition-all duration-300">{project.tag}</span>
                                        </div>
                                    </div>
                                    <div className="p-8 flex-1 relative z-20 bg-gradient-to-t from-[#070113] to-transparent">
                                        <h3 className="text-2xl font-black uppercase tracking-tight mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-yellow-400 group-hover:to-purple-400 transition-all">{project.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed font-light">{project.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {currentView === 'workflow' && (
                <section id="workflow" className="flex-1 pt-32 pb-20 px-6 relative z-10 border-t border-white/5 bg-gradient-to-b from-transparent to-white/[0.02] animate-fade-in mt-20">
                    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
                        <div className="md:w-1/2">
                            <h2 className="text-5xl font-black uppercase tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Advanced Generative Production</h2>
                            <p className="text-gray-300 leading-relaxed text-lg font-light mb-10">
                                I specialize in complex <span className="text-yellow-400 font-medium italic drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]">multi-turn generative pipelines</span>. By utilizing "Anchor Styles" and precise script-to-scene translation methods, I maintain flawless visual continuity across hundreds of sequences, bridging the gap between raw compute and high-end cinematic art.
                            </p>
                            <div className="p-8 rounded-[2rem] bg-gradient-to-br from-white/5 to-[#070113] border border-purple-500/20 backdrop-blur-2xl mt-8 shadow-[0_0_40px_rgba(168,85,247,0.15)] relative overflow-hidden group hover:border-yellow-500/40 transition-colors duration-500 cursor-default">
                                <div className="absolute inset-0 bg-yellow-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-3xl"></div>
                                <div className="flex items-center gap-6 relative z-10">
                                    <div className="w-16 h-16 rounded-full bg-[#070113]/80 border border-purple-500/50 flex items-center justify-center shadow-[inset_0_2px_10px_rgba(168,85,247,0.3)] group-hover:border-yellow-400 group-hover:shadow-[inset_0_2px_20px_rgba(234,179,8,0.3)] transition-all duration-500">
                                        <ShieldCheck className="w-8 h-8 text-yellow-500 drop-shadow-[0_0_8px_rgba(234,179,8,0.8)] group-hover:text-yellow-400 transition-colors" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-yellow-400 group-hover:from-yellow-400 group-hover:to-yellow-200 transition-all duration-500">Studio-Grade Quality</p>
                                        <p className="text-xs text-gray-300 uppercase tracking-wider mt-2 leading-relaxed">Delivering high-fidelity, production-ready cinematic sequences tailored for premium storytelling.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2 grid grid-cols-2 gap-4">
                            {[
                                { icon: <Cpu />, label: "Master Anchor", desc: "100% Character Logic" },
                                { icon: <Layers />, label: "8K Workflow", desc: "Studio Quality Rendering" },
                                { icon: <Zap />, label: "Scene Physics", desc: "Advanced Motion Logic" },
                                { icon: <Monitor />, label: "Shot Extraction", desc: "Script-to-Scene Flow" }
                            ].map((item, i) => (
                                <div key={i} className="p-6 rounded-[2rem] bg-white/[0.02] border border-purple-500/10 hover:border-yellow-500/30 hover:bg-white/[0.05] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_30px_-10px_rgba(234,179,8,0.2)] group cursor-default backdrop-blur-xl">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-transparent border border-purple-500/30 flex items-center justify-center mb-6 text-purple-400 group-hover:text-yellow-400 group-hover:border-yellow-400/50 group-hover:bg-yellow-400/10 group-hover:scale-110 transition-all duration-500 shadow-lg">{item.icon}</div>
                                    <p className="text-xs font-black uppercase tracking-widest mb-2 text-white group-hover:text-yellow-400 transition-colors drop-shadow-sm">{item.label}</p>
                                    <p className="text-[10px] text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {currentView === 'awards' && (
                <section id="awards" className="flex-1 pt-32 pb-20 relative z-10 text-center px-6 overflow-hidden flex flex-col items-center justify-center animate-fade-in mt-20">
                    <div className="absolute inset-0 bg-purple-900/30 blur-[200px] -z-10 rounded-full w-[800px] h-[600px] left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2"></div>
                    <Award className="w-24 h-24 text-yellow-400 mx-auto mb-10 drop-shadow-[0_0_30px_rgba(250,204,21,0.6)] animate-pulse" />
                    <h2 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-lg">Industry Excellence</h2>
                    <p className="text-yellow-500/80 text-sm uppercase tracking-[0.4em] mb-16 font-black drop-shadow-md">Confederation of Indian Industry (CII) & IWN Awardee</p>
                    <div className="inline-block px-12 py-8 rounded-[3rem] bg-gradient-to-b from-white/[0.05] to-[#070113] border border-purple-500/30 backdrop-blur-2xl shadow-[0_0_60px_rgba(168,85,247,0.2)] group hover:border-yellow-400 transition-colors duration-500 cursor-default relative overflow-hidden">
                        <div className="absolute inset-0 bg-yellow-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl"></div>
                        <p className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-yellow-400 font-black uppercase tracking-[0.4em] text-lg md:text-xl drop-shadow-[0_2px_10px_rgba(234,179,8,0.5)] group-hover:from-yellow-400 group-hover:to-white transition-all duration-500">2nd Runner-Up | AI Filmmaking 2025</p>
                    </div>
                </section>
            )}

            <footer className="py-12 border-t border-white/5 text-center mt-auto">
                <p className="text-[10px] text-gray-600 uppercase tracking-[0.5em]">Thamarai Selvi S • Powered by Cinematic Intelligence</p>
            </footer>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fade-in-up { 
          from { opacity: 0; transform: translateY(20px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
        .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .hide-default-cursor { cursor: none !important; }
        .glass-shine::before {
            content: "";
            position: absolute;
            top: 0; left: -100%; width: 50%; height: 100%;
            background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-25deg);
            animation: shine 6s infinite;
        }
        @keyframes shine {
            0% { left: -100%; }
            20% { left: 200%; }
            100% { left: 200%; }
        }
      `}} />
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
