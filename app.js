/* ==========================================================================
   ShramSetu (श्रमसेतु) — Application Controller
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.SHRAMSETU_DATA;
  const I18N = window.SHRAMSETU_I18N;

  const state = {
    lang: 'en',
    wizardStep: 1,
    wizardSubmitted: false,
    wizard: {
      workType: 'rural',
      ageGroup: '18-40',
      docs: ['aadhaar', 'bank'],
      stateId: 'up',
      districtIndex: 0
    },
    directoryCategory: 'all',
    directoryQuery: '',
    activeTab: 'apply',
    activeModalSchemeId: null,
    selectedIssue: 'wages',
    centerFilter: 'all',
    highlightedCenterId: 'c1',
    otp: {
      sent: false,
      code: '',
      verified: false
    },
    ifscValid: false,
    lastSubmittedId: null,
    audio: {
      playing: false,
      paused: false,
      timer: null,
      utterance: null
    },
    records: Object.assign({}, DATA.sampleTracking)
  };

  /* ------------------------------------------------------------------------
     Helpers & Icons
     ------------------------------------------------------------------------ */
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getIconSvg(name) {
    const icons = {
      shovel: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 22l6-6"/><path d="M14 4l6 6-4.5 4.5a2.12 2.12 0 0 1-3 0l-3-3a2.12 2.12 0 0 1 0-3L14 4z"/><path d="M8 16l4-4"/></svg>',
      card: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16c.5-1.5 2-2 3-2s2.5.5 3 2"/><line x1="14" y1="10" x2="19" y2="10"/><line x1="14" y1="14" x2="18" y2="14"/></svg>',
      pension: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M9 9h6M9 12h4.5c1.5 0 2.5 1 2.5 2s-1 2-2.5 2H9l5 3"/></svg>',
      shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
      helmet: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 15a8 8 0 0 1 16 0"/><path d="M2 15h20v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3z"/><path d="M12 7v4"/></svg>',
      heart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/><path d="M9 12h6M12 9v6"/></svg>',
      cart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="9" cy="20" r="1.5"/><circle cx="17" cy="20" r="1.5"/><path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.8a1 1 0 0 0 1-.8L21 8H7"/></svg>',
      rural: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 20h18"/><path d="M6 20v-7l6-5 6 5v7"/><path d="M10 20v-4h4v4"/></svg>',
      agriculture: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22V8"/><path d="M12 13c-4 0-7-3-7-7 4 0 7 3 7 7z"/><path d="M12 10c4 0 7-3 7-7-4 0-7 3-7 7z"/></svg>',
      domestic: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 14h6"/></svg>',
      doc: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
      bank: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 2 7 22 7 12 2"/><line x1="5" y1="10" x2="5" y2="18"/><line x1="10" y1="10" x2="10" y2="18"/><line x1="14" y1="10" x2="14" y2="18"/><line x1="19" y1="10" x2="19" y2="18"/><rect x="2" y="18" width="20" height="3"/></svg>'
    };
    return icons[name] || icons.card;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  /* ------------------------------------------------------------------------
     Bilingual UI Sync
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    document.documentElement.lang = state.lang === 'hi' ? 'hi' : 'en';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[state.lang][key] !== undefined) {
        el.textContent = t(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[state.lang][key] !== undefined) {
        el.setAttribute('placeholder', t(key));
      }
    });

    document.getElementById('langEn').setAttribute('aria-pressed', String(state.lang === 'en'));
    document.getElementById('langHi').setAttribute('aria-pressed', String(state.lang === 'hi'));

    renderWizardStep();
    if (state.wizardSubmitted) renderWizardResults();
    renderDirectory();
    populateSchemeSelect();
    renderTracker(document.getElementById('trackerInput').value.trim());
    renderHelplines();
    renderCenters();
    if (state.activeModalSchemeId) {
      renderModalContent(state.activeModalSchemeId);
    }
  }

  /* ------------------------------------------------------------------------
     Audio Readout Engine (Web Speech API + Visual Simulation Fallback)
     ------------------------------------------------------------------------ */
  function stopAudio() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    clearTimeout(state.audio.timer);
    state.audio.playing = false;
    state.audio.paused = false;
    const bar = document.getElementById('audioBar');
    bar.classList.remove('is-visible', 'is-playing');
  }

  function speakText(text) {
    stopAudio();

    const bar = document.getElementById('audioBar');
    const preview = document.getElementById('audioPreviewText');
    const pauseBtn = document.getElementById('audioPauseBtn');

    preview.textContent = text;
    bar.classList.add('is-visible', 'is-playing');
    pauseBtn.textContent = t('audioPause');
    state.audio.playing = true;
    state.audio.paused = false;

    const approxMs = Math.min(18000, Math.max(4500, text.length * 55));

    if ('speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = state.lang === 'hi' ? 'hi-IN' : 'en-IN';
        utter.rate = 0.94;
        utter.onend = () => {
          state.audio.playing = false;
          bar.classList.remove('is-playing');
          state.audio.timer = setTimeout(stopAudio, 1500);
        };
        utter.onerror = () => {
          // Graceful fallback timer if browser has no TTS voices installed
          state.audio.timer = setTimeout(stopAudio, approxMs);
        };
        state.audio.utterance = utter;
        window.speechSynthesis.speak(utter);
        // Safety fallback in case speechSynthesis hangs silently in headless/muted environments
        state.audio.timer = setTimeout(() => {
          if (state.audio.playing && !state.audio.paused) stopAudio();
        }, approxMs + 3000);
        return;
      } catch (e) {
        // Fallback below
      }
    }

    state.audio.timer = setTimeout(stopAudio, approxMs);
  }

  function togglePauseAudio() {
    const bar = document.getElementById('audioBar');
    const pauseBtn = document.getElementById('audioPauseBtn');
    if (!state.audio.playing) return;

    if (!state.audio.paused) {
      state.audio.paused = true;
      bar.classList.remove('is-playing');
      pauseBtn.textContent = t('audioResume');
      if ('speechSynthesis' in window) window.speechSynthesis.pause();
    } else {
      state.audio.paused = false;
      bar.classList.add('is-playing');
      pauseBtn.textContent = t('audioPause');
      if ('speechSynthesis' in window) window.speechSynthesis.resume();
    }
  }

  /* ------------------------------------------------------------------------
     4-Step Interactive Scheme Eligibility Wizard
     ------------------------------------------------------------------------ */
  function renderWizardStep() {
    const step = state.wizardStep;
    const container = document.getElementById('wizardStepContainer');
    const progressFill = document.getElementById('wizardProgressFill');
    const backBtn = document.getElementById('wizardBackBtn');
    const nextBtn = document.getElementById('wizardNextBtn');

    progressFill.style.width = `${step * 25}%`;
    backBtn.style.visibility = step === 1 ? 'hidden' : 'visible';
    nextBtn.textContent = step === 4 ? t('btnSeeResults') : t('btnNext');

    document.querySelectorAll('.step-pill').forEach((pill) => {
      const pStep = Number(pill.getAttribute('data-step'));
      pill.classList.toggle('is-active', pStep === step);
      pill.classList.toggle('is-done', pStep < step || (state.wizardSubmitted && pStep <= 4));
    });

    if (step === 1) {
      const works = [
        { id: 'rural', icon: 'rural', title: t('workRural'), sub: t('workRuralSub') },
        { id: 'construction', icon: 'helmet', title: t('workConstruction'), sub: t('workConstructionSub') },
        { id: 'agriculture', icon: 'agriculture', title: t('workAgriculture'), sub: t('workAgricultureSub') },
        { id: 'vendor', icon: 'cart', title: t('workVendor'), sub: t('workVendorSub') },
        { id: 'domestic', icon: 'domestic', title: t('workDomestic'), sub: t('workDomesticSub') }
      ];
      container.innerHTML = `
        <h3 class="wizard-question">${escapeHtml(t('q1Title'))}</h3>
        <p class="wizard-hint">${escapeHtml(t('q1Hint'))}</p>
        <div class="option-grid">
          ${works.map((w) => `
            <button type="button" class="visual-option wizard-work-btn" data-value="${w.id}" aria-pressed="${state.wizard.workType === w.id}">
              <span class="visual-option-check" aria-hidden="true">✓</span>
              <span class="visual-option-icon" aria-hidden="true">${getIconSvg(w.icon)}</span>
              <span class="visual-option-title">${escapeHtml(w.title)}</span>
              <span class="visual-option-sub">${escapeHtml(w.sub)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (step === 2) {
      const ages = [
        { id: '18-40', label: t('age1840'), sub: t('age1840Sub'), icon: 'pension' },
        { id: '41-59', label: t('age4159'), sub: t('age4159Sub'), icon: 'shield' },
        { id: '60+', label: t('age60Plus'), sub: t('age60PlusSub'), icon: 'heart' }
      ];
      container.innerHTML = `
        <h3 class="wizard-question">${escapeHtml(t('q2Title'))}</h3>
        <p class="wizard-hint">${escapeHtml(t('q2Hint'))}</p>
        <div class="option-grid age-grid">
          ${ages.map((a) => `
            <button type="button" class="visual-option wizard-age-btn" data-value="${a.id}" aria-pressed="${state.wizard.ageGroup === a.id}">
              <span class="visual-option-check" aria-hidden="true">✓</span>
              <span class="visual-option-icon" aria-hidden="true">${getIconSvg(a.icon)}</span>
              <span class="visual-option-title">${escapeHtml(a.label)}</span>
              <span class="visual-option-sub">${escapeHtml(a.sub)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else if (step === 3) {
      const docs = [
        { id: 'aadhaar', label: t('docAadhaar'), icon: 'card' },
        { id: 'bank', label: t('docBank'), icon: 'bank' },
        { id: 'jobcard', label: t('docJobcard'), icon: 'shovel' },
        { id: 'eshram', label: t('docEshram'), icon: 'doc' }
      ];
      container.innerHTML = `
        <h3 class="wizard-question">${escapeHtml(t('q3Title'))}</h3>
        <p class="wizard-hint">${escapeHtml(t('q3Hint'))}</p>
        <div class="option-grid">
          ${docs.map((d) => {
            const selected = state.wizard.docs.includes(d.id);
            return `
              <button type="button" class="visual-option wizard-doc-btn" data-value="${d.id}" aria-pressed="${selected}">
                <span class="visual-option-check" aria-hidden="true">✓</span>
                <span class="visual-option-icon" aria-hidden="true">${getIconSvg(d.icon)}</span>
                <span class="visual-option-title">${escapeHtml(d.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const selectedState = DATA.states.find((s) => s.id === state.wizard.stateId) || DATA.states[0];
      const districts = selectedState.districts;
      if (state.wizard.districtIndex >= districts.length) state.wizard.districtIndex = 0;

      container.innerHTML = `
        <h3 class="wizard-question">${escapeHtml(t('q4Title'))}</h3>
        <p class="wizard-hint">${escapeHtml(t('q4Hint'))}</p>
        <div class="location-grid">
          <div class="field-group">
            <label class="field-label" for="wizStateSelect">${escapeHtml(t('stateLabel'))}</label>
            <select id="wizStateSelect" class="field-select">
              ${DATA.states.map((s) => `<option value="${s.id}" ${s.id === selectedState.id ? 'selected' : ''}>${escapeHtml(s[state.lang])}</option>`).join('')}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label" for="wizDistrictSelect">${escapeHtml(t('districtLabel'))}</label>
            <select id="wizDistrictSelect" class="field-select">
              ${districts.map((d, idx) => `<option value="${idx}" ${idx === state.wizard.districtIndex ? 'selected' : ''}>${escapeHtml(d[state.lang])}</option>`).join('')}
            </select>
          </div>
        </div>
        <div style="margin-top:14px;">
          <span style="font-size:0.88rem; font-weight:700; color:var(--text-muted);">${escapeHtml(t('quickStatesLabel'))}</span>
          <div class="chip-row">
            ${DATA.states.slice(0, 5).map((s) => `
              <button type="button" class="quick-chip wiz-state-chip ${s.id === selectedState.id ? 'is-selected' : ''}" data-state-id="${s.id}">
                ${escapeHtml(s[state.lang])}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  function getDocLabel(docId) {
    const map = {
      aadhaar: t('docAadhaar'),
      bank: t('docBank'),
      jobcard: t('docJobcard'),
      eshram: t('docEshram')
    };
    return map[docId] || docId;
  }

  function renderWizardResults() {
    const resultsArea = document.getElementById('wizardResultsArea');
    const grid = document.getElementById('wizardResultsGrid');
    const heading = document.getElementById('wizardResultsHeading');
    const summary = document.getElementById('wizardSelectionSummary');

    const { workType, ageGroup, docs, stateId, districtIndex } = state.wizard;
    const st = DATA.states.find((s) => s.id === stateId) || DATA.states[0];
    const dist = st.districts[districtIndex] || st.districts[0];

    const matches = DATA.schemes.filter((s) => {
      const workOk = s.workTypes.includes(workType);
      const ageOk = s.ageGroups.includes(ageGroup);
      return workOk && ageOk;
    });

    const workLabels = {
      rural: t('workRural'),
      construction: t('workConstruction'),
      agriculture: t('workAgriculture'),
      vendor: t('workVendor'),
      domestic: t('workDomestic')
    };

    heading.textContent = `${t('resultsTitle')} (${matches.length})`;
    summary.textContent = `${workLabels[workType]} • ${ageGroup} • ${dist[state.lang]}, ${st[state.lang]}`;

    grid.innerHTML = matches.map((s) => {
      const loc = s[state.lang];
      const missingDocs = s.requiredDocs.filter((d) => !docs.includes(d));
      const docHint = missingDocs.length
        ? `<div class="badge badge-navy">${escapeHtml(t('resultsDocHintPrefix'))} ${escapeHtml(missingDocs.map(getDocLabel).join(', '))}</div>`
        : `<div class="badge badge-green">✓ ${escapeHtml(t('resultsReadyBadge'))}</div>`;

      return renderSchemeCardHtml(s, loc, docHint);
    }).join('');

    resultsArea.hidden = false;
  }

  function renderSchemeCardHtml(s, loc, extraTopNote = '') {
    return `
      <article class="scheme-card">
        <div class="scheme-card-top">
          <div class="scheme-icon-box" aria-hidden="true">${getIconSvg(s.icon)}</div>
          <span class="badge badge-${s.badgeTone}">${escapeHtml(loc.badge)}</span>
        </div>
        <div>
          <h3 class="scheme-title">${escapeHtml(loc.name)}</h3>
          <div class="scheme-ministry">${escapeHtml(loc.ministry)}</div>
        </div>
        <p class="scheme-summary">${escapeHtml(loc.summary)}</p>
        <div class="scheme-badges-row">
          <span class="badge badge-saffron">${escapeHtml(loc.extraBadge)}</span>
          ${extraTopNote}
        </div>
        <div class="scheme-card-actions">
          <button type="button" class="btn btn-outline btn-sm open-scheme-btn" data-scheme-id="${s.id}">${escapeHtml(t('viewDetailsBtn'))}</button>
          <button type="button" class="btn btn-accent btn-sm quick-apply-btn" data-scheme-id="${s.id}">${escapeHtml(t('applyNowBtn'))}</button>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Scheme Directory & Detail Modal
     ------------------------------------------------------------------------ */
  function renderDirectory() {
    const grid = document.getElementById('directoryGrid');
    const q = state.directoryQuery.trim().toLowerCase();

    const filtered = DATA.schemes.filter((s) => {
      const catMatch = state.directoryCategory === 'all' || s.category === state.directoryCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const enText = `${s.en.name} ${s.en.badge} ${s.en.summary} ${s.en.ministry}`.toLowerCase();
      const hiText = `${s.hi.name} ${s.hi.badge} ${s.hi.summary}`.toLowerCase();
      return enText.includes(q) || hiText.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1; text-align:center;">${escapeHtml(t('noSchemesFound'))}</div>`;
      return;
    }

    grid.innerHTML = filtered.map((s) => renderSchemeCardHtml(s, s[state.lang])).join('');
  }

  function openSchemeModal(schemeId) {
    state.activeModalSchemeId = schemeId;
    renderModalContent(schemeId);
    const backdrop = document.getElementById('schemeModalBackdrop');
    backdrop.classList.add('is-open');
    document.getElementById('modalCloseBtn').focus();
  }

  function closeSchemeModal() {
    state.activeModalSchemeId = null;
    document.getElementById('schemeModalBackdrop').classList.remove('is-open');
  }

  function renderModalContent(schemeId) {
    const scheme = DATA.schemes.find((s) => s.id === schemeId);
    if (!scheme) return;
    const loc = scheme[state.lang];

    document.getElementById('modalSchemeBadge').textContent = loc.badge;
    document.getElementById('modalSchemeTitle').textContent = loc.name;
    document.getElementById('modalSchemeMinistry').textContent = loc.ministry;

    const body = document.getElementById('modalBodyContent');
    body.innerHTML = `
      <div class="detail-block">
        <h4><span aria-hidden="true">🎁</span> ${escapeHtml(t('modalBenefits'))}</h4>
        <ul class="detail-list">
          ${loc.benefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
      </div>

      <div class="detail-block">
        <h4><span aria-hidden="true">📄</span> ${escapeHtml(t('modalDocs'))}</h4>
        <ul class="detail-list">
          ${loc.documents.map((d) => {
            const hasDoc = state.wizard.docs.includes(d.id);
            return `<li>${escapeHtml(d.label)} ${hasDoc ? `<span class="badge badge-green" style="margin-left:6px;">✓ ${escapeHtml(t('modalHaveDoc'))}</span>` : ''}</li>`;
          }).join('')}
        </ul>
      </div>

      <div class="detail-block">
        <h4><span aria-hidden="true">🪜</span> ${escapeHtml(t('modalSteps'))}</h4>
        <ol class="detail-list">
          ${loc.steps.map((st) => `<li>${escapeHtml(st)}</li>`).join('')}
        </ol>
      </div>

      <div class="detail-block rights-block">
        <h4><span aria-hidden="true">⚖️</span> ${escapeHtml(t('modalRights'))}</h4>
        <ul class="detail-list">
          ${loc.rights.map((r) => `<li><strong>${escapeHtml(r)}</strong></li>`).join('')}
        </ul>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Application & Status Tracker
     ------------------------------------------------------------------------ */
  function switchTab(tab) {
    state.activeTab = tab;
    const isApply = tab === 'apply';
    document.getElementById('tabBtnApply').setAttribute('aria-selected', String(isApply));
    document.getElementById('tabBtnTrack').setAttribute('aria-selected', String(!isApply));
    document.getElementById('panelApply').hidden = !isApply;
    document.getElementById('panelTrack').hidden = isApply;
  }

  function populateSchemeSelect(preselectId) {
    const select = document.getElementById('appScheme');
    const current = preselectId || select.value || DATA.schemes[0].id;
    select.innerHTML = DATA.schemes.map((s) => `
      <option value="${s.id}" ${s.id === current ? 'selected' : ''}>${escapeHtml(s[state.lang].name)} (${escapeHtml(s[state.lang].badge)})</option>
    `).join('');
  }

  function formatAadhaarValue(raw) {
    const digits = raw.replace(/\D/g, '').slice(0, 12);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  }

  function validateAadhaarInput() {
    const input = document.getElementById('appAadhaar');
    const fb = document.getElementById('aadhaarFeedback');
    const digits = input.value.replace(/\D/g, '');
    if (digits.length === 12 && !/^0+$|^1+$/.test(digits)) {
      input.classList.add('is-valid');
      input.classList.remove('is-invalid');
      fb.className = 'field-feedback ok';
      fb.textContent = state.lang === 'hi' ? '✓ 12 अंकों का आधार प्रारूप मान्य है' : '✓ Valid 12-digit Aadhaar format';
      return true;
    }
    input.classList.remove('is-valid');
    if (digits.length > 0) {
      input.classList.add('is-invalid');
      fb.className = 'field-feedback err';
      fb.textContent = state.lang === 'hi' ? 'कृपया पूरे 12 अंकों का आधार नंबर दर्ज करें' : 'Please enter all 12 digits of your Aadhaar number';
    } else {
      input.classList.remove('is-invalid');
      fb.textContent = '';
    }
    return false;
  }

  function lookupIfsc(codeInput) {
    const code = (codeInput || document.getElementById('appIfsc').value).trim().toUpperCase();
    document.getElementById('appIfsc').value = code;
    const box = document.getElementById('ifscResultBox');
    const fb = document.getElementById('ifscFeedback');
    const ifscEl = document.getElementById('appIfsc');

    if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(code)) {
      state.ifscValid = false;
      box.hidden = true;
      ifscEl.classList.add('is-invalid');
      ifscEl.classList.remove('is-valid');
      fb.className = 'field-feedback err';
      fb.textContent = state.lang === 'hi'
        ? 'IFSC कोड 11 अक्षरों का होना चाहिए (उदाहरण: SBIN0001234)'
        : 'IFSC must be 11 characters (e.g. SBIN0001234 — 5th character is 0)';
      return false;
    }

    const found = DATA.ifscDirectory[code] || {
      bank: `${code.slice(0, 4)} Rural / National Bank`,
      branch: `Branch Code ${code.slice(5)}`,
      district: 'Verified via NPCI Directory'
    };

    state.ifscValid = true;
    ifscEl.classList.add('is-valid');
    ifscEl.classList.remove('is-invalid');
    fb.textContent = '';
    box.hidden = false;
    box.innerHTML = `
      <strong>🏦 ${escapeHtml(found.bank)}</strong><br />
      <span>${escapeHtml(found.branch)} • ${escapeHtml(found.district)}</span>
    `;
    return true;
  }

  function renderTracker(rawId) {
    const id = (rawId || '').trim().toUpperCase();
    const container = document.getElementById('trackerResultContainer');
    document.querySelectorAll('.sample-id-btn').forEach((b) => {
      b.classList.toggle('is-selected', b.getAttribute('data-track-id') === id);
    });

    const record = state.records[id];
    if (!record) {
      container.innerHTML = `<div class="notice-banner">${escapeHtml(t('trackerNotFound'))}</div>`;
      return;
    }

    const schemeTitle = state.lang === 'hi' ? record.schemeHi : record.schemeEn;
    const locationText = state.lang === 'hi' ? record.locationHi : record.locationEn;

    container.innerHTML = `
      <div class="notice-banner" style="margin-bottom:16px; display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; align-items:center;">
        <div>
          <div style="font-size:0.85rem; color:var(--text-muted);">ID: <strong>${escapeHtml(record.id)}</strong> • ${escapeHtml(record.applicant)}</div>
          <div style="font-size:1.08rem; font-weight:900; color:var(--navy-900);">${escapeHtml(schemeTitle)}</div>
          <div style="font-size:0.88rem; color:var(--text-secondary);">📍 ${escapeHtml(locationText)}</div>
        </div>
        <button type="button" class="btn-listen" id="listenTrackerStatusBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
          </svg>
          <span>${escapeHtml(t('listenShort'))}</span>
        </button>
      </div>

      <ol class="timeline">
        ${record.steps.map((st, idx) => {
          const title = state.lang === 'hi' ? st.hiTitle : st.enTitle;
          const desc = state.lang === 'hi' ? st.hiDesc : st.enDesc;
          const cls = st.status === 'done' ? 'is-done' : st.status === 'current' ? 'is-current' : '';
          const marker = st.status === 'done' ? '✓' : (idx + 1);
          return `
            <li class="timeline-step ${cls}">
              <span class="timeline-marker" aria-hidden="true">${marker}</span>
              <h4 class="timeline-title">${escapeHtml(title)}</h4>
              <div class="timeline-meta">${escapeHtml(st.date)}</div>
              <p class="timeline-desc">${escapeHtml(desc)}</p>
            </li>
          `;
        }).join('')}
      </ol>
    `;

    const listenStatusBtn = document.getElementById('listenTrackerStatusBtn');
    if (listenStatusBtn) {
      listenStatusBtn.addEventListener('click', () => {
        const activeStep = record.steps[record.currentStep] || record.steps[record.steps.length - 1];
        const msg = state.lang === 'hi'
          ? `आवेदन संख्या ${record.id}, आवेदक ${record.applicant}, योजना ${schemeTitle}। वर्तमान चरण: ${activeStep.hiTitle}। ${activeStep.hiDesc}`
          : `Application ID ${record.id} for ${record.applicant}, scheme ${schemeTitle}. Current stage: ${activeStep.enTitle}. ${activeStep.enDesc}`;
        speakText(msg);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Grievance, Helplines & Nearby CSC / Panchayat Locator
     ------------------------------------------------------------------------ */
  function renderHelplines() {
    const grid = document.getElementById('helplineGrid');
    grid.innerHTML = DATA.helplines.map((h) => `
      <div class="helpline-card">
        <span class="badge badge-green" style="align-self:flex-start;">${escapeHtml(h.tag)}</span>
        <div class="helpline-number">${escapeHtml(h.number)}</div>
        <strong style="color:var(--navy-900); font-size:0.96rem;">${escapeHtml(state.lang === 'hi' ? h.hiTitle : h.enTitle)}</strong>
        <p style="margin:0; font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(state.lang === 'hi' ? h.hiDesc : h.enDesc)}</p>
        <div class="helpline-actions">
          <a class="btn btn-primary" href="tel:${escapeHtml(h.number.replace(/[^0-9+]/g, ''))}">📞 ${escapeHtml(t('callNow'))}</a>
          <button type="button" class="btn btn-outline copy-phone-btn" data-phone="${escapeHtml(h.number)}">${escapeHtml(t('copyNum'))}</button>
        </div>
      </div>
    `).join('');
  }

  function renderCenters() {
    const list = document.getElementById('centersList');
    const pinsGroup = document.getElementById('mapPinsGroup');

    const visible = DATA.centers.filter((c) => state.centerFilter === 'all' || c.type === state.centerFilter);

    pinsGroup.innerHTML = visible.map((c, idx) => {
      const active = c.id === state.highlightedCenterId;
      const fill = active ? '#EA580C' : '#0F294A';
      return `
        <g class="map-pin" data-center-id="${c.id}" style="cursor:pointer;">
          <circle cx="${c.mapX}" cy="${c.mapY}" r="${active ? 14 : 11}" fill="${fill}" stroke="#FFFFFF" stroke-width="2.5" />
          <text x="${c.mapX}" y="${c.mapY + 4}" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">${idx + 1}</text>
        </g>
      `;
    }).join('');

    list.innerHTML = visible.map((c, idx) => {
      const name = state.lang === 'hi' ? c.hiName : c.enName;
      const addr = state.lang === 'hi' ? c.hiAddress : c.enAddress;
      const services = state.lang === 'hi' ? c.hiServices : c.enServices;
      const highlighted = c.id === state.highlightedCenterId;
      return `
        <div class="center-card ${highlighted ? 'is-highlighted' : ''}" data-center-card="${c.id}">
          <div class="center-card-head">
            <h4 class="center-name">${idx + 1}. ${escapeHtml(name)}</h4>
            <span class="badge badge-saffron">${escapeHtml(c.distance)}</span>
          </div>
          <div style="font-size:0.88rem; color:var(--text-secondary);">📍 ${escapeHtml(addr)}</div>
          <div style="font-size:0.85rem; color:var(--text-muted);">🕒 <strong>${escapeHtml(t('locatorHours'))}</strong> ${escapeHtml(c.hours)}</div>
          <div class="scheme-badges-row">
            ${services.map((srv) => `<span class="badge badge-navy">${escapeHtml(srv)}</span>`).join('')}
          </div>
          <div style="display:flex; gap:8px; margin-top:4px;">
            <a href="tel:${escapeHtml(c.phone.replace(/[^0-9+]/g, ''))}" class="btn btn-outline btn-sm">📞 ${escapeHtml(t('locatorCall'))} (${escapeHtml(c.phone)})</a>
          </div>
        </div>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Language Switch
    document.getElementById('langEn').addEventListener('click', () => {
      state.lang = 'en';
      applyTranslations();
    });
    document.getElementById('langHi').addEventListener('click', () => {
      state.lang = 'hi';
      applyTranslations();
    });

    // Accessibility Quick Toggles
    document.getElementById('btnLargeText').addEventListener('click', (e) => {
      const pressed = document.documentElement.classList.toggle('text-large');
      e.currentTarget.setAttribute('aria-pressed', String(pressed));
    });
    document.getElementById('btnHighContrast').addEventListener('click', (e) => {
      const pressed = document.documentElement.classList.toggle('high-contrast');
      e.currentTarget.setAttribute('aria-pressed', String(pressed));
    });

    // Audio Listen Buttons
    document.body.addEventListener('click', (e) => {
      const listenBtn = e.target.closest('[data-audio-key]');
      if (listenBtn) {
        const key = listenBtn.getAttribute('data-audio-key');
        const script = I18N[state.lang].audioScripts[key];
        if (script) speakText(script);
      }
    });
    document.getElementById('audioPauseBtn').addEventListener('click', togglePauseAudio);
    document.getElementById('audioStopBtn').addEventListener('click', stopAudio);

    // Quick Action Cards
    document.getElementById('qaFindSchemes').addEventListener('click', () => {
      document.getElementById('finder').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('qaTrackPayment').addEventListener('click', () => {
      switchTab('track');
      document.getElementById('apply-track').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('qaGrievance').addEventListener('click', () => {
      document.getElementById('grievance').scrollIntoView({ behavior: 'smooth' });
    });

    // Wizard Step Pills & Buttons
    document.querySelectorAll('.step-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.wizardStep = Number(pill.getAttribute('data-step'));
        renderWizardStep();
      });
    });

    document.getElementById('wizardStepContainer').addEventListener('click', (e) => {
      const workBtn = e.target.closest('.wizard-work-btn');
      if (workBtn) {
        state.wizard.workType = workBtn.getAttribute('data-value');
        renderWizardStep();
        if (state.wizardSubmitted) renderWizardResults();
        return;
      }
      const ageBtn = e.target.closest('.wizard-age-btn');
      if (ageBtn) {
        state.wizard.ageGroup = ageBtn.getAttribute('data-value');
        renderWizardStep();
        if (state.wizardSubmitted) renderWizardResults();
        return;
      }
      const docBtn = e.target.closest('.wizard-doc-btn');
      if (docBtn) {
        const val = docBtn.getAttribute('data-value');
        if (state.wizard.docs.includes(val)) {
          state.wizard.docs = state.wizard.docs.filter((d) => d !== val);
        } else {
          state.wizard.docs.push(val);
        }
        renderWizardStep();
        if (state.wizardSubmitted) renderWizardResults();
        return;
      }
      const stChip = e.target.closest('.wiz-state-chip');
      if (stChip) {
        state.wizard.stateId = stChip.getAttribute('data-state-id');
        state.wizard.districtIndex = 0;
        renderWizardStep();
        if (state.wizardSubmitted) renderWizardResults();
      }
    });

    document.getElementById('wizardStepContainer').addEventListener('change', (e) => {
      if (e.target.id === 'wizStateSelect') {
        state.wizard.stateId = e.target.value;
        state.wizard.districtIndex = 0;
        renderWizardStep();
        if (state.wizardSubmitted) renderWizardResults();
      } else if (e.target.id === 'wizDistrictSelect') {
        state.wizard.districtIndex = Number(e.target.value);
        if (state.wizardSubmitted) renderWizardResults();
      }
    });

    document.getElementById('wizardBackBtn').addEventListener('click', () => {
      if (state.wizardStep > 1) {
        state.wizardStep -= 1;
        renderWizardStep();
      }
    });

    document.getElementById('wizardNextBtn').addEventListener('click', () => {
      if (state.wizardStep < 4) {
        state.wizardStep += 1;
        renderWizardStep();
      } else {
        state.wizardSubmitted = true;
        renderWizardStep();
        renderWizardResults();
        document.getElementById('wizardResultsArea').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    function resetWizard() {
      state.wizardStep = 1;
      state.wizardSubmitted = false;
      document.getElementById('wizardResultsArea').hidden = true;
      renderWizardStep();
    }
    document.getElementById('wizardResetBtn').addEventListener('click', resetWizard);
    document.getElementById('wizardEditBtn').addEventListener('click', resetWizard);

    // Scheme Directory Search & Category Filters
    document.getElementById('schemeSearch').addEventListener('input', (e) => {
      state.directoryQuery = e.target.value;
      renderDirectory();
    });

    document.querySelectorAll('.filter-pill:not(.center-filter-pill)').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.directoryCategory = btn.getAttribute('data-cat');
        document.querySelectorAll('.filter-pill:not(.center-filter-pill)').forEach((b) => {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        renderDirectory();
      });
    });

    // Scheme Card Open Modal / Quick Apply Delegation
    document.body.addEventListener('click', (e) => {
      const openBtn = e.target.closest('.open-scheme-btn');
      if (openBtn) {
        openSchemeModal(openBtn.getAttribute('data-scheme-id'));
        return;
      }
      const applyBtn = e.target.closest('.quick-apply-btn');
      if (applyBtn) {
        const sid = applyBtn.getAttribute('data-scheme-id');
        populateSchemeSelect(sid);
        switchTab('apply');
        document.getElementById('appSuccessBox').hidden = true;
        document.getElementById('applicationForm').hidden = false;
        document.getElementById('apply-track').scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Modal Controls
    document.getElementById('modalCloseBtn').addEventListener('click', closeSchemeModal);
    document.getElementById('modalCloseFooterBtn').addEventListener('click', closeSchemeModal);
    document.getElementById('schemeModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'schemeModalBackdrop') closeSchemeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.activeModalSchemeId) closeSchemeModal();
    });
    document.getElementById('modalListenBtn').addEventListener('click', () => {
      const scheme = DATA.schemes.find((s) => s.id === state.activeModalSchemeId);
      if (scheme) speakText(scheme[state.lang].audioSummary);
    });
    document.getElementById('modalApplyBtn').addEventListener('click', () => {
      const sid = state.activeModalSchemeId;
      closeSchemeModal();
      populateSchemeSelect(sid);
      switchTab('apply');
      document.getElementById('appSuccessBox').hidden = true;
      document.getElementById('applicationForm').hidden = false;
      document.getElementById('apply-track').scrollIntoView({ behavior: 'smooth' });
    });

    // Application & Tracker Tabs
    document.getElementById('tabBtnApply').addEventListener('click', () => switchTab('apply'));
    document.getElementById('tabBtnTrack').addEventListener('click', () => switchTab('track'));

    // Aadhaar Auto-Format & Validation
    document.getElementById('appAadhaar').addEventListener('input', (e) => {
      e.target.value = formatAadhaarValue(e.target.value);
      validateAadhaarInput();
    });

    // Mobile OTP Send & Verify
    document.getElementById('sendOtpBtn').addEventListener('click', () => {
      const mobileInput = document.getElementById('appMobile');
      const mobileFb = document.getElementById('mobileFeedback');
      const digits = mobileInput.value.replace(/\D/g, '');
      mobileInput.value = digits;

      if (!/^[6-9]\d{9}$/.test(digits)) {
        mobileInput.classList.add('is-invalid');
        mobileFb.className = 'field-feedback err';
        mobileFb.textContent = state.lang === 'hi'
          ? 'कृपया 10 अंकों का मान्य भारतीय मोबाइल नंबर दर्ज करें'
          : 'Please enter a valid 10-digit Indian mobile number';
        return;
      }

      mobileInput.classList.remove('is-invalid');
      mobileInput.classList.add('is-valid');
      mobileFb.textContent = '';
      state.otp.code = '482910';
      state.otp.sent = true;
      state.otp.verified = false;
      document.getElementById('demoOtpCode').textContent = state.otp.code;
      document.getElementById('otpVerifyBox').hidden = false;
      document.getElementById('otpFeedback').textContent = '';
    });

    document.getElementById('verifyOtpBtn').addEventListener('click', () => {
      const otpVal = document.getElementById('otpInput').value.trim();
      const otpFb = document.getElementById('otpFeedback');
      if (otpVal === state.otp.code) {
        state.otp.verified = true;
        otpFb.className = 'field-feedback ok';
        otpFb.textContent = `✓ ${t('otpVerifiedMsg')}`;
      } else {
        state.otp.verified = false;
        otpFb.className = 'field-feedback err';
        otpFb.textContent = t('otpInvalidMsg');
      }
    });

    // Bank IFSC Lookup
    document.getElementById('lookupIfscBtn').addEventListener('click', () => lookupIfsc());
    document.querySelectorAll('.ifsc-chip').forEach((chip) => {
      chip.addEventListener('click', () => lookupIfsc(chip.getAttribute('data-ifsc')));
    });

    // Application Form Submit
    document.getElementById('applicationForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('appName');
      const guardianEl = document.getElementById('appGuardian');
      const accEl = document.getElementById('appAccount');
      const nameFb = document.getElementById('appNameFeedback');
      const guardFb = document.getElementById('appGuardianFeedback');
      const accFb = document.getElementById('accountFeedback');

      let ok = true;

      if (nameEl.value.trim().length < 2) {
        nameEl.classList.add('is-invalid');
        nameFb.className = 'field-feedback err';
        nameFb.textContent = state.lang === 'hi' ? 'कृपया पूरा नाम दर्ज करें' : 'Please enter your full name';
        ok = false;
      } else {
        nameEl.classList.remove('is-invalid');
        nameFb.textContent = '';
      }

      if (guardianEl.value.trim().length < 2) {
        guardianEl.classList.add('is-invalid');
        guardFb.className = 'field-feedback err';
        guardFb.textContent = state.lang === 'hi' ? 'कृपया पिता/जीवनसाथी का नाम दर्ज करें' : 'Please enter father or spouse name';
        ok = false;
      } else {
        guardianEl.classList.remove('is-invalid');
        guardFb.textContent = '';
      }

      if (!validateAadhaarInput()) ok = false;

      if (!state.otp.verified) {
        const mobileFb = document.getElementById('mobileFeedback');
        mobileFb.className = 'field-feedback err';
        mobileFb.textContent = state.lang === 'hi' ? 'कृपया पहले OTP भेजकर मोबाइल सत्यापित करें' : 'Please send & verify mobile OTP first';
        ok = false;
      }

      if (!lookupIfsc()) ok = false;

      const accDigits = accEl.value.replace(/\D/g, '');
      if (accDigits.length < 9 || accDigits.length > 18) {
        accEl.classList.add('is-invalid');
        accFb.className = 'field-feedback err';
        accFb.textContent = state.lang === 'hi' ? '9 से 18 अंकों का बैंक खाता नंबर दर्ज करें' : 'Enter a valid 9–18 digit bank account number';
        ok = false;
      } else {
        accEl.classList.remove('is-invalid');
        accFb.textContent = '';
      }

      if (!ok) return;

      const schemeId = document.getElementById('appScheme').value;
      const scheme = DATA.schemes.find((s) => s.id === schemeId) || DATA.schemes[0];
      const randomNum = Math.floor(1000 + Math.random() * 8999);
      const newId = `${scheme.code}-2026-${randomNum}`;
      const st = DATA.states.find((s) => s.id === state.wizard.stateId) || DATA.states[0];

      state.records[newId] = {
        id: newId,
        applicant: nameEl.value.trim(),
        schemeId: scheme.id,
        schemeEn: scheme.en.name,
        schemeHi: scheme.hi.name,
        locationEn: `${st.districts[0].en}, ${st.en}`,
        locationHi: `${st.districts[0].hi}, ${st.hi}`,
        currentStep: 0,
        steps: [
          {
            key: 'submitted',
            date: '10 Dec 2026 (Today)',
            status: 'current',
            enTitle: 'Application Submitted',
            hiTitle: 'आवेदन जमा किया गया',
            enDesc: `Submitted online via ShramSetu with verified OTP & IFSC ${document.getElementById('appIfsc').value}.`,
            hiDesc: `श्रमसेतु पर OTP व IFSC ${document.getElementById('appIfsc').value} सत्यापन के साथ आवेदन दर्ज हुआ।`
          },
          {
            key: 'verified',
            date: 'Expected in 2 days',
            status: 'pending',
            enTitle: 'Gram Panchayat / CSC Verification',
            hiTitle: 'ग्राम पंचायत / CSC सत्यापन',
            enDesc: 'Local Gram Rozgar Sevak / CSC will verify Aadhaar & bank seeding.',
            hiDesc: 'स्थानीय ग्राम रोजगार सेवक / CSC द्वारा आधार और बैंक जांच की जाएगी।'
          },
          {
            key: 'issued',
            date: 'Pending',
            status: 'pending',
            enTitle: 'Job Card / Scheme Card Issued',
            hiTitle: 'जॉब कार्ड / योजना कार्ड जारी',
            enDesc: 'Digital card & work/benefit ID will be issued with ₹0 fee.',
            hiDesc: '₹0 शुल्क में डिजिटल कार्ड और योजना आईडी जारी की जाएगी।'
          },
          {
            key: 'disbursed',
            date: 'Pending',
            status: 'pending',
            enTitle: 'Wage / Benefit Disbursed',
            hiTitle: 'मजदूरी / लाभ खाते में भुगतान',
            enDesc: `Direct Benefit Transfer to account ending in ••••${accDigits.slice(-4)}.`,
            hiDesc: `खाता संख्या ••••${accDigits.slice(-4)} में सीधा DBT भुगतान।`
          }
        ]
      };

      state.lastSubmittedId = newId;
      document.getElementById('generatedTrackingId').textContent = newId;
      document.getElementById('applicationForm').hidden = true;
      document.getElementById('appSuccessBox').hidden = false;
    });

    document.getElementById('trackNewAppBtn').addEventListener('click', () => {
      if (!state.lastSubmittedId) return;
      document.getElementById('trackerInput').value = state.lastSubmittedId;
      switchTab('track');
      renderTracker(state.lastSubmittedId);
    });

    document.getElementById('submitAnotherBtn').addEventListener('click', () => {
      document.getElementById('applicationForm').reset();
      document.getElementById('otpVerifyBox').hidden = true;
      document.getElementById('ifscResultBox').hidden = true;
      state.otp = { sent: false, code: '', verified: false };
      state.ifscValid = false;
      document.querySelectorAll('.field-input').forEach((el) => el.classList.remove('is-valid', 'is-invalid'));
      document.querySelectorAll('.field-feedback').forEach((el) => { el.textContent = ''; });
      document.getElementById('appSuccessBox').hidden = true;
      document.getElementById('applicationForm').hidden = false;
    });

    // Status Tracker Search & Sample Chips
    document.getElementById('trackSearchBtn').addEventListener('click', () => {
      renderTracker(document.getElementById('trackerInput').value);
    });
    document.getElementById('trackerInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        renderTracker(e.target.value);
      }
    });
    document.querySelectorAll('.sample-id-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-track-id');
        document.getElementById('trackerInput').value = id;
        renderTracker(id);
      });
    });

    // Helplines Copy
    document.getElementById('helplineGrid').addEventListener('click', (e) => {
      const copyBtn = e.target.closest('.copy-phone-btn');
      if (copyBtn) {
        const num = copyBtn.getAttribute('data-phone');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(num).catch(() => {});
        }
        showToast(`${num} — ${t('copiedToast')}`);
      }
    });

    // Grievance Issue Picker & Submit
    document.querySelectorAll('.issue-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedIssue = btn.getAttribute('data-issue');
        document.querySelectorAll('.issue-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      });
    });

    document.getElementById('grievanceForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const refEl = document.getElementById('compRef');
      const descEl = document.getElementById('compDesc');
      const refFb = document.getElementById('compRefFeedback');
      const descFb = document.getElementById('compDescFeedback');
      let ok = true;

      if (refEl.value.trim().length < 5) {
        refEl.classList.add('is-invalid');
        refFb.className = 'field-feedback err';
        refFb.textContent = state.lang === 'hi' ? 'कृपया जॉब कार्ड या मोबाइल नंबर दर्ज करें' : 'Please enter Job Card or mobile number';
        ok = false;
      } else {
        refEl.classList.remove('is-invalid');
        refFb.textContent = '';
      }

      if (descEl.value.trim().length < 8) {
        descEl.classList.add('is-invalid');
        descFb.className = 'field-feedback err';
        descFb.textContent = state.lang === 'hi' ? 'कृपया समस्या का संक्षिप्त विवरण लिखें' : 'Please add a brief description of the issue';
        ok = false;
      } else {
        descEl.classList.remove('is-invalid');
        descFb.textContent = '';
      }

      if (!ok) return;

      const ticket = `GRV-2026-${Math.floor(1000 + Math.random() * 8999)}`;
      document.getElementById('grievanceTicketId').textContent = ticket;
      document.getElementById('grievanceSuccessBox').hidden = false;
      descEl.value = '';
    });

    // Nearby Centres Filter & Map Pin Selection
    document.querySelectorAll('.center-filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        state.centerFilter = pill.getAttribute('data-ctype');
        document.querySelectorAll('.center-filter-pill').forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
        renderCenters();
      });
    });

    document.getElementById('locatorMapSvg').addEventListener('click', (e) => {
      const pin = e.target.closest('.map-pin');
      if (pin) {
        state.highlightedCenterId = pin.getAttribute('data-center-id');
        renderCenters();
      }
    });

    document.getElementById('centersList').addEventListener('click', (e) => {
      const card = e.target.closest('.center-card');
      if (card) {
        state.highlightedCenterId = card.getAttribute('data-center-card');
        renderCenters();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    bindEvents();
    applyTranslations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
