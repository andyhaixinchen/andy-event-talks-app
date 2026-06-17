/**
 * BigQuery Release Notes – Client-side logic
 * Handles fetching releases, rendering cards, and tweet composition.
 */

// DOM references
const loadingState = document.getElementById("loading-state");
const errorState = document.getElementById("error-state");
const errorMessage = document.getElementById("error-message");
const releasesContainer = document.getElementById("releases-container");
const refreshBtn = document.getElementById("refresh-btn");
const entryCount = document.getElementById("entry-count");

// Tweet modal references
const tweetModal = document.getElementById("tweet-modal");
const tweetText = document.getElementById("tweet-text");
const charCount = document.getElementById("char-count");

// ============================================
// Fetch & Render
// ============================================

async function fetchReleases() {
    showLoading();

    try {
        const response = await fetch("/api/releases");
        const data = await response.json();

        if (!data.success) {
            throw new Error(data.error || "Unknown error");
        }

        renderReleases(data.entries);
    } catch (err) {
        showError(err.message);
    }
}

function renderReleases(entries) {
    releasesContainer.innerHTML = "";

    entries.forEach((entry, index) => {
        const card = createCard(entry, index);
        releasesContainer.appendChild(card);
    });

    entryCount.textContent = `${entries.length} updates`;

    hideLoading();
    releasesContainer.classList.remove("hidden");
}

function createCard(entry, index) {
    const card = document.createElement("article");
    card.className = "release-card";
    card.style.animationDelay = `${index * 0.04}s`;

    // Strip HTML for the plain-text preview
    const plainContent = stripHtml(entry.content);
    const truncatedContent = plainContent.length > 220
        ? plainContent.substring(0, 220) + "…"
        : plainContent;

    card.innerHTML = `
        <div class="card-date">${escapeHtml(entry.updated)}</div>
        <h2 class="card-title">
            <a href="${escapeHtml(entry.link)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(entry.title)}
            </a>
        </h2>
        <div class="card-content">${truncatedContent}</div>
        <div class="card-actions">
            <a href="${escapeHtml(entry.link)}" target="_blank" rel="noopener noreferrer" class="btn-read-more">
                Read more →
            </a>
            <button class="btn-tweet-card" onclick='openTweetModal(${JSON.stringify(entry.title).replace(/'/g, "&#39;")}, ${JSON.stringify(entry.link).replace(/'/g, "&#39;")})'>
                <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
                Post
            </button>
        </div>
    `;

    return card;
}

// ============================================
// State Management
// ============================================

function showLoading() {
    refreshBtn.classList.add("loading");
    errorState.classList.add("hidden");
    releasesContainer.classList.add("hidden");
    loadingState.classList.remove("hidden");
}

function hideLoading() {
    refreshBtn.classList.remove("loading");
    loadingState.classList.add("hidden");
}

function showError(message) {
    refreshBtn.classList.remove("loading");
    loadingState.classList.add("hidden");
    releasesContainer.classList.add("hidden");
    errorMessage.textContent = message;
    errorState.classList.remove("hidden");
}

// ============================================
// Tweet Modal
// ============================================

function openTweetModal(title, link) {
    const defaultText = `📢 BigQuery Update: ${title}\n\n🔗 ${link}\n\n#BigQuery #GoogleCloud #DataEngineering`;
    tweetText.value = defaultText;
    updateCharCount();
    tweetModal.classList.remove("hidden");
    tweetText.focus();
}

function closeModal() {
    tweetModal.classList.add("hidden");
}

function postTweet() {
    const text = encodeURIComponent(tweetText.value);
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, "_blank", "width=600,height=400,noopener,noreferrer");
    closeModal();
}

function updateCharCount() {
    const remaining = 280 - tweetText.value.length;
    charCount.textContent = remaining;
    charCount.classList.remove("warning", "danger");

    if (remaining <= 0) {
        charCount.classList.add("danger");
    } else if (remaining <= 40) {
        charCount.classList.add("warning");
    }
}

// ============================================
// Utilities
// ============================================

function stripHtml(html) {
    const tmp = document.createElement("div");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
}

// ============================================
// Event Listeners
// ============================================

tweetText.addEventListener("input", updateCharCount);

// Close modal on overlay click
tweetModal.addEventListener("click", (e) => {
    if (e.target === tweetModal) closeModal();
});

// Close modal on Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !tweetModal.classList.contains("hidden")) {
        closeModal();
    }
});

// ============================================
// Initial Load
// ============================================
fetchReleases();
