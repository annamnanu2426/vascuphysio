// VascuPhysio — Main Bundle Loader
// Loads all app modules in order

// This file intentionally left as a connector - all logic is in separate files
// The HTML loads: app-core.js, app-pages.js, app-scores-reports.js, app-init.js

// Ensure global objects exist (safety net)
if (typeof App === 'undefined') {
  console.error('VascuPhysio: App core not loaded!');
}
