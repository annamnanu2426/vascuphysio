// VascuPhysio — Pages & Assessment Forms
// Part 2: All Page Renderers

'use strict';

const Pages = {

  // ============================================================
  // DASHBOARD
  // ============================================================
  dashboard() {
    const patients = App.state.patients;
    const total = patients.length;
    const thisMonth = patients.filter(p => {
      const d = new Date(p.createdAt);
      const now = new Date();
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    }).length;
    const withUlcers = patients.filter(p => p.ceap?.clinical === 'C6' || p.ceap?.clinical === 'C5').length;
    const highRisk = patients.filter(p => p.medicalScreening?.wellsScore >= 2).length;

    const recentPatients = [...patients].sort((a,b) => new Date(b.updatedAt||b.createdAt) - new Date(a.updatedAt||a.createdAt)).slice(0,5);

    return `
    <div class="p-4 md:p-6">
      <!-- Header -->
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Clinical Dashboard</h1>
        <p class="text-gray-500 dark:text-gray-400 text-sm mt-1">Varicose Veins Physiotherapy Assessment Unit · SVIMS</p>
      </div>

      <!-- Stats Row -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div class="stat-card">
          <div class="stat-icon bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
            <i class="fas fa-users"></i>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800 dark:text-white">${total}</div>
            <div class="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Patients</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
            <i class="fas fa-calendar-plus"></i>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800 dark:text-white">${thisMonth}</div>
            <div class="text-xs text-gray-500 dark:text-gray-400 font-medium">This Month</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon bg-orange-100 dark:bg-orange-900 text-orange-600 dark:text-orange-300">
            <i class="fas fa-band-aid"></i>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800 dark:text-white">${withUlcers}</div>
            <div class="text-xs text-gray-500 dark:text-gray-400 font-medium">With Ulcers</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <div>
            <div class="text-2xl font-bold text-gray-800 dark:text-white">${highRisk}</div>
            <div class="text-xs text-gray-500 dark:text-gray-400 font-medium">DVT High Risk</div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Recent Patients -->
        <div class="lg:col-span-2">
          <div class="section-card">
            <div class="section-header">
              <i class="fas fa-clock text-blue-500"></i> Recent Patients
              <button onclick="App.navigate('patients')" class="ml-auto btn btn-sm btn-secondary">View All</button>
            </div>
            <div class="p-4">
              ${recentPatients.length === 0 ? `
              <div class="text-center py-8 text-gray-400">
                <i class="fas fa-user-plus text-4xl mb-3 block opacity-30"></i>
                <p class="font-medium">No patients yet</p>
                <button onclick="App.navigate('new-assessment')" class="btn btn-primary mt-3">
                  <i class="fas fa-plus"></i> Create First Assessment
                </button>
              </div>` : recentPatients.map(p => `
              <div class="patient-card mb-3" onclick="App.loadPatient('${p.id}'); App.navigate('assessment','${p.id}')">
                <div class="patient-avatar">${(p.demographics?.name||'?')[0].toUpperCase()}</div>
                <div class="flex-1 min-w-0">
                  <div class="font-semibold text-gray-800 dark:text-white truncate">${p.demographics?.name || 'Unknown'}</div>
                  <div class="text-xs text-gray-500 dark:text-gray-400">
                    UHID: ${p.demographics?.uhid || '—'} · Age: ${p.demographics?.age || '—'} · ${p.demographics?.sex || ''}
                  </div>
                  <div class="flex gap-2 mt-1 flex-wrap">
                    ${p.ceap?.clinical ? `<span class="ceap-badge">CEAP ${p.ceap.clinical}</span>` : ''}
                    ${p.vcss?.total !== null && p.vcss?.total !== undefined ? `<span class="score-badge score-mild text-xs py-0 px-2">VCSS ${p.vcss.total}</span>` : ''}
                    ${p.medicalScreening?.wellsScore >= 2 ? `<span class="score-badge score-severe text-xs py-0 px-2">DVT Risk</span>` : ''}
                  </div>
                </div>
                <div class="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">
                  ${new Date(p.updatedAt||p.createdAt).toLocaleDateString()}
                </div>
              </div>`).join('')}
            </div>
          </div>
        </div>

        <!-- Quick Actions + CEAP Distribution -->
        <div class="space-y-4">
          <div class="section-card">
            <div class="section-header"><i class="fas fa-bolt text-yellow-500"></i> Quick Actions</div>
            <div class="p-4 space-y-2">
              <button onclick="App.navigate('new-assessment')" class="btn btn-primary w-full justify-center">
                <i class="fas fa-user-plus"></i> New Patient Assessment
              </button>
              <button onclick="App.navigate('patients')" class="btn btn-secondary w-full justify-center">
                <i class="fas fa-search"></i> Search Patients
              </button>
              ${App.state.currentAssessment ? `
              <button onclick="App.navigate('assessment')" class="btn btn-teal w-full justify-center">
                <i class="fas fa-edit"></i> Continue Current Assessment
              </button>
              <button onclick="App.navigate('reports')" class="btn btn-secondary w-full justify-center">
                <i class="fas fa-file-pdf"></i> Generate Report
              </button>` : ''}
            </div>
          </div>

          <!-- CEAP Distribution -->
          <div class="section-card">
            <div class="section-header"><i class="fas fa-chart-pie text-purple-500"></i> CEAP Distribution</div>
            <div class="p-4">
              ${['C0','C1','C2','C3','C4a','C4b','C5','C6'].map(c => {
                const count = patients.filter(p => p.ceap?.clinical === c).length;
                const pct = total > 0 ? Math.round(count/total*100) : 0;
                return count > 0 ? `
                <div class="flex items-center gap-2 mb-2">
                  <span class="text-xs font-bold w-8 text-blue-600">${c}</span>
                  <div class="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div class="bg-blue-500 h-3 rounded-full" style="width:${pct}%"></div>
                  </div>
                  <span class="text-xs text-gray-500 w-6">${count}</span>
                </div>` : '';
              }).join('') || '<p class="text-sm text-gray-400 text-center py-4">No CEAP data yet</p>'}
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ============================================================
  // PATIENTS LIST
  // ============================================================
  patients() {
    const patients = App.state.patients;
    return `
    <div class="p-4 md:p-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Patient Database</h1>
          <p class="text-gray-500 text-sm mt-1">${patients.length} patient record${patients.length !== 1 ? 's' : ''}</p>
        </div>
        <button onclick="App.navigate('new-assessment')" class="btn btn-primary">
          <i class="fas fa-plus"></i> New Patient
        </button>
      </div>

      <!-- Search & Filter -->
      <div class="section-card mb-4">
        <div class="p-4">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="relative sm:col-span-2">
              <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
              <input type="text" id="patient-search" placeholder="Search by name, UHID, diagnosis..."
                class="form-input pl-9" />
            </div>
            <select id="ceap-filter" onchange="Pages.filterPatients(document.getElementById('patient-search').value)" class="form-select">
              <option value="">All CEAP Classes</option>
              ${['C0','C1','C2','C2r','C3','C4a','C4b','C4c','C5','C6','C6r'].map(c=>`<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <!-- Patient List -->
      <div id="patient-list" class="space-y-3">
        ${patients.length === 0 ? `
        <div class="text-center py-16 text-gray-400">
          <i class="fas fa-database text-5xl mb-4 block opacity-20"></i>
          <p class="text-lg font-medium">No patients found</p>
          <p class="text-sm">Create a new assessment to get started</p>
          <button onclick="App.navigate('new-assessment')" class="btn btn-primary mt-4">
            <i class="fas fa-plus"></i> Create First Patient
          </button>
        </div>` :
        patients.map(p => Pages.renderPatientRow(p)).join('')}
      </div>
    </div>`;
  },

  renderPatientRow(p) {
    const ceapColors = { C0:'bg-gray-100 text-gray-600', C1:'bg-blue-100 text-blue-700', C2:'bg-indigo-100 text-indigo-700', C3:'bg-yellow-100 text-yellow-700', 'C4a':'bg-orange-100 text-orange-700', 'C4b':'bg-red-100 text-red-700', C5:'bg-purple-100 text-purple-700', C6:'bg-red-200 text-red-800' };
    const ceapClass = ceapColors[p.ceap?.clinical] || 'bg-gray-100 text-gray-600';
    return `
    <div class="section-card hover:shadow-md transition-shadow cursor-pointer" onclick="App.loadPatient('${p.id}'); App.navigate('assessment','${p.id}')">
      <div class="p-4 flex items-start gap-4">
        <div class="patient-avatar text-lg">${(p.demographics?.name||'?')[0].toUpperCase()}</div>
        <div class="flex-1 min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <span class="font-bold text-gray-800 dark:text-white">${p.demographics?.name || 'Unknown Patient'}</span>
            ${p.ceap?.clinical ? `<span class="ceap-badge ${ceapClass}">${p.ceap.clinical} — ${Scoring.getCEAPDescription(p.ceap.clinical)}</span>` : ''}
            ${p.medicalScreening?.wellsScore >= 2 ? `<span class="score-badge score-severe text-xs py-0">DVT Risk</span>` : ''}
          </div>
          <div class="text-xs text-gray-500 dark:text-gray-400 mt-1 flex flex-wrap gap-3">
            <span><i class="fas fa-id-card mr-1"></i>UHID: ${p.demographics?.uhid || '—'}</span>
            <span><i class="fas fa-user mr-1"></i>${p.demographics?.age || '—'}y / ${p.demographics?.sex || '—'}</span>
            <span><i class="fas fa-phone mr-1"></i>${p.demographics?.contact || '—'}</span>
            <span><i class="fas fa-calendar mr-1"></i>${new Date(p.createdAt).toLocaleDateString()}</span>
          </div>
          <div class="flex gap-3 mt-2 text-xs text-gray-400 flex-wrap">
            ${p.vcss?.total !== null && p.vcss?.total !== undefined ? `<span>VCSS: <b class="text-gray-600 dark:text-gray-300">${p.vcss.total}/30</b></span>` : ''}
            ${p.avvq?.total !== null && p.avvq?.total !== undefined ? `<span>AVVQ: <b class="text-gray-600 dark:text-gray-300">${parseFloat(p.avvq.total).toFixed(1)}/100</b></span>` : ''}
            ${p.civiq?.gis !== null && p.civiq?.gis !== undefined ? `<span>CIVIQ GIS: <b class="text-gray-600 dark:text-gray-300">${p.civiq.gis}</b></span>` : ''}
          </div>
        </div>
        <div class="flex flex-col items-end gap-2">
          <div class="flex gap-1">
            <button onclick="event.stopPropagation(); App.loadPatient('${p.id}'); App.navigate('assessment','${p.id}')" class="btn btn-sm btn-primary"><i class="fas fa-edit"></i></button>
            <button onclick="event.stopPropagation(); App.loadPatient('${p.id}'); App.navigate('reports','${p.id}')" class="btn btn-sm btn-teal"><i class="fas fa-file-pdf"></i></button>
            <button onclick="event.stopPropagation(); App.deletePatient('${p.id}')" class="btn btn-sm btn-danger"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>`;
  },

  filterPatients(query) {
    const ceap = document.getElementById('ceap-filter')?.value || '';
    const q = (query || '').toLowerCase();
    const filtered = App.state.patients.filter(p => {
      const matchQuery = !q ||
        (p.demographics?.name || '').toLowerCase().includes(q) ||
        (p.demographics?.uhid || '').toLowerCase().includes(q) ||
        (p.ceap?.clinical || '').toLowerCase().includes(q) ||
        (p.demographics?.contact || '').includes(q);
      const matchCEAP = !ceap || p.ceap?.clinical === ceap;
      return matchQuery && matchCEAP;
    });
    const list = document.getElementById('patient-list');
    if (list) list.innerHTML = filtered.length === 0
      ? '<div class="text-center py-8 text-gray-400"><i class="fas fa-search text-3xl mb-2 block"></i>No matching patients</div>'
      : filtered.map(p => Pages.renderPatientRow(p)).join('');
  },

  // ============================================================
  // NEW ASSESSMENT FORM
  // ============================================================
  newAssessment() {
    return `
    <div class="p-4 md:p-6 max-w-2xl mx-auto">
      <div class="mb-6">
        <h1 class="text-2xl font-bold text-gray-800 dark:text-white">New Patient Assessment</h1>
        <p class="text-gray-500 text-sm mt-1">Register a new patient to begin the varicose veins assessment</p>
      </div>
      <div class="section-card">
        <div class="card-header"><i class="fas fa-user-plus"></i> Patient Registration</div>
        <form id="new-patient-form" class="p-5 space-y-4">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label required-star">Patient Full Name</label>
              <input type="text" name="name" class="form-input" placeholder="e.g. Ravi Kumar" required />
            </div>
            <div class="form-group">
              <label class="form-label required-star">UHID Number</label>
              <input type="text" name="uhid" class="form-input" placeholder="e.g. SVIMS-2024-001" required />
            </div>
          </div>
          <div class="grid-3">
            <div class="form-group">
              <label class="form-label">OPD / IPD No.</label>
              <input type="text" name="opd" class="form-input" placeholder="OPD/IPD Number" />
            </div>
            <div class="form-group">
              <label class="form-label">Age (years)</label>
              <input type="number" name="age" class="form-input" min="1" max="120" placeholder="Age" />
            </div>
            <div class="form-group">
              <label class="form-label">Sex</label>
              <select name="sex" class="form-select">
                <option value="">Select</option>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Date of Birth</label>
              <input type="date" name="dob" class="form-input" />
            </div>
            <div class="form-group">
              <label class="form-label">Date of Assessment</label>
              <input type="date" name="assessmentDate" class="form-input" value="${new Date().toISOString().split('T')[0]}" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Mobile / Contact</label>
            <input type="tel" name="contact" class="form-input" placeholder="+91 XXXXX XXXXX" />
          </div>
          <div class="form-group">
            <label class="form-label">Affected Limb</label>
            <div class="form-radio-group">
              ${['Right','Left','Bilateral'].map(v=>`
              <label class="radio-option" data-name="affectedLimb" data-value="${v}">
                <input type="radio" name="affectedLimb" value="${v}" class="hidden" /> ${v}
              </label>`).join('')}
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Referring Clinician / Dept</label>
            <input type="text" name="referredBy" class="form-input" placeholder="Dr. Name / Department" />
          </div>
          <div class="form-group">
            <label class="form-label">Assessing Physiotherapist</label>
            <input type="text" name="assessingPhysio" class="form-input" placeholder="Physiotherapist name" />
          </div>

          <div class="alert alert-blue">
            <i class="fas fa-info-circle mt-0.5"></i>
            <span>After registration, you will be taken to the full assessment form with all 18 sections.</span>
          </div>

          <button type="submit" class="btn btn-primary w-full justify-center btn-lg">
            <i class="fas fa-arrow-right"></i> Register & Begin Assessment
          </button>
        </form>
      </div>
    </div>`;
  },

  // ============================================================
  // MAIN ASSESSMENT — Multi-tab, 18 Sections
  // ============================================================
  assessment() {
    if (!App.state.currentAssessment) {
      return `<div class="p-6 text-center">
        <div class="text-gray-400 text-5xl mb-4"><i class="fas fa-clipboard-list"></i></div>
        <p class="text-gray-500 mb-4">No patient selected. Please select or create a patient first.</p>
        <button onclick="App.navigate('patients')" class="btn btn-primary">Browse Patients</button>
        <button onclick="App.navigate('new-assessment')" class="btn btn-teal ml-2">New Patient</button>
      </div>`;
    }
    const a = App.state.currentAssessment;
    const name = a.demographics?.name || 'Patient';
    return `
    <div id="assessment-form">
      <!-- Patient Banner -->
      <div class="bg-gradient-to-r from-blue-900 to-teal-700 text-white px-4 md:px-6 py-3 flex flex-wrap items-center gap-4">
        <div class="flex items-center gap-3">
          <div class="patient-avatar w-10 h-10 text-base">${name[0].toUpperCase()}</div>
          <div>
            <div class="font-bold">${name}</div>
            <div class="text-xs text-white/70">UHID: ${a.demographics?.uhid || '—'} · ${a.demographics?.age || '—'}y / ${a.demographics?.sex || '—'} · ${a.demographics?.affectedLimb || '—'}</div>
          </div>
        </div>
        <div class="ml-auto flex items-center gap-2">
          ${a.ceap?.clinical ? `<span class="ceap-badge bg-white/20 text-white border-white/30">CEAP ${a.ceap.clinical}</span>` : ''}
          <button onclick="App.saveCurrentAssessment(); App.showToast('Assessment saved!','success');" class="btn btn-sm bg-white/20 text-white border border-white/30">
            <i class="fas fa-save"></i> Save
          </button>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="tab-bar px-4" data-tabgroup="assessment-tabs">
        ${[
          ['s1','Demographics'],['s2','Subjective'],['s3','Screening'],['s4','Objective'],
          ['s5','ROM & MMT'],['s6','Functional'],['s7','Duplex'],['s8','Spec. Tests'],
          ['s9','Scores'],['s10','Wound'],['s11','Compression'],['s12','ICF'],
          ['s13','Reasoning'],['s14','Goals'],['s15','Management'],['s16','Follow-up'],['s17','SOAP']
        ].map((t,i)=>`<button class="tab-btn${i===0?' active':''}" data-tab="${t[0]}">${t[1]}</button>`).join('')}
      </div>

      <!-- Tab Panels -->
      <div class="p-4 md:p-6" data-tabgroup="assessment-tabs">
        <div data-panel="s1">${this.tabDemographics(a)}</div>
        <div data-panel="s2" class="hidden">${this.tabSubjective(a)}</div>
        <div data-panel="s3" class="hidden">${this.tabScreening(a)}</div>
        <div data-panel="s4" class="hidden">${this.tabObjective(a)}</div>
        <div data-panel="s5" class="hidden">${this.tabROM(a)}</div>
        <div data-panel="s6" class="hidden">${this.tabFunctional(a)}</div>
        <div data-panel="s7" class="hidden">${this.tabDuplex(a)}</div>
        <div data-panel="s8" class="hidden">${this.tabSpecialTests(a)}</div>
        <div data-panel="s9" class="hidden">${this.tabScores(a)}</div>
        <div data-panel="s10" class="hidden">${this.tabWound(a)}</div>
        <div data-panel="s11" class="hidden">${this.tabCompression(a)}</div>
        <div data-panel="s12" class="hidden">${this.tabICF(a)}</div>
        <div data-panel="s13" class="hidden">${this.tabReasoning(a)}</div>
        <div data-panel="s14" class="hidden">${this.tabGoals(a)}</div>
        <div data-panel="s15" class="hidden">${this.tabManagement(a)}</div>
        <div data-panel="s16" class="hidden">${this.tabFollowUp(a)}</div>
        <div data-panel="s17" class="hidden">${this.tabSOAP(a)}</div>
      </div>
    </div>`;
  },

  // --- S1: DEMOGRAPHICS ---
  tabDemographics(a) {
    const d = a.demographics || {};
    const o = a.occupation || {};
    const fld = (label, name, type='text', val='', placeholder='', required=false) =>
      `<div class="form-group">
        <label class="form-label${required?' required-star':''}">${label}</label>
        <input type="${type}" name="${name}" class="form-input" value="${val||''}" placeholder="${placeholder}" ${required?'required':''} />
      </div>`;
    const sel = (label, name, options, val='') =>
      `<div class="form-group"><label class="form-label">${label}</label>
      <select name="${name}" class="form-select">
        ${options.map(o => `<option${val===o?' selected':''}>${o}</option>`).join('')}
      </select></div>`;

    return `
    <!-- Section 1: Patient Demographics & Identification -->
    <div class="section-card">
      <div class="card-header"><i class="fas fa-id-card"></i> Section 1 — Patient Demographics & Identification</div>
      <div class="p-5">

        <div class="section-card mb-4">
          <div class="section-header" data-toggle="demo-basic"><i class="fas fa-user text-blue-500"></i> 1.1 Basic Identification <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
          <div id="demo-basic" class="p-4">
            <div class="grid-2">
              ${fld('UHID Number','demographics.uhid','text',d.uhid,'SVIMS-YYYY-000',true)}
              ${fld('OPD No. / IPD No.','opdNo','text',a.opdNo,'')}
            </div>
            <div class="grid-3">
              ${fld('Date of Assessment','assessmentDate','date',a.assessmentDate||new Date().toISOString().split('T')[0],'')}
              ${fld('Patient Full Name','demographics.name','text',d.name,'Full name',true)}
              ${fld('Date of Birth','demographics.dob','date',d.dob,'')}
            </div>
            <div class="grid-4">
              ${fld('Age (years)','demographics.age','number',d.age,'Age')}
              ${sel('Sex','demographics.sex',['','Male','Female','Other'],d.sex)}
              ${sel('Marital Status','demographics.maritalStatus',['','Single','Married','Widowed','Divorced'],d.maritalStatus)}
              ${sel('Handedness','demographics.handedness',['Right','Left','Ambidextrous'],d.handedness||'Right')}
            </div>
            <div class="grid-2">
              ${fld('Address','demographics.address','text',d.address,'Full address')}
              ${fld('Contact / Mobile','demographics.contact','tel',d.contact,'+91')}
            </div>
            <div class="grid-3">
              ${fld('Emergency Contact','demographics.emergencyContact','tel',d.emergencyContact,'')}
              ${fld('Aadhaar / ID Proof','demographics.aadhaar','text',d.aadhaar,'')}
              ${fld('Native State / District','demographics.nativeState','text',d.nativeState,'')}
            </div>
            <div class="grid-3">
              ${sel('Education Level','demographics.education',['','Illiterate','Primary','Secondary','Higher Secondary','Graduate','Postgraduate'],d.education)}
              ${sel('Socio-economic Status','demographics.socioeconomic',['','Upper','Upper Middle','Lower Middle','Upper Lower','Lower (BPL)'],d.socioeconomic)}
              ${sel('Affected Limb','demographics.affectedLimb',['','Right','Left','Bilateral'],d.affectedLimb)}
            </div>
          </div>
        </div>

        <div class="section-card mb-4">
          <div class="section-header" data-toggle="demo-anthro"><i class="fas fa-weight text-green-500"></i> 1.2 Anthropometric Measurements <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
          <div id="demo-anthro" class="p-4">
            <div class="grid-4">
              ${fld('Height (cm)','demographics.height','number',d.height,'e.g. 165')}
              ${fld('Weight (kg)','demographics.weight','number',d.weight,'e.g. 70')}
              <div class="form-group">
                <label class="form-label">BMI (kg/m²)</label>
                <div class="form-input bg-gray-50 dark:bg-gray-800 flex items-center gap-2">
                  <span id="bmi-result" class="font-bold text-blue-600">${d.bmi||'—'}</span>
                  <span id="bmi-category" class="text-xs text-gray-500">${d.bmi ? (d.bmi<18.5?'Underweight':d.bmi<25?'Normal':d.bmi<30?'Overweight':'Obese') : ''}</span>
                </div>
              </div>
              ${fld('Visceral Fat (%)','demographics.visceralFat','number',d.visceralFat,'')}
            </div>
            <div class="alert alert-blue mt-2">
              <i class="fas fa-calculator"></i>
              <span>BMI is auto-calculated from Height and Weight entries above.</span>
            </div>
          </div>
        </div>

        <div class="section-card mb-4">
          <div class="section-header" data-toggle="demo-occupation"><i class="fas fa-briefcase text-orange-500"></i> 1.3 Occupational & Ergonomic Profile <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
          <div id="demo-occupation" class="p-4">
            <div class="grid-2">
              ${fld('Job Title / Occupation','occupation.title','text',o.title,'e.g. Teacher, Driver')}
              ${sel('Nature of Work','occupation.natureOfWork',['','Sedentary (sitting >6h)','Predominantly Standing (>6h)','Mixed (Sitting + Standing)','Heavy Physical / Labour','Field Work / Outdoor'],o.natureOfWork)}
            </div>
            <div class="grid-4">
              ${fld('Standing Hours/Day','occupation.standingHours','number',o.standingHours,'hrs')}
              ${fld('Sitting Hours/Day','occupation.sittingHours','number',o.sittingHours,'hrs')}
              ${sel('Shift Pattern','occupation.shiftPattern',['','Day Shift','Night Shift','Rotating Shifts','Flexible'],o.shiftPattern)}
              ${sel('Break Frequency','occupation.breakFrequency',['','Frequent (every 30 min)','Moderate (every 1h)','Infrequent (every 2h+)','Rare'],o.breakFrequency)}
            </div>
            <div class="grid-3">
              ${sel('Footwear Type','occupation.footwearType',['','Flat / Barefoot','Low heels (<2cm)','Medium heels (2-5cm)','High heels (>5cm)','Protective / Safety boots'],o.footwearType)}
              ${sel('Floor Surface','occupation.floorSurface',['','Hard (concrete/tile)','Carpeted','Uneven/outdoor','Anti-fatigue mat'],o.floorSurface)}
              ${fld('Repetitive Lifting (kg)','occupation.liftingKg','number',o.liftingKg,'')}
            </div>
            <div class="grid-3">
              ${sel('Compression Garment at Work','occupation.compressionUse',['No','Yes — prescribed','Yes — self-bought'],o.compressionUse)}
              ${fld('Workplace Ergonomic Rating (1-10)','occupation.ergonomicRating','number',o.ergonomicRating,'')}
              ${fld('Years in Occupation','occupation.yearsInOccupation','number',o.yearsInOccupation,'')}
            </div>
          </div>
        </div>

        <div class="section-card">
          <div class="section-header" data-toggle="demo-admin"><i class="fas fa-hospital text-purple-500"></i> 1.4 Administrative Details <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
          <div id="demo-admin" class="p-4">
            <div class="grid-3">
              ${fld('Referred By / Dept','referredBy','text',a.referredBy,'')}
              ${fld('Assessing Physiotherapist','assessingPhysio','text',a.assessingPhysio,'')}
              ${fld('Designation','designation','text',a.designation,'')}
            </div>
            <div class="grid-3">
              ${fld('Ward','ward','text',a.ward,'')}
              ${fld('Bed No.','bed','text',a.bed,'')}
              ${sel('Assessment Type','assessmentType',['OPD','IPD','Domiciliary'],a.assessmentType)}
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // --- S2: SUBJECTIVE ---
  tabSubjective(a) {
    const sym = a.symptoms || {};
    const ph = a.presentIllness || {};
    const ob = a.obstetricHistory || {};
    const symptoms = ['Heaviness','Aching / Throbbing','Cramps (Nocturnal)','Itching (Pruritus)','Burning Sensation','Tingling / Paraesthesia','Restless Leg','Swelling (Edema)','Skin Discolouration','Visible Varicosities','Bleeding from Varix','Active Ulcer'];
    return `
    <div class="space-y-4">
      <div class="section-card">
        <div class="card-header"><i class="fas fa-comment-medical"></i> Section 2 — Subjective Assessment & History</div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="subj-cc"><i class="fas fa-exclamation-circle text-red-500"></i> 2.1 Chief Complaints <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="subj-cc" class="p-4">
          <label class="form-label">Chief Complaints (in patient's own words)</label>
          <textarea name="chiefComplaints" class="form-textarea" style="min-height:100px" placeholder="Document patient's chief complaints verbatim...">${a.chiefComplaints||''}</textarea>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="subj-hopi"><i class="fas fa-history text-blue-500"></i> 2.2 History of Present Illness <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="subj-hopi" class="p-4">
          <div class="grid-2">
            <div class="form-group">
              <label class="form-label">Mode of Onset</label>
              <div class="form-radio-group">
                ${['Sudden','Gradual','Insidious'].map(v=>`<label class="radio-option${ph.modeOfOnset===v?' selected':''}" data-name="presentIllness.modeOfOnset" data-value="${v}">${v}</label>`).join('')}
                <input type="hidden" id="radio-presentIllness.modeOfOnset" name="presentIllness.modeOfOnset" value="${ph.modeOfOnset||''}" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Progression</label>
              <div class="form-radio-group">
                ${['Static','Progressive','Remitting','Intermittent'].map(v=>`<label class="radio-option${ph.progression===v?' selected':''}" data-name="presentIllness.progression" data-value="${v}">${v}</label>`).join('')}
                <input type="hidden" id="radio-presentIllness.progression" name="presentIllness.progression" value="${ph.progression||''}" />
              </div>
            </div>
          </div>
          <div class="grid-3">
            <div class="form-group">
              <label class="form-label">Duration</label>
              <input type="text" name="presentIllness.duration" class="form-input" value="${ph.duration||''}" placeholder="e.g. 2 years, 6 months" />
            </div>
            <div class="form-group">
              <label class="form-label">Side</label>
              <select name="presentIllness.side" class="form-select">
                ${['','Right','Left','Bilateral','Right > Left','Left > Right'].map(v=>`<option${ph.side===v?' selected':''}>${v}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Previous Treatment</label>
              <input type="text" name="presentIllness.previousTreatment" class="form-input" value="${ph.previousTreatment||''}" placeholder="Surgery, injections, etc." />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Previous Hospitalization</label>
            <textarea name="presentIllness.hospitalization" class="form-textarea" placeholder="Details of previous admissions...">${ph.hospitalization||''}</textarea>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="subj-symptoms"><i class="fas fa-list-ul text-green-500"></i> 2.3 Venous Symptom Analysis <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="subj-symptoms" class="p-4 overflow-x-auto">
          <table class="clinical-table">
            <thead>
              <tr>
                <th>Symptom</th>
                <th>Present</th>
                <th>Severity (0–10)</th>
                <th>Worst Time of Day</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              ${symptoms.map(s => {
                const key = s.replace(/[^a-zA-Z]/g,'').toLowerCase();
                const data = sym[key] || {};
                return `<tr>
                  <td class="font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">${s}</td>
                  <td><select name="symptoms.${key}.present" class="form-select form-select-sm">
                    <option${data.present==='No'?' selected':''}>No</option>
                    <option${data.present==='Yes'?' selected':''}>Yes</option>
                  </select></td>
                  <td>
                    <div class="nrs-slider">
                      <input type="range" id="nrs-${key}" name="symptoms.${key}.severity" min="0" max="10" value="${data.severity||0}" class="nrs-slider" style="width:80px" />
                      <span id="nrs-${key}-val" class="nrs-value text-sm">${data.severity||0}</span>
                    </div>
                  </td>
                  <td><select name="symptoms.${key}.time" class="form-select">
                    <option value="">—</option>
                    ${['Morning','Afternoon','Evening','Night','On standing','On walking','At rest'].map(t=>`<option${data.time===t?' selected':''}>${t}</option>`).join('')}
                  </select></td>
                  <td><input type="text" name="symptoms.${key}.remarks" class="form-input" value="${data.remarks||''}" placeholder="Notes" /></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="subj-pmh"><i class="fas fa-file-medical-alt text-purple-500"></i> 2.4 Past Medical & Family History <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="subj-pmh" class="p-4">
          <div class="grid-2">
            <div>
              <label class="form-label mb-2 block">Past Medical History</label>
              <div class="space-y-2">
                ${[['pastHistory.diabetes','Diabetes Mellitus'],['pastHistory.hypertension','Hypertension'],['pastHistory.cvd','Cardiovascular Disease'],['pastHistory.obesity','Obesity (BMI >30)'],['pastHistory.dvtPe','Previous DVT / PE'],['pastHistory.pregnancy','Pregnancy / Postpartum'],['pastHistory.trauma','Lower limb trauma'],['pastHistory.immobility','Prolonged immobility']].map(([name,label])=>`
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="${name}" ${a[name.split('.')[0]]?.[name.split('.')[1]]?'checked':''} class="w-4 h-4 accent-blue-600" />
                  <span class="text-sm">${label}</span>
                </label>`).join('')}
              </div>
            </div>
            <div>
              <label class="form-label mb-2 block">Family History</label>
              <div class="space-y-2">
                ${[['familyHistory.varicoseVeins','Varicose Veins'],['familyHistory.dvt','DVT / Thrombophilia'],['familyHistory.clotting','Clotting Disorders']].map(([name,label])=>`
                <label class="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="${name}" ${a[name.split('.')[0]]?.[name.split('.')[1]]?'checked':''} class="w-4 h-4 accent-blue-600" />
                  <span class="text-sm">${label}</span>
                </label>`).join('')}
              </div>
              <div class="mt-4">
                <label class="form-label">Drug History / Current Medications</label>
                <textarea name="drugHistory" class="form-textarea" placeholder="List current medications...">${a.drugHistory||''}</textarea>
              </div>
              <div class="mt-3">
                <label class="form-label">Allergies</label>
                <input type="text" name="allergies" class="form-input" value="${a.allergies||''}" placeholder="Known allergies" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="subj-obs"><i class="fas fa-venus text-pink-500"></i> 2.5 Obstetric / Gynaecological History (if applicable) <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="subj-obs" class="p-4">
          <div class="grid-3">
            <div class="form-group"><label class="form-label">Parity (G/P/L/A)</label>
              <input type="text" name="obstetricHistory.parity" class="form-input" value="${ob.parity||''}" placeholder="G3 P2 L2 A1" /></div>
            <div class="form-group"><label class="form-label">Age at First Pregnancy</label>
              <input type="number" name="obstetricHistory.ageFirstPregnancy" class="form-input" value="${ob.ageFirstPregnancy||''}" /></div>
            <div class="form-group"><label class="form-label">Onset of Varicosities</label>
              <select name="obstetricHistory.onsetVaricosities" class="form-select">
                ${['','Pre-pregnancy','During pregnancy','Post-partum','Not pregnancy-related','N/A'].map(v=>`<option${ob.onsetVaricosities===v?' selected':''}>${v}</option>`).join('')}
              </select></div>
          </div>
          <div class="grid-3">
            <div class="form-group"><label class="form-label">OCP / HRT Use (duration)</label>
              <input type="text" name="obstetricHistory.ocpHrt" class="form-input" value="${ob.ocpHrt||''}" placeholder="e.g. OCP 5 yrs" /></div>
            <div class="form-group"><label class="form-label">Menopausal Status</label>
              <select name="obstetricHistory.menopauseStatus" class="form-select">
                ${['','Pre-menopausal','Peri-menopausal','Post-menopausal','N/A (Male)'].map(v=>`<option${ob.menopauseStatus===v?' selected':''}>${v}</option>`).join('')}
              </select></div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // --- S3: MEDICAL SCREENING ---
  tabScreening(a) {
    const ms = a.medicalScreening || {};
    const ab = ms.abpi || { right:{}, left:{} };
    const rf = ms.redFlags || {};
    const wellsItems = [
      { label:'Active cancer (treatment within 6 months or palliative)', score:1 },
      { label:'Paralysis, paresis, or recent plaster immobilization of lower extremity', score:1 },
      { label:'Recently bedridden >3 days or major surgery within 12 weeks', score:1 },
      { label:'Localized tenderness along deep venous system', score:1 },
      { label:'Entire leg swollen', score:1 },
      { label:'Calf swelling >3 cm compared with asymptomatic leg (10 cm below tibial tuberosity)', score:1 },
      { label:'Pitting edema confined to symptomatic leg', score:1 },
      { label:'Collateral superficial veins (non-varicose)', score:1 },
      { label:'Previously documented DVT', score:1 },
      { label:'Alternative diagnosis at least as likely as DVT', score:-2 },
    ];
    const redFlagItems = [
      'Sudden breathlessness / chest pain (PE suspect)','Severe unilateral calf pain with warmth (DVT)',
      'Fever with spreading erythema (cellulitis)','Cold, pale, pulseless limb (arterial emergency)',
      'Rapid limb swelling >3 cm over 24h','Neurological deficit in lower extremity',
      'Active bleeding from varix','Spreading cellulitis / lymphangitis','Malignancy / unexplained weight loss'
    ];
    return `
    <div class="space-y-4">
      <div class="section-card">
        <div class="card-header"><i class="fas fa-shield-alt"></i> Section 3 — Medical Screening & Red Flags</div>
      </div>

      <!-- Red Flag Screen -->
      <div class="section-card">
        <div class="section-header" data-toggle="screen-rf">
          <i class="fas fa-exclamation-triangle text-red-500"></i> 3.1 Red Flag Screening <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i>
        </div>
        <div id="screen-rf" class="p-4">
          <div class="alert alert-red mb-4">
            <i class="fas fa-radiation mt-0.5"></i>
            <span><strong>CRITICAL:</strong> Any positive red flag requires IMMEDIATE referral. Do not proceed with physiotherapy until red flags are ruled out.</span>
          </div>
          <div class="grid-2">
            ${redFlagItems.map((item, i) => `
            <label class="flex items-start gap-3 p-3 border rounded-lg cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors ${rf['rf'+i] ? 'border-red-400 bg-red-50 dark:bg-red-900/30' : 'border-gray-200 dark:border-gray-700'}">
              <input type="checkbox" name="medicalScreening.redFlags.rf${i}" ${rf['rf'+i]?'checked':''} class="w-4 h-4 accent-red-500 mt-0.5 flex-shrink-0" />
              <span class="text-sm font-medium text-gray-700 dark:text-gray-300">${item}</span>
            </label>`).join('')}
          </div>
          <div id="redflag-alert-box" class="mt-3"></div>
        </div>
      </div>

      <!-- Wells Score -->
      <div class="section-card">
        <div class="section-header" data-toggle="screen-wells">
          <i class="fas fa-stethoscope text-blue-500"></i> 3.2 Wells Score for Deep Vein Thrombosis (DVT) <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i>
        </div>
        <div id="screen-wells" class="p-4">
          <div class="space-y-2 mb-4">
            ${wellsItems.map((item, i) => `
            <label class="flex items-center gap-3 p-2 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors">
              <input type="checkbox" class="wells-check w-4 h-4 accent-blue-600" data-score="${item.score}" name="medicalScreening.wells.item${i}" ${ms.wells?.['item'+i]?'checked':''} />
              <span class="text-sm flex-1">${item.label}</span>
              <span class="font-bold ${item.score < 0 ? 'text-red-500' : 'text-blue-600'}">${item.score > 0 ? '+'+item.score : item.score}</span>
            </label>`).join('')}
          </div>
          <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg flex items-center justify-between">
            <span class="font-semibold">Wells DVT Score</span>
            <div id="wells-result">
              <span class="score-badge ${(ms.wellsScore||0) >= 2 ? 'score-severe' : 'score-normal'}">${ms.wellsScore ?? 0} — ${(ms.wellsScore||0) >= 2 ? 'DVT Likely' : 'DVT Unlikely'}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ABPI -->
      <div class="section-card">
        <div class="section-header" data-toggle="screen-abpi">
          <i class="fas fa-heartbeat text-green-500"></i> 3.3 Ankle-Brachial Pressure Index (ABPI) <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i>
        </div>
        <div id="screen-abpi" class="p-4">
          <div class="overflow-x-auto">
            <table class="clinical-table">
              <thead>
                <tr>
                  <th>Parameter</th><th>Right</th><th>Left</th>
                </tr>
              </thead>
              <tbody>
                <tr><td class="font-medium">ABPI Value</td>
                  <td><input type="number" name="medicalScreening.abpi.right.value" step="0.01" min="0" max="2" class="form-input" value="${ab.right?.value||''}" placeholder="0.0–2.0" /></td>
                  <td><input type="number" name="medicalScreening.abpi.left.value" step="0.01" min="0" max="2" class="form-input" value="${ab.left?.value||''}" placeholder="0.0–2.0" /></td>
                </tr>
                <tr><td class="font-medium">Interpretation</td>
                  <td><select name="medicalScreening.abpi.right.interpretation" class="form-select">
                    ${['','Non-compressible (>1.3)','Normal (1.0–1.3)','Mild disease (0.8–0.99)','Moderate disease (0.5–0.79)','Severe disease (<0.5)'].map(v=>`<option${ab.right?.interpretation===v?' selected':''}>${v}</option>`).join('')}
                  </select></td>
                  <td><select name="medicalScreening.abpi.left.interpretation" class="form-select">
                    ${['','Non-compressible (>1.3)','Normal (1.0–1.3)','Mild disease (0.8–0.99)','Moderate disease (0.5–0.79)','Severe disease (<0.5)'].map(v=>`<option${ab.left?.interpretation===v?' selected':''}>${v}</option>`).join('')}
                  </select></td>
                </tr>
                <tr><td class="font-medium">Claudication Distance (m)</td>
                  <td><input type="number" name="medicalScreening.abpi.right.claudication" class="form-input" value="${ab.right?.claudication||''}" /></td>
                  <td><input type="number" name="medicalScreening.abpi.left.claudication" class="form-input" value="${ab.left?.claudication||''}" /></td>
                </tr>
                <tr><td class="font-medium">Rest Pain</td>
                  <td><select name="medicalScreening.abpi.right.restPain" class="form-select">
                    <option>No</option><option${ab.right?.restPain==='Yes'?' selected':''}>Yes</option>
                  </select></td>
                  <td><select name="medicalScreening.abpi.left.restPain" class="form-select">
                    <option>No</option><option${ab.left?.restPain==='Yes'?' selected':''}>Yes</option>
                  </select></td>
                </tr>
                <tr><td class="font-medium">Capillary Refill (sec)</td>
                  <td><input type="number" name="medicalScreening.abpi.right.capRefill" step="0.1" class="form-input" value="${ab.right?.capRefill||''}" /></td>
                  <td><input type="number" name="medicalScreening.abpi.left.capRefill" step="0.1" class="form-input" value="${ab.left?.capRefill||''}" /></td>
                </tr>
                <tr><td class="font-medium">Dorsalis Pedis Pulse (DP)</td>
                  <td><select name="medicalScreening.abpi.right.dp" class="form-select">
                    ${['','Palpable (3+)','Diminished (2+)','Faint (1+)','Absent (0)'].map(v=>`<option${ab.right?.dp===v?' selected':''}>${v}</option>`).join('')}
                  </select></td>
                  <td><select name="medicalScreening.abpi.left.dp" class="form-select">
                    ${['','Palpable (3+)','Diminished (2+)','Faint (1+)','Absent (0)'].map(v=>`<option${ab.left?.dp===v?' selected':''}>${v}</option>`).join('')}
                  </select></td>
                </tr>
                <tr><td class="font-medium">Posterior Tibial Pulse (PT)</td>
                  <td><select name="medicalScreening.abpi.right.pt" class="form-select">
                    ${['','Palpable (3+)','Diminished (2+)','Faint (1+)','Absent (0)'].map(v=>`<option${ab.right?.pt===v?' selected':''}>${v}</option>`).join('')}
                  </select></td>
                  <td><select name="medicalScreening.abpi.left.pt" class="form-select">
                    ${['','Palpable (3+)','Diminished (2+)','Faint (1+)','Absent (0)'].map(v=>`<option${ab.left?.pt===v?' selected':''}>${v}</option>`).join('')}
                  </select></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <p class="text-xs font-semibold text-blue-700 dark:text-blue-300">ABPI Reference:</p>
            <p class="text-xs text-gray-600 dark:text-gray-400 mt-1">>1.3 = Non-compressible (calcified) · 1.0–1.3 = Normal · 0.8–0.99 = Mild · 0.5–0.79 = Moderate · &lt;0.5 = Severe arterial disease</p>
          </div>
        </div>
      </div>

      <!-- Caprini DVT Risk -->
      <div class="section-card">
        <div class="section-header" data-toggle="screen-caprini">
          <i class="fas fa-vial text-orange-500"></i> 3.4 Caprini DVT Risk Assessment <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i>
        </div>
        <div id="screen-caprini" class="p-4">
          <div class="form-group">
            <label class="form-label">Caprini Total Score</label>
            <input type="number" name="medicalScreening.capriniScore" class="form-input" value="${ms.capriniScore||''}" style="max-width:120px" placeholder="0–15+" />
          </div>
          <div class="grid-2 mt-3">
            <div class="p-3 border rounded-lg">
              <p class="text-xs font-semibold text-gray-500 mb-2">Score Interpretation:</p>
              <div class="space-y-1 text-xs">
                <div><span class="font-bold text-green-600">0–1:</span> Low Risk</div>
                <div><span class="font-bold text-yellow-600">2:</span> Moderate Risk</div>
                <div><span class="font-bold text-orange-600">3–4:</span> High Risk</div>
                <div><span class="font-bold text-red-600">≥5:</span> Very High Risk</div>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Caprini Risk Category</label>
              <select name="medicalScreening.capriniCategory" class="form-select">
                ${['','Low (0-1)','Moderate (2)','High (3-4)','Very High (≥5)'].map(v=>`<option${ms.capriniCategory===v?' selected':''}>${v}</option>`).join('')}
              </select>
              <label class="form-label mt-2">VTE Prophylaxis Recommended</label>
              <select name="medicalScreening.vteProphylaxis" class="form-select">
                <option>No</option><option${ms.vteProphylaxis==='Yes'?' selected':''}>Yes</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // --- S4: OBJECTIVE EXAMINATION ---
  tabObjective(a) {
    const oe = a.objectiveExam || {};
    const obs = oe.observation || {};
    const pal = oe.palpation || {};
    const edema = oe.edema || { right:{}, left:{} };
    const g = oe.girth || {};
    const obsItems = ['Visible varicosities','Reticular veins','Telangiectasia / Spider veins','Hyperpigmentation','Eczema / Stasis dermatitis','Lipodermatosclerosis','Atrophie blanche','Corona phlebectatica','Healed ulcer','Active ulcer','Limb deformity','Muscle wasting / Atrophy'];
    const palItems = ['Local temperature elevated','Tenderness along varix','Cord-like thickening','Calf tenderness','Palpable thrill','Subcutaneous induration','Skin texture changes','Inguinal lymphadenopathy'];

    return `
    <div class="space-y-4">
      <div class="section-card">
        <div class="card-header"><i class="fas fa-eye"></i> Section 4 — Objective Examination</div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="obj-obs"><i class="fas fa-search text-blue-500"></i> 4.1 General Physical Examination <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="obj-obs" class="p-4">
          <div class="grid-3">
            <div class="form-group"><label class="form-label">General Condition</label>
              <select name="objectiveExam.generalCondition" class="form-select">
                ${['','Good','Fair','Poor'].map(v=>`<option${oe.generalCondition===v?' selected':''}>${v}</option>`).join('')}
              </select></div>
            <div class="form-group"><label class="form-label">Gait Pattern</label>
              <select name="objectiveExam.gait" class="form-select">
                ${['','Normal','Antalgic','Trendelenburg','High-stepping','Hemiplegic','Other'].map(v=>`<option${oe.gait===v?' selected':''}>${v}</option>`).join('')}
              </select></div>
            <div class="form-group"><label class="form-label">Standing Posture</label>
              <select name="objectiveExam.posture" class="form-select">
                ${['','Normal','Hyperlordosis','Flat feet','Pronated feet','Knock-knees','Bowlegs'].map(v=>`<option${oe.posture===v?' selected':''}>${v}</option>`).join('')}
              </select></div>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="obj-obs2"><i class="fas fa-binoculars text-purple-500"></i> 4.2 Inspection / Observation <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="obj-obs2" class="p-4 overflow-x-auto">
          <table class="clinical-table">
            <thead><tr><th>Finding</th><th>Right</th><th>Left</th><th>Comments</th></tr></thead>
            <tbody>
              ${obsItems.map(item => {
                const key = item.replace(/[^a-zA-Z]/g,'').toLowerCase();
                return `<tr>
                  <td class="font-medium whitespace-nowrap">${item}</td>
                  <td><select name="objectiveExam.observation.${key}Right" class="form-select">
                    <option>—</option><option${obs[key+'Right']==='Present'?' selected':''}>Present</option><option${obs[key+'Right']==='Absent'?' selected':''}>Absent</option>
                  </select></td>
                  <td><select name="objectiveExam.observation.${key}Left" class="form-select">
                    <option>—</option><option${obs[key+'Left']==='Present'?' selected':''}>Present</option><option${obs[key+'Left']==='Absent'?' selected':''}>Absent</option>
                  </select></td>
                  <td><input type="text" name="objectiveExam.observation.${key}Comments" class="form-input" value="${obs[key+'Comments']||''}" placeholder="Notes" /></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="obj-pal"><i class="fas fa-hand-paper text-green-500"></i> 4.3 Palpation <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="obj-pal" class="p-4 overflow-x-auto">
          <table class="clinical-table">
            <thead><tr><th>Finding</th><th>Right</th><th>Left</th><th>Remarks</th></tr></thead>
            <tbody>
              ${palItems.map(item => {
                const key = item.replace(/[^a-zA-Z]/g,'').toLowerCase();
                return `<tr>
                  <td class="font-medium whitespace-nowrap">${item}</td>
                  <td><select name="objectiveExam.palpation.${key}Right" class="form-select">
                    <option>—</option><option>Positive</option><option>Negative</option><option>Not tested</option>
                  </select></td>
                  <td><select name="objectiveExam.palpation.${key}Left" class="form-select">
                    <option>—</option><option>Positive</option><option>Negative</option><option>Not tested</option>
                  </select></td>
                  <td><input type="text" name="objectiveExam.palpation.${key}Remarks" class="form-input" value="${pal[key+'Remarks']||''}" /></td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="obj-edema"><i class="fas fa-tint text-blue-500"></i> 4.4 Edema Assessment <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="obj-edema" class="p-4">
          <div class="grid-2 mb-4">
            ${['right','left'].map(side => `
            <div class="border rounded-lg p-4 ${side==='right'?'border-blue-200':'border-green-200'} dark:border-gray-700">
              <h4 class="font-semibold text-sm mb-3 ${side==='right'?'text-blue-700 dark:text-blue-400':'text-green-700 dark:text-green-400'} capitalize">${side} Limb</h4>
              <div class="form-group">
                <label class="form-label">Pitting Type</label>
                <div class="form-radio-group">
                  ${['Pitting','Non-pitting','Absent'].map(v=>`
                  <label class="radio-option${edema[side]?.pitting===v?' selected':''}" data-name="objectiveExam.edema.${side}.pitting" data-value="${v}">${v}</label>`).join('')}
                  <input type="hidden" id="radio-objectiveExam.edema.${side}.pitting" name="objectiveExam.edema.${side}.pitting" value="${edema[side]?.pitting||''}" />
                </div>
              </div>
              <div class="form-group mt-3">
                <label class="form-label">Pitting Grade</label>
                <div class="space-y-2">
                  ${[
                    ['+1','Slight pitting, no visible distortion; Disappears rapidly'],
                    ['+2','Somewhat deeper pit; No readily detectable distortion; Disappears in 10–15 sec'],
                    ['+3','Noticeably deep pit; May last >1 minute; Extremity looks fuller'],
                    ['+4','Very deep pit; Lasts 2–5 minutes; Grossly distorted extremity']
                  ].map(([grade, desc]) => `
                  <label class="flex items-start gap-2 cursor-pointer p-2 rounded border ${edema[side]?.grade===grade?'border-blue-400 bg-blue-50 dark:bg-blue-900/30':'border-gray-200 dark:border-gray-700'} hover:border-blue-300 transition-colors">
                    <input type="radio" name="objectiveExam.edema.${side}.grade" value="${grade}" ${edema[side]?.grade===grade?'checked':''} class="mt-0.5 accent-blue-600" />
                    <div><span class="font-bold text-blue-600">${grade}</span> <span class="text-xs text-gray-600 dark:text-gray-400">— ${desc}</span></div>
                  </label>`).join('')}
                </div>
              </div>
            </div>`).join('')}
          </div>

          <!-- Girth Measurements -->
          <div class="mt-4">
            <h4 class="font-semibold text-sm mb-3 text-gray-700 dark:text-gray-300">Girth / Limb Circumference Measurements (cm)</h4>
            <div class="overflow-x-auto">
              <table class="clinical-table">
                <thead><tr><th>Measurement Site</th><th>Right</th><th>Left</th><th>Difference</th></tr></thead>
                <tbody>
                  ${[
                    ['Ankle circumference','ankle'],
                    ['Figure of 8 (ankle)','fig8'],
                    ['10 cm below tibial tuberosity (calf)','calf10'],
                    ['Mid-calf (maximum girth)','midCalf'],
                    ['10 cm above tibial tuberosity','tibia10'],
                    ['Mid-thigh','midThigh'],
                  ].map(([label, key]) => `
                  <tr>
                    <td class="font-medium whitespace-nowrap">${label}</td>
                    <td><input type="number" name="objectiveExam.girth.${key}Right" step="0.1" class="form-input" value="${g[key+'Right']||''}" /></td>
                    <td><input type="number" name="objectiveExam.girth.${key}Left" step="0.1" class="form-input" value="${g[key+'Left']||''}" /></td>
                    <td class="text-center">
                      <span class="text-xs font-mono ${Math.abs((g[key+'Right']||0)-(g[key+'Left']||0)) > 1 ? 'text-red-500 font-bold' : 'text-gray-500'}">
                        ${g[key+'Right'] && g[key+'Left'] ? Math.abs(g[key+'Right']-g[key+'Left']).toFixed(1) + ' cm' : '—'}
                      </span>
                    </td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Vein Mapping -->
      <div class="section-card">
        <div class="section-header" data-toggle="obj-vein"><i class="fas fa-project-diagram text-red-500"></i> 4.5 Anatomical Vein Mapping & CEAP Classification <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="obj-vein" class="p-4">
          <div class="grid-2 mb-4">
            <!-- CEAP -->
            <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h4 class="font-semibold text-sm mb-3">CEAP Classification</h4>
              <div class="space-y-3">
                <div class="form-group">
                  <label class="form-label">Clinical (C)</label>
                  <select name="ceap.clinical" class="form-select">
                    <option value="">Select C class</option>
                    ${[['C0','C0 — No signs'],['C1','C1 — Telangiectasia/Reticular'],['C2','C2 — Varicose veins'],['C2r','C2r — Recurrent varicose veins'],['C3','C3 — Edema'],['C4a','C4a — Pigmentation/Eczema'],['C4b','C4b — Lipodermatosclerosis'],['C4c','C4c — Corona phlebectatica'],['C5','C5 — Healed ulcer'],['C6','C6 — Active ulcer'],['C6r','C6r — Recurrent active ulcer']].map(([v,l])=>`<option value="${v}"${a.ceap?.clinical===v?' selected':''}>${l}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Symptomatic</label>
                  <div class="form-radio-group">
                    ${['S (Symptomatic)','A (Asymptomatic)'].map(v=>`<label class="radio-option${a.ceap?.symptomatic===v?' selected':''}" data-name="ceap.symptomatic" data-value="${v}">${v}</label>`).join('')}
                    <input type="hidden" id="radio-ceap.symptomatic" name="ceap.symptomatic" value="${a.ceap?.symptomatic||''}" />
                  </div>
                </div>
                <div class="form-group">
                  <label class="form-label">Etiologic (E)</label>
                  <select name="ceap.etiology" class="form-select">
                    ${['','Ec — Congenital','Ep — Primary','Es — Secondary (post-thrombotic)','En — No venous cause'].map(v=>`<option${a.ceap?.etiology===v?' selected':''}>${v}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Anatomic (A)</label>
                  <select name="ceap.anatomy" class="form-select">
                    ${['','As — Superficial','Ap — Perforator','Ad — Deep','Asap — Superficial+Perforator','Asd — Superficial+Deep','An — None identified'].map(v=>`<option${a.ceap?.anatomy===v?' selected':''}>${v}</option>`).join('')}
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Pathophysiologic (P)</label>
                  <select name="ceap.pathophysiology" class="form-select">
                    ${['','Pr — Reflux','Po — Obstruction','Pr,o — Reflux + Obstruction','Pn — None identified'].map(v=>`<option${a.ceap?.pathophysiology===v?' selected':''}>${v}</option>`).join('')}
                  </select>
                </div>
              </div>
            </div>
            <!-- Vein segments -->
            <div class="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h4 class="font-semibold text-sm mb-3">Venous Segment Involvement</h4>
              <div class="text-xs font-semibold text-gray-500 mb-1">Superficial (As)</div>
              <div class="space-y-1 mb-3">
                ${[['GSV Thigh','gsvThigh'],['GSV Calf','gsvCalf'],['SSV','ssv'],['Tributaries thigh','tribThigh'],['Tributaries calf','tribCalf']].map(([label,key])=>`
                <label class="flex items-center gap-2 text-xs cursor-pointer">
                  <input type="checkbox" name="veinMapping.superficial.${key}" ${a.veinMapping?.superficial?.[key]?'checked':''} class="w-3 h-3 accent-blue-600" />
                  ${label}
                  <select name="veinMapping.superficial.${key}Side" class="form-select text-xs py-0.5 px-1 h-6 ml-auto w-24">
                    <option>—</option><option>R</option><option>L</option><option>Bilateral</option>
                  </select>
                </label>`).join('')}
              </div>
              <div class="text-xs font-semibold text-gray-500 mb-1">Perforator (Ap)</div>
              <div class="space-y-1 mb-3">
                ${[['Thigh perforators','thighPerf'],['Calf perforators','calfPerf'],['Ankle perforators','anklePerf']].map(([label,key])=>`
                <label class="flex items-center gap-2 text-xs cursor-pointer">
                  <input type="checkbox" name="veinMapping.perforator.${key}" ${a.veinMapping?.perforator?.[key]?'checked':''} class="w-3 h-3 accent-green-600" />
                  ${label}
                </label>`).join('')}
              </div>
              <div class="text-xs font-semibold text-gray-500 mb-1">Deep (Ad)</div>
              <div class="space-y-1">
                ${[['Common Femoral Vein','cfv'],['Femoral Vein','fv'],['Popliteal Vein','popliteal'],['Tibial Veins','tibial']].map(([label,key])=>`
                <label class="flex items-center gap-2 text-xs cursor-pointer">
                  <input type="checkbox" name="veinMapping.deep.${key}" ${a.veinMapping?.deep?.[key]?'checked':''} class="w-3 h-3 accent-red-600" />
                  ${label}
                </label>`).join('')}
              </div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Vein Mapping Notes / Diagram Description</label>
            <textarea name="veinMappingNotes" class="form-textarea" placeholder="Describe distribution and pattern of varicosities, affected segments...">${a.veinMappingNotes||''}</textarea>
          </div>
        </div>
      </div>
    </div>`;
  },

  // --- S5: ROM & MMT ---
  tabROM(a) {
    const rom = a.rom || {};
    const mmt = a.mmt || {};
    const cp = a.calfPump || {};
    const joints = [
      { label:'Hip Flexion', key:'hipFlex', norm:'120°' },
      { label:'Hip Extension', key:'hipExt', norm:'20°' },
      { label:'Hip Abduction', key:'hipAbd', norm:'45°' },
      { label:'Hip Adduction', key:'hipAdd', norm:'30°' },
      { label:'Hip IR', key:'hipIR', norm:'35°' },
      { label:'Hip ER', key:'hipER', norm:'45°' },
      { label:'Knee Flexion', key:'kneeFlex', norm:'135°' },
      { label:'Knee Extension', key:'kneeExt', norm:'0°' },
      { label:'Ankle Dorsiflexion', key:'ankleDF', norm:'20°' },
      { label:'Ankle Plantarflexion', key:'anklePF', norm:'50°' },
      { label:'Subtalar Inversion', key:'subtalarInv', norm:'35°' },
      { label:'Subtalar Eversion', key:'subtalarEv', norm:'15°' },
      { label:'1st MTP Extension', key:'mtpExt', norm:'70°' },
    ];
    const muscles = [
      'Hip Flexors','Hip Extensors','Hip Abductors','Hip Adductors',
      'Knee Extensors (Quadriceps)','Knee Flexors (Hamstrings)',
      'Ankle Dorsiflexors (TA)','Ankle Plantarflexors (Gastro/Soleus)',
      'Invertors','Evertors','Intrinsic Foot Muscles'
    ];
    return `
    <div class="space-y-4">
      <div class="section-card">
        <div class="card-header"><i class="fas fa-ruler-combined"></i> Section 5 — ROM, MMT & Calf Muscle Pump Assessment</div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="rom-table"><i class="fas fa-ruler text-blue-500"></i> 5.1 Goniometric ROM (Active & Passive) <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="rom-table" class="p-4 overflow-x-auto">
          <table class="clinical-table">
            <thead><tr>
              <th>Movement</th><th>Normal</th><th>R Active</th><th>R Passive</th><th>L Active</th><th>L Passive</th><th>End Feel</th>
            </tr></thead>
            <tbody>
              ${joints.map(j => `<tr>
                <td class="font-medium whitespace-nowrap">${j.label}</td>
                <td class="text-center text-gray-500">${j.norm}</td>
                <td><input type="number" name="rom.${j.key}.rActive" class="form-input" value="${rom[j.key]?.rActive||''}" style="width:60px" /></td>
                <td><input type="number" name="rom.${j.key}.rPassive" class="form-input" value="${rom[j.key]?.rPassive||''}" style="width:60px" /></td>
                <td><input type="number" name="rom.${j.key}.lActive" class="form-input" value="${rom[j.key]?.lActive||''}" style="width:60px" /></td>
                <td><input type="number" name="rom.${j.key}.lPassive" class="form-input" value="${rom[j.key]?.lPassive||''}" style="width:60px" /></td>
                <td><select name="rom.${j.key}.endFeel" class="form-select" style="min-width:100px">
                  <option value="">—</option>
                  <option>Firm (normal)</option><option>Hard (bony)</option><option>Soft-tissue</option><option>Springy</option><option>Empty</option>
                </select></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="mmt-table"><i class="fas fa-dumbbell text-green-500"></i> 5.2 Manual Muscle Testing (Oxford Grade 0–5) <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="mmt-table" class="p-4">
          <div class="overflow-x-auto">
            <table class="clinical-table">
              <thead><tr><th>Muscle Group</th><th>Right Grade</th><th>Left Grade</th><th>Notes</th></tr></thead>
              <tbody>
                ${muscles.map(m => {
                  const key = m.replace(/[^a-zA-Z]/g,'').toLowerCase();
                  return `<tr>
                    <td class="font-medium whitespace-nowrap">${m}</td>
                    <td><select name="mmt.${key}Right" class="form-select">
                      ${['','5','4+','4','4-','3+','3','3-','2','1','0'].map(v=>`<option${mmt[key+'Right']===v?' selected':''}>${v||'—'}</option>`).join('')}
                    </select></td>
                    <td><select name="mmt.${key}Left" class="form-select">
                      ${['','5','4+','4','4-','3+','3','3-','2','1','0'].map(v=>`<option${mmt[key+'Left']===v?' selected':''}>${v||'—'}</option>`).join('')}
                    </select></td>
                    <td><input type="text" name="mmt.${key}Notes" class="form-input" value="${mmt[key+'Notes']||''}" placeholder="Notes" /></td>
                  </tr>`;
                }).join('')}
              </tbody>
            </table>
          </div>
          <div class="mt-3 p-3 bg-gray-50 dark:bg-gray-800 rounded text-xs text-gray-500">
            <strong>Oxford Scale:</strong> 5=Normal | 4=Active movement against resistance | 3=Against gravity only | 2=With gravity eliminated | 1=Visible contraction only | 0=No contraction
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="calf-pump"><i class="fas fa-pump-medical text-teal-500"></i> 5.3 Heel-Rise Endurance & Calf Muscle Pump Assessment <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="calf-pump" class="p-4">
          <div class="grid-2 mb-4">
            <div class="form-group"><label class="form-label">Heel-Rise Test (Linton Test) — No. of repetitions</label>
              <input type="number" name="calfPump.heelRiseCount" class="form-input" value="${cp.heelRiseCount||''}" placeholder="Max repetitions" />
            </div>
            <div class="form-group"><label class="form-label">Time to fatigue (seconds)</label>
              <input type="number" name="calfPump.heelRiseTime" class="form-input" value="${cp.heelRiseTime||''}" placeholder="sec" />
            </div>
          </div>
          <div class="overflow-x-auto">
            <table class="clinical-table">
              <thead><tr><th>Parameter</th><th>Right</th><th>Left</th><th>Normal Values</th></tr></thead>
              <tbody>
                ${[
                  ['Venous Refill Time (VRT) sec','vrt','Right: >20s normal'],
                  ['Ejection Fraction (EF) %','ef','>60% normal'],
                  ['Residual Volume Fraction (RVF) %','rvf','<35% normal'],
                  ['Venous Filling Index (VFI) mL/sec','vfi','<2 mL/s normal'],
                  ['Dynamic Calf Circumference Change (cm)','dynCirc',''],
                  ['Tiptoe Test (seconds)','tipToe','']
                ].map(([label,key,norm])=>`<tr>
                  <td class="font-medium whitespace-nowrap">${label}</td>
                  <td><input type="number" step="0.01" name="calfPump.${key}Right" class="form-input" value="${cp[key+'Right']||''}" /></td>
                  <td><input type="number" step="0.01" name="calfPump.${key}Left" class="form-input" value="${cp[key+'Left']||''}" /></td>
                  <td class="text-xs text-gray-500">${norm}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="section-card">
        <div class="section-header" data-toggle="fpi"><i class="fas fa-shoe-prints text-orange-500"></i> 5.4 Foot Posture Index (FPI-6) <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="fpi" class="p-4">
          <div class="overflow-x-auto">
            <table class="clinical-table">
              <thead><tr><th>Criterion</th><th>Right (-2 to +2)</th><th>Left (-2 to +2)</th></tr></thead>
              <tbody>
                ${['Talar head palpation','Supra/infralateral malleolar curvature','Calcaneal frontal plane position','Talonavicular area bulge','Congruence of medial longitudinal arch','Abduction/adduction of forefoot on rearfoot'].map((label,i)=>`
                <tr>
                  <td class="text-sm">${label}</td>
                  <td><select name="fpi.item${i}Right" class="form-select">
                    ${['-2','-1','0','+1','+2'].map(v=>`<option>${v}</option>`).join('')}
                  </select></td>
                  <td><select name="fpi.item${i}Left" class="form-select">
                    ${['-2','-1','0','+1','+2'].map(v=>`<option>${v}</option>`).join('')}
                  </select></td>
                </tr>`).join('')}
                <tr class="bg-blue-50 dark:bg-blue-900/20">
                  <td class="font-bold">FPI Total Score</td>
                  <td><input type="number" name="fpi.totalRight" class="form-input font-bold" value="${a.fpi?.totalRight||''}" readonly placeholder="Auto-calculated" /></td>
                  <td><input type="number" name="fpi.totalLeft" class="form-input font-bold" value="${a.fpi?.totalLeft||''}" readonly placeholder="Auto-calculated" /></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-2 text-xs text-gray-500 p-2">FPI Interpretation: -12 to -5 = Highly supinated | -4 to -1 = Supinated | 0 to +5 = Normal | +6 to +9 = Pronated | +10 to +12 = Highly pronated</div>
        </div>
      </div>
    </div>`;
  },

  // --- S6: FUNCTIONAL ---
  tabFunctional(a) {
    const ft = a.functionalTests || {};
    return `
    <div class="space-y-4">
      <div class="section-card">
        <div class="card-header"><i class="fas fa-walking"></i> Section 6 — Functional Assessment & Outcome Measures</div>
      </div>
      <div class="section-card">
        <div class="section-header" data-toggle="func-stand"><i class="fas fa-male text-blue-500"></i> 6.1 Standing & Walking Tolerance <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="func-stand" class="p-4">
          <div class="grid-3">
            <div class="form-group"><label class="form-label">Standing Tolerance (minutes)</label>
              <input type="number" name="functionalTests.standingTolerance" class="form-input" value="${ft.standingTolerance||''}" placeholder="min" /></div>
            <div class="form-group"><label class="form-label">Walking Tolerance (minutes)</label>
              <input type="number" name="functionalTests.walkingTolerance" class="form-input" value="${ft.walkingTolerance||''}" placeholder="min" /></div>
            <div class="form-group"><label class="form-label">Pain-free walking distance (m)</label>
              <input type="number" name="functionalTests.painFreeWalking" class="form-input" value="${ft.painFreeWalking||''}" placeholder="metres" /></div>
          </div>
          <div class="form-group"><label class="form-label">Observational Gait Analysis</label>
            <textarea name="functionalTests.gaitAnalysis" class="form-textarea" placeholder="Describe gait deviations, compensations, stride length, cadence...">${ft.gaitAnalysis||''}</textarea>
          </div>
        </div>
      </div>
      <div class="section-card">
        <div class="section-header" data-toggle="func-tests"><i class="fas fa-stopwatch text-green-500"></i> 6.2 Standardized Functional Tests <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="func-tests" class="p-4">
          <div class="overflow-x-auto">
            <table class="clinical-table">
              <thead><tr><th>Test</th><th>Result</th><th>Unit</th><th>Interpretation / Notes</th></tr></thead>
              <tbody>
                ${[
                  ['6-Minute Walk Test (6MWT)','sixMWT','metres','<400m = reduced; >400m = normal'],
                  ['Timed Up and Go (TUG)','tug','seconds','<12s = normal; >20s = high fall risk'],
                  ['5× Sit-to-Stand (5xSTS)','fiveSTS','seconds','<12s = normal'],
                  ['Stair Climbing Test','stairClimbing','steps/min',''],
                  ['Borg Dyspnea Scale (post-exercise)','borgDyspnea','0–10','0=none, 10=maximal'],
                  ['Borg Leg Fatigue Scale','borgLegFatigue','0–10','0=none, 10=maximal'],
                ].map(([label,key,unit,interp])=>`
                <tr>
                  <td class="font-medium whitespace-nowrap">${label}</td>
                  <td><input type="number" step="0.1" name="functionalTests.${key}" class="form-input" value="${ft[key]||''}" style="max-width:100px" /></td>
                  <td class="text-gray-500 text-xs">${unit}</td>
                  <td class="text-xs text-gray-500">${interp}</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
  },

  // --- S7: DUPLEX ---
  tabDuplex(a) {
    const du = a.duplex || {};
    return `
    <div class="space-y-4">
      <div class="section-card">
        <div class="card-header"><i class="fas fa-wave-square"></i> Section 7 — Venous Hemodynamic Assessment (Duplex Ultrasound)</div>
      </div>
      <div class="section-card">
        <div class="section-header" data-toggle="dup-sfj"><i class="fas fa-microscope text-blue-500"></i> 7.1 Duplex Ultrasound Findings <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
        <div id="dup-sfj" class="p-4">
          <div class="alert alert-blue mb-4">
            <i class="fas fa-info-circle"></i>
            <span>Duplex findings to be documented by vascular technologist / radiologist. Physiotherapist to record reported values.</span>
          </div>
          <div class="overflow-x-auto">
            <table class="clinical-table">
              <thead><tr><th>Junction / Segment</th><th>Right</th><th>Left</th><th>Reflux Duration (sec)</th></tr></thead>
              <tbody>
                ${[
                  ['SFJ Competency','sfj'],['SSJ Competency','ssj'],['GSV — Thigh','gsvThigh'],['GSV — Calf','gsvCalf'],
                  ['SSV','ssv'],['Popliteal Vein','popliteal'],['Femoral Vein','femoral'],['Common Femoral Vein','cfv'],
                  ['Calf perforators','calfPerf'],['Deep veins — Patency','deepPatency']
                ].map(([label,key])=>`
                <tr>
                  <td class="font-medium whitespace-nowrap">${label}</td>
                  <td><select name="duplex.${key}Right" class="form-select">
                    <option value="">—</option><option>Competent</option><option>Incompetent</option><option>Reflux present</option><option>Occluded</option><option>Not visualised</option>
                  </select></td>
                  <td><select name="duplex.${key}Left" class="form-select">
                    <option value="">—</option><option>Competent</option><option>Incompetent</option><option>Reflux present</option><option>Occluded</option><option>Not visualised</option>
                  </select></td>
                  <td><input type="number" step="0.01" name="duplex.${key}RefluxDur" class="form-input" value="${du[key+'RefluxDur']||''}" placeholder="sec (>0.5s = abnormal)" /></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
          <div class="form-group mt-4">
            <label class="form-label">Duplex Report Summary / Notes</label>
            <textarea name="duplex.reportSummary" class="form-textarea" placeholder="Paste or summarise duplex report findings...">${du.reportSummary||''}</textarea>
          </div>
          <div class="grid-2 mt-3">
            <div class="form-group"><label class="form-label">Air Plethysmography — EF (%)</label>
              <input type="number" name="duplex.apgEF" class="form-input" value="${du.apgEF||''}" /></div>
            <div class="form-group"><label class="form-label">Air Plethysmography — VFI (mL/sec)</label>
              <input type="number" step="0.01" name="duplex.apgVFI" class="form-input" value="${du.apgVFI||''}" /></div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // --- S8: SPECIAL TESTS ---
  tabSpecialTests(a) {
    const st = a.specialTests || {};
    const tests = [
      { name:'Trendelenburg Test', key:'trendelenburg', desc:'Tests SFJ & perforator competence. Tourniquet applied above knee; varicosities filling on release = SFJ incompetence' },
      { name:'Perthes Test', key:'perthes', desc:'Tests deep venous patency. Tourniquet below knee while walking; increased pain/distension = deep vein occlusion' },
      { name:'Modified Perthes Test', key:'modPerthes', desc:'Localises pathological perforators using sequential tourniquets' },
      { name:'Schwartz (Tap) Test', key:'schwartz', desc:'Percussion of one point of vein felt distally = continuous column of blood (incompetent valves)' },
      { name:'Pratt Test', key:'pratt', desc:'Uses Esmarch bandage to localise incompetent perforators' },
      { name:'Fegan Sign', key:'fegan', desc:'Palpable fascial defect (gap) at site of perforating vein' },
      { name:"Homan's Sign", key:'homans', desc:'Pain in calf on dorsiflexion of foot — screens for DVT (low sensitivity)' },
      { name:"Moses' Sign", key:'moses', desc:'Pain on anterior-posterior calf compression — screens for DVT' },
      { name:"Morrissey's Cough Impulse", key:'morrissey', desc:'Palpable impulse over saphenous opening on coughing = SFJ incompetence' },
      { name:"Brodie-Trendelenburg Test", key:'brodieTrendelenburg', desc:'Two-tourniquet test to differentiate saphenofemoral from saphenopopliteal incompetence' },
    ];
    return `
    <div class="space-y-4">
      <div class="section-card">
        <div class="card-header"><i class="fas fa-vials"></i> Section 8 — Special Tests for Venous Assessment</div>
      </div>
      <div class="space-y-3">
        ${tests.map(t=>`
        <div class="section-card">
          <div class="p-4">
            <div class="flex flex-col sm:flex-row sm:items-start gap-4">
              <div class="flex-1">
                <div class="font-semibold text-gray-800 dark:text-white text-sm">${t.name}</div>
                <div class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">${t.desc}</div>
              </div>
              <div class="grid grid-cols-2 gap-3 sm:w-80">
                <div>
                  <label class="form-label text-xs">Right</label>
                  <select name="specialTests.${t.key}Right" class="form-select text-sm">
                    <option value="">Not tested</option>
                    <option${st[t.key+'Right']==='Positive'?' selected':''}>Positive</option>
                    <option${st[t.key+'Right']==='Negative'?' selected':''}>Negative</option>
                    <option${st[t.key+'Right']==='Equivocal'?' selected':''}>Equivocal</option>
                  </select>
                </div>
                <div>
                  <label class="form-label text-xs">Left</label>
                  <select name="specialTests.${t.key}Left" class="form-select text-sm">
                    <option value="">Not tested</option>
                    <option${st[t.key+'Left']==='Positive'?' selected':''}>Positive</option>
                    <option${st[t.key+'Left']==='Negative'?' selected':''}>Negative</option>
                    <option${st[t.key+'Left']==='Equivocal'?' selected':''}>Equivocal</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="mt-2">
              <input type="text" name="specialTests.${t.key}Remarks" class="form-input" value="${st[t.key+'Remarks']||''}" placeholder="Clinical remarks / findings..." />
            </div>
          </div>
        </div>`).join('')}
      </div>
    </div>`;
  },

  // Remaining tabs and pages (scores, wound, compression, ICF, reasoning, goals, management, follow-up, SOAP, reports, timeline)
  tabScores(a) { return Pages.renderTabScores(a); },
  tabWound(a) { return Pages.renderTabWound(a); },
  tabCompression(a) { return Pages.renderTabCompression(a); },
  tabICF(a) { return Pages.renderTabICF(a); },
  tabReasoning(a) { return Pages.renderTabReasoning(a); },
  tabGoals(a) { return Pages.renderTabGoals(a); },
  tabManagement(a) { return Pages.renderTabManagement(a); },
  tabFollowUp(a) { return Pages.renderTabFollowUp(a); },
  tabSOAP(a) { return Pages.renderTabSOAP(a); },
  scores() { return App.state.currentAssessment ? `<div class="p-4 md:p-6">${Pages.renderTabScores(App.state.currentAssessment)}</div>` : '<div class="p-6 text-center text-gray-400">No patient selected.</div>'; },
  soap() { return App.state.currentAssessment ? `<div class="p-4 md:p-6">${Pages.renderTabSOAP(App.state.currentAssessment)}</div>` : '<div class="p-6 text-center text-gray-400">No patient selected.</div>'; },
  timeline() { return App.state.currentAssessment ? `<div class="p-4 md:p-6">${Pages.renderTabFollowUp(App.state.currentAssessment)}</div>` : '<div class="p-6 text-center text-gray-400">No patient selected.</div>'; },
};
