async function startMic() {
    const img = document.getElementById('visualizer');
   
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const source = audioContext.createMediaStreamSource(stream);
        const analyser = audioContext.createAnalyser();
        
        analyser.fftSize = 256;
        source.connect(analyser);

        const dataArray = new Uint8Array(analyser.frequencyBinCount);

        function update() {
            analyser.getByteFrequencyData(dataArray);
            
            let sum = 0;
            for (let i = 0; i < dataArray.length; i++) {
                sum += dataArray[i];
            }
            let average = sum / dataArray.length;

            let scale = 1 + (average / 100); 
            img.style.transform = `scale(${scale})`;

            requestAnimationFrame(update);
        }

        update();
    } catch (err) {
        console.error("Error accessing microphone:", err);
    }
}