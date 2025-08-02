navigator.mediaDevices
  .getUserMedia({ audio: true })
  .then((stream) => {
    const ctx = new AudioContext();
    const mic = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    mic.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    function detectBlow() {
      analyser.getByteFrequencyData(data);
      const volume = data.reduce((a, b) => a + b, 0) / data.length;

      if (volume > 80) {
        const flame = document.getElementById("flame");
        if (flame.style.display !== "none") {
          flame.style.display = "none";
          document.getElementById("message").style.display = "block";
        }
      }

      requestAnimationFrame(detectBlow);
    }

    detectBlow();
  })
  .catch(() => {
    document.getElementById("message").textContent =
      "🎤 Please allow microphone access to blow out the candle!";
    document.getElementById("message").style.display = "block";
  });
