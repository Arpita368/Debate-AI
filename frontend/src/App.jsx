import { useEffect, useRef, useState } from "react";

function App() {
  const [transcript, setTranscript] = useState(
    "Click Start Recording"
  );

  const [recording, setRecording] = useState(false);

  const wsRef = useRef(null);

  useEffect(() => {
    const ws = new WebSocket(
      "ws://localhost:8000/ws/audio"
    );

    wsRef.current = ws;

    ws.onopen = () => {
      console.log(
        "Connected to backend"
      );
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(
        event.data
      );

      console.log(
        "Transcript:",
        data.transcript
      );

      setTranscript(
        data.transcript
      );
    };

    ws.onerror = (err) => {
      console.error(
        "WebSocket Error:",
        err
      );
    };

    ws.onclose = () => {
      console.log(
        "WebSocket closed"
      );
    };

    return () => {
      ws.close();
    };
  }, []);

  const startRecording = async () => {
    try {
      setRecording(true);

      const stream =
        await navigator.mediaDevices.getUserMedia(
          {
            audio: true,
          }
        );

      const mediaRecorder =
        new MediaRecorder(stream);

      const audioContext =
        new AudioContext();

      const source =
        audioContext.createMediaStreamSource(
          stream
        );

      const analyser =
        audioContext.createAnalyser();

      source.connect(analyser);

      analyser.fftSize = 2048;

      const dataArray =
        new Uint8Array(
          analyser.frequencyBinCount
        );

      const SILENCE_THRESHOLD = 15;

      const SILENCE_DURATION = 2000;

      let silenceStart = null;

      let chunks = [];

      mediaRecorder.ondataavailable = (
        event
      ) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop =
        async () => {
          console.log(
            "Recording stopped"
          );

          const blob = new Blob(
            chunks,
            {
              type: "audio/webm",
            }
          );

          console.log(
            "Blob size:",
            blob.size
          );

          const arrayBuffer =
            await blob.arrayBuffer();

          if (
            wsRef.current &&
            wsRef.current
              .readyState ===
              WebSocket.OPEN
          ) {
            wsRef.current.send(
              arrayBuffer
            );

            console.log(
              "Audio sent to backend"
            );
          }

          stream
            .getTracks()
            .forEach((track) =>
              track.stop()
            );

          await audioContext.close();

          setRecording(false);
        };

      mediaRecorder.start();

      console.log(
        "Recording started"
      );

      const detectSilence = () => {
        if (
          mediaRecorder.state ===
          "inactive"
        ) {
          return;
        }

        analyser.getByteFrequencyData(
          dataArray
        );

        const volume =
          dataArray.reduce(
            (sum, value) =>
              sum + value,
            0
          ) / dataArray.length;

        console.log(
          "Volume:",
          volume.toFixed(2)
        );

        if (
          volume >
          SILENCE_THRESHOLD
        ) {
          silenceStart = null;
        } else {
          if (
            silenceStart === null
          ) {
            silenceStart =
              Date.now();
          }

          if (
            Date.now() -
              silenceStart >
            SILENCE_DURATION
          ) {
            console.log(
              "Silence detected. Stopping recording..."
            );

            mediaRecorder.stop();

            return;
          }
        }

        requestAnimationFrame(
          detectSilence
        );
      };

      detectSilence();
    } catch (error) {
      console.error(
        "Microphone Error:",
        error
      );

      setRecording(false);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1>
        Whisper Speech-to-Text Test
      </h1>

      <button
        onClick={startRecording}
        disabled={recording}
        style={{
          padding: "10px 20px",
          fontSize: "18px",
          cursor: "pointer",
        }}
      >
        {recording
          ? "Recording..."
          : "Start Recording"}
      </button>

      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          border:
            "1px solid gray",
          minHeight: "100px",
          borderRadius: "10px",
        }}
      >
        <h3>Transcript:</h3>

        <p>{transcript}</p>
      </div>
    </div>
  );
}

export default App;