// Default sounds that come with the extension
const DEFAULT_SOUNDS = [
  { id: 'applause', emoji: '👏', name: 'Applause', file: 'sounds/crowd_applause.mp3', color: '#f97316' },
  { id: 'cheer', emoji: '🎉', name: 'Cheer', file: 'sounds/crowd_cheer.mp3', color: '#22c55e' },
  { id: 'airhorn', emoji: '📢', name: 'Air Horn', file: 'sounds/air_horn.mp3', color: '#ef4444' },
  { id: 'drumroll', emoji: '🥁', name: 'Drumroll', file: 'sounds/drumroll.mp3', color: '#8b5cf6' }
];

let sounds = [];
let currentAudio = null;
let volume = 0.8;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await loadSounds();
  renderSoundButtons();
  setupEventListeners();
});

async function loadSounds() {
  try {
    const result = await chrome.storage.local.get(['customSounds', 'volume']);
    
    // Load custom sounds or use defaults
    if (result.customSounds && result.customSounds.length > 0) {
      sounds = result.customSounds;
    } else {
      sounds = DEFAULT_SOUNDS;
      // Save defaults to storage
      await chrome.storage.local.set({ customSounds: DEFAULT_SOUNDS });
    }
    
    // Load volume
    if (result.volume !== undefined) {
      volume = result.volume;
      document.getElementById('volume').value = volume * 100;
    }
  } catch (error) {
    console.error('Error loading sounds:', error);
    sounds = DEFAULT_SOUNDS;
  }
}

function renderSoundButtons() {
  const grid = document.getElementById('sound-grid');
  grid.innerHTML = '';
  
  if (sounds.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <p>No sounds added yet!</p>
        <button onclick="openSettings()">Add Sounds</button>
      </div>
    `;
    return;
  }
  
  sounds.forEach(sound => {
    const btn = document.createElement('button');
    btn.className = 'sound-btn';
    btn.style.background = `linear-gradient(135deg, ${sound.color} 0%, ${adjustColor(sound.color, -30)} 100%)`;
    btn.innerHTML = `
      <span class="emoji">${sound.emoji}</span>
      <span class="label">${sound.name}</span>
    `;
    btn.addEventListener('click', () => playSound(sound, btn));
    grid.appendChild(btn);
  });
}

function adjustColor(color, amount) {
  const hex = color.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(hex.substr(0, 2), 16) + amount));
  const g = Math.max(0, Math.min(255, parseInt(hex.substr(2, 2), 16) + amount));
  const b = Math.max(0, Math.min(255, parseInt(hex.substr(4, 2), 16) + amount));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function playSound(sound, button) {
  // Stop current audio if playing
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    document.querySelectorAll('.sound-btn').forEach(btn => btn.classList.remove('playing'));
  }
  
  // Determine audio source
  let audioSrc;
  if (sound.file.startsWith('data:') || sound.file.startsWith('blob:')) {
    audioSrc = sound.file;
  } else {
    audioSrc = chrome.runtime.getURL(sound.file);
  }
  
  currentAudio = new Audio(audioSrc);
  currentAudio.volume = volume;
  
  // Show playing indicator
  const indicator = document.getElementById('playing-indicator');
  indicator.classList.remove('hidden');
  button.classList.add('playing');
  
  currentAudio.play().catch(err => {
    console.error('Error playing sound:', err);
    indicator.classList.add('hidden');
    button.classList.remove('playing');
  });
  
  currentAudio.onended = () => {
    indicator.classList.add('hidden');
    button.classList.remove('playing');
    currentAudio = null;
  };
}

function setupEventListeners() {
  // Volume control
  document.getElementById('volume').addEventListener('input', async (e) => {
    volume = e.target.value / 100;
    if (currentAudio) {
      currentAudio.volume = volume;
    }
    await chrome.storage.local.set({ volume });
  });
  
  // Settings button
  document.getElementById('settings-btn').addEventListener('click', openSettings);
}

function openSettings() {
  chrome.runtime.openOptionsPage();
}

// Listen for storage changes (when user adds/removes sounds in options)
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'local' && changes.customSounds) {
    sounds = changes.customSounds.newValue || DEFAULT_SOUNDS;
    renderSoundButtons();
  }
});