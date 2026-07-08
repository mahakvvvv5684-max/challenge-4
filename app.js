// Application Logic and UI Interactions for StadiumIQ 2026
import AppState from './state.js';
import AI from './ai_engine.js';

// Configuration for incident SVG coordinates on MetLife stadium map
const sectionCoordinates = {
  'Section 108': { x: 280, y: 120 },
  'Section 220': { x: 120, y: 120 },
  'Gate B Entrance': { x: 340, y: 165 },
  'Gate C Plaza': { x: 200, y: 310 },
  'Upper Deck Gate C': { x: 200, y: 280 },
  'Gate D Transit Station': { x: 60, y: 165 }
};

let selectedIncidentId = null;
const mapTooltip = document.getElementById('mapTooltip');

// Dynamic log dispatcher to the Operations Console
function addLogToStream(message, type = 'info') {
  const container = document.getElementById('opsLogsContainer');
  if (!container) return;

  const time = new Date();
  const timestamp = `[${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}:${String(time.getSeconds()).padStart(2, '0')}]`;
  
  const logDiv = document.createElement('div');
  let color = 'var(--text-muted)';
  if (type === 'success') color = 'var(--accent-green)';
  if (type === 'alert') color = 'var(--accent-red)';
  if (type === 'warn') color = 'var(--accent-gold)';
  if (type === 'info') color = 'var(--accent-cyan)';

  logDiv.style.color = color;
  logDiv.innerText = `${timestamp} ${message}`;
  container.appendChild(logDiv);
  container.scrollTop = container.scrollHeight;
}

// DOM Elements
const viewSwitcher = document.getElementById('viewSwitcher');
const fanBtn = document.getElementById('fanBtn');
const opsBtn = document.getElementById('opsBtn');
const fanViewPanel = document.getElementById('fanViewPanel');
const opsViewPanel = document.getElementById('opsViewPanel');

const gateListContainer = document.getElementById('gateListContainer');
const incidentPinsGroup = document.getElementById('incidentPinsGroup');
const greenPointsDisplay = document.getElementById('greenPointsDisplay');
const sustainabilityTasksContainer = document.getElementById('sustainabilityTasksContainer');

// Fan Form Elements
const incidentReportForm = document.getElementById('incidentReportForm');
const reportCategory = document.getElementById('reportCategory');
const reportLocation = document.getElementById('reportLocation');
const reportTitle = document.getElementById('reportTitle');
const reportDescription = document.getElementById('reportDescription');

// Fan Chat Elements
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');

// Ops Dashboard Elements
const incidentBoardContainer = document.getElementById('incidentBoardContainer');
const activeIncidentsBadge = document.getElementById('activeIncidentsBadge');
const copilotContent = document.getElementById('copilotContent');
const gateSimulatorControls = document.getElementById('gateSimulatorControls');

// Broadcast Composer Elements
const broadcastInput = document.getElementById('broadcastInput');
const broadcastBtn = document.getElementById('broadcastBtn');
const broadcastEnOutput = document.getElementById('broadcastEnOutput');
const broadcastEsOutput = document.getElementById('broadcastEsOutput');
const broadcastFrOutput = document.getElementById('broadcastFrOutput');
const presetTags = document.querySelectorAll('.suggest-tag');

// ----------------------------------------------------
// Initialization & Subscription
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Subscribe to state updates to drive UI reactivity
  AppState.subscribe(renderUI);

  // Initial State Render
  renderUI(AppState.state);
  setupSimulatorControls();
  setupEventListeners();
  
  // Start automated background simulator for live operational logs & fluctuations
  runBackgroundSimulation();
});

// ----------------------------------------------------
// UI Rendering Pipeline (Reactive to AppState changes)
// ----------------------------------------------------
function renderUI(state) {
  // 1. Perspective View Toggling
  if (state.activeView === 'fan') {
    fanBtn.classList.add('active');
    opsBtn.classList.remove('active');
    fanViewPanel.classList.add('active');
    opsViewPanel.classList.remove('active');
  } else {
    fanBtn.classList.remove('active');
    opsBtn.classList.add('active');
    fanViewPanel.classList.remove('active');
    opsViewPanel.classList.add('active');
  }

  // 2. Gate Status Card Lists & Map SVG Overlays
  renderGates(state.gates);

  // 3. Incident Board rendering (for Operations View)
  renderIncidents(state.incidents);

  // 4. SVG Map Incident Pin Rendering
  renderMapIncidentPins(state.incidents);

  // 5. Sustainability Scores & Action Cards
  greenPointsDisplay.innerText = state.sustainabilityPoints;
  renderSustainabilityTasks(state.sustainabilityActions);

  // 6. Selected Incident Details inside AI Operator Copilot
  renderCopilotDetails(state.incidents);
}

// ----------------------------------------------------
// Component Render Functions
// ----------------------------------------------------

// Render gate cards and sync SVG colors
function renderGates(gates) {
  gateListContainer.innerHTML = '';

  Object.keys(gates).forEach(key => {
    const gate = gates[key];

    // Create card element
    const card = document.createElement('div');
    card.className = `gate-status-card`;

    const congClass = gate.status === 'closed' ? 'closed' : gate.congestion;
    const badgeBg = gate.status === 'closed'
      ? 'background: rgba(85,85,85,0.15); color: #888; border: 1px solid #555;'
      : gate.congestion === 'low'
        ? 'background: rgba(57, 255, 20, 0.1); color: var(--accent-green); border: 1px solid rgba(57, 255, 20, 0.2);'
        : gate.congestion === 'medium'
          ? 'background: rgba(255, 215, 0, 0.1); color: var(--accent-gold); border: 1px solid rgba(255, 215, 0, 0.2);'
          : 'background: rgba(255, 56, 56, 0.1); color: var(--accent-red); border: 1px solid rgba(255, 56, 56, 0.2);';

    card.innerHTML = `
      <div class="gate-card-header">
        <span class="gate-card-name">${gate.name}</span>
        <span class="gate-card-badge" style="${badgeBg}">${gate.status}</span>
      </div>
      <div class="gate-card-congestion ${congClass}">
        ${gate.status === 'closed' ? 'No Entry' : gate.congestion.toUpperCase() + ' Queue'}
      </div>
    `;
    gateListContainer.appendChild(card);

    // Sync SVG Map colors dynamically
    const mapPin = document.getElementById(`pin-Gate${key}`);
    if (mapPin) {
      const dot = mapPin.querySelector('.gate-status-dot');
      const glow = mapPin.querySelector('.gate-glow');

      // Reset classes
      dot.setAttribute('class', 'gate-status-dot');

      if (gate.status === 'closed') {
        dot.setAttribute('class', 'gate-status-dot gate-closed');
        if (glow) glow.style.stroke = '#555';
      } else {
        dot.setAttribute('class', `gate-status-dot gate-${gate.congestion}`);
        if (glow) {
          if (gate.congestion === 'low') glow.style.stroke = 'var(--accent-green)';
          if (gate.congestion === 'medium') glow.style.stroke = 'var(--accent-gold)';
          if (gate.congestion === 'high') glow.style.stroke = 'var(--accent-red)';
        }
      }

      // Add SVG Map Interactive Hover Tooltips
      mapPin.onmouseover = (e) => {
        if (!mapTooltip) return;
        const qTime = gate.status === 'closed' ? 'N/A' : (gate.congestion === 'high' ? '>25 mins' : (gate.congestion === 'medium' ? '10 mins' : '<5 mins'));
        mapTooltip.innerHTML = `
          <strong style="color: var(--accent-cyan); font-weight: 700;">${gate.name}</strong><br>
          Status: <span style="font-weight: 600; color: ${gate.status === 'open' ? 'var(--accent-green)' : 'var(--accent-red)'};">${gate.status.toUpperCase()}</span><br>
          Congestion: <span style="font-weight: 600; text-transform: uppercase;">${gate.congestion}</span><br>
          Wait Time: <strong>${qTime}</strong>
        `;
        mapTooltip.style.display = 'block';
      };

      mapPin.onmousemove = (e) => {
        if (!mapTooltip) return;
        mapTooltip.style.left = (e.pageX + 15) + 'px';
        mapTooltip.style.top = (e.pageY + 15) + 'px';
      };

      mapPin.onmouseleave = () => {
        if (mapTooltip) mapTooltip.style.display = 'none';
      };
    }
  });
}

// Render incident board items
function renderIncidents(incidents) {
  incidentBoardContainer.innerHTML = '';

  // Calculate active incidents
  const activeCount = incidents.filter(i => i.status !== 'resolved').length;
  activeIncidentsBadge.innerText = `${activeCount} ACTIVE ALERTS`;
  if (activeCount === 0) {
    activeIncidentsBadge.style.background = 'rgba(57, 255, 20, 0.08)';
    activeIncidentsBadge.style.color = 'var(--accent-green)';
    activeIncidentsBadge.style.borderColor = 'rgba(57, 255, 20, 0.2)';
  } else {
    activeIncidentsBadge.style.background = 'rgba(255, 56, 56, 0.08)';
    activeIncidentsBadge.style.color = 'var(--accent-red)';
    activeIncidentsBadge.style.borderColor = 'rgba(255, 56, 56, 0.2)';
  }

  if (incidents.length === 0) {
    incidentBoardContainer.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); padding: 40px 0;">
        No incidents reported. All stadium operations clear.
      </div>
    `;
    return;
  }

  incidents.forEach(inc => {
    const card = document.createElement('div');
    const isActive = selectedIncidentId === inc.id ? 'active' : '';
    const isResolved = inc.status === 'resolved' ? 'resolved' : '';

    card.className = `incident-card ${isActive} ${isResolved}`;
    card.dataset.id = inc.id;

    card.innerHTML = `
      <div class="severity-stripe stripe-${inc.severity}"></div>
      <div class="incident-card-header">
        <span class="incident-loc-badge">${inc.section}</span>
        <span class="incident-severity-text severity-text-${inc.severity}">
          ${inc.status.toUpperCase()} (${inc.severity})
        </span>
      </div>
      <div class="incident-card-title">${inc.title}</div>
      <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 6px;">${inc.description}</div>
      <div class="incident-card-header">
        <span style="font-size: 11px; background: rgba(0, 242, 254, 0.05); color: var(--accent-cyan); padding: 1px 6px; border-radius: 3px;">
          ${inc.category}
        </span>
        <span class="incident-card-time">${inc.timestamp}</span>
      </div>
    `;

    card.addEventListener('click', () => {
      selectedIncidentId = inc.id;
      AppState.notify(); // Triggers re-render to update selected card highlights
    });

    incidentBoardContainer.appendChild(card);
  });
}

// Render dynamic map incident markers
function renderMapIncidentPins(incidents) {
  incidentPinsGroup.innerHTML = '';

  incidents.forEach(inc => {
    // Only display pending/active issues
    if (inc.status === 'resolved') return;

    const coords = sectionCoordinates[inc.section] || { x: 200, y: 200 };

    // Create interactive grouping
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'incident-pin');
    g.setAttribute('transform', `translate(${coords.x}, ${coords.y})`);
    g.style.cursor = 'pointer';

    // Color definitions based on severity
    let strokeColor = 'var(--accent-red)';
    if (inc.severity === 'high') strokeColor = '#e67e22';
    if (inc.severity === 'medium') strokeColor = 'var(--accent-gold)';
    if (inc.severity === 'low') strokeColor = 'var(--accent-blue)';

    g.innerHTML = `
      <circle r="12" fill="none" stroke="${strokeColor}" stroke-width="1.5" class="gate-glow" />
      <circle r="5" fill="${strokeColor}" />
    `;

    // Click map pin to switch to Ops view and highlight the incident
    g.addEventListener('click', () => {
      AppState.setView('ops');
      selectedIncidentId = inc.id;
      AppState.notify();
    });

    incidentPinsGroup.appendChild(g);
  });
}

// Render gamified green points tasks
function renderSustainabilityTasks(actions) {
  sustainabilityTasksContainer.innerHTML = '';

  actions.forEach(action => {
    const item = document.createElement('div');
    item.className = `sustainability-task-item ${action.completed ? 'task-completed' : ''}`;

    if (action.completed) {
      item.innerHTML = `
        <div class="task-info">
          <span class="task-name">${action.label}</span>
          <span class="task-points">+${action.points} pts</span>
        </div>
        <span class="task-completed-label">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
          Claimed
        </span>
      `;
    } else {
      item.innerHTML = `
        <div class="task-info">
          <span class="task-name">${action.label}</span>
          <span class="task-points">+${action.points} pts</span>
        </div>
        <button class="task-action-btn" data-action="${action.id}">Verify QR Action</button>
      `;

      const btn = item.querySelector('.task-action-btn');
      btn.addEventListener('click', () => {
        AppState.completeSustainabilityAction(action.id);
      });
    }

    sustainabilityTasksContainer.appendChild(item);
  });
}

// Render AI Decision Support details
function renderCopilotDetails(incidents) {
  if (!selectedIncidentId) {
    copilotContent.innerHTML = `
      <div class="copilot-placeholder">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 6v6l4 2"/></svg>
        <p>Select an active incident from the list to invoke GenAI Decision Support and recommended dispatch actions.</p>
      </div>
    `;
    return;
  }

  const incident = incidents.find(i => i.id === selectedIncidentId);
  if (!incident) {
    selectedIncidentId = null;
    copilotContent.innerHTML = '';
    return;
  }

  // Generate Copilot recommendations using AI engine simulator
  const plan = AI.generateOperatorCopilotPlan(incident);

  const checklistItems = plan.immediateActions.map((action, idx) => `
    <li class="copilot-checklist-item">
      <input type="checkbox" class="checklist-checkbox" id="check-${incident.id}-${idx}">
      <label for="check-${incident.id}-${idx}">${action}</label>
    </li>
  `).join('');

  copilotContent.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 16px;">
      <div>
        <h4 style="font-size: 15px; font-weight: 700; color: var(--text-main); margin-bottom: 2px;">
          ${incident.title}
        </h4>
        <p style="font-size: 12px; color: var(--text-muted);">${incident.section} • Reported at ${incident.timestamp}</p>
      </div>

      <div class="copilot-metric">
        <div class="copilot-metric-title">GenAI Impact/Severity Assessment</div>
        <p style="font-size: 13px; line-height: 1.4; color: var(--text-main);">${plan.severityAssessment}</p>
      </div>

      <div class="copilot-metric">
        <div class="copilot-metric-title">Recommended Dispatch Target</div>
        <p style="font-size: 14px; font-weight: 700; color: var(--accent-cyan);">${plan.dispatchTeam}</p>
      </div>

      <div class="copilot-section">
        <div class="copilot-metric-title">GenAI Suggested Action Checklist</div>
        <ul class="copilot-checklist">
          ${checklistItems}
        </ul>
      </div>

      <div class="copilot-metric">
        <div class="copilot-metric-title">AI Suggested Broadcast Notification</div>
        <p style="font-size: 12px; font-style: italic; color: var(--text-muted); margin-bottom: 6px;">"${plan.suggestedBroadcast}"</p>
        <button class="task-action-btn" id="copilotUseBroadcastBtn" style="padding: 4px 8px; font-size: 10px;">Send to Broadcast Composer</button>
      </div>

      <div class="copilot-btn-row" style="flex-direction: column; gap: 8px;">
        ${incident.status === 'pending' ? `
          <button class="dispatch-btn" id="copilotDispatchBtn">Dispatch Response Team</button>
        ` : ''}
        ${incident.status === 'dispatched' ? `
          <button class="resolve-btn" id="copilotResolveBtn" disabled style="opacity: 0.5; cursor: not-allowed; width: 100%;">Mark Resolved (LOCKED)</button>
          <div id="resolveLockMessage" style="font-size: 11px; color: var(--accent-red); font-weight: 600; text-align: center; margin-top: 4px;">
            🔒 Resolve locked: Complete all suggested action items (0/${plan.immediateActions.length})
          </div>
        ` : ''}
        ${incident.status === 'resolved' ? `
          <div style="font-size: 13px; font-weight: 700; color: var(--accent-green); text-align: center; width: 100%; border: 1px solid rgba(57, 255, 20, 0.2); padding: 8px; border-radius: 6px; background: rgba(57, 255, 20, 0.05); width: 100%;">
            ✅ SOP Tasks Completed & Incident Logged
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Bind Buttons inside details panel
  const dispatchBtn = document.getElementById('copilotDispatchBtn');
  if (dispatchBtn) {
    dispatchBtn.addEventListener('click', () => {
      AppState.updateIncidentStatus(incident.id, 'dispatched');
      addLogToStream(`DISPATCH: Specialist team assigned to "${incident.title}" at ${incident.section}.`, 'info');
    });
  }

  const resolveBtn = document.getElementById('copilotResolveBtn');
  if (resolveBtn) {
    const checkboxes = document.querySelectorAll('.checklist-checkbox');
    const lockMsg = document.getElementById('resolveLockMessage');

    const updateResolveState = () => {
      const checkedBoxes = Array.from(checkboxes).filter(box => box.checked);
      const allChecked = checkedBoxes.length === checkboxes.length;

      if (allChecked) {
        resolveBtn.disabled = false;
        resolveBtn.style.opacity = '1';
        resolveBtn.style.cursor = 'pointer';
        resolveBtn.innerText = 'Mark Resolved & Cordon Clear';
        if (lockMsg) lockMsg.style.display = 'none';
      } else {
        resolveBtn.disabled = true;
        resolveBtn.style.opacity = '0.5';
        resolveBtn.style.cursor = 'not-allowed';
        resolveBtn.innerText = 'Mark Resolved (LOCKED)';
        if (lockMsg) {
          lockMsg.style.display = 'block';
          lockMsg.innerText = `🔒 Resolve locked: Complete all suggested action items (${checkedBoxes.length}/${checkboxes.length})`;
        }
      }
    };

    // Add listener to checkboxes
    checkboxes.forEach(box => {
      box.addEventListener('change', updateResolveState);
    });

    resolveBtn.addEventListener('click', () => {
      AppState.updateIncidentStatus(incident.id, 'resolved');
      addLogToStream(`RESOLVED: Incident closed & cordon released for "${incident.title}".`, 'success');
    });
  }

  const useBroadcastBtn = document.getElementById('copilotUseBroadcastBtn');
  if (useBroadcastBtn) {
    useBroadcastBtn.addEventListener('click', () => {
      broadcastInput.value = plan.suggestedBroadcast;
      triggerBroadcastTranslation();
    });
  }
}

// ----------------------------------------------------
// Setup Simulator Panel Controls (Operations View)
// ----------------------------------------------------
function setupSimulatorControls() {
  gateSimulatorControls.innerHTML = '';

  Object.keys(AppState.state.gates).forEach(key => {
    const gate = AppState.state.gates[key];

    const card = document.createElement('div');
    card.className = 'sim-card';

    const isChecked = gate.status === 'open' ? 'checked' : '';

    card.innerHTML = `
      <div class="sim-info">
        <span class="sim-name">${gate.name}</span>
        <span class="sim-status" id="simStatusText-${key}">Active & Routing</span>
      </div>
      <div style="display: flex; align-items: center; gap: 12px;">
        <select class="form-select" id="simCongestionSelect-${key}" style="padding: 4px; font-size: 11px;">
          <option value="low" ${gate.congestion === 'low' ? 'selected' : ''}>Low Q</option>
          <option value="medium" ${gate.congestion === 'medium' ? 'selected' : ''}>Med Q</option>
          <option value="high" ${gate.congestion === 'high' ? 'selected' : ''}>High Q</option>
        </select>
        <label class="switch">
          <input type="checkbox" id="simToggle-${key}" ${isChecked}>
          <span class="slider"></span>
        </label>
      </div>
    `;

    gateSimulatorControls.appendChild(card);

    // Event Bindings for toggles
    const toggle = document.getElementById(`simToggle-${key}`);
    const select = document.getElementById(`simCongestionSelect-${key}`);
    const statusText = document.getElementById(`simStatusText-${key}`);

    const updateLabel = () => {
      if (toggle.checked) {
        statusText.innerText = `Routing (${select.value.toUpperCase()})`;
        statusText.style.color = 'var(--text-muted)';
        select.disabled = false;
      } else {
        statusText.innerText = 'CLOSED / OFFLINE';
        statusText.style.color = 'var(--accent-red)';
        select.disabled = true;
      }
    };

    updateLabel();

    toggle.addEventListener('change', () => {
      AppState.updateGate(key, { status: toggle.checked ? 'open' : 'closed' });
      updateLabel();
    });

    select.addEventListener('change', () => {
      AppState.updateGate(key, { congestion: select.value });
      updateLabel();
    });
  });
}

// ----------------------------------------------------
// Event Bindings
// ----------------------------------------------------
function setupEventListeners() {
  // 1. Switch Active Dashboard views
  viewSwitcher.addEventListener('click', (e) => {
    const btn = e.target.closest('.switch-btn');
    if (!btn) return;

    const view = btn.dataset.view;
    AppState.setView(view);
  });

  // 2. Incident Form Submission Handler
  incidentReportForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = reportTitle.value.trim();
    const desc = reportDescription.value.trim();
    const loc = reportLocation.value;
    const cat = reportCategory.value;

    if (!title || !desc) return;

    const newInc = AppState.addIncident(title, desc, loc, cat);

    // Reset Form
    incidentReportForm.reset();

    // Alert user (Simulation feedback)
    alert(`📢 ALERT RECEIVED!\nAn incident report has been generated at ${loc}. Stadium operations are analyzing and routing safety vectors.`);

    // Switch to Ops View to showcase the ticket immediately
    selectedIncidentId = newInc.id;
    AppState.setView('ops');
  });

  // 3. Chat Assistant handlers
  chatSendBtn.addEventListener('click', handleChatSubmit);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleChatSubmit();
  });

  // 4. Broadcaster translation trigger
  broadcastBtn.addEventListener('click', triggerBroadcastTranslation);
  broadcastInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') triggerBroadcastTranslation();
  });

  // Preset tag selectors in Composer
  presetTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const preset = tag.dataset.preset;
      let promptText = '';

      switch (preset) {
        case 'match_delay':
          promptText = "Match delay: kickoff postponed by 15 minutes due to severe weather conditions.";
          break;
        case 'gate_alert':
          promptText = "Gate C closed temporarily due to high crowd flow congestion. Please redirect to Gate D.";
          break;
        case 'transit_update':
          promptText = "Transit notice: Electric shuttle buses to main rail station departing east terminal every 3 minutes.";
          break;
        case 'green_points':
          promptText = "Recycle promo: Double points for recycling aluminum cans in the smart bins at Gate A/C plaza.";
          break;
      }

      broadcastInput.value = promptText;
      triggerBroadcastTranslation();
    });
  });
}

// ----------------------------------------------------
// Chat Integration Pipeline
// ----------------------------------------------------
let chatInterval = null;

async function handleChatSubmit() {
  const query = chatInput.value.trim();
  if (!query) return;

  // Clear input
  chatInput.value = '';

  // Append user message bubble
  appendMessage(query, 'user');

  // Cancel any existing streaming response timers
  if (chatInterval) clearInterval(chatInterval);

  // Append AI Thinking bubble
  const aiBubbleId = appendAIPendingBubble();
  const thoughtsContainer = document.getElementById(`thoughts-${aiBubbleId}`);
  const textContainer = document.getElementById(`text-${aiBubbleId}`);

  // Fetch local mock LLM response
  const aiResult = await AI.processFanQuery(query);

  // Phase 1: Stream the Thought Chain / Tool Execution steps
  let stepIndex = 0;

  function streamThoughts() {
    if (stepIndex < aiResult.thoughts.length) {
      const logLine = document.createElement('div');
      logLine.innerText = `↳ ${aiResult.thoughts[stepIndex]}`;
      thoughtsContainer.appendChild(logLine);
      stepIndex++;
      setTimeout(streamThoughts, 600); // 600ms gap between thought steps
    } else {
      // Done with thoughts, check for tool calls
      if (aiResult.tools.length > 0) {
        aiResult.tools.forEach(tool => {
          const toolLine = document.createElement('div');
          toolLine.style.color = 'var(--accent-gold)';
          toolLine.innerText = `⚙️ [TOOL INVOCATION] ${tool.name} => ${tool.result}`;
          thoughtsContainer.appendChild(toolLine);
        });
      }

      // Phase 2: Stream final response markdown text
      chatInterval = AI.streamText(
        aiResult.response,
        (chunkText) => {
          textContainer.innerHTML = formatMarkdown(chunkText);
          chatMessages.scrollTop = chatMessages.scrollHeight;
        },
        () => {
          // Streaming finished
          chatInterval = null;
        }
      );
    }
  }

  // Start executing the thought logs
  setTimeout(streamThoughts, 300);
}

function appendMessage(text, sender) {
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble bubble-${sender}`;

  if (sender === 'user') {
    bubble.innerText = text;
  } else {
    bubble.innerHTML = formatMarkdown(text);
  }

  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Spawns a bubble holding a thought console and a typing text block
function appendAIPendingBubble() {
  const bubbleId = 'ai-msg-' + Date.now();
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble bubble-ai';
  bubble.id = bubbleId;

  bubble.innerHTML = `
    <div class="ai-thought-log">
      <div class="thought-header">GenAI Reasoner Engine</div>
      <div id="thoughts-${bubbleId}"></div>
    </div>
    <div id="text-${bubbleId}">
      <div class="typing-indicator">
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
        <div class="typing-dot"></div>
      </div>
    </div>
  `;

  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return bubbleId;
}

// Simple translation logic for markdown headers, bold, bullets
function formatMarkdown(text) {
  return text
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/•\s+(.*?)(?:<br>|$)/g, '<li>$1</li>');
}

// ----------------------------------------------------
// Broadcast Composer translation triggering
// ----------------------------------------------------
async function triggerBroadcastTranslation() {
  const text = broadcastInput.value.trim();
  if (!text) return;

  broadcastEnOutput.innerText = 'Translating English...';
  broadcastEsOutput.innerText = 'Traduciendo al Español...';
  broadcastFrOutput.innerText = 'Traduction en Français...';

  // Retrieve mock AI translations
  const translations = await AI.translateBroadcast(text);

  // Set response output
  setTimeout(() => {
    broadcastEnOutput.innerText = translations.en;
    broadcastEsOutput.innerText = translations.es;
    broadcastFrOutput.innerText = translations.fr;
    
    addLogToStream(`BROADCAST: Published announcement: "${text.substring(0, 30)}..."`, 'success');
  }, 400); // 400ms translation latency simulator
}

// ----------------------------------------------------
// Automated IoT Live Activity Simulator
// ----------------------------------------------------
function runBackgroundSimulation() {
  setInterval(() => {
    const rand = Math.random();
    
    // Log standard telemetry
    if (rand < 0.35) {
      const logs = [
        "SYSTEM: Gate RFID sensors telemetry check: 100% operational.",
        "TRANSIT: Central station train shuttle boarding normal flow.",
        "WEATHER: Wind speeds at pitch level 8km/h, temperature stable at 24°C.",
        "SYSTEM: Cloud datalinks synced with FIFA Command HQ.",
        "VOLUNTEERS: Zone 3 guest assistance stewards reporting status green."
      ];
      const selectedLog = logs[Math.floor(Math.random() * logs.length)];
      addLogToStream(selectedLog, 'info');
    } 
    // Randomly fluctuate a gate's congestion level
    else if (rand < 0.65) {
      const gateKeys = ['A', 'B', 'C', 'D'];
      const key = gateKeys[Math.floor(Math.random() * gateKeys.length)];
      const gate = AppState.state.gates[key];
      
      if (gate.status === 'open') {
        const levels = ['low', 'medium', 'high'];
        const curIdx = levels.indexOf(gate.congestion);
        let nextIdx = curIdx + (Math.random() > 0.5 ? 1 : -1);
        if (nextIdx < 0) nextIdx = 0;
        if (nextIdx > 2) nextIdx = 2;
        const nextCong = levels[nextIdx];
        
        if (nextCong !== gate.congestion) {
          AppState.updateGate(key, { congestion: nextCong });
          addLogToStream(`TELEMETRY: Gate ${key} congestion altered to ${nextCong.toUpperCase()}.`, 'warn');
          
          // Try to update simulator inputs dynamically
          const select = document.getElementById(`simCongestionSelect-${key}`);
          if (select) select.value = nextCong;
          const statusText = document.getElementById(`simStatusText-${key}`);
          if (statusText) statusText.innerText = `Routing (${nextCong.toUpperCase()})`;
        }
      }
    } 
    // Simulated minor spectator report
    else if (rand < 0.8) {
      const locations = ["Section 108", "Section 220", "Gate B Entrance", "Gate C Plaza", "Upper Deck Gate C", "Gate D Transit Station"];
      const loc = locations[Math.floor(Math.random() * locations.length)];
      const titles = [
        "Unattended plastic bottle on steps",
        "Lost ticket holder needs directions",
        "Beverage spill near row 8",
        "Scanner 2 connection timeout"
      ];
      const descs = [
        "A plastic cup has been left on the seating stairs, creating a minor tripping hazard.",
        "A spectator is asking for directions to the accessibility shuttle bus.",
        "Spilled soda causing a sticky surface in the seating sector corridor.",
        "Ticketing console 2 shows a brief network timeout check."
      ];
      const cats = ["Janitorial", "Accessibility", "Janitorial", "Technical"];
      
      const idx = Math.floor(Math.random() * titles.length);
      const inc = AppState.addIncident(titles[idx], descs[idx], loc, cats[idx]);
      addLogToStream(`ALERT: Live spectator report registered at ${loc} [${inc.category}]: "${inc.title}"`, 'alert');
    }
  }, 16000); // Trigger every 16 seconds
}
