/* ==========================================================================
   JEON JUNGKOOK INTERACTIVE WEB APPLICATION LOGIC
   ========================================================================== */

// 1. DATASETS (Accurate details for Jungkook's career)
const songsDataset = [
    {
        id: "seven",
        title: "Seven (feat. Latto)",
        artist: "Jungkook feat. Latto",
        category: "solista",
        year: 2023,
        popularity: 10,
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=300&auto=format&fit=crop", // Stylized abstract music art
        color: "linear-gradient(135deg, #1e1e24 0%, #8e44ad 100%)",
        desc: "El arrollador sencillo debut en solitario de Jungkook a nivel global. Rompió récords absolutos al debutar en el #1 del Billboard Hot 100 y alcanzar los mil millones de streams en Spotify más rápido que cualquier otra canción en la historia.",
        lyrics: "You know it's night after night, I'll be lovin' you right. Seven days a week. Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday, seven days a week..."
    },
    {
        id: "standing-next-to-you",
        title: "Standing Next to You",
        artist: "Jungkook",
        category: "solista",
        year: 2023,
        popularity: 9.8,
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #2c3e50 0%, #f1c40f 100%)",
        desc: "Tema principal de su álbum 'GOLDEN'. Una obra maestra de pop-funk retro con coreografías de altísimo nivel y un rendimiento vocal sobresaliente, aclamada por recordar el estilo legendario de Michael Jackson.",
        lyrics: "Standing next to you. In the roaring fire, in the clanging metal. Standing next to you. After it's all done, after it all fades..."
    },
    {
        id: "still-with-you",
        title: "Still With You",
        artist: "Jungkook",
        category: "solista",
        year: 2020,
        popularity: 9.5,
        cover: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #1b1931 0%, #a569bd 100%)",
        desc: "Una de las canciones más queridas por ARMY, auto-producida y escrita por Jungkook en 2020. Combina ritmos melancólicos de jazz y R&B con una letra sincera que expresa su anhelo de reencontrarse con los fans en los escenarios.",
        lyrics: "When that red rain falls, I will walk with you, soaking in it. When that wet wind blows, I will hold you..."
    },
    {
        id: "three-d",
        title: "3D (feat. Jack Harlow)",
        artist: "Jungkook feat. Jack Harlow",
        category: "solista",
        year: 2023,
        popularity: 9.2,
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #2b2d42 0%, #d90429 100%)",
        desc: "Sencillo pop y R&B que rinde homenaje a los sonidos de mediados de la década del 2000. Cuenta con la colaboración del rapero Jack Harlow y explora el anhelo de conectar físicamente en tres dimensiones.",
        lyrics: "I wanna see it in motion, in 3D. You wanna see it in motion, in 3D. You know how I like it..."
    },
    {
        id: "left-and-right",
        title: "Left and Right",
        artist: "Charlie Puth & Jungkook",
        category: "colab",
        year: 2022,
        popularity: 9.4,
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
        desc: "Una alegre colaboración pop con el cantautor estadounidense Charlie Puth. La canción utiliza una mezcla de audio espacial que se mueve de izquierda a derecha, creando una experiencia inmersiva divertida y contagiosa.",
        lyrics: "Memories follow me left and right. I can feel you over here, I can feel you over there. You take up every corner of my mind..."
    },
    {
        id: "euphoria",
        title: "Euphoria",
        artist: "BTS (Jungkook Solo)",
        category: "bts",
        year: 2018,
        popularity: 9.6,
        cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #56ab2f 0%, #a8ff78 100%)",
        desc: "Canción solista de Jungkook dentro del álbum de BTS 'Love Yourself: Answer'. Es un himno synth-pop brillante lleno de energía y euforia, que representa la plenitud y felicidad de un nuevo comienzo amoroso.",
        lyrics: "You are the sun that rose again in my life. A return of my childhood dreams. I don't know what this feeling is. Perhaps this is all a dream..."
    },
    {
        id: "dreamers",
        title: "Dreamers (FIFA World Cup)",
        artist: "Jungkook feat. Fahad Al Kubaisi",
        category: "solista",
        year: 2022,
        popularity: 9.3,
        cover: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
        desc: "Sencillo oficial para la Copa Mundial de la FIFA Qatar 2022. Jungkook la interpretó en vivo frente a millones de personas en la ceremonia de apertura, enviando un mensaje motivador de unión y superación.",
        lyrics: "Look who we are, we are the dreamers. We make it happen, 'cause we believe it. Look who we are, we are the dreamers..."
    },
    {
        id: "my-time",
        title: "My Time",
        artist: "BTS (Jungkook Solo)",
        category: "bts",
        year: 2020,
        popularity: 8.9,
        cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #e65c00 0%, #F9D423 100%)",
        desc: "Pista solista de R&B introspectivo incluida en el aclamado álbum de BTS 'Map of the Soul: 7'. Jungkook reflexiona sobre crecer bajo el ojo público desde los 15 años y sentir que corre en una zona horaria diferente a la de los demás.",
        lyrics: "Will I ever match up? Will I ever find my time? But I'm running, yeah, I'm running. Will I find my time..."
    },
    {
        id: "begin",
        title: "Begin",
        artist: "BTS (Jungkook Solo)",
        category: "bts",
        year: 2016,
        popularity: 8.5,
        cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #4b6cb7 0%, #182848 100%)",
        desc: "Su primer tema solista oficial lanzado en el histórico álbum de BTS 'Wings'. En él, Jungkook agradece tiernamente a sus 'hyungs' (los demás miembros de BTS) por criarlo, apoyarlo y enseñarle a amar.",
        lyrics: "You made me begin. Smile with me, smile with me. You made me begin. Cry with me, cry with me..."
    },
    {
        id: "stay-alive",
        title: "Stay Alive (Prod. SUGA)",
        artist: "Jungkook",
        category: "solista",
        year: 2022,
        popularity: 8.8,
        cover: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=300&auto=format&fit=crop",
        color: "linear-gradient(135deg, #0f2027 0%, #2c5364 100%)",
        desc: "Banda sonora producida por su compañero de grupo SUGA para la serie de webtoon '7FATES: CHAKHO'. La canción combina una atmósfera dramática y misteriosa con las impecables vocales emotivas de Jungkook.",
        lyrics: "Please stay alive. Please stay alive. When the darkness is deeper, hold my hand. Please stay alive..."
    }
];

const mediaDataset = [
    {
        title: "Jungkook: I Am Still",
        type: "documental",
        year: "2024",
        source: "Cines / Weverse",
        desc: "Película documental cinematográfica oficial que sigue de cerca la intensa preparación de Jungkook durante 8 meses para su álbum debut solista GOLDEN, mostrando sus facetas vulnerables, perfeccionistas y su gloria en los escenarios internacionales.",
        thumb: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "Run BTS!",
        type: "variedad",
        year: "2015 - Presente",
        source: "Weverse / YouTube",
        desc: "El icónico, caótico y divertidísimo programa de variedades exclusivo de BTS. Jungkook destaca constantemente por su espíritu extremadamente competitivo, habilidades todoterreno en todo tipo de deportes y juegos extravagantes.",
        thumb: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "Are You Sure?!",
        type: "reality",
        year: "2024",
        source: "Disney+",
        desc: "Un reality de viajes encantador y desenfadado protagonizado por Jungkook y Jimin. Ambos recorren destinos increíbles en Estados Unidos, la isla de Jeju en Corea y Sapporo en Japón, compartiendo campamentos, comidas y anécdotas sinceras.",
        thumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "BTS In the SOOP",
        type: "reality",
        year: "2020 - 2021",
        source: "JTBC / Weverse",
        desc: "Reality show que desconecta a los integrantes de BTS del caótico mundo y los sitúa en medio del bosque de Gangwon-do. Jungkook demuestra su amor por el arte al pintar un cuadro magistral, y comparte asados, boxeo y paseos junto a su perrito Bam.",
        thumb: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "BTS Bon Voyage",
        type: "reality",
        year: "2016 - 2019",
        source: "Weverse",
        desc: "Una divertida serie de telerrealidad que documenta los viajes mochileros de BTS por el norte de Europa, Hawái, Malta y Nueva Zelanda. Jungkook explora aventuras extremas como bungee jumping y muestra su independencia y adaptabilidad.",
        thumb: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=400&auto=format&fit=crop"
    },
    {
        title: "King of Mask Singer",
        type: "variedad",
        year: "2016",
        source: "MBC",
        desc: "Jungkook participó bajo el pseudónimo de 'Fencing Man'. Conmovió y sorprendió al panel de jueces y al público con sus tersas armonías vocales a capela antes de revelar su identidad, ganando aplausos masivos por su madurez vocal solista.",
        thumb: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?q=80&w=400&auto=format&fit=crop"
    }
];

// 2. MOCK FAN COMMENT REPLIES (Real ARMY feeling simulator)
const simulatedComments = [
    { name: "kookie_bias_💜", text: "¡Dios mío! Standing Next to You es literalmente el pop en su máximo esplendor! Jungkook es un genio total 😭✨" },
    { name: "army_forever97", text: "Estaba escuchando Still With You mientras llovía y de verdad que se me salieron las lágrimas. La letra es tan profunda..." },
    { name: "golden_maknae_fan", text: "¡El álbum GOLDEN es una obra maestra absoluta! No me canso de reproducir 'Seven' en bucle." },
    { name: "busan_boy_jk", text: "Su actuación en la Copa del Mundo en 2022 fue algo histórico... me sentí tan orgulloso de ser ARMY." },
    { name: "bangtan_lover", text: "Tengo este sitio abierto todo el día. ¡La estética lila es preciosa! 💜 ¿Cuál es la canción favorita de todos hoy?" },
    { name: "jk_vocalist_love", text: "¡No puedo esperar para ver el documental 'I Am Still' de nuevo! Es tan inspirador ver cómo trabaja duro." },
    { name: "army_purple_heart", text: "Jungkook es tan completo: baila increíble, canta como los ángeles y es la persona más humilde del mundo. ¡Te amamos JK!" }
];

// ==========================================================================
// CORE APPLICATION EXECUTION ON DOM LOADED
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    
    // Elements Selectors
    const header = document.querySelector(".header");
    const navMenu = document.getElementById("navMenu");
    const navToggle = document.getElementById("navToggle");
    const navLinks = document.querySelectorAll(".nav-link");
    
    const cursor = document.querySelector(".custom-cursor");
    const cursorDot = document.querySelector(".custom-cursor-dot");
    
    const songsGrid = document.getElementById("songsGrid");
    const songSearchInput = document.getElementById("songSearchInput");
    const categoryChips = document.querySelectorAll("#categoryChips .chip");
    const sortSelect = document.getElementById("sortSelect");
    
    const lyricsModal = document.getElementById("lyricsModal");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    
    const mediaGrid = document.getElementById("mediaGrid");
    const mediaChips = document.querySelectorAll("#mediaChips .chip");
    
    const chatForm = document.getElementById("chatForm");
    const chatMessagesArea = document.getElementById("chatMessagesArea");
    const chatUsernameInput = document.getElementById("chatUsernameInput");
    const chatMessageInput = document.getElementById("chatMessageInput");
    const chatClearBtn = document.getElementById("chatClearBtn");
    const activeUsersCount = document.getElementById("activeUsersCount");
    
    const feedbackForm = document.getElementById("feedbackForm");
    const feedbackSuccessBanner = document.getElementById("feedbackSuccessBanner");
    const starRatingRow = document.getElementById("starRatingRow");
    const starBtns = document.querySelectorAll(".star-btn");
    const ratingValue = document.getElementById("ratingValue");
    const resetFeedbackBtn = document.getElementById("resetFeedbackBtn");
    
    const newsletterForm = document.getElementById("newsletterForm");
    const newsletterSuccess = document.getElementById("newsletterSuccess");

    // Dynamic Variables State
    let activeSongCategory = "all";
    let activeMediaCategory = "all";

    // ----------------------------------------------------------------------
    // Custom Desktop Cursor Tracking
    // ----------------------------------------------------------------------
    if (cursor && cursorDot) {
        document.addEventListener("mousemove", (e) => {
            cursor.style.left = e.clientX + "px";
            cursor.style.top = e.clientY + "px";
            cursorDot.style.left = e.clientX + "px";
            cursorDot.style.top = e.clientY + "px";
        });

        // Interactive elements cursor expansion hover effect
        const interactives = document.querySelectorAll("a, button, select, input, textarea, .song-card, .star-btn");
        interactives.forEach(item => {
            item.addEventListener("mouseenter", () => {
                cursor.style.width = "55px";
                cursor.style.height = "55px";
                cursor.style.borderColor = "var(--accent-gold)";
            });
            item.addEventListener("mouseleave", () => {
                cursor.style.width = "40px";
                cursor.style.height = "40px";
                cursor.style.borderColor = "var(--purple-light)";
            });
        });
    }

    // ----------------------------------------------------------------------
    // Navigation Menu Scroll Effects & Mobile Navigation Toggle
    // ----------------------------------------------------------------------
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
        highlightNavLinkOnScroll();
    });

    if (navToggle) {
        navToggle.addEventListener("click", () => {
            const isOpened = navMenu.classList.toggle("open");
            navToggle.classList.toggle("active");
            navToggle.setAttribute("aria-expanded", isOpened);
        });
    }

    // Close menu when navigation link is clicked
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            navToggle.classList.remove("active");
        });
    });

    // Intersection Observer for Reveal Scroll Animations
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    });
    
    revealElements.forEach(el => revealObserver.observe(el));

    // Dynamic Active Navlink Highlight
    function highlightNavLinkOnScroll() {
        let currentSectionId = "";
        const sections = document.querySelectorAll("section");
        const scrollPosition = window.scrollY + 200;

        sections.forEach(sec => {
            const secTop = sec.offsetTop;
            const secHeight = sec.offsetHeight;
            if (scrollPosition >= secTop && scrollPosition < (secTop + secHeight)) {
                currentSectionId = sec.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    }

    // ----------------------------------------------------------------------
    // Discography Rendering, Search and Intelligent Sorting/Filtering
    // ----------------------------------------------------------------------
    function renderSongs() {
        if (!songsGrid) return;
        
        songsGrid.innerHTML = "";
        const searchQuery = songSearchInput.value.toLowerCase().trim();
        
        // Filter elements
        let filteredSongs = songsDataset.filter(song => {
            const matchesCategory = activeSongCategory === "all" || song.category === activeSongCategory;
            const matchesSearch = song.title.toLowerCase().includes(searchQuery) || 
                                  song.artist.toLowerCase().includes(searchQuery) || 
                                  song.desc.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

        // Sort elements
        const sortValue = sortSelect.value;
        if (sortValue === "date-new") {
            filteredSongs.sort((a, b) => b.year - a.year);
        } else if (sortValue === "date-old") {
            filteredSongs.sort((a, b) => a.year - b.year);
        } else if (sortValue === "popularity") {
            filteredSongs.sort((a, b) => b.popularity - a.popularity);
        }

        // Render empty state
        if (filteredSongs.length === 0) {
            songsGrid.innerHTML = `
                <div class="empty-state glass-card text-center" style="grid-column: 1 / -1; padding: 3rem;">
                    <span style="font-size: 2.5rem; display:block; margin-bottom: 1rem;">🔍</span>
                    <h3>No se encontraron canciones</h3>
                    <p style="color: var(--text-dim); margin-top: 0.5rem;">Intenta con otra palabra clave o cambia los filtros de categoría.</p>
                </div>
            `;
            return;
        }

        // Populate Cards
        filteredSongs.forEach(song => {
            const card = document.createElement("div");
            card.className = "song-card glass-card";
            card.dataset.id = song.id;
            
            // Map category names to display translations
            const catMap = { solista: "Solista", colab: "Colaboración", bts: "Con BTS" };

            card.innerHTML = `
                <div class="song-art-wrapper">
                    <img src="${song.cover}" alt="Portada de ${song.title}" class="song-art" loading="lazy">
                    <div class="song-hover-overlay">
                        <div class="song-play-icon">▶</div>
                    </div>
                </div>
                <div class="song-info">
                    <div class="song-meta-row">
                        <span class="song-type-tag">${catMap[song.category]}</span>
                        <span class="song-year">${song.year}</span>
                    </div>
                    <h3>${song.title}</h3>
                    <p class="song-artist">${song.artist}</p>
                </div>
            `;

            // Event listener for opening detail modal
            card.addEventListener("click", () => openLyricsModal(song));
            songsGrid.appendChild(card);
        });
    }

    // Song search input listener
    if (songSearchInput) {
        songSearchInput.addEventListener("input", renderSongs);
    }

    // Category chips selection listeners
    categoryChips.forEach(chip => {
        chip.addEventListener("click", () => {
            categoryChips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            activeSongCategory = chip.dataset.filter;
            renderSongs();
        });
    });

    // Sort select change listener
    if (sortSelect) {
        sortSelect.addEventListener("change", renderSongs);
    }

    // Initial render
    renderSongs();

    // ----------------------------------------------------------------------
    // Lyrics & Info Showcase Modal Control
    // ----------------------------------------------------------------------
    function openLyricsModal(song) {
        if (!lyricsModal) return;
        
        const modalImg = document.getElementById("modalImg");
        const modalSongTitle = document.getElementById("modalSongTitle");
        const modalSongArtist = document.getElementById("modalSongArtist");
        const modalSongYear = document.getElementById("modalSongYear");
        const modalSongCat = document.getElementById("modalSongCat");
        const modalSongDesc = document.getElementById("modalSongDesc");
        const modalLyricsText = document.getElementById("modalLyricsText");

        const catMap = { solista: "Solista", colab: "Colaboración", bts: "Con BTS" };

        modalImg.src = song.cover;
        modalImg.alt = `Portada de ${song.title}`;
        modalSongTitle.textContent = song.title;
        modalSongArtist.textContent = song.artist;
        modalSongYear.textContent = song.year;
        modalSongCat.textContent = catMap[song.category];
        modalSongDesc.textContent = song.desc;
        modalLyricsText.innerHTML = song.lyrics;

        lyricsModal.classList.add("open");
        lyricsModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    }

    function closeLyricsModal() {
        if (!lyricsModal) return;
        lyricsModal.classList.remove("open");
        lyricsModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeLyricsModal);
    }

    // Close modal by clicking background overlay
    if (lyricsModal) {
        lyricsModal.addEventListener("click", (e) => {
            if (e.target === lyricsModal) {
                closeLyricsModal();
            }
        });
    }

    // Escape Key listener to close modal
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeLyricsModal();
        }
    });

    // ----------------------------------------------------------------------
    // Variety Shows and Media Segment Filtering
    // ----------------------------------------------------------------------
    function renderMedia() {
        if (!mediaGrid) return;
        
        mediaGrid.innerHTML = "";
        
        const filteredMedia = mediaDataset.filter(media => {
            return activeMediaCategory === "all" || media.type === activeMediaCategory;
        });

        filteredMedia.forEach(media => {
            const card = document.createElement("div");
            card.className = "media-card glass-card";

            const typeMap = { variedad: "Variedades", reality: "Reality Show", documental: "Documental" };

            card.innerHTML = `
                <div class="media-thumbnail-wrapper">
                    <img src="${media.thumb}" alt="Captura de ${media.title}" class="media-thumb" loading="lazy">
                    <span class="badge media-badge">${typeMap[media.type]}</span>
                    <div class="media-play-overlay">
                        <div class="play-btn-circle">▶</div>
                    </div>
                </div>
                <div class="media-body">
                    <h3>${media.title}</h3>
                    <p class="media-desc">${media.desc}</p>
                    <div class="media-footer">
                        <span class="media-date">${media.year}</span>
                        <span class="media-host">${media.source}</span>
                    </div>
                </div>
            `;
            
            // Subtle click effect on show card for fun interaction
            card.addEventListener("click", () => {
                alert(`¡Próximamente disponible! Podrás ver enlaces oficiales para disfrutar de "${media.title}".`);
            });

            mediaGrid.appendChild(card);
        });
    }

    // Media Filter chips
    mediaChips.forEach(chip => {
        chip.addEventListener("click", () => {
            mediaChips.forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            activeMediaCategory = chip.dataset.mediaFilter;
            renderMedia();
        });
    });

    // Initial media rendering
    renderMedia();

    // ----------------------------------------------------------------------
    // Simulated Live Chat Lounge (ARMY community hub)
    // ----------------------------------------------------------------------
    const defaultMessages = [
        { handle: "golden_army97", text: "¡Hola a todos! Qué alegría ver una página tan bonita de Kookie! 💜💜", time: "Hace 2 min", avatar: "🐰" },
        { handle: "jk_vocal_god", text: "¡El solo de Jungkook en la intro de Euphoria es insuperable!", time: "Hace 1 min", avatar: "🎤" },
        { handle: "seven_days_fan", text: "Literalmente escucho Seven de lunes a domingo. ¡Es demasiado adictiva!", time: "Hace 1 min", avatar: "✨" }
    ];

    // Read or write from LocalStorage
    let chatHistory = JSON.parse(localStorage.getItem("jk_chat_history"));
    if (!chatHistory || chatHistory.length === 0) {
        chatHistory = [...defaultMessages];
        localStorage.setItem("jk_chat_history", JSON.stringify(chatHistory));
    }

    function renderChat() {
        if (!chatMessagesArea) return;
        chatMessagesArea.innerHTML = "";

        chatHistory.forEach(msg => {
            const bubble = document.createElement("div");
            bubble.className = `chat-bubble ${msg.isSelf ? "self" : ""}`;

            bubble.innerHTML = `
                <div class="chat-avatar">${msg.avatar || "💜"}</div>
                <div class="chat-bubble-content">
                    <div class="chat-bubble-header">
                        <span class="chat-user-handle">${msg.handle}</span>
                        <span class="chat-time">${msg.time}</span>
                    </div>
                    <p class="chat-message-text">${msg.text}</p>
                </div>
            `;
            chatMessagesArea.appendChild(bubble);
        });

        // Smooth scroll to bottom
        chatMessagesArea.scrollTop = chatMessagesArea.scrollHeight;
    }

    // Submit handler for fan message
    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            const handle = chatUsernameInput.value.trim();
            const text = chatMessageInput.value.trim();
            
            if (!handle || !text) return;

            // Avatars random choice
            const avatars = ["🐰", "💜", "✨", "🎤", "👑", "🍕", "💫"];
            const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

            const newMsg = {
                handle: "@" + handle.replace("@", ""),
                text: text,
                time: "Ahora mismo",
                avatar: randomAvatar,
                isSelf: true
            };

            // Update local state and DOM
            chatHistory.push(newMsg);
            localStorage.setItem("jk_chat_history", JSON.stringify(chatHistory));
            renderChat();
            
            // Clear message input but keep username for convenient typing
            chatMessageInput.value = "";

            // Simulate fan response delay
            simulateARMYResponse();
        });
    }

    // Dynamic simulated user feedback after 1.5 seconds
    function simulateARMYResponse() {
        setTimeout(() => {
            const randomComment = simulatedComments[Math.floor(Math.random() * simulatedComments.length)];
            const avatars = ["🐰", "💜", "✨", "🎤", "🌟", "🔥", "🦄"];
            const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];

            const simMsg = {
                handle: "@" + randomComment.name,
                text: randomComment.text,
                time: "Ahora mismo",
                avatar: randomAvatar,
                isSelf: false
            };

            chatHistory.push(simMsg);
            
            // Cap history to last 20 messages for performance
            if (chatHistory.length > 20) {
                chatHistory.shift();
            }
            
            localStorage.setItem("jk_chat_history", JSON.stringify(chatHistory));
            renderChat();
            
            // Play a soft notification audio beep (optional, skipped for visual comfort)
            animateUserCounter();
        }, 1500);
    }

    // Clear chat handler
    if (chatClearBtn) {
        chatClearBtn.addEventListener("click", () => {
            chatHistory = [...defaultMessages];
            localStorage.setItem("jk_chat_history", JSON.stringify(chatHistory));
            renderChat();
        });
    }

    // Animate active user counter slightly for simulated active vibe
    function animateUserCounter() {
        if (!activeUsersCount) return;
        const currentCount = parseInt(activeUsersCount.textContent.replace(",", ""));
        const change = Math.floor(Math.random() * 11) - 5; // -5 to +5
        const newCount = Math.max(1200, currentCount + change);
        activeUsersCount.textContent = newCount.toLocaleString();
    }
    
    // Set interval to fluctuate active users
    setInterval(animateUserCounter, 6000);

    // Render initial chat
    renderChat();

    // ----------------------------------------------------------------------
    // Interactive Form Feedback Rating System (Modal-like transition)
    // ----------------------------------------------------------------------
    if (starRatingRow) {
        starBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                const rating = parseInt(btn.dataset.value);
                ratingValue.value = rating;
                
                // Highlight corresponding stars
                starBtns.forEach((sBtn, index) => {
                    if (index < rating) {
                        sBtn.classList.add("active");
                        sBtn.textContent = "★";
                    } else {
                        sBtn.classList.remove("active");
                        sBtn.textContent = "☆"; // Hollow star
                    }
                });
            });

            // Double interaction hover states
            btn.addEventListener("mouseenter", () => {
                const hoverRating = parseInt(btn.dataset.value);
                starBtns.forEach((sBtn, index) => {
                    if (index < hoverRating) {
                        sBtn.style.color = "var(--accent-gold)";
                        sBtn.style.transform = "scale(1.15)";
                    }
                });
            });
            
            btn.addEventListener("mouseleave", () => {
                const currentRating = parseInt(ratingValue.value);
                starBtns.forEach((sBtn, index) => {
                    sBtn.style.color = "";
                    sBtn.style.transform = "";
                });
            });
        });
    }

    // Feedback Submission Logic
    if (feedbackForm) {
        feedbackForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Perform simple validation and fancy visual submit
            const feedbackSubmitBtn = document.getElementById("feedbackSubmitBtn");
            feedbackSubmitBtn.disabled = true;
            feedbackSubmitBtn.textContent = "Registrando comentario...";

            // Delay simulating net requests
            setTimeout(() => {
                feedbackForm.classList.add("hidden");
                feedbackSuccessBanner.classList.add("active");
                
                // Clear input values
                feedbackForm.reset();
                ratingValue.value = "5";
                starBtns.forEach(sBtn => {
                    sBtn.classList.add("active");
                    sBtn.textContent = "★";
                });
                
                feedbackSubmitBtn.disabled = false;
                feedbackSubmitBtn.textContent = "Enviar Comentarios";
            }, 1200);
        });
    }

    // Reset feedback layout
    if (resetFeedbackBtn) {
        resetFeedbackBtn.addEventListener("click", () => {
            feedbackSuccessBanner.classList.remove("active");
            feedbackForm.classList.remove("hidden");
        });
    }

    // ----------------------------------------------------------------------
    // Footer Newsletter Actions
    // ----------------------------------------------------------------------
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector("input[type='email']");
            if (!emailInput.value) return;

            newsletterSuccess.classList.add("active");
            emailInput.value = "";
            
            setTimeout(() => {
                newsletterSuccess.classList.remove("active");
            }, 5000);
        });
    }
});
