// eFootball Squad Builder & Tactics Board Logic

// 1. Mock Player Database
const players = [
  // FORWARDS
  { id: 'messi', name: 'L. Messi', position: 'CF', rating: 99, tier: 'epic', atk: 98, mid: 94, def: 38, nation: 'Argentina', club: 'Inter Miami', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'ronaldo', name: 'C. Ronaldo', position: 'CF', rating: 97, tier: 'epic', atk: 97, mid: 80, def: 32, nation: 'Portugal', club: 'Al Nassr', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1518063319789-7217e6706b04?w=150&auto=format&fit=crop&q=60' },
  { id: 'mbappe', name: 'K. Mbappé', position: 'LWF', rating: 96, tier: 'highlight', atk: 96, mid: 82, def: 28, nation: 'France', club: 'Real Madrid', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'haaland', name: 'E. Haaland', position: 'CF', rating: 95, tier: 'highlight', atk: 96, mid: 65, def: 30, nation: 'Norway', club: 'Manchester City', playstyle: 'long-ball', image: 'https://images.unsplash.com/photo-1540747737956-37872404a803?w=150&auto=format&fit=crop&q=60' },
  { id: 'salah', name: 'M. Salah', position: 'RWF', rating: 94, tier: 'highlight', atk: 93, mid: 84, def: 40, nation: 'Egypt', club: 'Liverpool', playstyle: 'out-wide', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'neymar', name: 'Neymar Jr', position: 'LWF', rating: 95, tier: 'epic', atk: 92, mid: 90, def: 30, nation: 'Brazil', club: 'Al Hilal', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'vinicius', name: 'Vinícius Jr.', position: 'LWF', rating: 93, tier: 'highlight', atk: 91, mid: 80, def: 33, nation: 'Brazil', club: 'Real Madrid', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'lewandowski', name: 'R. Lewandowski', position: 'CF', rating: 91, tier: 'standard', atk: 92, mid: 70, def: 35, nation: 'Poland', club: 'Barcelona', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'saka', name: 'B. Saka', position: 'RWF', rating: 90, tier: 'standard', atk: 86, mid: 82, def: 50, nation: 'England', club: 'Arsenal', playstyle: 'out-wide', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'kane', name: 'H. Kane', position: 'CF', rating: 92, tier: 'standard', atk: 93, mid: 84, def: 42, nation: 'England', club: 'Bayern Munich', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },

  // MIDFIELDERS
  { id: 'debruyne', name: 'K. De Bruyne', position: 'AMF', rating: 96, tier: 'highlight', atk: 88, mid: 97, def: 58, nation: 'Belgium', club: 'Manchester City', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'modric', name: 'L. Modrić', position: 'CMF', rating: 95, tier: 'epic', atk: 82, mid: 95, def: 72, nation: 'Croatia', club: 'Real Madrid', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'bellingham', name: 'J. Bellingham', position: 'AMF', rating: 95, tier: 'highlight', atk: 88, mid: 92, def: 78, nation: 'England', club: 'Real Madrid', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'rodri', name: 'Rodri', position: 'DMF', rating: 94, tier: 'highlight', atk: 76, mid: 93, def: 91, nation: 'Spain', club: 'Manchester City', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'pedri', name: 'Pedri', position: 'CMF', rating: 89, tier: 'standard', atk: 78, mid: 90, def: 65, nation: 'Spain', club: 'Barcelona', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'casemiro', name: 'Casemiro', position: 'DMF', rating: 88, tier: 'standard', atk: 68, mid: 78, def: 89, nation: 'Brazil', club: 'Manchester United', playstyle: 'long-ball', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'valverde', name: 'F. Valverde', position: 'CMF', rating: 90, tier: 'standard', atk: 80, mid: 88, def: 82, nation: 'Uruguay', club: 'Real Madrid', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'iniesta', name: 'A. Iniesta', position: 'CMF', rating: 96, tier: 'epic', atk: 85, mid: 97, def: 62, nation: 'Spain', club: 'Barcelona', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },

  // DEFENDERS
  { id: 'vandijk', name: 'V. van Dijk', position: 'CB', rating: 96, tier: 'epic', atk: 62, mid: 75, def: 98, nation: 'Netherlands', club: 'Liverpool', playstyle: 'long-ball', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'dias', name: 'Rúben Dias', position: 'CB', rating: 94, tier: 'highlight', atk: 52, mid: 68, def: 95, nation: 'Portugal', club: 'Manchester City', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'hakimi', name: 'A. Hakimi', position: 'RB', rating: 91, tier: 'highlight', atk: 80, mid: 82, def: 83, nation: 'Morocco', club: 'PSG', playstyle: 'out-wide', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'davies', name: 'A. Davies', position: 'LB', rating: 91, tier: 'highlight', atk: 82, mid: 80, def: 81, nation: 'Canada', club: 'Bayern Munich', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'marquinhos', name: 'Marquinhos', position: 'CB', rating: 89, tier: 'standard', atk: 58, mid: 72, def: 90, nation: 'Brazil', club: 'PSG', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'hernandez', name: 'T. Hernández', position: 'LB', rating: 88, tier: 'standard', atk: 78, mid: 78, def: 82, nation: 'France', club: 'AC Milan', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'maldini', name: 'P. Maldini', position: 'CB', rating: 97, tier: 'epic', atk: 60, mid: 74, def: 98, nation: 'Italy', club: 'AC Milan', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'walker', name: 'K. Walker', position: 'RB', rating: 88, tier: 'standard', atk: 72, mid: 76, def: 86, nation: 'England', club: 'Manchester City', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },

  // GOALKEEPERS
  { id: 'courtois', name: 'T. Courtois', position: 'GK', rating: 94, tier: 'epic', atk: 12, mid: 22, def: 95, nation: 'Belgium', club: 'Real Madrid', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'alisson', name: 'Alisson', position: 'GK', rating: 92, tier: 'highlight', atk: 15, mid: 25, def: 93, nation: 'Brazil', club: 'Liverpool', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'terstegen', name: 'Ter Stegen', position: 'GK', rating: 89, tier: 'standard', atk: 18, mid: 30, def: 89, nation: 'Germany', club: 'Barcelona', playstyle: 'possession', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' },
  { id: 'kahn', name: 'O. Kahn', position: 'GK', rating: 95, tier: 'epic', atk: 10, mid: 18, def: 96, nation: 'Germany', club: 'Bayern Munich', playstyle: 'quick-counter', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=150&auto=format&fit=crop&q=60' }
];

// 2. Formation Pitch Coordinates (Top%, Left%)
const formations = {
  '4-3-3': {
    nodes: [
      { id: 'GK', role: 'GK', top: 90, left: 50 },
      { id: 'CB1', role: 'CB', top: 74, left: 35 },
      { id: 'CB2', role: 'CB', top: 74, left: 65 },
      { id: 'LB', role: 'LB', top: 68, left: 15 },
      { id: 'RB', role: 'RB', top: 68, left: 85 },
      { id: 'DMF', role: 'DMF', top: 52, left: 50 },
      { id: 'CMF1', role: 'CMF', top: 40, left: 28 },
      { id: 'CMF2', role: 'CMF', top: 40, left: 72 },
      { id: 'LWF', role: 'LWF', top: 22, left: 18 },
      { id: 'RWF', role: 'RWF', top: 22, left: 82 },
      { id: 'CF', role: 'CF', top: 16, left: 50 }
    ]
  },
  '4-4-2': {
    nodes: [
      { id: 'GK', role: 'GK', top: 90, left: 50 },
      { id: 'CB1', role: 'CB', top: 74, left: 35 },
      { id: 'CB2', role: 'CB', top: 74, left: 65 },
      { id: 'LB', role: 'LB', top: 68, left: 15 },
      { id: 'RB', role: 'RB', top: 68, left: 85 },
      { id: 'CMF1', role: 'CMF', top: 52, left: 35 },
      { id: 'CMF2', role: 'CMF', top: 52, left: 65 },
      { id: 'LMF', role: 'LMF', top: 40, left: 18 },
      { id: 'RMF', role: 'RMF', top: 40, left: 82 },
      { id: 'CF1', role: 'CF', top: 18, left: 35 },
      { id: 'CF2', role: 'CF', top: 18, left: 65 }
    ]
  },
  '3-5-2': {
    nodes: [
      { id: 'GK', role: 'GK', top: 90, left: 50 },
      { id: 'CB1', role: 'CB', top: 76, left: 25 },
      { id: 'CB2', role: 'CB', top: 78, left: 50 },
      { id: 'CB3', role: 'CB', top: 76, left: 75 },
      { id: 'DMF1', role: 'DMF', top: 55, left: 35 },
      { id: 'DMF2', role: 'DMF', top: 55, left: 65 },
      { id: 'AMF', role: 'AMF', top: 40, left: 50 },
      { id: 'LMF', role: 'LMF', top: 44, left: 15 },
      { id: 'RMF', role: 'RMF', top: 44, left: 85 },
      { id: 'CF1', role: 'CF', top: 18, left: 35 },
      { id: 'CF2', role: 'CF', top: 18, left: 65 }
    ]
  },
  '4-2-3-1': {
    nodes: [
      { id: 'GK', role: 'GK', top: 90, left: 50 },
      { id: 'CB1', role: 'CB', top: 74, left: 35 },
      { id: 'CB2', role: 'CB', top: 74, left: 65 },
      { id: 'LB', role: 'LB', top: 68, left: 15 },
      { id: 'RB', role: 'RB', top: 68, left: 85 },
      { id: 'DMF1', role: 'DMF', top: 55, left: 35 },
      { id: 'DMF2', role: 'DMF', top: 55, left: 65 },
      { id: 'AMF', role: 'AMF', top: 36, left: 50 },
      { id: 'LMF', role: 'LMF', top: 32, left: 18 },
      { id: 'RMF', role: 'RMF', top: 32, left: 82 },
      { id: 'CF', role: 'CF', top: 16, left: 50 }
    ]
  }
};

// 3. Application State
let currentFormation = '4-3-3';
let currentTactics = 'possession';
let selectedPitchNodeId = null;
const activeSquad = {}; // Maps node.id to player object

// DOM Elements
const pitchPositionsEl = document.getElementById('pitch-positions');
const playerDbListEl = document.getElementById('player-db-list');
const formationSelect = document.getElementById('formation-select');
const playstyleSelect = document.getElementById('playstyle-select');
const searchInput = document.getElementById('player-search');
const filterPosSelect = document.getElementById('filter-position');
const filterTierSelect = document.getElementById('filter-tier');
const clearSquadBtn = document.getElementById('clear-squad-btn');
const simulateMatchBtn = document.getElementById('simulate-match-btn');
const simulatorConsole = document.getElementById('simulator-console');

// Modal Elements
const nodeModal = document.getElementById('node-modal');
const nodeModalTitle = document.getElementById('node-modal-title');
const nodeModalList = document.getElementById('node-modal-list');
const nodeModalClose = document.getElementById('node-modal-close');

const matchSummaryModal = document.getElementById('match-summary-modal');
const summaryTitle = document.getElementById('summary-title');
const summaryBody = document.getElementById('summary-body');
const summaryCloseBtn = document.getElementById('summary-close-btn');

// Stats Elements
const teamOvrEl = document.getElementById('team-ovr');
const teamChemEl = document.getElementById('team-chem');
const teamStrengthRing = document.getElementById('team-strength-ring');
const strengthRatingEl = document.getElementById('strength-rating');
const attackValEl = document.getElementById('attack-val');
const midfieldValEl = document.getElementById('midfield-val');
const defenseValEl = document.getElementById('defense-val');
const attackBar = document.getElementById('attack-bar');
const midfieldBar = document.getElementById('midfield-bar');
const defenseBar = document.getElementById('defense-bar');

// Toast notification helper
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✓' : '✕'}</span> ${message}`;
  container.appendChild(toast);
  
  // Trigger transition
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after 3.5s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// 4. Initial Load
window.addEventListener('DOMContentLoaded', () => {
  renderPitchNodes();
  renderPlayerDatabase();
  updateSquadRatings();
  
  // Event Listeners
  formationSelect.addEventListener('change', (e) => {
    currentFormation = e.target.value;
    // Adapt current squad to new slots
    adaptSquadToNewFormation();
    renderPitchNodes();
    updateSquadRatings();
    showToast(`Formation changed to ${currentFormation}`, 'success');
  });

  playstyleSelect.addEventListener('change', (e) => {
    currentTactics = e.target.value;
    updateSquadRatings();
    showToast(`Team tactics adjusted to ${e.target.selectedOptions[0].text}`, 'success');
  });

  clearSquadBtn.addEventListener('click', () => {
    // Clear squad object
    for (const key in activeSquad) {
      delete activeSquad[key];
    }
    renderPitchNodes();
    updateSquadRatings();
    showToast('Squad cleared successfully', 'success');
  });

  // Database Filter events
  searchInput.addEventListener('input', renderPlayerDatabase);
  filterPosSelect.addEventListener('change', renderPlayerDatabase);
  filterTierSelect.addEventListener('change', renderPlayerDatabase);

  // Close Modals
  nodeModalClose.addEventListener('click', () => nodeModal.classList.remove('active'));
  summaryCloseBtn.addEventListener('click', () => matchSummaryModal.classList.remove('active'));
  
  simulateMatchBtn.addEventListener('click', startMatchSimulation);
});

// 5. Squad Mapping/Adaptation when Changing Formations
function adaptSquadToNewFormation() {
  const newNodes = formations[currentFormation].nodes;
  const oldPlayers = Object.values(activeSquad);
  
  // Clear squad mapping
  for (const key in activeSquad) {
    delete activeSquad[key];
  }
  
  // Map old players to new slots based on position role compatibility
  oldPlayers.forEach(player => {
    // Find an empty slot in the new formation that matches the player's role
    const emptySlot = newNodes.find(node => node.role === player.position && !activeSquad[node.id]);
    if (emptySlot) {
      activeSquad[emptySlot.id] = player;
    } else {
      // Find any empty slot
      const generalSlot = newNodes.find(node => !activeSquad[node.id]);
      if (generalSlot) {
        activeSquad[generalSlot.id] = player;
      }
    }
  });
}

// 6. Rendering Pitch Node Slots
function renderPitchNodes() {
  pitchPositionsEl.innerHTML = '';
  const config = formations[currentFormation];
  
  config.nodes.forEach(node => {
    const nodeDiv = document.createElement('div');
    nodeDiv.className = 'position-node';
    nodeDiv.style.top = `${node.top}%`;
    nodeDiv.style.left = `${node.left}%`;
    nodeDiv.dataset.nodeId = node.id;
    nodeDiv.dataset.role = node.role;
    
    const assignedPlayer = activeSquad[node.id];
    
    if (assignedPlayer) {
      // Render player details card on pitch
      nodeDiv.innerHTML = `
        <div class="pitch-player-card tier-${assignedPlayer.tier}">
          <div class="player-ovr">${assignedPlayer.rating}</div>
          <div class="player-name">${assignedPlayer.name}</div>
        </div>
        <div class="node-role">${node.role}</div>
      `;
    } else {
      // Render empty dashed slot
      nodeDiv.innerHTML = `
        <div class="node-slot">+</div>
        <div class="node-role">${node.role}</div>
      `;
    }
    
    nodeDiv.addEventListener('click', () => openPlayerSelectionModal(node.id, node.role));
    pitchPositionsEl.appendChild(nodeDiv);
  });
}

// 7. Modals: Player Selection Modal
function openPlayerSelectionModal(nodeId, positionRole) {
  selectedPitchNodeId = nodeId;
  nodeModalTitle.textContent = `Select Player for ${positionRole}`;
  nodeModalList.innerHTML = '';
  
  // Filter database players. Sort compatibility: matching position first
  const sortedPlayers = [...players].sort((a, b) => {
    const aMatch = a.position === positionRole;
    const bMatch = b.position === positionRole;
    if (aMatch && !bMatch) return -1;
    if (!aMatch && bMatch) return 1;
    return b.rating - a.rating; // otherwise sort by rating
  });
  
  sortedPlayers.forEach(player => {
    // Check if player is already assigned somewhere on pitch
    const isAssigned = Object.values(activeSquad).some(p => p.id === player.id);
    
    const itemDiv = document.createElement('div');
    itemDiv.className = 'node-modal-item';
    if (isAssigned) {
      itemDiv.style.opacity = '0.5';
    }
    
    itemDiv.innerHTML = `
      <div class="node-modal-player-details">
        <span class="node-modal-rating">${player.rating}</span>
        <div>
          <div class="node-modal-name">${player.name}</div>
          <div style="font-size: 0.7rem; color: var(--color-text-muted);">${player.club} • ${player.nation}</div>
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <span class="node-modal-pos">${player.position}</span>
        ${isAssigned ? '<span style="font-size: 0.65rem; color: #ff0844; font-weight: bold;">ON FIELD</span>' : ''}
      </div>
    `;
    
    itemDiv.addEventListener('click', () => {
      if (isAssigned) {
        showToast(`${player.name} is already on the pitch!`, 'error');
        return;
      }
      // Assign player to active position
      activeSquad[nodeId] = player;
      nodeModal.classList.remove('active');
      renderPitchNodes();
      updateSquadRatings();
      showToast(`${player.name} added as ${positionRole}`, 'success');
    });
    
    nodeModalList.appendChild(itemDiv);
  });
  
  nodeModal.classList.add('active');
}

// 8. Player Database Sidebar Rendering
function renderPlayerDatabase() {
  playerDbListEl.innerHTML = '';
  
  const searchVal = searchInput.value.toLowerCase().trim();
  const posFilter = filterPosSelect.value;
  const tierFilter = filterTierSelect.value;
  
  // Filter matches
  const filtered = players.filter(player => {
    // 1. Search Query
    const matchesSearch = player.name.toLowerCase().includes(searchVal) || 
                          player.position.toLowerCase().includes(searchVal) ||
                          player.rating.toString().includes(searchVal);
                          
    // 2. Position filter mapping
    let matchesPos = true;
    if (posFilter === 'forward') {
      matchesPos = ['CF', 'LWF', 'RWF'].includes(player.position);
    } else if (posFilter === 'midfielder') {
      matchesPos = ['AMF', 'CMF', 'DMF', 'LMF', 'RMF'].includes(player.position);
    } else if (posFilter === 'defender') {
      matchesPos = ['CB', 'LB', 'RB'].includes(player.position);
    } else if (posFilter === 'goalkeeper') {
      matchesPos = player.position === 'GK';
    }
    
    // 3. Tier Filter
    const matchesTier = tierFilter === 'all' || player.tier === tierFilter;
    
    return matchesSearch && matchesPos && matchesTier;
  });
  
  if (filtered.length === 0) {
    playerDbListEl.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 20px; color: var(--color-text-muted);">No players found</div>';
    return;
  }
  
  filtered.forEach(player => {
    const isAssigned = Object.values(activeSquad).some(p => p.id === player.id);
    const card = document.createElement('div');
    card.className = `player-card tier-${player.tier}`;
    if (isAssigned) {
      card.style.border = '2px solid var(--color-neon-green)';
    }
    
    card.innerHTML = `
      <div class="player-card-glow-reflection"></div>
      <span class="card-badge">${player.tier.toUpperCase()}</span>
      <div class="player-info-container">
        <div class="card-top-row">
          <span class="card-rating">${player.rating}</span>
          <span class="card-position">${player.position}</span>
        </div>
        <div class="card-name">${player.name}</div>
        <div class="card-details">
          <span>${player.nation}</span>
        </div>
      </div>
    `;
    
    card.addEventListener('click', () => {
      // Find matching node for player position on pitch or general slot
      const config = formations[currentFormation];
      
      if (isAssigned) {
        // Remove player from pitch
        const nodeId = Object.keys(activeSquad).find(key => activeSquad[key].id === player.id);
        delete activeSquad[nodeId];
        renderPitchNodes();
        updateSquadRatings();
        showToast(`${player.name} removed from pitch`, 'success');
        renderPlayerDatabase(); // update database card highlights
        return;
      }
      
      // Attempt to place on pitch automatically
      // Find empty slot matching position exactly
      let targetNode = config.nodes.find(node => node.role === player.position && !activeSquad[node.id]);
      
      // Fallback: search for compatible slots: CF/LWF/RWF can exchange, AMF/CMF/DMF can exchange, CB/LB/RB can exchange
      if (!targetNode) {
        if (['CF', 'LWF', 'RWF'].includes(player.position)) {
          targetNode = config.nodes.find(node => ['CF', 'LWF', 'RWF', 'LMF', 'RMF'].includes(node.role) && !activeSquad[node.id]);
        } else if (['AMF', 'CMF', 'DMF'].includes(player.position)) {
          targetNode = config.nodes.find(node => ['AMF', 'CMF', 'DMF'].includes(node.role) && !activeSquad[node.id]);
        } else if (['CB', 'LB', 'RB'].includes(player.position)) {
          targetNode = config.nodes.find(node => ['CB', 'LB', 'RB'].includes(node.role) && !activeSquad[node.id]);
        }
      }
      
      // Last resort fallback: any empty node
      if (!targetNode) {
        targetNode = config.nodes.find(node => !activeSquad[node.id]);
      }
      
      if (targetNode) {
        activeSquad[targetNode.id] = player;
        renderPitchNodes();
        updateSquadRatings();
        showToast(`${player.name} placed at ${targetNode.role}`, 'success');
        renderPlayerDatabase();
      } else {
        showToast('No free slots on the pitch! Remove a player first.', 'error');
      }
    });
    
    playerDbListEl.appendChild(card);
  });
}

// 9. Ratings, Stats & Chemistry Engine
function updateSquadRatings() {
  const activePlayers = Object.values(activeSquad);
  const totalCount = activePlayers.length;
  
  if (totalCount === 0) {
    teamOvrEl.textContent = '60';
    teamChemEl.textContent = '30';
    strengthRatingEl.textContent = '0';
    updateStrengthRing(0);
    
    attackValEl.textContent = '0';
    midfieldValEl.textContent = '0';
    defenseValEl.textContent = '0';
    attackBar.style.width = '0%';
    midfieldBar.style.width = '0%';
    defenseBar.style.width = '0%';
    
    simulateMatchBtn.disabled = true;
    return;
  }
  
  // 1. Team OVR Average
  const sumOvr = activePlayers.reduce((acc, p) => acc + p.rating, 0);
  const teamOvr = Math.round(sumOvr / 11); // Standardized to 11 players
  teamOvrEl.textContent = teamOvr;
  
  // 2. Chemistry Logic (100 Max)
  // Base factors: count of players (out of 11), preferred tactics alignment, positional fits, nation/club linkups
  let chemistry = 0;
  
  // Player count share (up to 40)
  chemistry += Math.min(40, Math.round((totalCount / 11) * 40));
  
  // Tactical playstyle matching (up to 30)
  let matchingPlaystyleCount = 0;
  activePlayers.forEach(player => {
    if (player.playstyle === currentTactics) {
      matchingPlaystyleCount++;
    }
  });
  if (totalCount > 0) {
    chemistry += Math.round((matchingPlaystyleCount / totalCount) * 30);
  }
  
  // Positional and nation/club connections (up to 30)
  let connectionPoints = 0;
  const nationsMap = {};
  const clubsMap = {};
  
  activePlayers.forEach(player => {
    nationsMap[player.nation] = (nationsMap[player.nation] || 0) + 1;
    clubsMap[player.club] = (clubsMap[player.club] || 0) + 1;
  });
  
  // Points for same nation (max 15 points)
  Object.values(nationsMap).forEach(count => {
    if (count >= 3) connectionPoints += 8;
    else if (count >= 2) connectionPoints += 4;
  });
  // Points for same club (max 15 points)
  Object.values(clubsMap).forEach(count => {
    if (count >= 3) connectionPoints += 8;
    else if (count >= 2) connectionPoints += 4;
  });
  
  chemistry += Math.min(30, connectionPoints);
  teamChemEl.textContent = chemistry;
  
  // Adjust styles based on rating quality
  if (teamOvr >= 85) teamOvrEl.className = "stat-value high";
  else teamOvrEl.className = "stat-value";
  
  if (chemistry >= 80) teamChemEl.className = "stat-value high";
  else teamChemEl.className = "stat-value";

  // 3. Sub-ratings: Attack, Midfield, Defense
  let sumAtk = 0;
  let sumMid = 0;
  let sumDef = 0;
  
  activePlayers.forEach(p => {
    sumAtk += p.atk;
    sumMid += p.mid;
    sumDef += p.def;
  });
  
  // Normalize stats to values out of 100
  const avgAtk = Math.round(sumAtk / Math.max(1, totalCount));
  const avgMid = Math.round(sumMid / Math.max(1, totalCount));
  const avgDef = Math.round(sumDef / Math.max(1, totalCount));
  
  attackValEl.textContent = avgAtk;
  midfieldValEl.textContent = avgMid;
  defenseValEl.textContent = avgDef;
  
  attackBar.style.width = `${avgAtk}%`;
  midfieldBar.style.width = `${avgMid}%`;
  defenseBar.style.width = `${avgDef}%`;
  
  // 4. Overall Strength Gauge
  // Weighted strength average based on tactical style
  let strengthRating = 0;
  if (currentTactics === 'possession') {
    strengthRating = Math.round((avgAtk * 0.3) + (avgMid * 0.5) + (avgDef * 0.2));
  } else if (currentTactics === 'quick-counter') {
    strengthRating = Math.round((avgAtk * 0.45) + (avgMid * 0.25) + (avgDef * 0.3));
  } else if (currentTactics === 'long-ball') {
    strengthRating = Math.round((avgAtk * 0.4) + (avgMid * 0.2) + (avgDef * 0.4));
  } else { // Out Wide
    strengthRating = Math.round((avgAtk * 0.4) + (avgMid * 0.4) + (avgDef * 0.2));
  }
  
  // Apply rating chemistry bonus (up to +5 overall strength)
  const chemBonus = Math.round((chemistry / 100) * 5);
  strengthRating = Math.min(99, strengthRating + chemBonus);
  
  strengthRatingEl.textContent = strengthRating;
  updateStrengthRing(strengthRating);
  
  // 5. Match Simulator availability
  if (totalCount === 11) {
    simulateMatchBtn.disabled = false;
    simulateMatchBtn.textContent = 'Challenge Rival Team';
    simulateMatchBtn.classList.remove('btn-secondary');
  } else {
    simulateMatchBtn.disabled = true;
    simulateMatchBtn.textContent = `Need ${11 - totalCount} more players`;
    simulateMatchBtn.classList.add('btn-secondary');
  }
}

// Circular Gauge Ring Update Animation
function updateStrengthRing(rating) {
  // circumference of circle r=50 is 2 * pi * 50 = 314
  const strokeOffset = 314 - (rating / 100) * 314;
  teamStrengthRing.style.strokeDashoffset = strokeOffset;
}

// 10. Match Simulator Engine
function startMatchSimulation() {
  simulateMatchBtn.disabled = true;
  clearSquadBtn.disabled = true;
  formationSelect.disabled = true;
  playstyleSelect.disabled = true;
  
  // Get active stats
  const userOvr = parseInt(teamOvrEl.textContent);
  const userChem = parseInt(teamChemEl.textContent);
  const userAtk = parseInt(attackValEl.textContent);
  const userMid = parseInt(midfieldValEl.textContent);
  const userDef = parseInt(defenseValEl.textContent);
  
  // Rivals Database
  const rivals = [
    { name: 'Madrid Chamartin B (Real Madrid)', ovr: 93, atk: 94, mid: 92, def: 90 },
    { name: 'Manchester Blue (Man City)', ovr: 94, atk: 95, mid: 95, def: 91 },
    { name: 'Lombardia NA (Inter Milan)', ovr: 89, atk: 88, mid: 90, def: 88 },
    { name: 'FC Barcelona', ovr: 91, atk: 90, mid: 92, def: 89 },
    { name: 'München Rot (Bayern Munich)', ovr: 92, atk: 93, mid: 91, def: 90 }
  ];
  
  // Pick random rival
  const rival = rivals[Math.floor(Math.random() * rivals.length)];
  
  // Prepare Simulator Console
  simulatorConsole.innerHTML = '';
  addConsoleLine('⚽ RIVAL FOUND! ⚽', 'whistle');
  addConsoleLine(`Opponent: ${rival.name}`, 'info');
  addConsoleLine(`Rival OVR: ${rival.ovr} | Rival Attack: ${rival.atk} | Rival Defense: ${rival.def}`, 'info');
  addConsoleLine('Kick-off in 3 seconds...', 'info');
  
  setTimeout(() => runSimulationLoop(rival, { ovr: userOvr, chem: userChem, atk: userAtk, mid: userMid, def: userDef }), 2000);
}

function addConsoleLine(text, type = 'info') {
  const line = document.createElement('div');
  line.className = `console-line ${type}`;
  line.textContent = text;
  simulatorConsole.appendChild(line);
  simulatorConsole.scrollTop = simulatorConsole.scrollHeight;
}

function runSimulationLoop(rival, userStats) {
  let minute = 0;
  let userScore = 0;
  let rivalScore = 0;
  
  let userShots = 0;
  let rivalShots = 0;
  let userFouls = 0;
  let rivalFouls = 0;
  
  // List of squad players for events
  const squadList = Object.values(activeSquad);
  
  addConsoleLine('🏁 whistle! Kick-off! The match has started.', 'whistle');
  
  const interval = setInterval(() => {
    // Increment match minute
    minute += Math.floor(Math.random() * 10) + 5;
    if (minute > 90) minute = 90;
    
    // Core attack probability: base probability influenced by user midfield vs rival midfield
    const userMidfieldAdvantage = userStats.mid - rival.mid;
    
    // Check match events
    const eventRoll = Math.random() * 100;
    
    if (eventRoll < 28) {
      // User attacking event!
      userShots++;
      const userScoringChance = (userStats.atk / (userStats.atk + rival.def)) * 100 + (userStats.chem / 20);
      const randomScoringRoll = Math.random() * 100;
      
      const scoringPlayer = squadList[Math.floor(Math.random() * squadList.length)];
      
      if (randomScoringRoll < userScoringChance * 0.4) {
        userScore++;
        addConsoleLine(`[${minute}'] ⚽ GOAL!!! Beautiful strike by ${scoringPlayer.name}! Assists from midfield. (${userScore} - ${rivalScore})`, 'goal');
      } else {
        addConsoleLine(`[${minute}'] Chance! ${scoringPlayer.name} takes a shot, but it goes slightly wide!`, 'info');
      }
    } else if (eventRoll < 56) {
      // Rival attacking event!
      rivalShots++;
      const rivalScoringChance = (rival.atk / (rival.atk + userStats.def)) * 100;
      const randomScoringRoll = Math.random() * 100;
      
      if (randomScoringRoll < rivalScoringChance * 0.4) {
        rivalScore++;
        addConsoleLine(`[${minute}'] ⚽ GOAL! Rival team constructs a fast break and scores! (${userScore} - ${rivalScore})`, 'card-red');
      } else {
        // GK Save
        const gk = squadList.find(p => p.position === 'GK') || { name: 'Goalkeeper' };
        addConsoleLine(`[${minute}'] Save! Excellent reflex save by ${gk.name} to deny the rival attack!`, 'info');
      }
    } else if (eventRoll < 70) {
      // Foul/Card Event
      const playerFouled = squadList[Math.floor(Math.random() * squadList.length)];
      const cardRoll = Math.random();
      
      if (cardRoll < 0.2) {
        userFouls++;
        addConsoleLine(`[${minute}'] 🟨 Yellow Card! Hard tackle by ${playerFouled.name} in the midfield.`, 'card-yellow');
      } else if (cardRoll < 0.25) {
        userFouls++;
        addConsoleLine(`[${minute}'] 🟥 Red Card! Dangerous challenge by ${playerFouled.name}! The referee sends him off!`, 'card-red');
      } else {
        addConsoleLine(`[${minute}'] Free kick awarded in midfield. Play restarts quickly.`, 'info');
      }
    }
    
    // Check end of match
    if (minute >= 90) {
      clearInterval(interval);
      addConsoleLine(`[90'] 🏁 whistle! Full Time! What a game! Final Score: ${userScore} - ${rivalScore}`, 'whistle');
      
      // Unlock UI
      simulateMatchBtn.disabled = false;
      clearSquadBtn.disabled = false;
      formationSelect.disabled = false;
      playstyleSelect.disabled = false;
      
      // Calculate final summary statistics
      const possession = Math.round(50 + (userMidfieldAdvantage / 4) + (Math.random() * 8 - 4));
      const finalPossession = Math.max(30, Math.min(70, possession));
      
      const matchOutcome = userScore > rivalScore ? 'VICTORY!' : (userScore === rivalScore ? 'DRAW' : 'DEFEAT');
      
      // Choose MVP
      const mvp = squadList[Math.floor(Math.random() * squadList.length)].name;
      
      // Present Modal Summary
      setTimeout(() => {
        summaryTitle.textContent = `${matchOutcome} (${userScore} - ${rivalScore})`;
        summaryBody.innerHTML = `
          <div style="margin-bottom: 16px; font-weight: bold; color: var(--color-cyan);">Vs ${rival.name}</div>
          <table style="width: 100%; text-align: left; border-collapse: collapse; font-size: 0.9rem;">
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);"><td style="padding: 6px;">Possession</td><td style="text-align: right; font-weight: bold;">${finalPossession}% - ${100 - finalPossession}%</td></tr>
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);"><td style="padding: 6px;">Total Shots</td><td style="text-align: right; font-weight: bold;">${userShots} - ${rivalShots}</td></tr>
            <tr style="border-bottom: 1px solid rgba(255,255,255,0.06);"><td style="padding: 6px;">Fouls Committed</td><td style="text-align: right; font-weight: bold;">${userFouls} - ${rivalFouls}</td></tr>
            <tr><td style="padding: 6px; color: var(--color-neon-green);">Match MVP</td><td style="text-align: right; font-weight: bold; color: var(--color-neon-green);">${mvp} ⭐</td></tr>
          </table>
        `;
        matchSummaryModal.classList.add('active');
        showToast(`Match complete! Result: ${matchOutcome}`, 'success');
      }, 1500);
    }
  }, 1000);
}
