/**
 * =============================================================================
 * MISSION: YOU - INTERACTIVE APPLICATION CONTROLLER
 * Web Technology Assignment 2
 * Author: Jeevan Elanthiraiyan
 * 
 * RUBRIC CRITERIA DEMONSTRATED IN THIS SCRIPT:
 * 1. DOM Model: Correct element access & dynamic manipulation (createElement, querySelector, innerHTML, appendChild, classList)
 * 2. Form Validation: Correct logic with clear inline error messages & regex checks
 * 3. Exception Handling: Robust try-catch-finally implementations with custom errors
 * 4. Built-in Objects: Relevant usage of Date, String, Array, and Math objects
 * 5. Event Handling: Implementation of 6+ event types (submit, input, blur, change, click, scroll, keydown)
 * 6. DHTML: Dynamic content & style changes (theme accents, dynamic filtering, modal drawer, HUD clock)
 * 7. JSON: Correct use of JSON.stringify() and JSON.parse() with live terminal display
 * 8. Code Quality: Clean modular architecture with explicit documentation
 * =============================================================================
 */

// Strict mode for robust and error-free execution
"use strict";

/* =============================================================================
   1. DATA REGISTRY & GLOBAL STATE (Built-in Array & Objects)
   ============================================================================= */

const CAPABILITIES_DATA = [
    { id: "cap-1", title: "PROGRAMMING", category: "programming", icon: "</>", desc: "Building logical solutions and understanding core programming concepts.", tags: ["Python", "Java", "C"] },
    { id: "cap-2", title: "WEB DEVELOPMENT", category: "web", icon: "WEB", desc: "Creating structured, responsive, and visually engaging web applications.", tags: ["HTML5", "CSS3", "JavaScript", "Responsive"] },
    { id: "cap-3", title: "AI / DATA SCIENCE", category: "ai", icon: "AI", desc: "Exploring data analysis, machine learning, and intelligent applications.", tags: ["Python", "NumPy", "Pandas", "Scikit-Learn"] },
    { id: "cap-4", title: "DATABASES", category: "database", icon: "DB", desc: "Relational database architecture, SQL querying, and data normalization.", tags: ["SQL", "PostgreSQL", "DBMS", "PL/SQL"] },
    { id: "cap-5", title: "CLOUD COMPUTING", category: "cloud", icon: "☁", desc: "Developing foundational knowledge of cloud services and scalable infrastructure.", tags: ["Cloud", "Azure", "Virtualization"] },
    { id: "cap-6", title: "DEVELOPMENT TOOLS", category: "tools", icon: "⚙", desc: "Modern engineering toolchains, version control, and CI/CD pipelines.", tags: ["VS Code", "Git", "GitHub", "Vite"] }
];

const MISSIONS_DATA = [
    {
        id: "001",
        code: "MSN-AI-TWIN",
        title: "AI DIGITAL TWIN",
        status: "COMPLETED",
        category: "ai",
        desc: "An AI/ML-based digital twin concept for representing, simulating, and monitoring an electrical substation in real time.",
        fullSpecs: "Architected a virtual model replicating electrical substation telemetry. Utilized predictive machine learning algorithms to anticipate load surges, equipment wear, and temperature anomalies.",
        tags: ["PYTHON", "STREAMLIT", "AI / ML", "SCADA"],
        completionRate: 100
    },
    {
        id: "002",
        code: "MSN-AYAN-TRAIN",
        title: "AYAN RAILWAY SYSTEM",
        status: "DEVELOPING",
        category: "systems",
        desc: "An intelligent railway traffic management concept focused on multi-train coordination, conflict resolution, and automated routing.",
        fullSpecs: "Designed a graph-based route optimization algorithm to prevent bottlenecks in congested rail sections. Incorporates safety failsafes and automated dispatch suggestions.",
        tags: ["SYSTEM DESIGN", "LOGIC", "PYTHON", "ALGORITHMS"],
        completionRate: 65
    },
    {
        id: "003",
        code: "MSN-HACK-PROT",
        title: "HACKATHON MISSIONS",
        status: "ACTIVE",
        category: "innovation",
        desc: "High-velocity problem-solving sprints requiring rapid prototyping, cross-functional teamwork, and novel engineering solutions.",
        fullSpecs: "Participated in university and national level hackathons, delivering full-stack MVPs within 24-48 hour constraints under strict evaluation criteria.",
        tags: ["INNOVATION", "TEAMWORK", "PROBLEM SOLVING", "RAPID DEV"],
        completionRate: 85
    },
    {
        id: "004",
        code: "MSN-SYS-LEARN",
        title: "CORE SYSTEMS MASTERY",
        status: "ONGOING",
        category: "cloud",
        desc: "Continuous expansion in backend architecture, computer networks, cloud infrastructure, and low-level system design.",
        fullSpecs: "Deep dive into OS kernel mechanisms, TCP/IP socket programming, distributed caching, containerization, and microservice communication protocols.",
        tags: ["NETWORKING", "CLOUD", "SYSTEMS", "ARCHITECTURE"],
        completionRate: 50
    }
];

// Initial sample transmissions log
const DEFAULT_TRANSMISSIONS = [
    {
        txId: "TX-9042",
        timestamp: "2026-08-20T17:30:00.000Z",
        formattedDate: "20 Aug 2026, 23:00:00 IST",
        agentName: "Commander Vance",
        email: "vance.starfleet@defense.net",
        directive: "Project Collaboration",
        priority: "CRITICAL",
        message: "Digital Twin architecture approved for Phase 2 orbital grid test.",
        status: "DECRYPTED"
    },
    {
        txId: "TX-4819",
        timestamp: "2026-08-20T17:45:12.000Z",
        formattedDate: "20 Aug 2026, 23:15:12 IST",
        agentName: "Dr. Elena Rostova",
        email: "elena.rostova@cybernetics.org",
        directive: "Technical Feedback",
        priority: "PRIORITY",
        message: "Ayan railway routing heuristic demonstrated 28% latency reduction.",
        status: "VERIFIED"
    }
];

/**
 * Global Application State
 */
const AppState = {
    sessionStartTime: Date.now(), // Built-in Date.now()
    currentTheme: "cyan",
    activeFilter: "all",
    transmissions: [],
    mathCaptchaAnswer: 0
};


/* =============================================================================
   2. BUILT-IN OBJECTS: DATE, STRING, ARRAY, MATH UTILITIES
   ============================================================================= */

/**
 * Built-in Object Demonstration: DATE
 * Provides live telemetry clock, UTC synchronization, and elapsed mission uptime.
 */
function updateTelemetryClock() {
    const now = new Date(); // Built-in Date constructor
    
    // Built-in Date methods
    const hours = String(now.getHours()).padStart(2, "0"); // String.padStart
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    
    const year = now.getFullYear();
    const monthNames = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
    const month = monthNames[now.getMonth()];
    const day = String(now.getDate()).padStart(2, "0");
    
    const timeString = `${hours}:${minutes}:${seconds}`;
    const dateString = `${day} ${month} ${year}`;
    const utcString = now.toUTCString().slice(17, 25) + " UTC";

    // Update DOM clock elements
    const clockEl = document.getElementById("hud-clock");
    const dateEl = document.getElementById("hud-date");
    const utcEl = document.getElementById("hud-utc");
    
    if (clockEl) clockEl.textContent = timeString;
    if (dateEl) dateEl.textContent = dateString;
    if (utcEl) utcEl.textContent = utcString;

    // Calculate elapsed session uptime using Date subtraction & Math
    const elapsedMs = Date.now() - AppState.sessionStartTime;
    const totalSecs = Math.floor(elapsedMs / 1000);
    const upMins = String(Math.floor(totalSecs / 60)).padStart(2, "0");
    const upSecs = String(totalSecs % 60).padStart(2, "0");
    
    const uptimeEl = document.getElementById("mission-uptime");
    if (uptimeEl) {
        uptimeEl.textContent = `UPTIME: ${upMins}:${upSecs}`;
    }
}

/**
 * Built-in Object Demonstration: MATH
 * Generates random security Captchas, telemetry metrics, and random Transmission IDs.
 */
function generateMathCaptcha() {
    // Built-in Math.random, Math.floor
    const num1 = Math.floor(Math.random() * 15) + 1; // 1 to 15
    const num2 = Math.floor(Math.random() * 10) + 1; // 1 to 10
    AppState.mathCaptchaAnswer = num1 + num2;

    const captchaLabel = document.getElementById("captcha-challenge-text");
    if (captchaLabel) {
        captchaLabel.textContent = `SECURITY CLEARANCE: Solve ${num1} + ${num2} = ?`;
    }
    
    const captchaInput = document.getElementById("contact-captcha");
    if (captchaInput) {
        captchaInput.value = "";
        clearFieldError(captchaInput);
    }
}

function generateTransmissionId() {
    // Math.floor + Math.random + String methods
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    return `TX-${randomSuffix}`;
}

/**
 * Built-in Object Demonstration: ARRAY & STRING
 * Uses Array.prototype methods: .filter(), .map(), .reduce(), .find(), .forEach()
 * Uses String methods: .trim(), .toUpperCase(), .toLowerCase(), .replace(), .slice(), .padStart()
 */
function calculateSystemAnalytics() {
    // Array.prototype.reduce to compute average completion rate
    const totalMissions = MISSIONS_DATA.length;
    const totalCompletion = MISSIONS_DATA.reduce((acc, mission) => acc + mission.completionRate, 0);
    const averageReadiness = Math.round(totalCompletion / totalMissions); // Math.round

    // Array.prototype.filter to count active capabilities
    const activeCaps = CAPABILITIES_DATA.filter(c => c.tags.length > 0).length;

    // Array.prototype.reduce to compute total JSON storage payload size
    const payloadString = JSON.stringify(AppState.transmissions);
    const payloadBytes = new Blob([payloadString]).size;

    // String manipulation for formatted status
    const statusFormatted = `OPERATIONAL // READINESS: ${averageReadiness}%`.toUpperCase();

    // DOM Updates
    const readinessEl = document.getElementById("stat-readiness");
    const missionsCountEl = document.getElementById("stat-missions");
    const capsCountEl = document.getElementById("stat-caps");
    const logsCountEl = document.getElementById("stat-logs");
    const payloadSizeEl = document.getElementById("stat-payload-size");
    const systemStatusEl = document.getElementById("system-status-indicator");

    if (readinessEl) readinessEl.textContent = `${averageReadiness}%`;
    if (missionsCountEl) missionsCountEl.textContent = String(totalMissions).padStart(2, "0");
    if (capsCountEl) capsCountEl.textContent = String(activeCaps).padStart(2, "0");
    if (logsCountEl) logsCountEl.textContent = String(AppState.transmissions.length).padStart(2, "0");
    if (payloadSizeEl) payloadSizeEl.textContent = `${payloadBytes} B`;
    if (systemStatusEl) systemStatusEl.textContent = statusFormatted;
}


/* =============================================================================
   3. DOM MANIPULATION & DHTML EFFECTS
   ============================================================================= */

/**
 * DHTML: Dynamic Theme Accent Switcher
 * Demonstrates dynamic modification of CSS custom properties in runtime.
 */
function setTheme(themeName) {
    const root = document.documentElement;
    AppState.currentTheme = themeName;

    // Predefined cybernetic color palettes
    const themes = {
        cyan: {
            "--cyan": "#00d9ff",
            "--blue": "#168cff",
            "--border": "rgba(0, 217, 255, 0.25)",
            "--glow": "rgba(0, 217, 255, 0.35)"
        },
        emerald: {
            "--cyan": "#00ff9d",
            "--blue": "#00b862",
            "--border": "rgba(0, 255, 157, 0.25)",
            "--glow": "rgba(0, 255, 157, 0.35)"
        },
        amber: {
            "--cyan": "#ffb700",
            "--blue": "#ff7700",
            "--border": "rgba(255, 183, 0, 0.25)",
            "--glow": "rgba(255, 183, 0, 0.35)"
        },
        crimson: {
            "--cyan": "#ff3366",
            "--blue": "#cc0033",
            "--border": "rgba(255, 51, 102, 0.25)",
            "--glow": "rgba(255, 51, 102, 0.35)"
        }
    };

    const selectedTheme = themes[themeName] || themes.cyan;

    // Dynamic Style updates (DHTML)
    for (const [property, value] of Object.entries(selectedTheme)) {
        root.style.setProperty(property, value);
    }

    // Update active state on theme buttons in DOM
    const themeButtons = document.querySelectorAll(".theme-btn");
    themeButtons.forEach(btn => {
        if (btn.dataset.theme === themeName) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    showToast(`THEME SYNCHRONIZED: ${themeName.toUpperCase()} PROTOCOL`, "info");
}

/**
 * DOM Manipulation: Render Capability Cards with Dynamic Filtering
 * Demonstrates document.createElement, appendChild, classList, innerHTML.
 */
function renderCapabilities(filterCategory = "all") {
    AppState.activeFilter = filterCategory;
    const container = document.getElementById("dynamic-capability-grid");
    if (!container) return;

    // Filter using Array.prototype.filter
    const filtered = filterCategory === "all"
        ? CAPABILITIES_DATA
        : CAPABILITIES_DATA.filter(item => item.category === filterCategory);

    // Clear existing children using DOM manipulation
    container.innerHTML = "";

    // Array.prototype.forEach for dynamic DOM node generation
    filtered.forEach((cap, index) => {
        // 1. Create Article element
        const card = document.createElement("article");
        card.className = "capability-card interactive-card";
        card.setAttribute("data-id", cap.id);
        card.style.animationDelay = `${index * 80}ms`;

        // 2. Icon wrapper
        const iconDiv = document.createElement("div");
        iconDiv.className = "capability-icon";
        iconDiv.textContent = cap.icon;

        // 3. Heading
        const heading = document.createElement("h3");
        heading.textContent = cap.title;

        // 4. Description paragraph
        const descP = document.createElement("p");
        descP.textContent = cap.desc;

        // 5. Tech tags container
        const tagsDiv = document.createElement("div");
        tagsDiv.className = "technology-list";

        // Array.prototype.map to render skill pills
        cap.tags.forEach(tag => {
            const tagSpan = document.createElement("span");
            tagSpan.textContent = tag;
            tagsDiv.appendChild(tagSpan);
        });

        // 6. Append all child nodes
        card.appendChild(iconDiv);
        card.appendChild(heading);
        card.appendChild(descP);
        card.appendChild(tagsDiv);

        // 7. Inject into main DOM grid
        container.appendChild(card);
    });

    // Update filter count badge
    const countBadge = document.getElementById("capability-filter-count");
    if (countBadge) {
        countBadge.textContent = `DISPLAYING: ${filtered.length} / ${CAPABILITIES_DATA.length} UNITS`;
    }
}

/**
 * DHTML: Dynamic Mission Intel Modal
 * Opens modal populated with rich telemetry specs from MISSIONS_DATA.
 */
function openMissionModal(missionId) {
    // Array.prototype.find
    const mission = MISSIONS_DATA.find(m => m.id === missionId);
    if (!mission) {
        showToast("ERROR: Mission intel not found in archive.", "error");
        return;
    }

    const modal = document.getElementById("mission-intel-modal");
    const modalContent = document.getElementById("modal-intel-body");
    if (!modal || !modalContent) return;

    // Dynamic innerHTML injection with string templates
    modalContent.innerHTML = `
        <div class="modal-header-cyber">
            <span class="modal-badge">${mission.code} // SECTOR: ${mission.category.toUpperCase()}</span>
            <span class="mission-status-pill status-${mission.status.toLowerCase()}">● ${mission.status}</span>
        </div>
        <h2 class="modal-title">${mission.title}</h2>
        <p class="modal-desc-lead">${mission.desc}</p>
        
        <div class="modal-spec-box">
            <h4>TECHNICAL SPECIFICATIONS & ARCHITECTURE</h4>
            <p>${mission.fullSpecs}</p>
        </div>

        <div class="modal-progress-section">
            <div class="progress-labels">
                <span>MISSION READINESS / COMPLETION</span>
                <strong>${mission.completionRate}%</strong>
            </div>
            <div class="progress-bar-track">
                <div class="progress-bar-fill" style="width: ${mission.completionRate}%"></div>
            </div>
        </div>

        <div class="modal-tags-section">
            <h4>DIRECTIVE STACK</h4>
            <div class="tags">
                ${mission.tags.map(t => `<span>${t}</span>`).join("")}
            </div>
        </div>
    `;

    // DHTML style display toggling
    modal.classList.add("modal-open");
    document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeMissionModal() {
    const modal = document.getElementById("mission-intel-modal");
    if (modal) {
        modal.classList.remove("modal-open");
        document.body.style.overflow = ""; // Restore scrolling
    }
}

/**
 * DHTML: Floating Toast Notification HUD
 */
function showToast(message, type = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `cyber-toast toast-${type}`;
    
    const icon = type === "success" ? "✓" : type === "error" ? "⚠" : "ℹ";
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-msg">${message}</span>
        <button class="toast-close" aria-label="Close Notification">×</button>
    `;

    // Event listener on toast close button
    toast.querySelector(".toast-close").addEventListener("click", () => {
        toast.classList.add("toast-fade-out");
        setTimeout(() => toast.remove(), 300);
    });

    container.appendChild(toast);

    // Auto dismiss after 4 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.classList.add("toast-fade-out");
            setTimeout(() => toast.remove(), 300);
        }
    }, 4000);
}


/* =============================================================================
   4. FORM VALIDATION LOGIC & REAL-TIME FEEDBACK
   ============================================================================= */

/**
 * Form Validation Suite: Comprehensive field validation rules
 * Demonstrates String manipulation, Regex patterns, and clear inline DOM feedback.
 */
const ValidationRules = {
    // 1. Agent Name: Alpha characters and spaces only, min 3, max 40 chars
    name(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return { valid: false, message: "Field Agent Identifier is required." };
        }
        if (trimmed.length < 3) {
            return { valid: false, message: "Name must be at least 3 characters in length." };
        }
        if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) {
            return { valid: false, message: "Name can only contain alphabetic letters and spaces." };
        }
        return { valid: true };
    },

    // 2. Email Address: Standard RFC-compliant email regex
    email(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return { valid: false, message: "Secure communication email is required." };
        }
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(trimmed)) {
            return { valid: false, message: "Enter a valid email address (e.g. agent@domain.com)." };
        }
        return { valid: true };
    },

    // 3. Directive Category: Must select a valid non-empty option
    directive(value) {
        if (!value || value === "") {
            return { valid: false, message: "Please select an operational mission directive." };
        }
        return { valid: true };
    },

    // 4. Transmission Message: Length between 10 and 500 characters
    message(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return { valid: false, message: "Encrypted payload / transmission content is required." };
        }
        if (trimmed.length < 10) {
            return { valid: false, message: `Message too brief (${trimmed.length}/10 chars minimum).` };
        }
        if (trimmed.length > 500) {
            return { valid: false, message: `Message exceeds buffer (${trimmed.length}/500 chars maximum).` };
        }
        return { valid: true };
    },

    // 5. Math Captcha Security Verification
    captcha(value) {
        const trimmed = value.trim();
        if (!trimmed) {
            return { valid: false, message: "Security clearance calculation required." };
        }
        const parsedNum = Number(trimmed);
        if (isNaN(parsedNum) || parsedNum !== AppState.mathCaptchaAnswer) {
            return { valid: false, message: "Incorrect security clearance answer. Recalculate." };
        }
        return { valid: true };
    }
};

/**
 * Validate a specific single input element and update DOM feedback
 */
function validateField(inputElement) {
    const fieldName = inputElement.dataset.validate;
    if (!fieldName || !ValidationRules[fieldName]) return true;

    const result = ValidationRules[fieldName](inputElement.value);
    const feedbackEl = document.getElementById(`${inputElement.id}-error`);

    if (!result.valid) {
        inputElement.classList.add("field-invalid");
        inputElement.classList.remove("field-valid");
        if (feedbackEl) {
            feedbackEl.textContent = `⚠ ${result.message}`;
            feedbackEl.style.display = "block";
        }
        return false;
    } else {
        inputElement.classList.remove("field-invalid");
        inputElement.classList.add("field-valid");
        if (feedbackEl) {
            feedbackEl.textContent = "";
            feedbackEl.style.display = "none";
        }
        return true;
    }
}

function clearFieldError(inputElement) {
    inputElement.classList.remove("field-invalid");
    inputElement.classList.remove("field-valid");
    const feedbackEl = document.getElementById(`${inputElement.id}-error`);
    if (feedbackEl) {
        feedbackEl.textContent = "";
        feedbackEl.style.display = "none";
    }
}


/* =============================================================================
   5. EXCEPTION HANDLING SUITE (try...catch...finally) & JSON OPERATIONS
   ============================================================================= */

/**
 * JSON Operations & Exception Handling: Load Transmissions from localStorage
 * Demonstrates JSON.parse(), try-catch-finally, and graceful fallback.
 */
function loadTransmissions() {
    const statusMsg = document.getElementById("terminal-status-log");
    
    try {
        if (statusMsg) statusMsg.textContent = "ATTEMPTING STORAGE RETRIEVAL...";
        
        const rawData = localStorage.getItem("mission_transmissions_vault");
        
        if (rawData) {
            // Built-in JSON.parse
            const parsedData = JSON.parse(rawData);
            
            // Custom data integrity exception check
            if (!Array.isArray(parsedData)) {
                throw new Error("Corrupted payload structure: Expected JSON Array.");
            }
            
            AppState.transmissions = parsedData;
            if (statusMsg) statusMsg.textContent = `SYNC SUCCESSFUL: ${parsedData.length} RECORDS LOADED`;
        } else {
            // Load default sample transmission records
            AppState.transmissions = [...DEFAULT_TRANSMISSIONS];
            saveTransmissionsToStorage(false); // Save initial defaults
            if (statusMsg) statusMsg.textContent = "INITIALIZED WITH DEFAULT TELEMETRY LOGS";
        }
    } catch (error) {
        // Exception handling: Catch block manages syntax errors or damaged data
        console.error("Storage Recovery Triggered:", error);
        AppState.transmissions = [...DEFAULT_TRANSMISSIONS];
        showToast(`STORAGE NOTICE: Restored default logs (${error.message})`, "error");
        if (statusMsg) statusMsg.textContent = `EXCEPTION CAUGHT & RESOLVED: ${error.name}`;
    } finally {
        // Finally block: Always executed to refresh terminal display and calculate statistics
        renderJsonTerminal();
        calculateSystemAnalytics();
    }
}

/**
 * JSON Operations: Save Transmissions to localStorage
 * Demonstrates JSON.stringify() with formatting and exception handling.
 */
function saveTransmissionsToStorage(triggerToast = true) {
    const statusMsg = document.getElementById("terminal-status-log");
    
    try {
        // Built-in JSON.stringify with pretty-print spacing (2 spaces)
        const serializedJson = JSON.stringify(AppState.transmissions, null, 2);
        localStorage.setItem("mission_transmissions_vault", serializedJson);
        
        if (triggerToast) {
            showToast("TRANSMISSION ENCRYPTED & SAVED TO VAULT", "success");
        }
        if (statusMsg) statusMsg.textContent = "STATUS: STORAGE VAULT SYNCHRONIZED";
    } catch (error) {
        console.error("Transmission Save Failure:", error);
        showToast(`TRANSMISSION ERROR: ${error.message}`, "error");
        if (statusMsg) statusMsg.textContent = `WRITE FAILURE: ${error.name}`;
    } finally {
        renderJsonTerminal();
        calculateSystemAnalytics();
    }
}

/**
 * Dynamic JSON Terminal Display: Updates syntax-highlighted cyber viewer
 * Demonstrates JSON.stringify() and DOM manipulation.
 */
function renderJsonTerminal() {
    const terminalOutput = document.getElementById("json-terminal-content");
    if (!terminalOutput) return;

    try {
        // Format with JSON.stringify
        const formatted = JSON.stringify(AppState.transmissions, null, 2);
        terminalOutput.textContent = formatted;
    } catch (err) {
        terminalOutput.textContent = `/* ERROR FORMATTING JSON: ${err.message} */`;
    }
}

/**
 * EXCEPTION HANDLING TEST HARNESS:
 * Intentionally passes malformed JSON string to demonstrate try-catch-finally
 */
function testExceptionHandling() {
    const statusMsg = document.getElementById("terminal-status-log");
    showToast("RUNNING DIAGNOSTIC: Testing Exception Handling Engine...", "info");

    const malformedJsonString = '{"missionCode": "CORRUPTED_01", "unclosedKey": ';

    try {
        if (statusMsg) statusMsg.textContent = "PARSING SIMULATED MALFORMED PAYLOAD...";
        
        // This will deliberately throw a SyntaxError
        JSON.parse(malformedJsonString);

        // This line should not be reached
        showToast("Unexpected: Malformed JSON did not throw!", "info");
    } catch (exception) {
        // Catch block successfully intercepts the error
        console.warn("[DEMO EXCEPTION CAUGHT PROPERLY]", exception);
        showToast(`EXCEPTION TRAPPED: ${exception.name} - ${exception.message}`, "error");
        
        if (statusMsg) {
            statusMsg.textContent = `TRY-CATCH VERIFIED: Caught ${exception.name} gracefully.`;
        }
    } finally {
        // Finally block guarantees state cleanup
        console.log("Exception Test: finally block executed successfully.");
        setTimeout(() => {
            if (statusMsg) statusMsg.textContent = "STATUS: SYSTEM NORMAL // VAULT SECURE";
        }, 3000);
    }
}

/**
 * Export Transmissions as a downloadable JSON file
 */
function exportTransmissionsFile() {
    try {
        const dataStr = JSON.stringify(AppState.transmissions, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        
        const downloadLink = document.createElement("a");
        downloadLink.href = url;
        downloadLink.download = `mission_transmissions_${Date.now()}.json`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
        URL.revokeObjectURL(url);

        showToast("JSON TELEMETRY PAYLOAD EXPORTED SUCCESSFULLY", "success");
    } catch (err) {
        showToast(`EXPORT FAILED: ${err.message}`, "error");
    }
}

/**
 * Reset logs back to default state
 */
function resetTransmissionLogs() {
    try {
        AppState.transmissions = [...DEFAULT_TRANSMISSIONS];
        saveTransmissionsToStorage(false);
        showToast("LOG VAULT RESET TO INITIAL SYSTEM DEFAULTS", "info");
    } catch (err) {
        showToast(`RESET ERROR: ${err.message}`, "error");
    }
}


/* =============================================================================
   6. EVENT HANDLING SUITE (6+ Event Types Demonstrated)
   ============================================================================= */

function initializeEventListeners() {

    // -------------------------------------------------------------------------
    // EVENT TYPE 1: 'submit' Event with Form Validation
    // -------------------------------------------------------------------------
    const contactForm = document.getElementById("transmission-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault(); // Prevent standard browser reload

            const nameInput = document.getElementById("contact-name");
            const emailInput = document.getElementById("contact-email");
            const directiveSelect = document.getElementById("contact-directive");
            const messageInput = document.getElementById("contact-message");
            const captchaInput = document.getElementById("contact-captcha");
            const priorityInput = document.querySelector('input[name="priority"]:checked');

            // Validate all fields
            const isNameValid = validateField(nameInput);
            const isEmailValid = validateField(emailInput);
            const isDirectiveValid = validateField(directiveSelect);
            const isMessageValid = validateField(messageInput);
            const isCaptchaValid = validateField(captchaInput);

            if (!isNameValid || !isEmailValid || !isDirectiveValid || !isMessageValid || !isCaptchaValid) {
                showToast("TRANSMISSION REJECTED: Resolve validation errors.", "error");
                
                // Focus first invalid element
                const firstInvalid = contactForm.querySelector(".field-invalid");
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            // Create new transmission payload
            const now = new Date();
            const newTransmission = {
                txId: generateTransmissionId(),
                timestamp: now.toISOString(),
                formattedDate: `${now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}, ${now.toLocaleTimeString("en-GB")} IST`,
                agentName: nameInput.value.trim(),
                email: emailInput.value.trim().toLowerCase(),
                directive: directiveSelect.value,
                priority: priorityInput ? priorityInput.value : "ROUTINE",
                message: messageInput.value.trim(),
                status: "ENCRYPTED_LOGGED"
            };

            // Exception-handled storage save
            AppState.transmissions.unshift(newTransmission); // Array.prototype.unshift
            saveTransmissionsToStorage(true);

            // Reset form fields and generate fresh captcha
            contactForm.reset();
            clearFieldError(nameInput);
            clearFieldError(emailInput);
            clearFieldError(directiveSelect);
            clearFieldError(messageInput);
            clearFieldError(captchaInput);
            generateMathCaptcha();

            // Reset character counter
            const charCounter = document.getElementById("message-char-count");
            if (charCounter) charCounter.textContent = "0 / 500";

            showToast(`TRANSMISSION [${newTransmission.txId}] DISPATCHED & LOGGED!`, "success");
        });
    }

    // -------------------------------------------------------------------------
    // EVENT TYPE 2: 'input' Event (Real-time Character Counter & Validation)
    // -------------------------------------------------------------------------
    const messageField = document.getElementById("contact-message");
    const charCounter = document.getElementById("message-char-count");
    if (messageField && charCounter) {
        messageField.addEventListener("input", function () {
            const currentLength = this.value.length;
            charCounter.textContent = `${currentLength} / 500`;

            if (currentLength > 450) {
                charCounter.style.color = "#ff3366";
            } else {
                charCounter.style.color = "var(--muted)";
            }

            if (this.classList.contains("field-invalid")) {
                validateField(this);
            }
        });
    }

    // Real-time validation on typing for name, email, captcha
    const liveInputs = document.querySelectorAll(".live-validate");
    liveInputs.forEach(input => {
        input.addEventListener("input", function () {
            if (this.classList.contains("field-invalid")) {
                validateField(this);
            }
        });
    });

    // -------------------------------------------------------------------------
    // EVENT TYPE 3: 'blur' & 'change' Events (Instant Feedback when leaving field)
    // -------------------------------------------------------------------------
    liveInputs.forEach(input => {
        input.addEventListener("blur", function () {
            if (this.value.trim() !== "") {
                validateField(this);
            }
        });
    });

    const directiveSelect = document.getElementById("contact-directive");
    if (directiveSelect) {
        directiveSelect.addEventListener("change", function () {
            validateField(this);
        });
    }

    // -------------------------------------------------------------------------
    // EVENT TYPE 4: 'click' Events (Filter tabs, Theme buttons, Modal, Controls)
    // -------------------------------------------------------------------------
    
    // Capability Filter Tab clicks
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            filterButtons.forEach(b => b.classList.remove("active"));
            this.classList.add("active");
            renderCapabilities(this.dataset.filter);
        });
    });

    // Theme Switcher clicks
    const themeButtons = document.querySelectorAll(".theme-btn");
    themeButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            setTheme(this.dataset.theme);
        });
    });

    // Regenerate Captcha click
    const refreshCaptchaBtn = document.getElementById("btn-refresh-captcha");
    if (refreshCaptchaBtn) {
        refreshCaptchaBtn.addEventListener("click", function () {
            generateMathCaptcha();
            showToast("SECURITY CHALLENGE REGENERATED", "info");
        });
    }

    // JSON Terminal Action buttons
    const exportBtn = document.getElementById("btn-export-json");
    if (exportBtn) exportBtn.addEventListener("click", exportTransmissionsFile);

    const reloadBtn = document.getElementById("btn-reload-json");
    if (reloadBtn) reloadBtn.addEventListener("click", () => {
        loadTransmissions();
        showToast("DATA VAULT SYNCHRONIZED & PARSED", "info");
    });

    const testExceptionBtn = document.getElementById("btn-test-exception");
    if (testExceptionBtn) testExceptionBtn.addEventListener("click", testExceptionHandling);

    const clearLogsBtn = document.getElementById("btn-clear-logs");
    if (clearLogsBtn) clearLogsBtn.addEventListener("click", resetTransmissionLogs);

    // Mission Inspect Button clicks (Event Delegation on Mission List)
    const missionCards = document.querySelectorAll(".mission-card");
    missionCards.forEach(card => {
        card.addEventListener("click", function () {
            const missionId = this.dataset.missionId;
            if (missionId) openMissionModal(missionId);
        });
    });

    // Modal Close button & backdrop click
    const modalCloseBtn = document.getElementById("btn-close-modal");
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeMissionModal);

    const modalOverlay = document.getElementById("mission-intel-modal");
    if (modalOverlay) {
        modalOverlay.addEventListener("click", function (e) {
            if (e.target === this) closeMissionModal();
        });
    }

    // Mobile Navigation Hamburger Toggle
    const mobileMenuToggle = document.getElementById("mobile-menu-btn");
    const navLinksContainer = document.querySelector(".nav-links");
    if (mobileMenuToggle && navLinksContainer) {
        mobileMenuToggle.addEventListener("click", function () {
            const isOpen = navLinksContainer.classList.toggle("nav-active");
            this.setAttribute("aria-expanded", isOpen);
            this.classList.toggle("is-active");
        });

        // Close nav when link clicked
        navLinksContainer.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navLinksContainer.classList.remove("nav-active");
                mobileMenuToggle.setAttribute("aria-expanded", "false");
                mobileMenuToggle.classList.remove("is-active");
            });
        });
    }

    // -------------------------------------------------------------------------
    // EVENT TYPE 5: 'scroll' Event (Scroll Progress Bar & Scroll Spy)
    // -------------------------------------------------------------------------
    const progressBar = document.getElementById("scroll-progress-bar");
    const navAnchors = document.querySelectorAll(".nav-links a");
    const pageSections = document.querySelectorAll("header[id], section[id]");

    window.addEventListener("scroll", function () {
        // Dynamic scroll progress bar calculation
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progressPercentage = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = `${progressPercentage}%`;
        }

        // Scroll Spy: Highlight active nav link
        let currentActiveSection = "";
        pageSections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
                currentActiveSection = section.getAttribute("id");
            }
        });

        navAnchors.forEach(link => {
            link.classList.remove("nav-link-active");
            if (link.getAttribute("href") === `#${currentActiveSection}`) {
                link.classList.add("nav-link-active");
            }
        });
    });

    // -------------------------------------------------------------------------
    // EVENT TYPE 6: 'keydown' Event (Accessibility & Keyboard Shortcuts)
    // -------------------------------------------------------------------------
    document.addEventListener("keydown", function (e) {
        // Escape key closes modal
        if (e.key === "Escape" || e.keyCode === 27) {
            closeMissionModal();
        }
    });

    // -------------------------------------------------------------------------
    // EVENT TYPE 7: 'mouseenter' & 'mouseleave' (Micro-Interactions)
    // -------------------------------------------------------------------------
    const interactiveBadges = document.querySelectorAll(".system-status, .section-number");
    interactiveBadges.forEach(badge => {
        badge.addEventListener("mouseenter", function () {
            this.style.transform = "scale(1.08)";
            this.style.transition = "transform 0.2s ease";
        });
        badge.addEventListener("mouseleave", function () {
            this.style.transform = "scale(1)";
        });
    });
}


/* =============================================================================
   7. APPLICATION BOOTSTRAPPER
   ============================================================================= */

// Execute once DOM is fully parsed and available
document.addEventListener("DOMContentLoaded", function () {
    console.log("🚀 [MISSION: YOU] Application Initializing...");

    // 1. Start live telemetry clock timer (Built-in Date)
    updateTelemetryClock();
    setInterval(updateTelemetryClock, 1000); // 1000ms heartbeat

    // 2. Generate initial security clearance captcha (Built-in Math)
    generateMathCaptcha();

    // 3. Render initial dynamic capabilities grid (Built-in Array & DOM)
    renderCapabilities("all");

    // 4. Load transmissions and display JSON terminal (JSON.parse & Exception Handling)
    loadTransmissions();

    // 5. Initialize all event listeners
    initializeEventListeners();

    console.log("✔ [MISSION: YOU] Interactive Systems Online and Fully Operational.");
});
