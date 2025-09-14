const moodSelect = document.getElementById('moodSelect');
const playBtn = document.getElementById('playBtn');
const stopBtn = document.getElementById('stopBtn');
const moodNote = document.getElementById('moodNote');
const canvas = document.getElementById('visualizer');
const ctx = canvas.getContext('2d');

const moods = {
  happy: {
    colors: ['#ff9a9e', '#fad0c4'],
    audio: document.getElementById('happyAudio'),
    note: "Happy vibes! Brighten your day with upbeat tunes."
  },
  calm: {
    colors: ['#f6d365', '#fda085'],
    audio: document.getElementById('calmAudio'),
    note: "Calm and soothing sounds to help you unwind."
  },
  focused: {
    colors: ['#667eea', '#764ba2'],
    audio: document.getElementById('focusedAudio'),
    note: "Stay sharp and concentrate with focus-enhancing music."
  },
  energetic: {
    colors: ['#ff9966', '#ff5e62'],
    audio: document.getElementById('energeticAudio'),
    note: "Get pumped with energetic, adrenaline-fueled beats!"
  }
};

let currentAudio = null;

function setBackground(colors) {
  document.body.style.background = `linear-gradient(120deg, ${colors[0]}, ${colors[1]})`;
}

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

// ✅ Updated playback handler with retry mechanism
playBtn.addEventListener('click', async () => {
  const selectedMood = moodSelect.value;
  if (!selectedMood) {
    alert('Please select a mood!');
    return;
  }
  stopAudio();
  const mood = moods[selectedMood];
  currentAudio = mood.audio;
  setBackground(mood.colors);
  moodNote.textContent = mood.note;

  try {
    await currentAudio.play();
  } catch (err) {
    console.log('Retrying playback:', err);
    alert(
      'Playback blocked by browser. Please click Play again or check your browser permissions for sound.'
    );
  }
});

stopBtn.addEventListener('click', () => {
  stopAudio();
  moodNote.textContent = '';
});
