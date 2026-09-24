/**
 * Great Books Open Audio Directory - Application Logic
 * Implements URL query routing, cross-grade global search, debounced input,
 * modal dialog accessibility, Socratic seminar guides, and responsive rendering.
 */

// Defensive HTML Escaping
function escapeHTML(str) {
    if (!str) return "";
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Helper for storage access (safe against sandboxed iframe/file:// contexts)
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

// Read Initial URL Query Parameters
function getInitialParams() {
    try {
        const params = new URLSearchParams(window.location.search);
        const gradeParam = parseInt(params.get("grade"), 10);
        const validGrade = [9, 10, 11, 12].includes(gradeParam) ? gradeParam : 9;
        const queryParam = params.get("q") || "";
        return { grade: validGrade, query: queryParam };
    } catch (err) {
        return { grade: 9, query: "" };
    }
}

const initialParams = getInitialParams();

// Application State
const state = {
    currentGrade: initialParams.grade,
    searchQuery: initialParams.query.toLowerCase().trim(),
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
const crossSearchNotice = document.getElementById("crossSearchNotice");
const crossSearchText = document.getElementById("crossSearchText");
const crossSearchChips = document.getElementById("crossSearchChips");

let debounceTimer = null;

// Initialize Application
function init() {
    setupEmailGate();
    setupEventListeners();
    setupURLSync();

    if (searchInput && state.searchQuery) {
        searchInput.value = initialParams.query;
    }

    setGrade(state.currentGrade, false);
}

// URL State Syncing
function updateURL() {
    try {
        const url = new URL(window.location.href);
        if (state.currentGrade !== 9) {
            url.searchParams.set("grade", state.currentGrade.toString());
        } else {
            url.searchParams.delete("grade");
        }

        if (state.searchQuery) {
            url.searchParams.set("q", state.searchQuery);
        } else {
            url.searchParams.delete("q");
        }

        window.history.replaceState({}, "", url.toString());
    } catch (err) {
        // Fallback for isolated contexts
    }
}

function setupURLSync() {
    window.addEventListener("popstate", () => {
        const params = getInitialParams();
        state.currentGrade = params.grade;
        state.searchQuery = params.query.toLowerCase().trim();
        if (searchInput) searchInput.value = params.query;
        setGrade(state.currentGrade, false);
    });
}

// Email Gate & Modal Logic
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
            if (visitorEmailInput) visitorEmailInput.focus();
        });
    }

    // Modal Keyboard Navigation (Escape Key)
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && emailGateModal && !emailGateModal.classList.contains("hidden")) {
            unlockDirectory("Guest Preview");
        }
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function unlockDirectory(email) {
    if (emailGateModal) {
        emailGateModal.classList.add("hidden", "opacity-0", "pointer-events-none");
    }
    if (userAccessBadge && displayUserEmail) {
        displayUserEmail.textContent = email;
        userAccessBadge.classList.remove("hidden");
    }
    if (searchInput) {
        searchInput.focus();
    }
}

function lockDirectory() {
    if (emailGateModal) {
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
            setGrade(grade, true);
        });
    });

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                state.searchQuery = e.target.value.trim().toLowerCase();
                updateURL();
                render();
            }, 180);
        });
    }

    if (resetSearchBtn) {
        resetSearchBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            state.searchQuery = "";
            updateURL();
            render();
            if (searchInput) searchInput.focus();
        });
    }
}

function setGrade(grade, shouldUpdateURL = true) {
    state.currentGrade = grade;

    gradeTabs.forEach(tab => {
        const tabGrade = parseInt(tab.getAttribute("data-grade"), 10);
        const isActive = tabGrade === grade;
        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    if (shouldUpdateURL) {
        updateURL();
    }

    render();
}

function matchesQuery(book, query) {
    if (!query) return true;
    const inQuestions = book.socraticQuestions
        ? book.socraticQuestions.some(q => q.toLowerCase().includes(query))
        : false;

    const inModernRec = book.modernRecommendation
        ? (
            (book.modernRecommendation.recommendedText && book.modernRecommendation.recommendedText.toLowerCase().includes(query)) ||
            (book.modernRecommendation.recommendedAudio && book.modernRecommendation.recommendedAudio.toLowerCase().includes(query)) ||
            (book.modernRecommendation.rationale && book.modernRecommendation.rationale.toLowerCase().includes(query))
          )
        : false;

    return (
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.desc.toLowerCase().includes(query) ||
        book.week.toLowerCase().includes(query) ||
        (book.translator && book.translator.toLowerCase().includes(query)) ||
        (book.citationRef && book.citationRef.toLowerCase().includes(query)) ||
        (book.translationNotes && book.translationNotes.toLowerCase().includes(query)) ||
        inQuestions ||
        inModernRec ||
        (book.audio && book.audio.readerType && book.audio.readerType.toLowerCase().includes(query))
    );
}

// Cross-Grade Global Search Helper
function getCrossGradeMatches(query) {
    if (!query || typeof curriculumData === "undefined") return {};

    const matches = {};
    for (const g of ["9", "10", "11", "12"]) {
        const gNum = parseInt(g, 10);
        if (gNum === state.currentGrade) continue;

        const count = (curriculumData[g]?.books || []).filter(b => matchesQuery(b, query)).length;
        if (count > 0) {
            matches[gNum] = count;
        }
    }
    return matches;
}

function render() {
    if (typeof curriculumData === "undefined") return;

    const currentData = curriculumData[state.currentGrade];
    if (!currentData) return;

    if (gradeTitle) gradeTitle.textContent = currentData.title;
    if (gradeDesc) gradeDesc.textContent = currentData.desc;

    const filteredBooks = currentData.books.filter(book => matchesQuery(book, state.searchQuery));

    // Handle Cross-Grade Search Results Notice
    const otherGradeMatches = getCrossGradeMatches(state.searchQuery);
    const otherGrades = Object.keys(otherGradeMatches);

    if (crossSearchNotice && crossSearchText && crossSearchChips) {
        if (state.searchQuery && otherGrades.length > 0) {
            crossSearchText.textContent = `Also found matching works in:`;
            crossSearchChips.innerHTML = "";

            otherGrades.forEach(g => {
                const count = otherGradeMatches[g];
                const chip = document.createElement("button");
                chip.type = "button";
                chip.className = "search-grade-chip";
                const gradeLabel = g === "9" ? "9th (Greeks)" : g === "10" ? "10th (Rome)" : g === "11" ? "11th (Middle Ages)" : "12th (Moderns)";
                chip.textContent = `${gradeLabel}: ${count} result${count > 1 ? "s" : ""}`;
                chip.setAttribute("aria-label", `Switch to Grade ${g} to view ${count} matching readings`);
                chip.addEventListener("click", () => setGrade(parseInt(g, 10), true));
                crossSearchChips.appendChild(chip);
            });

            crossSearchNotice.classList.remove("hidden");
        } else {
            crossSearchNotice.classList.add("hidden");
        }
    }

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
    const card = document.createElement("article");
    card.className = "book-card";

    const isFullWork = book.scope && book.scope.toLowerCase().includes("full");
    const scopeClass = isFullWork ? "scope-badge-full" : "scope-badge-selected";
    const bookTitleEscaped = escapeHTML(book.title);
    const bookAuthorEscaped = escapeHTML(book.author);

    const isAudioVerified = book.audio && book.audio.status === "verified";
    const isAudioPending = book.audio && book.audio.status === "to_be_found";

    const parityBadgeHtml = isAudioVerified
        ? `<span class="badge-parity-verified" title="Exact 1:1 public domain text and audio translation match">✅ Verified Translation Parity</span>`
        : `<span class="badge-parity-pending" title="Public domain audio recording with identical translation is currently being located">⏳ Audio: To be found</span>`;

    const modernRecHtml = book.modernRecommendation
        ? `<div class="modern-rec-box">
             <div class="modern-rec-header"><span>✨ Modern Translation Recommendation</span></div>
             <div class="modern-rec-content">
               <div class="modern-rec-row">
                 <span class="modern-rec-label">📖 Text:</span>
                 <span class="modern-rec-value">${escapeHTML(book.modernRecommendation.recommendedText || "")}</span>
               </div>
               <div class="modern-rec-row">
                 <span class="modern-rec-label">🎧 Audio:</span>
                 <span class="modern-rec-value">${escapeHTML(book.modernRecommendation.recommendedAudio || "")}</span>
               </div>
               ${book.modernRecommendation.rationale ? `<p class="modern-rec-rationale">${escapeHTML(book.modernRecommendation.rationale)}</p>` : ""}
             </div>
           </div>`
        : "";

    const socraticQuestionsHtml = (book.socraticQuestions && book.socraticQuestions.length > 0)
        ? `<div class="socratic-questions-block">
             <h4 class="socratic-subhead">🏛️ Socratic Seminar Prompts</h4>
             <ul class="socratic-list">
               ${book.socraticQuestions.map(q => `<li>${escapeHTML(q)}</li>`).join("")}
             </ul>
           </div>`
        : "";

    const citationHtml = book.citationRef
        ? `<div class="citation-block">
             <span class="citation-label">📍 Key Citations:</span>
             <span class="citation-value">${escapeHTML(book.citationRef)}</span>
           </div>`
        : "";

    const translationNotesHtml = book.translationNotes
        ? `<div class="translation-notes-block">
             <span class="translation-notes-label">💡 Translation & Diction:</span>
             <p class="translation-notes-text">${escapeHTML(book.translationNotes)}</p>
           </div>`
        : "";

    const hasGuide = book.citationRef || (book.socraticQuestions && book.socraticQuestions.length > 0) || book.translationNotes;

    const hasYoutube = book.audio && book.audio.youtubeUrl && !isAudioPending;
    const hasArchive = book.audio && book.audio.archiveUrl && !isAudioPending;

    card.innerHTML = `
        <div>
            <!-- Header Row: Week, Semester, Scope -->
            <div class="card-header-row">
                <div class="card-meta-group">
                    <span class="card-week">${escapeHTML(book.week)}</span>
                    <span class="card-dot" aria-hidden="true">•</span>
                    <span class="card-semester">${escapeHTML(book.semester)}</span>
                </div>
                <div class="card-meta-group">
                    ${parityBadgeHtml}
                    <span class="scope-badge ${scopeClass}">
                        ${escapeHTML(book.scope || "Curriculum Reading")}
                    </span>
                </div>
            </div>

            <!-- Author & Title -->
            <div>
                <p class="card-author">${bookAuthorEscaped}</p>
                <h3 class="card-title serif-font">${bookTitleEscaped}</h3>
            </div>

            <!-- Specs: Translator & Audio Reader -->
            <div class="card-specs">
                ${book.translator ? `
                <div class="spec-row">
                    <span class="spec-label" aria-hidden="true">✍️</span>
                    <span class="spec-label">PD Translator:</span>
                    <span class="spec-value">${escapeHTML(book.translator)}</span>
                </div>` : ""}
                ${book.audio && book.audio.readerType ? `
                <div class="spec-row">
                    <span class="spec-label" aria-hidden="true">🎙️</span>
                    <span class="spec-label">PD Recording:</span>
                    <span class="spec-value">${escapeHTML(book.audio.readerType)}</span>
                </div>` : ""}
            </div>

            <!-- Description -->
            <p class="card-desc">${escapeHTML(book.desc)}</p>

            <!-- Modern Translation Recommendation Callout -->
            ${modernRecHtml}

            <!-- Socratic Seminar Guide Accordion -->
            ${hasGuide ? `
            <details class="socratic-guide">
                <summary class="socratic-summary">
                    <span>🏛️ Socratic Seminar Guide & Citations</span>
                </summary>
                <div class="socratic-content">
                    ${citationHtml}
                    ${socraticQuestionsHtml}
                    ${translationNotesHtml}
                </div>
            </details>` : ""}
        </div>

        <!-- Action Links: Direct YouTube Play, Direct Archive.org Stream/Download, Gutenberg Text -->
        <div class="card-actions">
            ${hasYoutube ? `
                <a href="${escapeHTML(book.audio.youtubeUrl)}" target="_blank" rel="noopener noreferrer" 
                   class="action-link action-link-yt"
                   aria-label="Listen to ${bookTitleEscaped} by ${bookAuthorEscaped} on YouTube (opens in new tab)">
                    <span aria-hidden="true">▶️</span> Play on YouTube
                </a>` : ""}
            ${hasArchive ? `
                <a href="${escapeHTML(book.audio.archiveUrl)}" target="_blank" rel="noopener noreferrer" 
                   class="action-link action-link-archive"
                   aria-label="Stream and download audio for ${bookTitleEscaped} on Internet Archive (opens in new tab)">
                    <span aria-hidden="true">🎧</span> Archive.org Stream & MP3
                </a>` : ""}
            ${isAudioPending ? `
                <span class="action-link action-link-pending" title="Verified public domain recording matching translation is being researched">
                    <span aria-hidden="true">⏳</span> Audio: To be found
                </span>` : ""}
            ${book.textUrl ? `
                <a href="${escapeHTML(book.textUrl)}" target="_blank" rel="noopener noreferrer" 
                   class="action-link action-link-text"
                   aria-label="Read matching text for ${bookTitleEscaped} on Project Gutenberg (opens in new tab)">
                    <span aria-hidden="true">📖</span> Read Matching Text
                </a>` : ""}
        </div>
    `;

    return card;
}

document.addEventListener("DOMContentLoaded", init);
