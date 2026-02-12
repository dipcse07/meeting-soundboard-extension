const DEFAULT_SOUNDS = [
  { id: 'applause', emoji: '👏', name: 'Applause', file: 'sounds/crowd_applause.mp3', color: '#f97316', isDefault: true },
  { id: 'cheer', emoji: '🎉', name: 'Cheer', file: 'sounds/crowd_cheer.mp3', color: '#22c55e', isDefault: true },
  { id: 'airhorn', emoji: '📢', name: 'Air Horn', file: 'sounds/air_horn.mp3', color: '#ef4444', isDefault: true },
  { id: 'drumroll', emoji: '🥁', name: 'Drumroll', file: 'sounds/drumroll.mp3', color: '#8b5cf6', isDefault: true }
];

let sounds = [];
let currentAudio = null;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await loadSounds();
  renderSoundsList();
  setupEventListeners();
});

async function loadSounds() {
  try {
    const result = await chrome.storage.local.get(['customSounds']);
    if (result.customSounds && result.customSounds.length > 0) {
      sounds = result.customSounds;
    } else {
      sounds = [...DEFAULT_SOUNDS];
      await saveSounds();
    }
  } catch (error) {
    console.error('Error loading sounds:', error);
    sounds = [...DEFAULT_SOUNDS];
  }
}

async function saveSounds() {
  await chrome.storage.local.set({ customSounds: sounds });
}

function renderSoundsList() {
  const list = document.getElementById('sounds-list');
  
  if (sounds.length === 0) {
    list.innerHTML = '<div class="empty-sounds">No sounds added yet. Add some above!</div>';
    return;
  }
  
  list.innerHTML = sounds.map((sound, index) => `
    <div class="sound-item" data-index="${index}">
      <div class="emoji" style="background: linear-gradient(135deg, ${sound.color}40 0%, ${sound.color}20 100%);">
        ${sound.emoji}
      </div>
      <div class="info">
        <h3>${sound.name}</h3>
        <p>${sound.isDefault ? 'Built-in sound' : 'Custom sound'}</p>
      </div>
      <div class="actions">
        <button class="play-btn" onclick="playSound(${index})" title="Preview">▶️</button>
        <button class="delete-btn" onclick="deleteSound(${index})" title="Delete">🗑️</button>
      </div>
    </div>
  `).join('');
}

function setupEventListeners() {
  // Add sound form
  document.getElementById('add-sound-form').addEventListener('submit', handleAddSound);
  
  // Reset to defaults
  document.getElementById('reset-defaults').addEventListener('click', handleResetDefaults);
}

async function handleAddSound(e) {
  e.preventDefault();
  
  const emoji = document.getElementById('emoji').value.trim();
  const name = document.getElementById('name').value.trim();
  const color = document.getElementById('color').value;
  const fileInput = document.getElementById('sound-file');
  
  if (!emoji || !name || !fileInput.files[0]) {
    alert('Please fill in all fields and select a sound file.');
    return;
  }
  
  // Convert file to base64 data URL for storage
  const file = fileInput.files[0];
  const dataUrl = await fileToDataUrl(file);
  
  const newSound = {
    id: `custom_${Date.now()}`,
    emoji,
    name,
    file: dataUrl,
    color,
    isDefault: false
  };
  
  sounds.push(newSound);
  await saveSounds();
  renderSoundsList();
  
  // Reset form
  e.target.reset();
  document.getElementById('color').value = '#4facfe';
  
  alert(`"${name}" sound added successfully!`);
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

window.playSound = function(index) {
  const sound = sounds[index];
  if (!sound) return;
  
  // Stop current audio
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  
  // Determine audio source
  let audioSrc;
  if (sound.file.startsWith('data:') || sound.file.startsWith('blob:')) {
    audioSrc = sound.file;
  } else {
    audioSrc = chrome.runtime.getURL(sound.file);
  }
  
  currentAudio = new Audio(audioSrc);
  currentAudio.volume = 0.8;
  currentAudio.play().catch(err => {
    console.error('Error playing sound:', err);
    alert('Could not play sound. The file may be invalid.');
  });
};

window.deleteSound = async function(index) {
  const sound = sounds[index];
  if (!sound) return;
  
  if (!confirm(`Delete "${sound.name}"?`)) return;
  
  sounds.splice(index, 1);
  await saveSounds();
  renderSoundsList();
};

async function handleResetDefaults() {
  if (!confirm('Reset to default sounds? This will remove all custom sounds.')) return;
  
  sounds = [...DEFAULT_SOUNDS];
  await saveSounds();
  renderSoundsList();
  alert('Reset to default sounds!');
}