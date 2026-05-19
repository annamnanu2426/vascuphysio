// VascuPhysio — Scoring Tabs, Reports, Timeline
// Part 3: Scores, Wound, Compression, ICF, Reasoning, Goals, Management, Follow-up, SOAP, Reports

'use strict';

// ============================================================
// SCORES TAB — VCSS, AVVQ, CIVIQ-20, LEFS, TSK, HADS, PSQI
// ============================================================
Pages.renderTabScores = function(a) {
  const vcss = a.vcss || {};
  const avvq = a.avvq || {};
  const civiq = a.civiq || {};
  const lefs = a.lefs || {};

  const vcssItems = [
    { attr:'Pain / Discomfort', desc:['None','Occasional, not restricting activity','Daily, moderate limitation of activity','Daily, severe limitation of activity'], key:'pain' },
    { attr:'Varicose Veins', desc:['None','Few scattered — branch veins <3mm','Multiple, GSV confined to calf or thigh','Extensive bilateral — GSV & tributaries'], key:'veins' },
    { attr:'Venous Edema', desc:['None','Evening only, ankle only','Afternoon, above ankle level','Morning — requires elevation'], key:'edema' },
    { attr:'Skin Pigmentation', desc:['None or focal','Limited perimalleolar area','Diffuse lower 1/3 leg','Wider distribution (above lower 1/3)'], key:'pigmentation' },
    { attr:'Inflammation / Cellulitis', desc:['None','Limited cellulitis at margin of ulcer/skin changes','Diffuse cellulitis lower 1/3 leg','Cellulitis wider area'], key:'inflammation' },
    { attr:'Induration', desc:['None','Focal, < 5cm','Medial or lateral lower 1/3','Entire lower 1/3 or more'], key:'induration' },
    { attr:'Active Ulcers — Number', desc:['0','1','2','≥3'], key:'ulcerNumber' },
    { attr:'Active Ulcer Duration', desc:['N/A','< 3 months','3–12 months','> 12 months'], key:'ulcerDuration' },
    { attr:'Active Ulcer Size', desc:['N/A','< 2 cm diameter','2–6 cm diameter','> 6 cm diameter'], key:'ulcerSize' },
    { attr:'Compression Therapy Use', desc:['Not used / non-compliant','Intermittent use','Worn most days','Full compliance daily'], key:'compression' },
  ];

  const avvqItems = [
    { q:'Q2', label:'For how many days did your varicose veins cause pain or ache in the last 2 weeks?', opts:['None at all (0)','1–5 days (1)','6–10 days (2)','More than 10 days (3)'] },
    { q:'Q3', label:'For how many days did you take painkilling tablets for varicose veins in the last 2 weeks?', opts:['None at all (0)','1–5 days (1)','6–10 days (2)','More than 10 days (3)'] },
    { q:'Q4', label:'How much ankle swelling have you had in the last 2 weeks?', opts:['None at all (0)','Slight (1)','Moderate — sit with feet up whenever possible (2)','Severe — difficulty putting on shoes (3)'] },
    { q:'Q5', label:'Have you worn support stockings or tights in the last 2 weeks?', opts:['No (0)','Yes — bought without prescription (1)','Yes — prescribed, worn occasionally (2)','Yes — prescribed, worn every day (3)'] },
    { q:'Q6', label:'Have you had any itching in association with your varicose veins in the last 2 weeks?', opts:['No (0)','Yes — above knee (1)','Yes — below knee (2)','Both above and below knee (3)'] },
    { q:'Q7', label:'Do you have purple discolouration caused by tiny blood vessels in the skin (thread veins)?', opts:['No (0)','Yes (1)'] },
    { q:'Q8', label:'Do you have a rash or eczema in the area of your ankle?', opts:['No (0)','Yes — no treatment required (1)','Yes — requires treatment from doctor/nurse (2)'] },
    { q:'Q9', label:'Do you have a skin ulcer associated with your varicose veins?', opts:['No (0)','Yes — healed (1)','Yes — currently active (2)'] },
    { q:'Q10', label:'Does the appearance of your varicose veins cause you concern?', opts:['No (0)','Slight (1)','Moderate (2)','A great deal (3)'] },
    { q:'Q11', label:'Does the appearance of your varicose veins influence your choice of clothing?', opts:['No (0)','Occasionally (1)','Often (2)','Always (3)'] },
    { q:'Q12', label:'Have your varicose veins interfered with your work / housework or daily activities in the last 2 weeks?', opts:['No (0)','To a slight extent (1)','To a moderate extent (2)','Prevented from working 1 or more days (3)'] },
    { q:'Q13', label:'Have your varicose veins interfered with your leisure activities (sport, hobbies, social life)?', opts:['No (0)','Enjoyment suffered slightly (1)','Enjoyment suffered moderately (2)','Prevented from leisure activity (3)'] },
  ];

  const civiqItems = [
    // Pain
    { q:1, domain:'Pain', label:'Intensity of pain felt in your ankles or legs' },
    { q:2, domain:'Physical', label:'Hindrance at work or daily activities due to leg problems' },
    { q:3, domain:'Pain', label:'Disturbance of sleep due to your leg problems' },
    { q:4, domain:'Physical', label:'Difficulty standing for long periods' },
    { q:5, domain:'Physical', label:'Difficulty climbing several flights of stairs' },
    { q:6, domain:'Physical', label:'Difficulty crouching down or kneeling' },
    { q:7, domain:'Physical', label:'Difficulty walking at a brisk pace' },
    { q:8, domain:'Physical', label:'Difficulty travelling by car, bus, plane, etc.' },
    { q:9, domain:'Physical', label:'Difficulty doing housework / gardening / heavy chores' },
    { q:10, domain:'Social', label:'Restriction in social contact / outings' },
    { q:11, domain:'Social', label:'Restriction in pursuing leisure / sports activities' },
    { q:12, domain:'Social', label:'Reduced desire to go out / meet people' },
    { q:13, domain:'Psychological', label:'Feel nervous' },
    { q:14, domain:'Psychological', label:'Feel as if you are a burden to others' },
    { q:15, domain:'Psychological', label:'Feel embarrassed to show your legs' },
    { q:16, domain:'Psychological', label:'Feel easily irritable / short-tempered' },
    { q:17, domain:'Psychological', label:'Feel as if you are handicapped' },
    { q:18, domain:'Psychological', label:'Find it hard to start the day in the morning' },
    { q:19, domain:'Psychological', label:'Lack desire to do anything' },
    { q:20, domain:'Psychological', label:'Tire easily' },
  ];

  const lefsItems = [
    'Any of your usual work, housework or school activities',
    'Your usual hobbies, recreational or sporting activities',
    'Getting into or out of the bath',
    'Walking between rooms',
    'Putting on your shoes or socks',
    'Squatting',
    'Lifting an object, like a bag of groceries from the floor',
    'Performing light activities around your home',
    'Performing heavy activities around your home',
    'Getting into or out of a car',
    'Walking 2 blocks',
    'Walking a mile',
    'Going up or down 10 stairs (about 1 flight of stairs)',
    'Standing for 1 hour',
    'Sitting for 1 hour',
    'Running on even ground',
    'Running on uneven ground',
    'Making sharp turns while running fast',
    'Hopping',
    'Rolling over in bed',
  ];

  const domainColors = { Pain:'bg-red-100 text-red-700', Physical:'bg-blue-100 text-blue-700', Social:'bg-green-100 text-green-700', Psychological:'bg-purple-100 text-purple-700' };

  return `
  <div class="space-y-6">
    <!-- Score Summary Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="score-card border-blue-200">
        <div class="score-number text-blue-600" id="vcss-total-card">${vcss.total ?? '—'}</div>
        <div class="score-label">VCSS</div>
        <div class="score-interpretation text-blue-600">${vcss.interpretation || 'Not scored'}</div>
        <div class="text-xs text-gray-400 mt-1">max 30</div>
      </div>
      <div class="score-card border-orange-200">
        <div class="score-number text-orange-600" id="avvq-total-card">${avvq.total !== null && avvq.total !== undefined ? parseFloat(avvq.total).toFixed(1) : '—'}</div>
        <div class="score-label">AVVQ</div>
        <div class="score-interpretation text-orange-600">${avvq.interpretation || 'Not scored'}</div>
        <div class="text-xs text-gray-400 mt-1">0–100 (higher = worse)</div>
      </div>
      <div class="score-card border-green-200">
        <div class="score-number text-green-600" id="civiq-gis-card">${civiq.gis ?? '—'}</div>
        <div class="score-label">CIVIQ GIS</div>
        <div class="score-interpretation text-green-600">${civiq.interpretation || 'Not scored'}</div>
        <div class="text-xs text-gray-400 mt-1">0–100 (higher = worse QoL)</div>
      </div>
      <div class="score-card border-purple-200">
        <div class="score-number text-purple-600" id="lefs-total-card">${lefs.total ?? '—'}</div>
        <div class="score-label">LEFS</div>
        <div class="score-interpretation text-purple-600">${lefs.interpretation || 'Not scored'}</div>
        <div class="text-xs text-gray-400 mt-1">0–80 (higher = better)</div>
      </div>
    </div>

    <!-- VCSS -->
    <div class="section-card">
      <div class="card-header"><i class="fas fa-chart-bar"></i> Venous Clinical Severity Score (VCSS — Revised 2010)</div>
      <div class="p-4">
        <div class="overflow-x-auto">
          <table class="clinical-table">
            <thead><tr><th>Attribute</th><th>0 — None</th><th>1 — Mild</th><th>2 — Moderate</th><th>3 — Severe</th><th>Score</th></tr></thead>
            <tbody>
              ${vcssItems.map(item => `
              <tr>
                <td class="font-medium whitespace-nowrap">${item.attr}</td>
                ${item.desc.map(d=>`<td class="text-xs">${d}</td>`).join('')}
                <td>
                  <select name="vcss.items.${item.key}" class="form-select vcss-select font-bold">
                    ${[0,1,2,3].map(v=>`<option value="${v}"${vcss.items?.[item.key]==v?' selected':''}>${v}</option>`).join('')}
                  </select>
                </td>
              </tr>`).join('')}
            </tbody>
            <tfoot>
              <tr class="bg-blue-50 dark:bg-blue-900/30">
                <td colspan="4" class="font-bold text-right pr-4">TOTAL VCSS Score</td>
                <td class="font-bold text-xl text-blue-600" id="vcss-total">${vcss.total ?? 0}</td>
                <td id="vcss-interp">${vcss.interpretation ? `<span class="score-badge score-moderate">${vcss.interpretation}</span>` : ''}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <!-- AVVQ -->
    <div class="section-card">
      <div class="card-header"><i class="fas fa-clipboard-check"></i> Aberdeen Varicose Vein Questionnaire (AVVQ)</div>
      <div class="p-4">
        <div class="alert alert-blue mb-4">
          <i class="fas fa-info-circle"></i>
          <span>Q1 (vein diagram drawing) is documented separately in the vein mapping section. Score range: 0–100 (0 = best, 100 = worst).</span>
        </div>
        <div class="space-y-3">
          ${avvqItems.map(item => {
            const key = item.q.toLowerCase();
            const savedVal = avvq.items?.[key];
            return `
            <div class="question-item ${savedVal !== undefined && savedVal !== '' ? 'answered' : ''}">
              <div class="question-number">${item.q}</div>
              <div class="question-text">${item.label}</div>
              <select name="avvq.items.${key}" id="avvq-${key}" class="form-select avvq-input">
                <option value="">Select answer</option>
                ${item.opts.map((opt,i)=>`<option value="${i}"${savedVal==i?' selected':''}>${opt}</option>`).join('')}
              </select>
            </div>`;
          }).join('')}
        </div>
        <div class="mt-4 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg flex items-center justify-between">
          <span class="font-bold">AVVQ Total Score (weighted, 0–100)</span>
          <div class="flex items-center gap-3">
            <span class="text-2xl font-bold text-orange-600" id="avvq-total">${avvq.total !== null && avvq.total !== undefined ? parseFloat(avvq.total).toFixed(1) : '—'}</span>
            <div id="avvq-interp">${avvq.interpretation ? `<span class="score-badge score-moderate">${avvq.interpretation}</span>` : ''}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- CIVIQ-20 -->
    <div class="section-card">
      <div class="card-header"><i class="fas fa-heart"></i> CIVIQ-20 Venous Quality of Life Questionnaire</div>
      <div class="p-4">
        <div class="alert alert-blue mb-4">
          <i class="fas fa-info-circle"></i>
          <span>Rate each item: 1 = Not at all / Not concerned · 2 = Slight · 3 = Moderate · 4 = Quite a lot · 5 = Extremely/Intense</span>
        </div>
        <div class="space-y-2">
          ${civiqItems.map(item => `
          <div class="question-item ${civiq.items?.['q'+item.q] ? 'answered' : ''}">
            <div class="flex items-start justify-between gap-4">
              <div class="flex-1">
                <span class="inline-block ${domainColors[item.domain]} text-xs font-bold px-2 py-0.5 rounded mr-2">${item.domain}</span>
                <span class="question-number inline">${item.q}.</span>
                <span class="question-text inline"> ${item.label}</span>
              </div>
              <select name="civiq.items.q${item.q}" id="civiq-q${item.q}" class="form-select civiq-select" style="min-width:160px">
                <option value="1">1 — Not at all</option>
                <option value="2" ${civiq.items?.['q'+item.q]==2?'selected':''}>2 — Slight</option>
                <option value="3" ${civiq.items?.['q'+item.q]==3?'selected':''}>3 — Moderate</option>
                <option value="4" ${civiq.items?.['q'+item.q]==4?'selected':''}>4 — Quite a lot</option>
                <option value="5" ${civiq.items?.['q'+item.q]==5?'selected':''}>5 — Extremely</option>
              </select>
            </div>
          </div>`).join('')}
        </div>
        <div class="mt-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-between">
          <div>
            <span class="font-bold">CIVIQ Global Index Score (GIS)</span>
            <div class="text-xs text-gray-500 mt-1">Formula: (raw − 20) / 80 × 100</div>
          </div>
          <div class="flex items-center gap-3">
            <span class="text-2xl font-bold text-green-600" id="civiq-gis">${civiq.gis ?? '—'}</span>
            <div id="civiq-interp">${civiq.interpretation ? `<span class="score-badge score-normal">${civiq.interpretation}</span>` : ''}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- LEFS -->
    <div class="section-card">
      <div class="card-header"><i class="fas fa-walking"></i> Lower Extremity Functional Scale (LEFS)</div>
      <div class="p-4">
        <div class="alert alert-blue mb-3">
          <i class="fas fa-info-circle"></i>
          <span>Rate your difficulty: 0 = Extreme difficulty / Unable · 1 = Quite a bit of difficulty · 2 = Moderate difficulty · 3 = A little bit of difficulty · 4 = No difficulty</span>
        </div>
        <div class="grid-2">
          ${lefsItems.map((item,i)=>`
          <div class="question-item ${a.lefs?.items?.['i'+i] !== undefined ? 'answered' : ''}">
            <div class="question-number">Item ${i+1}</div>
            <div class="question-text">${item}</div>
            <select name="lefs.items.i${i}" class="form-select lefs-select">
              <option value="0">0 — Extreme difficulty / Unable</option>
              <option value="1" ${a.lefs?.items?.['i'+i]==1?'selected':''}>1 — Quite a bit of difficulty</option>
              <option value="2" ${a.lefs?.items?.['i'+i]==2?'selected':''}>2 — Moderate difficulty</option>
              <option value="3" ${a.lefs?.items?.['i'+i]==3?'selected':''}>3 — A little bit of difficulty</option>
              <option value="4" ${a.lefs?.items?.['i'+i]==4?'selected':''}>4 — No difficulty</option>
            </select>
          </div>`).join('')}
        </div>
        <div class="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg flex items-center justify-between">
          <span class="font-bold">LEFS Total Score / 80</span>
          <div class="flex items-center gap-3">
            <span class="text-2xl font-bold text-purple-600" id="lefs-total">${lefs.total ?? '—'}</span>
            <div id="lefs-interp">${lefs.interpretation ? `<span class="score-badge score-normal">${lefs.interpretation}</span>` : ''}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- HADS & PSQI & TSK summary -->
    <div class="grid-3">
      <div class="section-card">
        <div class="card-header text-sm"><i class="fas fa-brain"></i> HADS (Anxiety & Depression)</div>
        <div class="p-4">
          <div class="form-group"><label class="form-label">Anxiety Sub-score (0–21)</label>
            <input type="number" name="hads.anxiety" min="0" max="21" class="form-input" value="${a.hads?.anxiety??''}" />
            <p class="text-xs text-gray-500 mt-1">0–7 Normal · 8–10 Borderline · 11–21 Abnormal</p>
          </div>
          <div class="form-group"><label class="form-label">Depression Sub-score (0–21)</label>
            <input type="number" name="hads.depression" min="0" max="21" class="form-input" value="${a.hads?.depression??''}" />
          </div>
        </div>
      </div>
      <div class="section-card">
        <div class="card-header text-sm"><i class="fas fa-moon"></i> Pittsburgh Sleep Quality Index (PSQI)</div>
        <div class="p-4">
          <div class="form-group"><label class="form-label">PSQI Global Score (0–21)</label>
            <input type="number" name="psqi.total" min="0" max="21" class="form-input" value="${a.psqi?.total??''}" />
            <p class="text-xs text-gray-500 mt-1">≤5 = Good sleep · >5 = Poor sleep quality</p>
          </div>
          <div class="form-group"><label class="form-label">Sleep Quality Notes</label>
            <textarea name="psqi.notes" class="form-textarea" placeholder="Sleep quality observations...">${a.psqi?.notes||''}</textarea>
          </div>
        </div>
      </div>
      <div class="section-card">
        <div class="card-header text-sm"><i class="fas fa-running"></i> Tampa Scale for Kinesiophobia (TSK-17)</div>
        <div class="p-4">
          <div class="form-group"><label class="form-label">TSK-17 Total Score (17–68)</label>
            <input type="number" name="tsk.total" min="17" max="68" class="form-input" value="${a.tsk?.total??''}" />
            <p class="text-xs text-gray-500 mt-1">>37 = High kinesiophobia · ≤37 = Low kinesiophobia</p>
          </div>
          <div class="form-group"><label class="form-label">Notes</label>
            <textarea name="tsk.notes" class="form-textarea" placeholder="Fear of movement observations...">${a.tsk?.notes||''}</textarea>
          </div>
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// WOUND ASSESSMENT
// ============================================================
Pages.renderTabWound = function(a) {
  const w = a.woundAssessment || {};
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header"><i class="fas fa-band-aid"></i> Section 10 — Wound / Ulcer Assessment</div>
    </div>
    <div class="section-card">
      <div class="section-header" data-toggle="wound-push"><i class="fas fa-ruler text-red-500"></i> 10.1 PUSH Tool 3.0 (Pressure Ulcer Scale for Healing) <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
      <div id="wound-push" class="p-4">
        <div class="overflow-x-auto">
          <table class="clinical-table">
            <thead><tr><th>Parameter</th><th>Score / Value</th><th>Interpretation</th></tr></thead>
            <tbody>
              <tr><td class="font-medium">Length × Width (cm²)</td>
                <td><input type="number" step="0.1" name="woundAssessment.pushArea" class="form-input" value="${w.pushArea||''}" />
                  <select name="woundAssessment.pushAreaScore" class="form-select mt-1">
                    <option value="0">0 — Healed (0 cm²)</option><option value="1">1 — &lt;0.3 cm²</option><option value="2">2 — 0.3–0.6</option>
                    <option value="3">3 — 0.7–1.0</option><option value="4">4 — 1.1–2.0</option><option value="5">5 — 2.1–3.0</option>
                    <option value="6">6 — 3.1–4.0</option><option value="7">7 — 4.1–8.0</option><option value="8">8 — 8.1–12.0</option>
                    <option value="9">9 — 12.1–24.0</option><option value="10">10 — &gt;24 cm²</option>
                  </select>
                </td>
                <td class="text-xs text-gray-500">Measure longest length × widest width</td>
              </tr>
              <tr><td class="font-medium">Exudate Amount</td>
                <td><select name="woundAssessment.exudateScore" class="form-select">
                  <option value="0">0 — None</option><option value="1">1 — Light</option><option value="2">2 — Moderate</option><option value="3">3 — Heavy</option>
                </select></td>
                <td></td>
              </tr>
              <tr><td class="font-medium">Tissue Type</td>
                <td><select name="woundAssessment.tissueScore" class="form-select">
                  <option value="0">0 — Closed / Resurfaced</option><option value="1">1 — Epithelial tissue</option>
                  <option value="2">2 — Granulation tissue</option><option value="3">3 — Slough</option><option value="4">4 — Necrotic / Eschar</option>
                </select></td>
                <td class="text-xs text-gray-500">Dominant tissue type</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-3 flex items-center gap-4">
          <span class="font-semibold">PUSH Total Score (0–17):</span>
          <input type="number" name="woundAssessment.pushTotal" class="form-input" style="max-width:80px" value="${w.pushTotal||''}" />
        </div>
      </div>
    </div>
    <div class="section-card">
      <div class="section-header" data-toggle="wound-bjwat"><i class="fas fa-clipboard text-orange-500"></i> 10.2 Bates-Jensen Wound Assessment Tool (BJWAT) Key Parameters <i class="fas fa-chevron-down toggle-icon ml-auto text-xs"></i></div>
      <div id="wound-bjwat" class="p-4">
        <div class="overflow-x-auto">
          <table class="clinical-table">
            <thead><tr><th>Item</th><th>Score (1–5)</th><th>Notes</th></tr></thead>
            <tbody>
              ${['Size (area cm²)','Depth','Edges','Undermining','Necrotic tissue type','Necrotic tissue amount','Exudate type','Exudate amount','Skin colour surrounding wound','Peripheral tissue edema','Peripheral tissue induration','Granulation tissue','Epithelialization'].map((item,i)=>`
              <tr>
                <td class="font-medium text-sm">${item}</td>
                <td><select name="woundAssessment.bjwat.item${i}" class="form-select">
                  <option value="">—</option>${[1,2,3,4,5].map(v=>`<option value="${v}"${w.bjwat?.['item'+i]==v?' selected':''}>${v}</option>`).join('')}
                </select></td>
                <td><input type="text" name="woundAssessment.bjwat.notes${i}" class="form-input" value="${w.bjwat?.['notes'+i]||''}" placeholder="Notes" /></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="mt-3"><label class="form-label">Wound Location / Description</label>
          <textarea name="woundAssessment.location" class="form-textarea" placeholder="Describe wound location, size, characteristics...">${w.location||''}</textarea>
        </div>
        <div class="grid-3 mt-3">
          <div class="form-group"><label class="form-label">Wound Duration</label>
            <input type="text" name="woundAssessment.duration" class="form-input" value="${w.duration||''}" placeholder="e.g. 3 months" /></div>
          <div class="form-group"><label class="form-label">Current Dressing</label>
            <input type="text" name="woundAssessment.dressing" class="form-input" value="${w.dressing||''}" /></div>
          <div class="form-group"><label class="form-label">Wound Photo Reference</label>
            <input type="text" name="woundAssessment.photoRef" class="form-input" value="${w.photoRef||''}" placeholder="Photo ID / date" /></div>
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// COMPRESSION THERAPY
// ============================================================
Pages.renderTabCompression = function(a) {
  const ct = a.compressionTherapy || {};
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header"><i class="fas fa-socks"></i> Section 11 — Compression Therapy Assessment</div>
    </div>
    <div class="section-card">
      <div class="p-5">
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Current Compression Use</label>
            <select name="compressionTherapy.currentUse" class="form-select">
              ${['None','Class I (15–21 mmHg)','Class II (23–32 mmHg)','Class III (34–46 mmHg)','Class IV (>49 mmHg)','Multilayer bandaging','IPC device'].map(v=>`<option${ct.currentUse===v?' selected':''}>${v}</option>`).join('')}
            </select>
          </div>
          <div class="form-group"><label class="form-label">RAL Compression Class</label>
            <select name="compressionTherapy.ralClass" class="form-select">
              ${['','RAL I (18–21 mmHg)','RAL II (23–32 mmHg)','RAL III (34–46 mmHg)','RAL IV (>49 mmHg)'].map(v=>`<option${ct.ralClass===v?' selected':''}>${v}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="grid-3">
          <div class="form-group"><label class="form-label">Garment Type</label>
            <select name="compressionTherapy.garmentType" class="form-select">
              ${['','Knee-length stocking','Thigh-length stocking','Pantyhose','Open-toe','Closed-toe','Flat-knit','Circular-knit'].map(v=>`<option${ct.garmentType===v?' selected':''}>${v}</option>`).join('')}
            </select>
          </div>
          <div class="form-group"><label class="form-label">Donning Ability</label>
            <select name="compressionTherapy.donning" class="form-select">
              ${['','Independent','Requires aid device','Requires assistance','Unable to apply'].map(v=>`<option${ct.donning===v?' selected':''}>${v}</option>`).join('')}
            </select>
          </div>
          <div class="form-group"><label class="form-label">Compliance</label>
            <select name="compressionTherapy.compliance" class="form-select">
              ${['','Full (daily)','Good (most days)','Intermittent','Poor','Non-compliant'].map(v=>`<option${ct.compliance===v?' selected':''}>${v}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-group"><label class="form-label">Compression Therapy Notes</label>
          <textarea name="compressionTherapy.notes" class="form-textarea" placeholder="Document compression plan, patient education, fitting notes...">${ct.notes||''}</textarea>
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// ICF FRAMEWORK
// ============================================================
Pages.renderTabICF = function(a) {
  const icf = a.icf || {};
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header"><i class="fas fa-sitemap"></i> Section 12 — ICF-Based Assessment Framework</div>
    </div>
    <div class="grid-2">
      <div class="section-card">
        <div class="section-header"><i class="fas fa-body-structure text-blue-500"></i> Body Functions & Structures</div>
        <div class="p-4">
          <div class="form-group"><label class="form-label">Impairments (Body Functions)</label>
            <textarea name="icf.bodyFunctions" class="form-textarea" placeholder="e.g. Venous insufficiency, edema, pain, skin changes...">${icf.bodyFunctions||''}</textarea>
          </div>
          <div class="form-group"><label class="form-label">Structural Impairments</label>
            <textarea name="icf.bodyStructures" class="form-textarea" placeholder="e.g. Incompetent venous valves, dilated superficial veins...">${icf.bodyStructures||''}</textarea>
          </div>
        </div>
      </div>
      <div class="section-card">
        <div class="section-header"><i class="fas fa-walking text-green-500"></i> Activity Limitations</div>
        <div class="p-4">
          <div class="form-group"><label class="form-label">Activity Limitations</label>
            <textarea name="icf.activityLimitations" class="form-textarea" placeholder="e.g. Reduced walking distance, difficulty standing prolonged periods...">${icf.activityLimitations||''}</textarea>
          </div>
          <div class="form-group"><label class="form-label">Participation Restrictions</label>
            <textarea name="icf.participationRestrictions" class="form-textarea" placeholder="e.g. Unable to perform occupational duties, social restrictions...">${icf.participationRestrictions||''}</textarea>
          </div>
        </div>
      </div>
      <div class="section-card">
        <div class="section-header"><i class="fas fa-environment text-orange-500"></i> Environmental Factors</div>
        <div class="p-4">
          <div class="form-group"><label class="form-label">Facilitators</label>
            <textarea name="icf.facilitators" class="form-textarea" placeholder="e.g. Supportive family, access to healthcare, compression available...">${icf.facilitators||''}</textarea>
          </div>
          <div class="form-group"><label class="form-label">Barriers</label>
            <textarea name="icf.barriers" class="form-textarea" placeholder="e.g. Occupational standing demands, limited access to care...">${icf.barriers||''}</textarea>
          </div>
        </div>
      </div>
      <div class="section-card">
        <div class="section-header"><i class="fas fa-user text-purple-500"></i> Personal Factors</div>
        <div class="p-4">
          <div class="form-group"><label class="form-label">Personal Factors</label>
            <textarea name="icf.personalFactors" class="form-textarea" placeholder="e.g. Age, motivation, coping strategies, health literacy...">${icf.personalFactors||''}</textarea>
          </div>
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// CLINICAL REASONING
// ============================================================
Pages.renderTabReasoning = function(a) {
  const cr = a.clinicalReasoning || {};
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header"><i class="fas fa-brain"></i> Section 13 — Physiotherapy Clinical Reasoning</div>
    </div>
    <div class="section-card">
      <div class="p-5 space-y-4">
        <div class="form-group"><label class="form-label required-star">Clinical Diagnosis</label>
          <input type="text" name="clinicalReasoning.clinicalDiagnosis" class="form-input" value="${cr.clinicalDiagnosis||''}" placeholder="e.g. Bilateral primary varicose veins, CEAP C3, with chronic venous insufficiency" /></div>
        <div class="form-group"><label class="form-label">Mechanism-Based Clinical Reasoning</label>
          <textarea name="clinicalReasoning.mechanism" class="form-textarea" style="min-height:120px" placeholder="Document mechanism, contributing factors, and clinical reasoning pathway...">${cr.mechanism||''}</textarea></div>
        <div class="form-group"><label class="form-label">Differential Diagnosis</label>
          <textarea name="clinicalReasoning.differentialDiagnosis" class="form-textarea" placeholder="e.g. DVT excluded (Wells score low), Lymphedema, Lipedema, Cellulitis...">${cr.differentialDiagnosis||''}</textarea></div>
        <div class="form-group"><label class="form-label">Contributing & Precipitating Factors</label>
          <textarea name="clinicalReasoning.contributingFactors" class="form-textarea" placeholder="Occupational, hormonal, genetic, lifestyle factors...">${cr.contributingFactors||''}</textarea></div>
        <div class="form-group"><label class="form-label">Prognosis</label>
          <select name="clinicalReasoning.prognosis" class="form-select" style="max-width:300px">
            ${['','Good — expected improvement with conservative management','Fair — moderate improvement expected','Guarded — chronic condition, maintenance focus','Poor — requires surgical intervention'].map(v=>`<option${cr.prognosis===v?' selected':''}>${v}</option>`).join('')}
          </select></div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// GOALS
// ============================================================
Pages.renderTabGoals = function(a) {
  const g = a.goals || {};
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header"><i class="fas fa-bullseye"></i> Section 14 — SMART Goal Setting</div>
    </div>
    <div class="section-card">
      <div class="p-5">
        <div class="alert alert-blue mb-4">
          <i class="fas fa-info-circle"></i>
          <span><strong>SMART Goals:</strong> Specific · Measurable · Achievable · Relevant · Time-bound</span>
        </div>
        <div class="form-group"><label class="form-label">Short-term Goals (2–4 weeks)</label>
          <textarea name="goals.shortTerm" class="form-textarea" style="min-height:120px" placeholder="e.g. 1. Reduce ankle edema by 1 grade (pitting edema from +3 to +2) within 3 weeks&#10;2. Improve calf pump function — VRT from 12s to >18s in 4 weeks&#10;3. Reduce VCSS score by 3 points in 4 weeks">${g.shortTerm||''}</textarea>
        </div>
        <div class="form-group"><label class="form-label">Long-term Goals (8–12 weeks)</label>
          <textarea name="goals.longTerm" class="form-textarea" style="min-height:120px" placeholder="e.g. 1. Improve CIVIQ GIS from 65 to <40 within 12 weeks&#10;2. Patient independent in compression garment application&#10;3. Return to full occupational duties without symptom exacerbation">${g.longTerm||''}</textarea>
        </div>
        <div class="form-group"><label class="form-label">Patient-Identified Goals (Patient's own words)</label>
          <textarea name="goals.patientGoals" class="form-textarea" placeholder="Document patient's own expressed goals and expectations...">${g.patientGoals||''}</textarea>
        </div>
        <div class="form-group"><label class="form-label">Contraindications / Precautions to Physiotherapy</label>
          <textarea name="goals.contraindications" class="form-textarea" placeholder="e.g. Active DVT — defer compression; ABPI <0.6 — avoid high compression...">${g.contraindications||''}</textarea>
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// MANAGEMENT PLAN
// ============================================================
Pages.renderTabManagement = function(a) {
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header"><i class="fas fa-clipboard-list"></i> Section 15 — Evidence-Based Physiotherapy Management Plan</div>
    </div>
    <div class="section-card">
      <div class="p-5">
        <div class="form-group"><label class="form-label">Physiotherapy Management Plan</label>
          <textarea name="managementPlan" class="form-textarea" style="min-height:200px" placeholder="Document the full management plan including:&#10;1. Calf Pump Exercises Programme (frequency, sets, reps)&#10;2. Compression Therapy plan&#10;3. Manual Lymphatic Drainage (if indicated)&#10;4. Intermittent Pneumatic Compression (IPC) settings&#10;5. Postural advice and ergonomic modifications&#10;6. Home Exercise Programme (HEP)&#10;7. Yoga / breathing exercises&#10;8. Weight management advice&#10;9. Education and lifestyle modifications&#10;10. Review timeline and follow-up plan">${a.managementPlan||''}</textarea>
        </div>
        <div class="grid-2 mt-4">
          <div>
            <h4 class="font-semibold text-sm mb-3 text-gray-700 dark:text-gray-300">Treatment Modalities Prescribed</h4>
            <div class="space-y-2">
              ${[
                ['managementModalities.calfExercises','Calf Pump Exercises'],
                ['managementModalities.compression','Compression Therapy'],
                ['managementModalities.mld','Manual Lymphatic Drainage (MLD)'],
                ['managementModalities.ipc','Intermittent Pneumatic Compression (IPC)'],
                ['managementModalities.hep','Home Exercise Programme (HEP)'],
                ['managementModalities.yoga','Therapeutic Yoga'],
                ['managementModalities.posturalAdvice','Postural / Ergonomic Advice'],
                ['managementModalities.weightManagement','Weight Management Programme'],
                ['managementModalities.patientEducation','Patient Education'],
                ['managementModalities.woundCare','Wound / Ulcer Care'],
              ].map(([name,label])=>`
              <label class="flex items-center gap-2 cursor-pointer text-sm">
                <input type="checkbox" name="${name}" ${a[name.split('.')[0]]?.[name.split('.')[1]]?'checked':''} class="w-4 h-4 accent-teal-600" />
                ${label}
              </label>`).join('')}
            </div>
          </div>
          <div>
            <h4 class="font-semibold text-sm mb-3 text-gray-700 dark:text-gray-300">HEP — Patient Diary</h4>
            <div class="space-y-2">
              <div class="form-group"><label class="form-label">Exercise Frequency</label>
                <select name="hep.frequency" class="form-select">
                  ${['','Once daily','Twice daily','3×/day','Every other day','3×/week'].map(v=>`<option${a.hep?.frequency===v?' selected':''}>${v}</option>`).join('')}
                </select>
              </div>
              <div class="form-group"><label class="form-label">Session Duration (mins)</label>
                <input type="number" name="hep.duration" class="form-input" value="${a.hep?.duration||''}" />
              </div>
              <div class="form-group"><label class="form-label">Review Date</label>
                <input type="date" name="hep.reviewDate" class="form-input" value="${a.hep?.reviewDate||''}" />
              </div>
            </div>
          </div>
        </div>
        <div class="form-group mt-4"><label class="form-label">Referral Notes (if applicable)</label>
          <textarea name="referralNotes" class="form-textarea" placeholder="Referral to vascular surgeon, dermatology, wound care, etc...">${a.referralNotes||''}</textarea>
        </div>
      </div>
    </div>
  </div>`;
};

// ============================================================
// FOLLOW-UP TIMELINE
// ============================================================
Pages.renderTabFollowUp = function(a) {
  const followUps = a.followUps || [];
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header">
        <i class="fas fa-history"></i> Section 16 — Follow-up Progression Tracking
        <button onclick="Pages.addFollowUp()" class="ml-auto btn btn-sm bg-white/20 text-white border border-white/30">
          <i class="fas fa-plus"></i> Add Follow-up
        </button>
      </div>
    </div>

    <!-- Add Follow-up Form -->
    <div id="followup-form-container" class="hidden section-card">
      <div class="card-header"><i class="fas fa-plus"></i> New Follow-up Entry</div>
      <div class="p-5">
        <div class="grid-3">
          <div class="form-group"><label class="form-label">Follow-up Date</label>
            <input type="date" id="fu-date" class="form-input" value="${new Date().toISOString().split('T')[0]}" /></div>
          <div class="form-group"><label class="form-label">Visit Number</label>
            <input type="number" id="fu-visit" class="form-input" value="${followUps.length + 1}" /></div>
          <div class="form-group"><label class="form-label">CEAP at Follow-up</label>
            <select id="fu-ceap" class="form-select">
              ${['C0','C1','C2','C3','C4a','C4b','C5','C6'].map(v=>`<option>${v}</option>`).join('')}
            </select></div>
        </div>
        <div class="grid-4">
          <div class="form-group"><label class="form-label">VCSS</label>
            <input type="number" id="fu-vcss" class="form-input" min="0" max="30" /></div>
          <div class="form-group"><label class="form-label">AVVQ</label>
            <input type="number" id="fu-avvq" class="form-input" min="0" max="100" /></div>
          <div class="form-group"><label class="form-label">CIVIQ GIS</label>
            <input type="number" id="fu-civiq" class="form-input" min="0" max="100" /></div>
          <div class="form-group"><label class="form-label">Ankle Girth (R/L cm)</label>
            <input type="text" id="fu-girth" class="form-input" placeholder="e.g. 24.5/25.0" /></div>
        </div>
        <div class="form-group"><label class="form-label">Clinical Progress Notes</label>
          <textarea id="fu-notes" class="form-textarea" placeholder="Document changes, response to treatment, any adverse events..."></textarea></div>
        <div class="flex gap-2">
          <button onclick="Pages.saveFollowUp()" class="btn btn-success"><i class="fas fa-save"></i> Save Follow-up</button>
          <button onclick="document.getElementById('followup-form-container').classList.add('hidden')" class="btn btn-secondary">Cancel</button>
        </div>
      </div>
    </div>

    <!-- Timeline -->
    ${followUps.length === 0 ? `
    <div class="section-card">
      <div class="p-8 text-center text-gray-400">
        <i class="fas fa-history text-4xl mb-3 block opacity-20"></i>
        <p>No follow-up entries yet. Click "Add Follow-up" to begin tracking progress.</p>
      </div>
    </div>` : `
    <div class="section-card">
      <div class="p-5">
        <div class="timeline" id="followup-timeline">
          ${followUps.map((fu, i) => `
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="font-bold text-blue-600">Visit ${fu.visitNumber || i+1} — ${new Date(fu.date).toLocaleDateString('en-IN', {day:'2-digit',month:'short',year:'numeric'})}</div>
                  <div class="flex gap-2 mt-1 flex-wrap">
                    ${fu.ceap ? `<span class="ceap-badge">CEAP ${fu.ceap}</span>` : ''}
                    ${fu.vcss !== undefined ? `<span class="score-badge score-mild text-xs py-0 px-2">VCSS ${fu.vcss}</span>` : ''}
                    ${fu.avvq !== undefined ? `<span class="score-badge score-moderate text-xs py-0 px-2">AVVQ ${fu.avvq}</span>` : ''}
                    ${fu.civiq !== undefined ? `<span class="score-badge score-normal text-xs py-0 px-2">CIVIQ ${fu.civiq}</span>` : ''}
                  </div>
                </div>
                <button onclick="Pages.deleteFollowUp(${i})" class="btn btn-sm btn-danger"><i class="fas fa-trash"></i></button>
              </div>
              ${fu.notes ? `<p class="text-sm text-gray-600 dark:text-gray-400 mt-2">${fu.notes}</p>` : ''}
            </div>
          </div>`).join('')}
        </div>
      </div>
    </div>`}

    <!-- Outcome Tracking Table -->
    ${followUps.length > 0 ? `
    <div class="section-card">
      <div class="section-header"><i class="fas fa-chart-line text-blue-500"></i> Serial Outcome Tracking</div>
      <div class="p-4 overflow-x-auto">
        <table class="clinical-table">
          <thead><tr><th>Visit</th><th>Date</th><th>CEAP</th><th>VCSS</th><th>AVVQ</th><th>CIVIQ GIS</th><th>Ankle Girth</th></tr></thead>
          <tbody>
            <tr class="bg-blue-50 dark:bg-blue-900/20">
              <td class="font-bold">Baseline</td>
              <td>${new Date(a.createdAt).toLocaleDateString()}</td>
              <td>${a.ceap?.clinical || '—'}</td>
              <td>${a.vcss?.total ?? '—'}</td>
              <td>${a.avvq?.total !== null && a.avvq?.total !== undefined ? parseFloat(a.avvq.total).toFixed(1) : '—'}</td>
              <td>${a.civiq?.gis ?? '—'}</td>
              <td>${a.objectiveExam?.girth?.ankleRight || '—'} / ${a.objectiveExam?.girth?.ankleLeft || '—'}</td>
            </tr>
            ${followUps.map((fu,i)=>`
            <tr>
              <td>${fu.visitNumber || i+1}</td>
              <td>${new Date(fu.date).toLocaleDateString()}</td>
              <td>${fu.ceap || '—'}</td>
              <td>${fu.vcss ?? '—'}</td>
              <td>${fu.avvq ?? '—'}</td>
              <td>${fu.civiq ?? '—'}</td>
              <td>${fu.girth || '—'}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>` : ''}
  </div>`;
};

Pages.addFollowUp = function() {
  const container = document.getElementById('followup-form-container');
  if (container) container.classList.remove('hidden');
};

Pages.saveFollowUp = function() {
  const a = App.state.currentAssessment;
  if (!a) return;
  const fu = {
    date: document.getElementById('fu-date')?.value || new Date().toISOString(),
    visitNumber: parseInt(document.getElementById('fu-visit')?.value || (a.followUps?.length || 0) + 1),
    ceap: document.getElementById('fu-ceap')?.value || '',
    vcss: document.getElementById('fu-vcss')?.value || '',
    avvq: document.getElementById('fu-avvq')?.value || '',
    civiq: document.getElementById('fu-civiq')?.value || '',
    girth: document.getElementById('fu-girth')?.value || '',
    notes: document.getElementById('fu-notes')?.value || '',
  };
  if (!a.followUps) a.followUps = [];
  a.followUps.push(fu);
  App.saveCurrentAssessment();
  App.showToast('Follow-up saved!', 'success');
  App.navigate('timeline');
};

Pages.deleteFollowUp = function(index) {
  if (!confirm('Delete this follow-up entry?')) return;
  App.state.currentAssessment.followUps.splice(index, 1);
  App.saveCurrentAssessment();
  App.showToast('Follow-up deleted.', 'info');
  App.navigate('timeline');
};

// ============================================================
// SOAP NOTES
// ============================================================
Pages.renderTabSOAP = function(a) {
  const soap = Scoring.generateSOAP();
  const saved = a.soap || {};
  return `
  <div class="space-y-4">
    <div class="section-card">
      <div class="card-header">
        <i class="fas fa-file-medical"></i> Section 17 — SOAP Documentation
        <button onclick="Pages.autoGenerateSOAP()" class="ml-auto btn btn-sm bg-white/20 text-white border border-white/30">
          <i class="fas fa-magic"></i> Auto-Generate
        </button>
      </div>
    </div>

    <div class="alert alert-blue">
      <i class="fas fa-magic"></i>
      <span>Click "Auto-Generate" to automatically populate SOAP notes from assessment data. You can then edit as needed.</span>
    </div>

    <div class="soap-section subjective">
      <div class="soap-label" style="color:#7c3aed">S — Subjective</div>
      <textarea id="soap-s" name="soap.subjective" class="form-textarea bg-transparent border-purple-200 dark:border-purple-700" style="min-height:100px">${saved.subjective || soap.s}</textarea>
    </div>
    <div class="soap-section objective">
      <div class="soap-label" style="color:#0f766e">O — Objective</div>
      <textarea id="soap-o" name="soap.objective" class="form-textarea bg-transparent border-teal-200 dark:border-teal-700" style="min-height:120px">${saved.objective || soap.o}</textarea>
    </div>
    <div class="soap-section assessment">
      <div class="soap-label" style="color:#ea580c">A — Assessment</div>
      <textarea id="soap-a" name="soap.assessment" class="form-textarea bg-transparent border-orange-200 dark:border-orange-700" style="min-height:100px">${saved.assessment || soap.a}</textarea>
    </div>
    <div class="soap-section plan">
      <div class="soap-label" style="color:#16a34a">P — Plan</div>
      <textarea id="soap-p" name="soap.plan" class="form-textarea bg-transparent border-green-200 dark:border-green-700" style="min-height:140px">${saved.plan || soap.p}</textarea>
    </div>

    <div class="flex gap-3">
      <button onclick="Pages.saveSOAP()" class="btn btn-success"><i class="fas fa-save"></i> Save SOAP Notes</button>
      <button onclick="App.navigate('reports')" class="btn btn-teal"><i class="fas fa-download"></i> Export as Report</button>
    </div>
  </div>`;
};

Pages.autoGenerateSOAP = function() {
  const soap = Scoring.generateSOAP();
  const sEl = document.getElementById('soap-s');
  const oEl = document.getElementById('soap-o');
  const aEl = document.getElementById('soap-a');
  const pEl = document.getElementById('soap-p');
  if (sEl) sEl.value = soap.s;
  if (oEl) oEl.value = soap.o;
  if (aEl) aEl.value = soap.a;
  if (pEl) pEl.value = soap.p;
  App.showToast('SOAP notes generated from assessment data!', 'success');
};

Pages.saveSOAP = function() {
  const a = App.state.currentAssessment;
  if (!a) return;
  a.soap = {
    subjective: document.getElementById('soap-s')?.value || '',
    objective: document.getElementById('soap-o')?.value || '',
    assessment: document.getElementById('soap-a')?.value || '',
    plan: document.getElementById('soap-p')?.value || '',
  };
  App.saveCurrentAssessment();
  App.showToast('SOAP notes saved!', 'success');
};

// ============================================================
// REPORTS & PDF EXPORT
// ============================================================
Pages.reports = function() {
  const a = App.state.currentAssessment;
  const patients = App.state.patients;
  return `
  <div class="p-4 md:p-6">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-800 dark:text-white">Reports & Export</h1>
      <p class="text-gray-500 text-sm mt-1">Generate printable assessment reports and export to PDF</p>
    </div>

    ${!a ? `
    <div class="section-card mb-6">
      <div class="p-6">
        <label class="form-label">Select Patient for Report</label>
        <select id="report-patient-select" class="form-select" style="max-width:400px" onchange="Pages.loadReportPatient(this.value)">
          <option value="">— Select patient —</option>
          ${patients.map(p=>`<option value="${p.id}">${p.demographics?.name||'Unknown'} — UHID: ${p.demographics?.uhid||'—'}</option>`).join('')}
        </select>
      </div>
    </div>` : ''}

    ${a ? `
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2">
        <!-- Report Preview -->
        <div class="section-card" id="report-preview-card">
          <div class="card-header"><i class="fas fa-file-medical"></i> Assessment Report Preview</div>
          <div id="report-content" class="p-6">
            ${Pages.generateReportHTML(a)}
          </div>
        </div>
      </div>
      <div class="space-y-4">
        <div class="section-card">
          <div class="card-header"><i class="fas fa-download"></i> Export Options</div>
          <div class="p-4 space-y-3">
            <button onclick="Pages.exportPDF()" class="btn btn-danger w-full justify-center">
              <i class="fas fa-file-pdf"></i> Export Full Report (PDF)
            </button>
            <button onclick="Pages.printReport()" class="btn btn-secondary w-full justify-center">
              <i class="fas fa-print"></i> Print Report
            </button>
            <button onclick="Pages.exportJSON()" class="btn btn-secondary w-full justify-center">
              <i class="fas fa-file-code"></i> Export Data (JSON)
            </button>
            <button onclick="Pages.exportSOAP()" class="btn btn-teal w-full justify-center">
              <i class="fas fa-file-alt"></i> Export SOAP Notes
            </button>
          </div>
        </div>
        <div class="section-card">
          <div class="card-header"><i class="fas fa-cog"></i> Report Options</div>
          <div class="p-4 space-y-2">
            ${[['rpt-demographics','Patient Demographics'],['rpt-subjective','Subjective Assessment'],['rpt-objective','Objective Examination'],['rpt-scores','Clinical Scores'],['rpt-soap','SOAP Notes'],['rpt-management','Management Plan'],['rpt-followup','Follow-up Data']].map(([id,label])=>`
            <label class="flex items-center gap-2 cursor-pointer text-sm">
              <input type="checkbox" id="${id}" checked class="w-4 h-4 accent-blue-600" />
              ${label}
            </label>`).join('')}
          </div>
        </div>
      </div>
    </div>` : ''}
  </div>`;
};

Pages.loadReportPatient = function(id) {
  if (id) { App.loadPatient(id); App.navigate('reports'); }
};

Pages.generateReportHTML = function(a) {
  if (!a) return '';
  const d = a.demographics || {};
  const date = new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'long', year:'numeric' });
  const soap = Scoring.generateSOAP();
  const soapData = a.soap?.subjective ? a.soap : { subjective:soap.s, objective:soap.o, assessment:soap.a, plan:soap.p };

  return `
  <div class="font-serif" id="report-printable">
    <!-- Header -->
    <div class="text-center border-b-2 border-blue-900 pb-4 mb-4">
      <div class="text-xl font-bold text-blue-900">SVIMS — Sri Venkateswara Institute of Medical Sciences</div>
      <div class="text-sm text-gray-600">Department of Physiotherapy · Vascular Unit</div>
      <div class="text-lg font-bold mt-2">VARICOSE VEINS PHYSIOTHERAPY ASSESSMENT REPORT</div>
      <div class="text-sm text-gray-600">Version 4.0 Rev · ${date}</div>
    </div>

    <!-- Patient Info -->
    <div class="grid grid-cols-2 gap-4 text-sm mb-4 p-3 bg-gray-50 rounded">
      <div><span class="font-bold">Patient Name:</span> ${d.name||'—'}</div>
      <div><span class="font-bold">UHID:</span> ${d.uhid||'—'}</div>
      <div><span class="font-bold">Age / Sex:</span> ${d.age||'—'} yrs / ${d.sex||'—'}</div>
      <div><span class="font-bold">Affected Limb:</span> ${d.affectedLimb||'—'}</div>
      <div><span class="font-bold">Date:</span> ${new Date(a.createdAt).toLocaleDateString()}</div>
      <div><span class="font-bold">Assessing PT:</span> ${a.assessingPhysio||'—'}</div>
    </div>

    <!-- CEAP & Scores -->
    <div class="mb-4">
      <div class="font-bold text-blue-900 border-b border-blue-200 pb-1 mb-2">CLINICAL CLASSIFICATION & SCORES</div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div class="border rounded p-2"><div class="text-sm font-bold text-gray-500">CEAP</div><div class="text-xl font-bold text-blue-600">${a.ceap?.clinical||'—'}</div></div>
        <div class="border rounded p-2"><div class="text-sm font-bold text-gray-500">VCSS</div><div class="text-xl font-bold text-orange-600">${a.vcss?.total??'—'}/30</div></div>
        <div class="border rounded p-2"><div class="text-sm font-bold text-gray-500">AVVQ</div><div class="text-xl font-bold text-red-600">${a.avvq?.total!==null&&a.avvq?.total!==undefined?parseFloat(a.avvq.total).toFixed(1):'—'}/100</div></div>
        <div class="border rounded p-2"><div class="text-sm font-bold text-gray-500">CIVIQ GIS</div><div class="text-xl font-bold text-green-600">${a.civiq?.gis??'—'}</div></div>
      </div>
    </div>

    <!-- SOAP -->
    <div class="mb-4">
      <div class="font-bold text-blue-900 border-b border-blue-200 pb-1 mb-2">SOAP NOTES</div>
      <div class="space-y-2 text-sm">
        <div><span class="font-bold">S:</span> ${soapData.subjective||'—'}</div>
        <div><span class="font-bold">O:</span> ${soapData.objective||'—'}</div>
        <div><span class="font-bold">A:</span> ${soapData.assessment||'—'}</div>
        <div><span class="font-bold">P:</span> <pre class="whitespace-pre-wrap font-sans">${soapData.plan||'—'}</pre></div>
      </div>
    </div>

    <!-- Management Plan -->
    ${a.managementPlan ? `
    <div class="mb-4">
      <div class="font-bold text-blue-900 border-b border-blue-200 pb-1 mb-2">PHYSIOTHERAPY MANAGEMENT PLAN</div>
      <pre class="text-sm whitespace-pre-wrap font-sans">${a.managementPlan}</pre>
    </div>` : ''}

    <!-- Goals -->
    ${a.goals?.shortTerm || a.goals?.longTerm ? `
    <div class="mb-4">
      <div class="font-bold text-blue-900 border-b border-blue-200 pb-1 mb-2">GOALS</div>
      ${a.goals?.shortTerm ? `<div class="text-sm mb-2"><span class="font-bold">Short-term:</span><pre class="whitespace-pre-wrap font-sans">${a.goals.shortTerm}</pre></div>` : ''}
      ${a.goals?.longTerm ? `<div class="text-sm"><span class="font-bold">Long-term:</span><pre class="whitespace-pre-wrap font-sans">${a.goals.longTerm}</pre></div>` : ''}
    </div>` : ''}

    <!-- Signature -->
    <div class="mt-8 pt-4 border-t border-gray-300 grid grid-cols-2 gap-8 text-sm">
      <div><div class="border-b border-gray-400 mb-1 pb-4"></div><div>Assessing Physiotherapist</div><div class="text-gray-500">${a.assessingPhysio||'_____________________'}</div></div>
      <div><div class="border-b border-gray-400 mb-1 pb-4"></div><div>Date &amp; Time</div><div class="text-gray-500">${date}</div></div>
    </div>
  </div>`;
};

Pages.exportPDF = function() {
  const a = App.state.currentAssessment;
  if (!a) { App.showToast('No patient selected', 'error'); return; }
  try {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation:'p', unit:'mm', format:'a4' });
    const name = a.demographics?.name || 'Patient';
    const uhid = a.demographics?.uhid || '';
    doc.setFontSize(16);
    doc.setTextColor(30, 58, 95);
    doc.text('SVIMS — Varicose Veins Assessment Report', 105, 20, { align:'center' });
    doc.setFontSize(11);
    doc.setTextColor(100,100,100);
    doc.text('Department of Physiotherapy · Vascular Unit', 105, 28, { align:'center' });
    doc.setFontSize(10);
    doc.setTextColor(0,0,0);
    const lines = [
      `Patient: ${name}   UHID: ${uhid}`,
      `Age/Sex: ${a.demographics?.age||'—'}yrs / ${a.demographics?.sex||'—'}   Affected Limb: ${a.demographics?.affectedLimb||'—'}`,
      `Date: ${new Date(a.createdAt).toLocaleDateString()}   Assessing PT: ${a.assessingPhysio||'—'}`,
      '',
      `CEAP: ${a.ceap?.clinical||'Not classified'}   VCSS: ${a.vcss?.total??'—'}/30   AVVQ: ${a.avvq?.total!==null&&a.avvq?.total!==undefined?parseFloat(a.avvq.total).toFixed(1):'—'}/100   CIVIQ GIS: ${a.civiq?.gis??'—'}`,
      '',
      'SOAP NOTES:',
      `S: ${(a.soap?.subjective || Scoring.generateSOAP().s).substring(0,300)}`,
      `O: ${(a.soap?.objective || Scoring.generateSOAP().o).substring(0,300)}`,
      `A: ${(a.soap?.assessment || Scoring.generateSOAP().a).substring(0,200)}`,
      `P: ${(a.soap?.plan || Scoring.generateSOAP().p).substring(0,400)}`,
    ];
    let y = 40;
    lines.forEach(line => {
      const split = doc.splitTextToSize(line, 180);
      doc.text(split, 15, y);
      y += split.length * 6;
      if (y > 270) { doc.addPage(); y = 20; }
    });
    doc.save(`VascuPhysio_${name.replace(/\s+/g,'_')}_${uhid}_${new Date().toISOString().split('T')[0]}.pdf`);
    App.showToast('PDF exported successfully!', 'success');
  } catch(e) {
    App.showToast('PDF generation failed. Trying print instead...', 'error');
    Pages.printReport();
  }
};

Pages.printReport = function() {
  const content = document.getElementById('report-printable');
  if (content) {
    const win = window.open('', '_blank');
    win.document.write(`<html><head><title>VascuPhysio Report</title>
      <style>body{font-family:serif;margin:20px;font-size:12pt} table{width:100%;border-collapse:collapse} th,td{border:1px solid #999;padding:4px;font-size:10pt} @media print{button{display:none}}</style>
      </head><body>${content.outerHTML}<button onclick="window.print()">Print</button></body></html>`);
    win.document.close();
    setTimeout(() => win.print(), 500);
  } else {
    window.print();
  }
};

Pages.exportJSON = function() {
  const a = App.state.currentAssessment;
  if (!a) return;
  const blob = new Blob([JSON.stringify(a, null, 2)], { type:'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `VascuPhysio_${a.demographics?.name||'Patient'}_${new Date().toISOString().split('T')[0]}.json`;
  link.click();
  App.showToast('JSON data exported!', 'success');
};

Pages.exportSOAP = function() {
  const a = App.state.currentAssessment;
  if (!a) return;
  const soap = Scoring.generateSOAP();
  const text = `SOAP NOTES — ${a.demographics?.name||'Patient'} — ${new Date().toLocaleDateString()}\n\nS: ${a.soap?.subjective||soap.s}\n\nO: ${a.soap?.objective||soap.o}\n\nA: ${a.soap?.assessment||soap.a}\n\nP: ${a.soap?.plan||soap.p}`;
  const blob = new Blob([text], { type:'text/plain' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `SOAP_${a.demographics?.name||'Patient'}_${new Date().toISOString().split('T')[0]}.txt`;
  link.click();
  App.showToast('SOAP notes exported!', 'success');
};
