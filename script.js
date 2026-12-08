const sounds = ["applause", "boo", "gasp", "tada", "victory", "wrong"];
const buttonsContainer = document.getElementById("buttons");
const audioElements = new Map();

function stopAllSounds() {
  audioElements.forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
}

function createSoundButton(label, extraClass = "", onClickHandler) {
  const btn = document.createElement("button");
  btn.className = extraClass ? `btn ${extraClass}` : "btn";
  btn.textContent = label;
  btn.addEventListener("click", onClickHandler);
  return btn;
}

if (buttonsContainer) {
  sounds.forEach((sound) => {
    const audio = document.createElement("audio");
    audio.src = `./sounds/${sound}.mp3`;
    audio.preload = "auto";
    audio.addEventListener("error", () => {
      // Fallback if audio asset is missing in test environment
    });
    document.body.appendChild(audio);
    audioElements.set(sound, audio);

    const soundBtn = createSoundButton(sound, "", () => {
      stopAllSounds();
      const targetAudio = audioElements.get(sound);
      if (targetAudio) {
        targetAudio.currentTime = 0;
        const playPromise = targetAudio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
      }
    });

    buttonsContainer.appendChild(soundBtn);
  });

  const stopBtn = createSoundButton("stop", "stop", () => {
    stopAllSounds();
  });

  buttonsContainer.appendChild(stopBtn);
}