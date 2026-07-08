// State Management for StadiumIQ 2026
class AppStateManager {
  constructor() {
    this.state = {
      activeView: 'fan', // 'fan' or 'ops'
      gates: {
        A: { status: 'open', congestion: 'low', name: 'Gate A (North Transit)' },
        B: { status: 'open', congestion: 'high', name: 'Gate B (East Hub)' },
        C: { status: 'open', congestion: 'medium', name: 'Gate C (South Plaza)' },
        D: { status: 'open', congestion: 'low', name: 'Gate D (West Parking)' }
      },
      incidents: [
        {
          id: 1,
          section: 'Section 108',
          title: 'Slippery floor near concessions',
          description: 'Large soda spill causing a slip hazard next to the popcorn stand.',
          status: 'pending',
          severity: 'medium',
          category: 'Janitorial',
          timestamp: '13:02'
        },
        {
          id: 2,
          section: 'Gate B Entrance',
          title: 'Wheelchair assistance requested',
          description: 'An elderly fan needs physical assistance getting from shuttle bus to seat.',
          status: 'pending',
          severity: 'low',
          category: 'Accessibility',
          timestamp: '13:05'
        },
        {
          id: 3,
          section: 'Upper Deck Gate C',
          title: 'Crowd congestion bottleneck',
          description: 'High concentration of fans at the security scanners slowing entry.',
          status: 'pending',
          severity: 'high',
          category: 'Crowd Control',
          timestamp: '13:08'
        }
      ],
      sustainabilityPoints: 120,
      sustainabilityActions: [
        { id: 'transit', label: 'Used Electric Shuttle Bus', points: 30, completed: true },
        { id: 'bottle', label: 'Recycled Aluminum Water Bottle', points: 20, completed: false },
        { id: 'compost', label: 'Composted Food Packaging', points: 20, completed: false }
      ]
    };
    this.listeners = [];
  }

  // Subscribe UI render functions to state updates
  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify all listeners of state change
  notify() {
    this.listeners.forEach(listener => listener(this.state));
  }

  // Switch between Fan and Ops perspectives
  setView(view) {
    this.state.activeView = view;
    this.notify();
  }

  // Update gate status or congestion
  updateGate(gateId, updates) {
    if (this.state.gates[gateId]) {
      this.state.gates[gateId] = { ...this.state.gates[gateId], ...updates };
      this.notify();
    }
  }

  // Add a new incident reported by a Fan or Volunteer
  addIncident(title, description, section, category = 'General') {
    const time = new Date();
    const timestamp = `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`;
    
    // Simple rule-based severity estimation
    let severity = 'low';
    const text = (title + ' ' + description).toLowerCase();
    if (text.includes('fall') || text.includes('hurt') || text.includes('medical') || text.includes('fire') || text.includes('fight')) {
      severity = 'critical';
    } else if (text.includes('stolen') || text.includes('broken') || text.includes('crowd') || text.includes('blocked') || text.includes('closed')) {
      severity = 'high';
    } else if (text.includes('spill') || text.includes('clean') || text.includes('trash') || text.includes('slippery')) {
      severity = 'medium';
    }

    const newIncident = {
      id: this.state.incidents.length + 1,
      section,
      title,
      description,
      status: 'pending',
      severity,
      category,
      timestamp
    };
    
    this.state.incidents.unshift(newIncident); // Put newest first
    this.notify();
    return newIncident;
  }

  // Update incident status (e.g. resolve, dispatch)
  updateIncidentStatus(id, status) {
    this.state.incidents = this.state.incidents.map(inc => {
      if (inc.id === id) {
        return { ...inc, status };
      }
      return inc;
    });
    this.notify();
  }

  // Complete a sustainability action
  completeSustainabilityAction(actionId) {
    this.state.sustainabilityActions = this.state.sustainabilityActions.map(action => {
      if (action.id === actionId && !action.completed) {
        this.state.sustainabilityPoints += action.points;
        return { ...action, completed: true };
      }
      return action;
    });
    this.notify();
  }
}

// Global state instance
const AppState = new AppStateManager();
window.AppState = AppState; // Attach to window for global access across scripts
export default AppState;
