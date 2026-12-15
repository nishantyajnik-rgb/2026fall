const screen = document.getElementById("screen");
const solarSystem = document.getElementById("solar-system");
const planetModal = document.getElementById("planet-modal");
const modalBadge = document.getElementById("modal-badge");
const modalTitle = document.getElementById("modal-title");
const modalLinks = document.getElementById("modal-links");
const reverseOrbitBtn = document.getElementById("reverse-orbit-btn");
const backBtn = document.getElementById("back-btn");
const pauseBtn = document.getElementById("pause-btn");
const reverseAllBtn = document.getElementById("reverse-all-btn");

const planets = document.querySelectorAll(".planet");
const orbits = document.querySelectorAll(".orbit");

const PLANET_DATA = {
    blue: {
        badge: "Outer Orbit • Crimson Planet",
        title: "Creative Projects",
        links: [
            {
                title: "Interactive Orbits Screensaver",
                url: "https://nishantyajnik-rgb.github.io/2026fall/screensaver/",
                description: "My very own screensaver website and the building block for this project."
            },
            {
                title: "Digital Quilt",
                url: "https://nishantyajnik-rgb.github.io/2026fall/quilt/",
                description: "A visual collage of beautiful screenshots captured in the hit game Elder Scrolls 5: Skyrim."
            },
            {
                title: "Net Art Exhibition",
                url: "https://nishantyajnik-rgb.github.io/2026fall/exhibition/",
                description: "A website showcasing art on the internet and in other digital spaces."
            }
        ]
    },
    pink: {
        badge: "Middle Orbit • Violet Planet",
        title: "Cool Sites",
        links: [
            {
                title: "Veras Fawaz Website",
                url: "https://www.verasfawaz.com/",
                description: "The biggest inspiration for this project and just a great website to explore."
            },
            {
                title: "Robert Space Industries Website",
                url: "https://robertsspaceindustries.com/en/",
                description: "The website for the game Star Citizen with a bunch of other cool pages worth checking out."
            },
            {
                title: "Neal.fun Website",
                url: "https://neal.fun",
                description: "A fun little site with a bunch of interactive cursor games."
            }
        ]
    },
    amber: {
        badge: "Inner Orbit • Cyan Planet",
        title: "Socials & Bookmarks",
        links: [
            {
                title: "My GitHub",
                url: "https://github.com/nishantyajnik-rgb/2026fall",
                description: "This is my Github repository for the Fall Net Art course."
            },
            {
                title: "My Spotify Profile",
                url: "https://open.spotify.com/user/12142086023?si=1753703c406b48ad",
                description: "Some of my public playlists for your listening pleasure."
            }
        ]
    }
};

let userPaused = false;
let activePlanetKey = null;

const orbitDirections = {
    blue: "normal",
    pink: "reverse",
    amber: "normal"
};

function syncPauseState() {
    const shouldPause = userPaused || activePlanetKey !== null;
    screen.classList.toggle("is-paused", shouldPause);
    pauseBtn.textContent = userPaused ? "Resume" : "Pause";
}

function reverseSingleOrbit(planetKey) {
    const orbitEl = document.getElementById(`orbit-${planetKey}`);
    if (!orbitEl) return;

    orbitDirections[planetKey] =
        orbitDirections[planetKey] === "normal" ? "reverse" : "normal";
    orbitEl.style.animationDirection = orbitDirections[planetKey];
}

function populateModal(planetKey) {
    const data = PLANET_DATA[planetKey];
    if (!data) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalLinks.innerHTML = "";

    data.links.forEach((item) => {
        const li = document.createElement("li");
        li.className = "link-item";
        li.innerHTML = `
            <a href="${item.url}" target="_blank" rel="noopener noreferrer">
                <div class="link-title">
                    <span>${item.title}</span>
                    <span class="link-arrow">↗</span>
                </div>
                <p class="link-desc">${item.description}</p>
            </a>
        `;
        modalLinks.appendChild(li);
    });
}

function zoomToPlanet(planetEl) {
    const planetKey = planetEl.dataset.planet;
    activePlanetKey = planetKey;

    syncPauseState();

    orbits.forEach((o) => o.classList.remove("active-orbit"));
    const activeOrbit = document.getElementById(`orbit-${planetKey}`);
    if (activeOrbit) activeOrbit.classList.add("active-orbit");

    const rect = planetEl.getBoundingClientRect();
    const planetCenterX = rect.left + rect.width / 2;
    const planetCenterY = rect.top + rect.height / 2;

    const viewportCenterX = window.innerWidth / 2;
    const viewportCenterY = window.innerHeight / 2;

    const zoomScale = 14;
    const translateX = viewportCenterX - planetCenterX * zoomScale;
    const translateY = viewportCenterY - planetCenterY * zoomScale;

    solarSystem.style.transform = `translate(${translateX}px, ${translateY}px) scale(${zoomScale})`;

    populateModal(planetKey);
    screen.classList.add("is-zoomed");
    planetModal.setAttribute("aria-hidden", "false");
}

function resetZoom() {
    if (!activePlanetKey) return;

    activePlanetKey = null;
    screen.classList.remove("is-zoomed");
    planetModal.setAttribute("aria-hidden", "true");
    orbits.forEach((o) => o.classList.remove("active-orbit"));

    solarSystem.style.transform = "translate(0px, 0px) scale(1)";

    syncPauseState();
}

planets.forEach((planet) => {
    planet.addEventListener("click", (e) => {
        e.stopPropagation();
        if (activePlanetKey === planet.dataset.planet) return;
        zoomToPlanet(planet);
    });
});

reverseOrbitBtn.addEventListener("click", () => {
    if (!activePlanetKey) return;
    reverseSingleOrbit(activePlanetKey);

    reverseOrbitBtn.textContent = "✓ Reversed";
    setTimeout(() => {
        reverseOrbitBtn.textContent = "↻ Reverse Orbit";
    }, 800);
});

backBtn.addEventListener("click", resetZoom);

screen.addEventListener("click", (e) => {
    if (activePlanetKey && !planetModal.contains(e.target)) {
        resetZoom();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activePlanetKey) {
        resetZoom();
    }
});

pauseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    userPaused = !userPaused;
    syncPauseState();
});

reverseAllBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    Object.keys(orbitDirections).forEach((key) => reverseSingleOrbit(key));
});