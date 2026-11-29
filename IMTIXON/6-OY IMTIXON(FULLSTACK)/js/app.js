/**
 * REST Countries API with Color Theme Switcher
 * Backend: https://countries-api-steel-theta.vercel.app
 * Figma: REST Countries API with color theme switcher
 */

// 1. Constants & State
const API_BASE = "https://countries-api-steel-theta.vercel.app";

const state = {
  countries: [],
  searchQuery: "",
  selectedRegion: "",
  currentCountry: null,
  isLoading: false,
  activeView: "home" // "home" or "detail"
};

// 2. DOM Elements
const elements = {
  themeToggle: document.getElementById("theme-toggle"),
  themeText: document.getElementById("theme-text"),
  homeView: document.getElementById("home-view"),
  detailView: document.getElementById("detail-view"),
  searchInput: document.getElementById("search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  regionDropdown: document.getElementById("region-dropdown"),
  dropdownBtn: document.getElementById("dropdown-btn"),
  selectedRegionLabel: document.getElementById("selected-region-label"),
  dropdownMenu: document.getElementById("dropdown-menu"),
  dropdownItems: document.querySelectorAll(".dropdown-item"),
  countriesGrid: document.getElementById("countries-grid"),
  countryDetailContainer: document.getElementById("country-detail-container"),
  backBtn: document.getElementById("back-btn")
};

// 3. Initialization
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  setupEventListeners();
  loadInitialData();
});

// =============================================================================
// 4. Color Theme Switcher (LocalStorage Persistence)
// =============================================================================
function initTheme() {
  const savedTheme = localStorage.getItem("rest_countries_theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    updateThemeUI(true);
  } else {
    document.body.classList.remove("dark-mode");
    updateThemeUI(false);
  }
}

function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-mode");
  localStorage.setItem("rest_countries_theme", isDark ? "dark" : "light");
  updateThemeUI(isDark);
}

function updateThemeUI(isDark) {
  if (elements.themeText) {
    elements.themeText.textContent = isDark ? "Light Mode" : "Dark Mode";
  }
}

// =============================================================================
// 5. Data Fetching via REST API
// =============================================================================
async function fetchCountries() {
  state.isLoading = true;
  renderLoadingState();

  try {
    let url = `${API_BASE}/api/countries`;
    const params = new URLSearchParams();

    if (state.searchQuery.trim()) {
      params.append("name", state.searchQuery.trim());
    }
    if (state.selectedRegion.trim()) {
      params.append("region", state.selectedRegion.trim().toLowerCase());
    }

    const queryString = params.toString();
    if (queryString) {
      url += `?${queryString}`;
    }

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Server returned status: ${response.status}`);
    }

    const result = await response.json();
    state.countries = Array.isArray(result) ? result : (result.data || []);
    renderCountriesGrid(state.countries);
  } catch (error) {
    console.error("Fetch countries error:", error);
    renderErrorState("Failed to fetch countries from server. Please check your connection.");
  } finally {
    state.isLoading = false;
  }
}

async function fetchCountryDetail(code) {
  state.isLoading = true;
  renderDetailLoading();

  try {
    const response = await fetch(`${API_BASE}/api/countries/${encodeURIComponent(code)}`);
    if (!response.ok) {
      throw new Error(`Failed to load country details: ${response.status}`);
    }

    const result = await response.json();
    const country = result.data || result;
    state.currentCountry = country;
    renderDetailView(country);
  } catch (error) {
    console.error("Fetch detail error:", error);
    renderDetailError("Could not load country details. Please try again.");
  } finally {
    state.isLoading = false;
  }
}

function loadInitialData() {
  // Check if URL has country hash (e.g., #code=DEU)
  const hash = window.location.hash;
  if (hash && hash.startsWith("#code=")) {
    const code = hash.replace("#code=", "");
    openCountryDetail(code, false);
  } else {
    fetchCountries();
  }
}

// =============================================================================
// 6. UI Render Functions
// =============================================================================
function renderLoadingState() {
  elements.countriesGrid.innerHTML = `
    <div class="loading-box">
      <div class="spinner"></div>
      <p style="font-weight: 600; opacity: 0.8;">Loading countries...</p>
    </div>
  `;
}

function renderErrorState(message) {
  elements.countriesGrid.innerHTML = `
    <div class="empty-state-box">
      <h3 class="empty-state-title">Something went wrong</h3>
      <p class="empty-state-desc">${message}</p>
      <button class="reset-btn" onclick="resetAllFilters()">Try Again</button>
    </div>
  `;
}

// Helper: Get local flag image path from images/ folder with online fallback
function getLocalFlagUrl(country) {
  const code2 = (country.code || "").toLowerCase();
  const code3 = (country.alpha3Code || "").toLowerCase();

  if (code2) return `images/${code2}.png`;
  if (code3) return `images/${code3}.png`;
  return country.flag || `https://flagcdn.com/w320/${code2 || "un"}.png`;
}

function renderCountriesGrid(countries) {
  if (!countries || countries.length === 0) {
    elements.countriesGrid.innerHTML = `
      <div class="empty-state-box">
        <h3 class="empty-state-title">No Countries Found</h3>
        <p class="empty-state-desc">
          No matches found for "${state.searchQuery}" ${state.selectedRegion ? `in ${state.selectedRegion}` : ""}.
        </p>
        <button class="reset-btn" onclick="resetAllFilters()">Reset Filters</button>
      </div>
    `;
    return;
  }

  elements.countriesGrid.innerHTML = countries.map(country => {
    const code = country.alpha3Code || country.code;
    const localFlag = getLocalFlagUrl(country);
    const fallbackFlag = country.flag || `https://flagcdn.com/w320/${(country.code || "un").toLowerCase()}.png`;
    const population = country.population != null ? Number(country.population).toLocaleString("en-US") : "N/A";
    const region = country.region || "N/A";
    const capital = country.capital || "N/A";

    return `
      <article class="country-card" onclick="openCountryDetail('${code}')" tabindex="0" role="button" aria-label="View details of ${country.name}">
        <div class="card-flag-box">
          <img src="${localFlag}" onerror="this.onerror=null; this.src='${fallbackFlag}';" alt="${country.name} Flag" class="card-flag-img" loading="lazy">
        </div>
        <div class="card-info">
          <h2 class="card-name">${country.name}</h2>
          <div class="card-meta">
            <span class="meta-label">Population:</span>
            <span class="meta-value">${population}</span>
          </div>
          <div class="card-meta">
            <span class="meta-label">Region:</span>
            <span class="meta-value">${region}</span>
          </div>
          <div class="card-meta">
            <span class="meta-label">Capital:</span>
            <span class="meta-value">${capital}</span>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function renderDetailLoading() {
  elements.countryDetailContainer.innerHTML = `
    <div class="loading-box" style="grid-column: 1 / -1;">
      <div class="spinner"></div>
      <p style="font-weight: 600; opacity: 0.8;">Loading country details...</p>
    </div>
  `;
}

function renderDetailError(message) {
  elements.countryDetailContainer.innerHTML = `
    <div class="empty-state-box" style="grid-column: 1 / -1;">
      <h3 class="empty-state-title">Error</h3>
      <p class="empty-state-desc">${message}</p>
      <button class="reset-btn" onclick="goHome()">Back to Home</button>
    </div>
  `;
}

function renderDetailView(country) {
  const localFlag = getLocalFlagUrl(country);
  const fallbackFlag = country.flag || `https://flagcdn.com/w320/${(country.code || "un").toLowerCase()}.png`;
  const nativeName = country.nativeName || country.name;
  const population = country.population != null ? Number(country.population).toLocaleString("en-US") : "N/A";
  const region = country.region || "N/A";
  const subregion = country.subregion || country.subRegion || "N/A";
  const capital = country.capital || "N/A";
  const tld = country.topLevelDomain ? country.topLevelDomain.join(", ") : (country.code ? `.${country.code.toLowerCase()}` : "N/A");

  // Format Currencies
  let currenciesStr = "N/A";
  if (country.currencies) {
    if (Array.isArray(country.currencies)) {
      currenciesStr = country.currencies.map(c => typeof c === "object" ? (c.name || c.code) : c).join(", ");
    } else if (typeof country.currencies === "object") {
      currenciesStr = Object.values(country.currencies).map(c => c.name || c).join(", ");
    }
  }

  // Format Languages
  let languagesStr = "N/A";
  if (country.languages) {
    if (Array.isArray(country.languages)) {
      languagesStr = country.languages.map(l => typeof l === "object" ? l.name : l).join(", ");
    } else if (typeof country.languages === "object") {
      languagesStr = Object.values(country.languages).join(", ");
    }
  }

  // Format Borders
  let bordersHtml = `<span class="no-borders-text">No border countries</span>`;
  if (country.borders && country.borders.length > 0) {
    bordersHtml = country.borders.map(borderCode => `
      <button class="border-btn" onclick="openCountryDetail('${borderCode}')" title="View ${borderCode}">
        ${borderCode}
      </button>
    `).join("");
  }

  elements.countryDetailContainer.innerHTML = `
    <div class="detail-flag-box">
      <img src="${localFlag}" onerror="this.onerror=null; this.src='${fallbackFlag}';" alt="${country.name} Flag" class="detail-flag-img">
    </div>

    <div class="detail-info">
      <h2 class="detail-name">${country.name}</h2>

      <div class="detail-columns">
        <div class="detail-col">
          <div class="detail-item">
            <span class="meta-label">Native Name:</span>
            <span class="meta-value">${nativeName}</span>
          </div>
          <div class="detail-item">
            <span class="meta-label">Population:</span>
            <span class="meta-value">${population}</span>
          </div>
          <div class="detail-item">
            <span class="meta-label">Region:</span>
            <span class="meta-value">${region}</span>
          </div>
          <div class="detail-item">
            <span class="meta-label">Sub Region:</span>
            <span class="meta-value">${subregion}</span>
          </div>
          <div class="detail-item">
            <span class="meta-label">Capital:</span>
            <span class="meta-value">${capital}</span>
          </div>
        </div>

        <div class="detail-col">
          <div class="detail-item">
            <span class="meta-label">Top Level Domain:</span>
            <span class="meta-value">${tld}</span>
          </div>
          <div class="detail-item">
            <span class="meta-label">Currencies:</span>
            <span class="meta-value">${currenciesStr}</span>
          </div>
          <div class="detail-item">
            <span class="meta-label">Languages:</span>
            <span class="meta-value">${languagesStr}</span>
          </div>
        </div>
      </div>

      <div class="border-countries-section">
        <span class="border-title">Border Countries:</span>
        <div class="border-list">${bordersHtml}</div>
      </div>
    </div>
  `;
}

// =============================================================================
// 7. Navigation & View Routing
// =============================================================================
function openCountryDetail(code, updateHash = true) {
  if (updateHash) {
    window.location.hash = `code=${code}`;
  }

  elements.homeView.classList.remove("active");
  elements.detailView.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });

  fetchCountryDetail(code);
}

function goHome() {
  window.location.hash = "";
  elements.detailView.classList.remove("active");
  elements.homeView.classList.add("active");

  if (state.countries.length === 0) {
    fetchCountries();
  }
}

// Hash change handler for browser back/forward buttons
window.addEventListener("hashchange", () => {
  const hash = window.location.hash;
  if (hash && hash.startsWith("#code=")) {
    const code = hash.replace("#code=", "");
    openCountryDetail(code, false);
  } else {
    elements.detailView.classList.remove("active");
    elements.homeView.classList.add("active");
  }
});

// =============================================================================
// 8. Event Listeners (Search, Filter, Theme)
// =============================================================================
function setupEventListeners() {
  // Theme Toggle Button
  if (elements.themeToggle) {
    elements.themeToggle.addEventListener("click", toggleTheme);
  }

  // Search Input with Debounce (350ms)
  let searchDebounceTimer;
  if (elements.searchInput) {
    elements.searchInput.addEventListener("input", (e) => {
      const val = e.target.value;
      state.searchQuery = val;

      if (elements.clearSearchBtn) {
        elements.clearSearchBtn.style.display = val.length > 0 ? "block" : "none";
      }

      clearTimeout(searchDebounceTimer);
      searchDebounceTimer = setTimeout(() => {
        fetchCountries();
      }, 350);
    });

    elements.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        clearTimeout(searchDebounceTimer);
        fetchCountries();
      }
    });
  }

  // Clear Search Button
  if (elements.clearSearchBtn) {
    elements.clearSearchBtn.addEventListener("click", () => {
      elements.searchInput.value = "";
      state.searchQuery = "";
      elements.clearSearchBtn.style.display = "none";
      fetchCountries();
    });
  }

  // Custom Dropdown Open/Close
  if (elements.dropdownBtn) {
    elements.dropdownBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = elements.regionDropdown.classList.toggle("open");
      elements.dropdownBtn.setAttribute("aria-expanded", isOpen);
    });
  }

  // Dropdown Item Selection
  elements.dropdownItems.forEach(item => {
    item.addEventListener("click", (e) => {
      e.stopPropagation();
      const region = item.dataset.region;
      state.selectedRegion = region;

      // Update Active class
      elements.dropdownItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      // Update Trigger Label
      elements.selectedRegionLabel.textContent = region ? region : "Filter by Region";

      // Close dropdown
      elements.regionDropdown.classList.remove("open");
      elements.dropdownBtn.setAttribute("aria-expanded", "false");

      // Fetch with new region filter
      fetchCountries();
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", () => {
    if (elements.regionDropdown.classList.contains("open")) {
      elements.regionDropdown.classList.remove("open");
      elements.dropdownBtn.setAttribute("aria-expanded", "false");
    }
  });
}

function resetAllFilters() {
  state.searchQuery = "";
  state.selectedRegion = "";

  if (elements.searchInput) elements.searchInput.value = "";
  if (elements.clearSearchBtn) elements.clearSearchBtn.style.display = "none";
  if (elements.selectedRegionLabel) elements.selectedRegionLabel.textContent = "Filter by Region";

  elements.dropdownItems.forEach((i, idx) => {
    if (idx === 0) i.classList.add("active");
    else i.classList.remove("active");
  });

  fetchCountries();
}

// Global scope attachment for inline handlers
window.goHome = goHome;
window.openCountryDetail = openCountryDetail;
window.resetAllFilters = resetAllFilters;
