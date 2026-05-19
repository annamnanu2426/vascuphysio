// VascuPhysio — Complete Varicose Veins Assessment Platform
// Main Application JavaScript - Part 1: Core Framework & Data Layer

'use strict';

// ============================================================
// GLOBAL STATE MANAGEMENT
// ============================================================
const App = {
  state: {
    currentPage: 'dashboard',
    currentPatientId: null,
    darkMode: localStorage.getItem('vp-darkmode') === 'true',
    sidebarOpen: window.innerWidth > 768,
    assessmentStep: 0,
    autosaveTimer: null,
    patients: JSON.parse(localStorage.getItem('vp-patients') || '[]'),
    currentAssessment: null,
    unsavedChanges: false,
  },

  init() {
    if (this.state.darkMode) document.documentElement.classList.add('dark');
    this.render();
    this.bindGlobalEvents();
    this.startAutosave();
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/static/sw.js').catch(() => {});
    }
  },

  render() {
    const app = document.getElementById('app');
    app.innerHTML = `
      ${this.renderToastContainer()}
      ${this.renderSidebar()}
      <div class="main-content ${this.state.sidebarOpen && window.innerWidth > 768 ? '' : 'full-width'}" id="main-content">
        ${this.renderHeader()}
        <div id="page-content" class="fade-in">
          ${this.renderPage(this.state.currentPage)}
        </div>
      </div>
      ${this.renderMobileOverlay()}
    `;
  },

  renderPage(page) {
    switch(page) {
      case 'dashboard':      return Pages.dashboard();
      case 'patients':       return Pages.patients();
      case 'new-assessment': return Pages.newAssessment();
      case 'assessment':     return Pages.assessment();
      case 'scores':         return Pages.scores();
      case 'soap':           return Pages.soap();
      case 'reports':        return Pages.reports();
      case 'timeline':       return Pages.timeline();
      default:               return Pages.dashboard();
    }
  },

  navigate(page, patientId = null) {
    if (patientId) this.state.currentPatientId = patientId;
    this.state.currentPage = page;
    const content = document.getElementById('page-content');
    if (content) {
      content.classList.remove('fade-in');
      setTimeout(() => {
        content.innerHTML = this.renderPage(page);
        content.classList.add('fade-in');
        this.bindPageEvents();
      }, 50);
    }
    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.page === page);
    });
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
      this.toggleSidebar(false);
    }
  },

  toggleSidebar(forceState) {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobile-overlay');
    if (forceState !== undefined) {
      this.state.sidebarOpen = forceState;
    } else {
      this.state.sidebarOpen = !this.state.sidebarOpen;
    }
    if (sidebar) sidebar.classList.toggle('open', this.state.sidebarOpen);
    if (overlay) overlay.classList.toggle('hidden', !this.state.sidebarOpen || window.innerWidth > 768);
  },

  toggleDarkMode() {
    this.state.darkMode = !this.state.darkMode;
    document.documentElement.classList.toggle('dark', this.state.darkMode);
    localStorage.setItem('vp-darkmode', this.state.darkMode);
    const icon = document.getElementById('dark-mode-icon');
    if (icon) icon.className = this.state.darkMode ? 'fas fa-sun' : 'fas fa-moon';
  },

  startAutosave() {
    setInterval(() => {
      if (this.state.unsavedChanges && this.state.currentAssessment) {
        this.saveCurrentAssessment();
        this.state.unsavedChanges = false;
        this.showAutosaveIndicator();
      }
    }, 30000);
  },

  showAutosaveIndicator() {
    const el = document.getElementById('autosave-status');
    if (el) {
      el.innerHTML = '<i class="fas fa-check-circle"></i> Saved';
      el.style.opacity = '1';
      setTimeout(() => { el.style.opacity = '0'; }, 2000);
    }
  },

  saveCurrentAssessment() {
    if (!this.state.currentAssessment) return;
    const idx = this.state.patients.findIndex(p => p.id === this.state.currentAssessment.id);
    if (idx >= 0) {
      this.state.patients[idx] = this.state.currentAssessment;
    } else {
      this.state.patients.push(this.state.currentAssessment);
    }
    localStorage.setItem('vp-patients', JSON.stringify(this.state.patients));
  },

  deletePatient(id) {
    if (!confirm('Delete this patient record permanently?')) return;
    this.state.patients = this.state.patients.filter(p => p.id !== id);
    localStorage.setItem('vp-patients', JSON.stringify(this.state.patients));
    this.showToast('Patient record deleted.', 'info');
    this.navigate('patients');
  },

  showToast(msg, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const id = 'toast-' + Date.now();
    const icons = { success: 'check-circle', error: 'times-circle', info: 'info-circle', warning: 'exclamation-triangle' };
    const div = document.createElement('div');
    div.id = id;
    div.className = `toast toast-${type}`;
    div.innerHTML = `<i class="fas fa-${icons[type]}"></i><span>${msg}</span>`;
    container.appendChild(div);
    setTimeout(() => { const el = document.getElementById(id); if (el) el.remove(); }, 3500);
  },

  bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const navItem = e.target.closest('[data-page]');
      if (navItem && navItem.classList.contains('nav-item')) {
        e.preventDefault();
        this.navigate(navItem.dataset.page, navItem.dataset.patient || null);
      }
      if (e.target.id === 'mobile-overlay') this.toggleSidebar(false);
      if (e.target.id === 'sidebar-toggle') this.toggleSidebar();
      if (e.target.id === 'darkmode-toggle' || e.target.closest('#darkmode-toggle')) this.toggleDarkMode();
    });
    document.addEventListener('input', (e) => {
      if (e.target.closest('#assessment-form')) {
        this.state.unsavedChanges = true;
        this.collectFormData();
      }
    });
    document.addEventListener('change', (e) => {
      if (e.target.closest('#assessment-form')) {
        this.state.unsavedChanges = true;
        this.collectFormData();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && !this.state.sidebarOpen) {
        this.state.sidebarOpen = true;
        const sidebar = document.getElementById('sidebar');
        if (sidebar) sidebar.classList.add('open');
      }
    });
  },

  bindPageEvents() {
    // Bind tab switching
    document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tabGroup = btn.closest('[data-tabgroup]');
        const target = btn.dataset.tab;
        if (tabGroup) {
          tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          tabGroup.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
          btn.classList.add('active');
          const panel = tabGroup.querySelector(`[data-panel="${target}"]`);
          if (panel) panel.classList.remove('hidden');
        }
      });
    });
    // Bind section toggles
    document.querySelectorAll('.section-header[data-toggle]').forEach(header => {
      header.addEventListener('click', () => {
        const body = document.getElementById(header.dataset.toggle);
        const icon = header.querySelector('.toggle-icon');
        if (body) {
          body.classList.toggle('hidden');
          if (icon) icon.style.transform = body.classList.contains('hidden') ? 'rotate(-90deg)' : '';
        }
      });
    });
    // Bind NRS sliders
    document.querySelectorAll('.nrs-slider input[type=range]').forEach(slider => {
      const display = document.getElementById(slider.id + '-val');
      if (display) {
        slider.addEventListener('input', () => { display.textContent = slider.value; });
      }
    });
    // Bind radio options
    document.querySelectorAll('.radio-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const name = opt.dataset.name;
        document.querySelectorAll(`.radio-option[data-name="${name}"]`).forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        const hidden = document.getElementById('radio-' + name);
        if (hidden) hidden.value = opt.dataset.value;
        if (opt.dataset.name && this.state.currentAssessment) {
          this.state.unsavedChanges = true;
          this.collectFormData();
        }
      });
    });
    // Bind checkbox options
    document.querySelectorAll('.checkbox-option').forEach(opt => {
      opt.addEventListener('click', () => {
        opt.classList.toggle('selected');
        this.state.unsavedChanges = true;
      });
    });
    // Score auto-calculations
    this.bindScoreCalculations();
    // Form submit handlers
    const newPatientForm = document.getElementById('new-patient-form');
    if (newPatientForm) {
      newPatientForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.createNewPatient();
      });
    }
    const searchInput = document.getElementById('patient-search');
    if (searchInput) {
      searchInput.addEventListener('input', () => Pages.filterPatients(searchInput.value));
    }
  },

  collectFormData() {
    if (!this.state.currentAssessment) return;
    const form = document.getElementById('assessment-form');
    if (!form) return;
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(inp => {
      if (inp.name) {
        const keys = inp.name.split('.');
        let obj = this.state.currentAssessment;
        for (let i = 0; i < keys.length - 1; i++) {
          if (!obj[keys[i]]) obj[keys[i]] = {};
          obj = obj[keys[i]];
        }
        obj[keys[keys.length - 1]] = inp.type === 'checkbox' ? inp.checked : inp.value;
      }
    });
    // Collect radio values
    document.querySelectorAll('input[type=hidden][id^="radio-"]').forEach(hidden => {
      if (hidden.name && hidden.value !== undefined) {
        const keys = hidden.name.split('.');
        let obj = this.state.currentAssessment;
        for (let i = 0; i < keys.length - 1; i++) {
          if (!obj[keys[i]]) obj[keys[i]] = {};
          obj = obj[keys[i]];
        }
        obj[keys[keys.length - 1]] = hidden.value;
      }
    });
  },

  bindScoreCalculations() {
    // BMI calculation
    const wtEl = document.querySelector('[name="demographics.weight"]');
    const htEl = document.querySelector('[name="demographics.height"]');
    if (wtEl && htEl) {
      const calcBMI = () => {
        const w = parseFloat(wtEl.value), h = parseFloat(htEl.value) / 100;
        if (w > 0 && h > 0) {
          const bmi = (w / (h * h)).toFixed(1);
          const el = document.getElementById('bmi-result');
          if (el) {
            el.textContent = bmi;
            const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
            const catEl = document.getElementById('bmi-category');
            if (catEl) catEl.textContent = cat;
          }
          if (this.state.currentAssessment) {
            if (!this.state.currentAssessment.demographics) this.state.currentAssessment.demographics = {};
            this.state.currentAssessment.demographics.bmi = bmi;
          }
        }
      };
      wtEl.addEventListener('input', calcBMI);
      htEl.addEventListener('input', calcBMI);
    }
    // Wells Score
    document.querySelectorAll('.wells-check').forEach(cb => {
      cb.addEventListener('change', () => Scoring.calculateWells());
    });
    // VCSS
    document.querySelectorAll('.vcss-select').forEach(sel => {
      sel.addEventListener('change', () => Scoring.calculateVCSS());
    });
    // AVVQ
    document.querySelectorAll('.avvq-input').forEach(inp => {
      inp.addEventListener('change', () => Scoring.calculateAVVQ());
    });
    // CIVIQ
    document.querySelectorAll('.civiq-select').forEach(sel => {
      sel.addEventListener('change', () => Scoring.calculateCIVIQ());
    });
    // LEFS
    document.querySelectorAll('.lefs-select').forEach(sel => {
      sel.addEventListener('change', () => Scoring.calculateLEFS());
    });
  },

  createNewPatient() {
    const form = document.getElementById('new-patient-form');
    const name = form.querySelector('[name="name"]').value.trim();
    const uhid = form.querySelector('[name="uhid"]').value.trim();
    const age = form.querySelector('[name="age"]').value;
    const sex = form.querySelector('[name="sex"]').value;
    if (!name || !uhid) { this.showToast('Patient Name and UHID are required.', 'error'); return; }
    const patient = {
      id: 'P' + Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'active',
      demographics: { name, uhid, age, sex, dob:'', maritalStatus:'', address:'', contact:'', emergencyContact:'', aadhaar:'', nativeState:'', education:'', socioeconomic:'', handedness:'Right', affectedLimb:'', height:'', weight:'', bmi:'', visceralFat:'' },
      occupation: { title:'', natureOfWork:'', standingHours:'', sittingHours:'', shiftPattern:'', breakFrequency:'', footwearType:'', floorSurface:'', liftingKg:'', compressionUse:'No', ergonomicRating:'', yearsInOccupation:'' },
      chiefComplaints: '',
      presentIllness: { modeOfOnset:'', duration:'', progression:'', side:'', previousTreatment:'' },
      pastHistory: { diabetes:false, hypertension:false, cvd:false, obesity:false, dvtPe:false, pregnancy:false, trauma:false, immobility:false },
      familyHistory: { varicoseVeins:false, dvt:false, clotting:false },
      symptoms: {},
      obstetricHistory: { parity:'', ageFirstPregnancy:'', onsetVaricosities:'', ocpHrt:'', menopauseStatus:'' },
      medicalScreening: { redFlags:{}, wellsScore:null, abpi:{ right:{value:'',interpretation:''}, left:{value:'',interpretation:''} } },
      objectiveExam: { observation:{}, palpation:{}, edema:{ right:{ pitting:'', grade:'' }, left:{ pitting:'', grade:'' } }, girth:{} },
      veinMapping: { right:[], left:[] },
      rom: { hip:{}, knee:{}, ankle:{}, subtalar:{}, mtp:{} },
      mmt: {},
      calfPump: {},
      functionalTests: { standingTolerance:'', sixMWT:'', tug:'', fiveSTS:'', stairClimbing:'', fpi:'' },
      specialTests: {},
      duplex: {},
      ceap: { clinical:'', etiology:'', anatomy:'', pathophysiology:'', symptomatic:'' },
      vcss: { items:{}, total:null, interpretation:'' },
      avvq: { items:{}, total:null, interpretation:'' },
      civiq: { items:{}, gis:null, interpretation:'' },
      lefs: { items:{}, total:null, interpretation:'' },
      hads: { anxiety:null, depression:null },
      psqi: { total:null },
      tsk: { total:null },
      woundAssessment: {},
      compressionTherapy: {},
      icf: {},
      clinicalReasoning: { mechanism:'', differentialDiagnosis:'', clinicalDiagnosis:'' },
      goals: { shortTerm:'', longTerm:'' },
      managementPlan: '',
      soap: { subjective:'', objective:'', assessment:'', plan:'' },
      followUps: [],
      notes: '',
      opdNo: '', ipdNo: '', referredBy: '', assessingPhysio: '', designation: '', ward: '', bed: '',
    };
    this.state.patients.push(patient);
    localStorage.setItem('vp-patients', JSON.stringify(this.state.patients));
    this.showToast(`Patient "${name}" created successfully!`, 'success');
    this.state.currentPatientId = patient.id;
    this.state.currentAssessment = patient;
    this.navigate('assessment', patient.id);
  },

  loadPatient(id) {
    const patient = this.state.patients.find(p => p.id === id);
    if (patient) {
      this.state.currentAssessment = JSON.parse(JSON.stringify(patient));
      this.state.currentPatientId = id;
      return patient;
    }
    return null;
  },

  renderToastContainer() {
    return `<div class="toast-container" id="toast-container"></div>`;
  },

  renderMobileOverlay() {
    return `<div id="mobile-overlay" class="hidden fixed inset-0 bg-black bg-opacity-50 z-40"></div>`;
  },

  renderSidebar() {
    const p = this.state.currentPage;
    const navItem = (icon, label, page, badge='') =>
      `<a class="nav-item ${p===page?'active':''}" data-page="${page}" href="#">
        <i class="fas fa-${icon} w-4 text-center opacity-80"></i>
        <span>${label}</span>
        ${badge ? `<span class="nav-badge">${badge}</span>` : ''}
      </a>`;

    return `
    <div class="sidebar ${this.state.sidebarOpen ? 'open' : ''}" id="sidebar">
      <!-- Logo -->
      <div class="p-4 border-b border-white/20">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg bg-white/20 flex items-center justify-center text-white font-bold text-lg">V</div>
          <div>
            <div class="text-white font-bold text-sm leading-tight">VascuPhysio</div>
            <div class="text-white/60 text-xs">Assessment Platform</div>
          </div>
        </div>
        <div class="text-white/40 text-xs mt-2">SVIMS · Varicose Veins Unit</div>
      </div>

      <!-- Nav -->
      <nav class="py-2">
        <div class="nav-section-title">Overview</div>
        ${navItem('tachometer-alt','Dashboard','dashboard')}
        ${navItem('users','Patient Database','patients')}
        ${navItem('user-plus','New Assessment','new-assessment')}

        <div class="nav-section-title">Assessment</div>
        ${navItem('clipboard-list','Current Assessment','assessment')}
        ${navItem('chart-bar','Clinical Scores','scores')}
        ${navItem('file-medical','SOAP Notes','soap')}

        <div class="nav-section-title">Records</div>
        ${navItem('history','Follow-up Timeline','timeline')}
        ${navItem('file-pdf','Reports & Export','reports')}
      </nav>

      <!-- Patient quick info -->
      ${this.state.currentAssessment ? `
      <div class="mx-3 mb-3 p-3 bg-white/10 rounded-lg text-white text-xs mt-2">
        <div class="font-bold text-sm truncate">${this.state.currentAssessment.demographics?.name || 'Patient'}</div>
        <div class="text-white/70">UHID: ${this.state.currentAssessment.demographics?.uhid || '—'}</div>
        <div class="text-white/70">CEAP: ${this.state.currentAssessment.ceap?.clinical || 'Not set'}</div>
      </div>` : ''}

      <!-- Footer -->
      <div class="p-4 mt-auto border-t border-white/20 text-white/50 text-xs">
        VascuPhysio v4.0 Rev<br>Based on SVIMS Framework
      </div>
    </div>`;
  },

  renderHeader() {
    const patientName = this.state.currentAssessment?.demographics?.name;
    return `
    <header class="app-header flex items-center justify-between px-4 gap-3">
      <div class="flex items-center gap-3">
        <button id="sidebar-toggle" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
          <i class="fas fa-bars"></i>
        </button>
        <div class="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200">
          <i class="fas fa-heartbeat text-red-500"></i>
          <span>VascuPhysio</span>
          ${patientName ? `<span class="text-gray-400">/</span><span class="text-blue-600">${patientName}</span>` : ''}
        </div>
      </div>
      <div class="flex items-center gap-2">
        <div id="autosave-status" class="autosave-indicator opacity-0 transition-opacity duration-500 hidden sm:flex">
          <i class="fas fa-check-circle"></i> Saved
        </div>
        ${patientName ? `
        <button onclick="App.navigate('reports')" class="btn btn-sm btn-teal hidden sm:flex">
          <i class="fas fa-download"></i> Export
        </button>` : ''}
        <button id="darkmode-toggle" class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300">
          <i id="dark-mode-icon" class="fas ${App.state.darkMode ? 'fa-sun' : 'fa-moon'}"></i>
        </button>
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-teal-600 flex items-center justify-center text-white text-xs font-bold">
          Dr
        </div>
      </div>
    </header>`;
  }
};

// ============================================================
// SCORING ENGINE
// ============================================================
const Scoring = {
  calculateWells() {
    const checks = document.querySelectorAll('.wells-check:checked');
    let score = 0;
    checks.forEach(cb => { score += parseFloat(cb.dataset.score || 0); });
    const result = document.getElementById('wells-result');
    if (result) {
      const interp = score >= 2 ? 'DVT Likely — High/Moderate Risk' : 'DVT Unlikely — Low Risk';
      const cls = score >= 2 ? 'score-severe' : 'score-normal';
      result.innerHTML = `<span class="score-badge ${cls}">${score} — ${interp}</span>`;
    }
    if (App.state.currentAssessment) App.state.currentAssessment.medicalScreening.wellsScore = score;
    return score;
  },

  calculateVCSS() {
    let total = 0;
    document.querySelectorAll('.vcss-select').forEach(sel => { total += parseInt(sel.value || 0); });
    const el = document.getElementById('vcss-total');
    if (el) el.textContent = total;
    const interp = total <= 3 ? 'Mild' : total <= 8 ? 'Moderate' : total <= 14 ? 'Severe' : 'Very Severe';
    const cls = total <= 3 ? 'score-mild' : total <= 8 ? 'score-moderate' : 'score-severe';
    const interpEl = document.getElementById('vcss-interp');
    if (interpEl) interpEl.innerHTML = `<span class="score-badge ${cls}">${interp}</span>`;
    if (App.state.currentAssessment) {
      App.state.currentAssessment.vcss.total = total;
      App.state.currentAssessment.vcss.interpretation = interp;
    }
    return total;
  },

  calculateAVVQ() {
    // Simplified weighted AVVQ scoring (0-100)
    const weights = { q2:5, q3:5, q4:8, q5:6, q6:4, q7:3, q8:5, q9:8, q10:5, q11:4, q12:6, q13:4 };
    let total = 0;
    Object.keys(weights).forEach(q => {
      const el = document.getElementById('avvq-' + q);
      if (el) total += parseInt(el.value || 0) * weights[q];
    });
    total = Math.min(100, total);
    const el = document.getElementById('avvq-total');
    if (el) el.textContent = total.toFixed(1);
    const interp = total < 15 ? 'Mild Impact' : total < 30 ? 'Moderate Impact' : 'Severe Impact';
    const cls = total < 15 ? 'score-mild' : total < 30 ? 'score-moderate' : 'score-severe';
    const interpEl = document.getElementById('avvq-interp');
    if (interpEl) interpEl.innerHTML = `<span class="score-badge ${cls}">${interp}</span>`;
    if (App.state.currentAssessment) {
      App.state.currentAssessment.avvq.total = total;
      App.state.currentAssessment.avvq.interpretation = interp;
    }
    return total;
  },

  calculateCIVIQ() {
    let raw = 0;
    for (let i = 1; i <= 20; i++) {
      const el = document.getElementById(`civiq-q${i}`);
      if (el) raw += parseInt(el.value || 1);
    }
    const gis = ((raw - 20) / 80 * 100).toFixed(1);
    const el = document.getElementById('civiq-gis');
    if (el) el.textContent = gis;
    const interp = gis < 25 ? 'Good QoL' : gis < 50 ? 'Moderate Impact' : gis < 75 ? 'Poor QoL' : 'Very Poor QoL';
    const cls = gis < 25 ? 'score-normal' : gis < 50 ? 'score-mild' : gis < 75 ? 'score-moderate' : 'score-severe';
    const interpEl = document.getElementById('civiq-interp');
    if (interpEl) interpEl.innerHTML = `<span class="score-badge ${cls}">${interp}</span>`;
    if (App.state.currentAssessment) {
      App.state.currentAssessment.civiq.gis = gis;
      App.state.currentAssessment.civiq.interpretation = interp;
    }
    return gis;
  },

  calculateLEFS() {
    let total = 0;
    document.querySelectorAll('.lefs-select').forEach(sel => { total += parseInt(sel.value || 0); });
    const el = document.getElementById('lefs-total');
    if (el) el.textContent = total;
    const interp = total >= 65 ? 'Minimal Limitation' : total >= 44 ? 'Moderate Limitation' : total >= 20 ? 'Severe Limitation' : 'Complete Limitation';
    const cls = total >= 65 ? 'score-normal' : total >= 44 ? 'score-mild' : total >= 20 ? 'score-moderate' : 'score-severe';
    const interpEl = document.getElementById('lefs-interp');
    if (interpEl) interpEl.innerHTML = `<span class="score-badge ${cls}">${interp}</span>`;
    if (App.state.currentAssessment) {
      App.state.currentAssessment.lefs.total = total;
      App.state.currentAssessment.lefs.interpretation = interp;
    }
    return total;
  },

  getCEAPDescription(c) {
    const map = { 'C0':'No signs', 'C1':'Telangiectasia/Reticular veins', 'C2':'Varicose veins', 'C2r':'Recurrent varicose veins', 'C3':'Edema', 'C4a':'Pigmentation/Eczema', 'C4b':'Lipodermatosclerosis/Atrophie blanche', 'C4c':'Corona phlebectatica', 'C5':'Healed venous ulcer', 'C6':'Active venous ulcer', 'C6r':'Recurrent active ulcer' };
    return map[c] || '';
  },

  generateSOAP() {
    const a = App.state.currentAssessment;
    if (!a) return { s:'', o:'', a_:'', p:'' };
    const name = a.demographics?.name || 'Patient';
    const age = a.demographics?.age || '';
    const sex = a.demographics?.sex || '';
    const complaints = a.chiefComplaints || 'as documented';
    const ceap = a.ceap?.clinical ? `CEAP ${a.ceap.clinical}` : '';
    const vcss = a.vcss?.total !== null ? `VCSS ${a.vcss.total}/30 (${a.vcss.interpretation})` : '';
    const avvq = a.avvq?.total !== null ? `AVVQ ${parseFloat(a.avvq.total).toFixed(1)}/100` : '';
    const civiq = a.civiq?.gis !== null ? `CIVIQ GIS ${a.civiq.gis}` : '';

    const s = `${name}, ${age}/${sex} presents with chief complaints of ${complaints}. Duration: ${a.presentIllness?.duration || 'as noted'}. Mode of onset: ${a.presentIllness?.modeOfOnset || 'gradual'}. Affected limb: ${a.demographics?.affectedLimb || 'bilateral'}. ${a.obstetricHistory?.parity ? 'Obstetric history: G' + a.obstetricHistory.parity + '.' : ''}`;

    const o = `General Examination: BMI ${a.demographics?.bmi || '—'} kg/m². Observation: Visible varicosities, ${a.objectiveExam?.edema?.right?.grade ? 'Pitting edema Grade ' + a.objectiveExam.edema.right.grade + ' (R)' : 'No significant edema'}. Wells DVT Score: ${a.medicalScreening?.wellsScore ?? '—'}. ABPI Right: ${a.medicalScreening?.abpi?.right?.value || '—'}, Left: ${a.medicalScreening?.abpi?.left?.value || '—'}. Outcome Scores — ${[vcss, avvq, civiq].filter(Boolean).join('; ')}.`;

    const a_ = `${ceap ? ceap + ' — ' + this.getCEAPDescription(a.ceap.clinical) + '.' : ''} Clinical diagnosis: ${a.clinicalReasoning?.clinicalDiagnosis || 'Chronic Venous Insufficiency with varicose veins'}. ${a.clinicalReasoning?.differentialDiagnosis ? 'Differential: ' + a.clinicalReasoning.differentialDiagnosis : ''}`;

    const plan = a.managementPlan || `1. Calf pump exercises programme\n2. Compression therapy as indicated\n3. Manual lymphatic drainage if edema present\n4. Postural advice and ergonomic modifications\n5. Home exercise programme (HEP)\n6. Follow-up in 4 weeks with outcome re-assessment\n7. Referral if red flags identified`;

    return { s, o, a: a_, p: plan };
  }
};
