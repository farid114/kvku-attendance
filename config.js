// =========================================================================
// KVKU ATTENDANCE SYSTEM - SHARED FRONTEND CONFIGURATION (config.js)
// ONLY EDIT SCRIPT_URL BELOW AFTER DEPLOYING Code.gs AS A WEB APP!
// Secrets (KIOSK_SECRET & ADMIN_SECRET) are NEVER stored here for security.
// =========================================================================
window.ATTENDANCE_CONFIG = {
  // Paste your deployed Google Apps Script Web App URL (ends with /exec):
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbw__9F4R9-_YxmAjjRCXsfc093l8oGOeK8PmHEaC5WtynR2t5zcy6s1C70NDZSAwMbtzQ/exec",

  // Free CDN hosting @vladmandic/face-api model weights (~6.4 MB, auto-cached):
  MODEL_URL: "https://cdn.jsdelivr.net/npm/@vladmandic/face-api@1.7.15/model",

  // Face match sensitivity (lower = stricter, higher = more forgiving; 0.48 recommended)
  MATCH_THRESHOLD: 0.48,

  // Anti-spoofing head-turn liveness check (set false to disable)
  REQUIRE_LIVENESS: true
};
