// Helper for storage access (safe against restricted sandbox/file:// contexts)
function getSavedEmail() {
    try {
        return localStorage.getItem("greatbooks_user_email") || "";
    } catch (err) {
        console.warn("Storage read denied:", err);
        return "";
    }
}

function saveEmail(email) {
    try {
        localStorage.setItem("greatbooks_user_email", email);
    } catch (err) {
        console.warn("Storage write denied:", err);
    }
}

function clearSavedEmail() {
    try {
        localStorage.removeItem("greatbooks_user_email");
    } catch (err) {
        console.warn("Storage remove denied:", err);
    }
}

// Application State
const state = {
    currentGrade: 9,
    searchQuery: "",
    userEmail: getSavedEmail()
};

// DOM Elements
const emailGateModal = document.getElementById("emailGateModal");
const emailGateForm = document.getElementById("emailGateForm");
const visitorEmailInput = document.getElementById("visitorEmail");
const skipGateBtn = document.getElementById("skipGateBtn");
const emailError = document.getElementById("emailError");
const userAccessBadge = document.getElementById("userAccessBadge");
const displayUserEmail = document.getElementById("displayUserEmail");
const changeEmailBtn = document.getElementById("changeEmailBtn");

const searchInput = document.getElementById("searchInput");
const gradeTabs = document.querySelectorAll(".grade-tab");
const gradeTitle = document.getElementById("gradeTitle");
const gradeDesc = document.getElementById("gradeDesc");
const bookGrid = document.getElementById("bookGrid");
const noResults = document.getElementById("noResults");
const resetSearchBtn = document.getElementById("resetSearchBtn");

// Initialize Application
function init() {
    setupEmailGate();
    setupEventListeners();
    render();
}

// Email Gate Logic
function setupEmailGate() {
    if (state.userEmail) {
        unlockDirectory(state.userEmail);
    } else {
        lockDirectory();
    }

    if (emailGateForm) {
        emailGateForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = visitorEmailInput ? visitorEmailInput.value.trim() : "";

            if (email && validateEmail(email)) {
                if (emailError) emailError.classList.add("hidden");
                saveEmail(email);
                state.userEmail = email;
                unlockDirectory(email);
            } else if (!email) {
                // If empty submit, treat as guest preview
                unlockDirectory("Guest Preview");
            } else {
                if (emailError) emailError.classList.remove("hidden");
            }
        });
    }

    if (skipGateBtn) {
        skipGateBtn.addEventListener("click", () => {
            unlockDirectory("Guest Preview");
        });
    }

    if (changeEmailBtn) {
        changeEmailBtn.addEventListener("click", () => {
            clearSavedEmail();
            state.userEmail = "";
            if (visitorEmailInput) visitorEmailInput.value = "";
            lockDirectory();
        });
    }
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function unlockDirectory(email) {
    if (emailGateModal) {
        emailGateModal.style.display = "none";
        emailGateModal.classList.add("hidden", "opacity-0", "pointer-events-none");
    }
    if (userAccessBadge && displayUserEmail) {
        displayUserEmail.textContent = email;
        userAccessBadge.classList.remove("hidden");
    }
}

function lockDirectory() {
    if (emailGateModal) {
        emailGateModal.style.display = "flex";
        emailGateModal.classList.remove("hidden", "opacity-0", "pointer-events-none");
    }
    if (userAccessBadge) {
        userAccessBadge.classList.add("hidden");
    }
}

// Event Listeners
function setupEventListeners() {
    gradeTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const grade = parseInt(tab.getAttribute("data-grade"), 10);
            setGrade(grade);
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            state.searchQuery = e.target.value.trim().toLowerCase();
            render();
        });
    }

    if (resetSearchBtn) {
        resetSearchBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            state.searchQuery = "";
            render();
        });
    }
}

function setGrade(grade) {
    state.currentGrade = grade;

    gradeTabs.forEach(tab => {
        const tabGrade = parseInt(tab.getAttribute("data-grade"), 10);
        if (tabGrade === grade) {
            tab.className = "grade-tab px-4 py-2 text-sm font-semibold rounded-lg transition bg-amber-800 text-white shadow-sm";
        } else {
            tab.className = "grade-tab px-4 py-2 text-sm font-semibold rounded-lg transition bg-stone-200 text-stone-700 hover:bg-stone-300";
        }
    });

    render();
}

function render() {
    const currentData = curriculumData[state.currentGrade];
    if (!currentData) return;

    if (gradeTitle) gradeTitle.textContent = currentData.title;
    if (gradeDesc) gradeDesc.textContent = currentData.desc;

    const filteredBooks = currentData.books.filter(book => {
        if (!state.searchQuery) return true;
        const query = state.searchQuery;
        return (
            book.title.toLowerCase().includes(query) ||
            book.author.toLowerCase().includes(query) ||
            book.desc.toLowerCase().includes(query) ||
            book.week.toLowerCase().includes(query) ||
            (book.translator && book.translator.toLowerCase().includes(query)) ||
            (book.audio && book.audio.readerType && book.audio.readerType.toLowerCase().includes(query))
        );
    });

    if (!bookGrid) return;
    bookGrid.innerHTML = "";

    if (filteredBooks.length === 0) {
        bookGrid.classList.add("hidden");
        if (noResults) noResults.classList.remove("hidden");
    } else {
        bookGrid.classList.remove("hidden");
        if (noResults) noResults.classList.add("hidden");

        filteredBooks.forEach(book => {
            const card = createBookCard(book);
            bookGrid.appendChild(card);
        });
    }
}

function createBookCard(book) {
    const card = document.createElement("div");
    card.className = "book-card bg-white rounded-xl border border-stone-200 p-6 shadow-sm flex flex-col justify-between hover:border-amber-700/40 transition";

    const isFullWork = book.scope && book.scope.toLowerCase().includes("full");
    const scopeBadgeClass = isFullWork 
        ? "bg-emerald-50 text-emerald-800 border-emerald-200" 
        : "bg-amber-50 text-amber-900 border-amber-200";

    card.innerHTML = `
        <div>
            <!-- Header Row: Week, Semester, Scope -->
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-medium mb-3">
                <div class="flex items-center gap-2">
                    <span class="font-bold text-amber-900 uppercase tracking-wider">${book.week}</span>
                    <span class="text-stone-400">•</span>
                    <span class="text-stone-500">${book.semester}</span>
                </div>
                <span class="px-2 py-0.5 rounded-full border text-[11px] font-semibold ${scopeBadgeClass}">
                    ${book.scope || "Curriculum Reading"}
                </span>
            </div>

            <!-- Author & Title -->
            <div class="mb-3">
                <p class="text-xs uppercase tracking-wider font-semibold text-stone-500">${book.author}</p>
                <h3 class="text-xl font-bold text-stone-900 serif-font mt-0.5 leading-snug">${book.title}</h3>
            </div>

            <!-- Verification Badges: Translator & Audio Reader -->
            <div class="flex flex-col gap-1.5 mb-4 p-3 bg-stone-50 rounded-lg border border-stone-100 text-xs">
                ${book.translator ? `
                <div class="flex items-start gap-2 text-stone-700">
                    <span class="font-semibold text-stone-900 shrink-0">✍️ Translator:</span>
                    <span class="text-stone-600">${book.translator}</span>
                </div>` : ""}
                ${book.audio && book.audio.readerType ? `
                <div class="flex items-start gap-2 text-stone-700">
                    <span class="font-semibold text-stone-900 shrink-0">🎙️ Recording:</span>
                    <span class="text-stone-600">${book.audio.readerType}</span>
                </div>` : ""}
            </div>

            <!-- Description -->
            <p class="text-stone-600 text-sm mb-6 leading-relaxed">${book.desc}</p>
        </div>

        <!-- Action Links: Direct YouTube Play, Direct Archive.org Stream/Download, Gutenberg Text -->
        <div class="flex flex-wrap gap-2 pt-4 border-t border-stone-100 text-xs font-semibold">
            ${book.audio && book.audio.youtubeUrl ? `
                <a href="${book.audio.youtubeUrl}" target="_blank" rel="noopener noreferrer" 
                   class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-red-50 text-red-900 hover:bg-red-100 border border-red-200 transition">
                    ▶️ Play on YouTube
                </a>` : ""}
            ${book.audio && book.audio.archiveUrl ? `
                <a href="${book.audio.archiveUrl}" target="_blank" rel="noopener noreferrer" 
                   class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-50 text-amber-950 hover:bg-amber-100 border border-amber-200 transition">
                    🎧 Archive.org Stream & MP3
                </a>` : ""}
            ${book.textUrl ? `
                <a href="${book.textUrl}" target="_blank" rel="noopener noreferrer" 
                   class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-stone-100 text-stone-800 hover:bg-stone-200 transition">
                    📖 Read Matching Text
                </a>` : ""}
        </div>
    `;

    return card;
}

document.addEventListener("DOMContentLoaded", init);
