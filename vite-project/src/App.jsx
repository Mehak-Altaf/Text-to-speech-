import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [rate, setRate] = useState(1);

  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      alert("Sorry, your browser does not support Speech Synthesis.");
      return;
    }

    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
      if (!selectedVoice && availableVoices.length > 0) {
        setSelectedVoice(availableVoices[0]);
      }
    };

    // Load voices immediately
    loadVoices();

    // Also listen for when voices change
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, [selectedVoice]);

  const speakText = () => {
    if (!text.trim()) return;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = selectedVoice;
    utterance.rate = rate;

    window.speechSynthesis.cancel(); // Stop any current speech
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeech = () => {
    window.speechSynthesis.cancel();
  };

  return (
    <div className="container">
      <h1>Text to Speech App</h1>

      <textarea
        placeholder="Type text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
      />

      <div>
        <label htmlFor="voiceSelect">Select Voice:</label>
        <select
          id="voiceSelect"
          onChange={(e) => setSelectedVoice(voices[Number(e.target.value)])}
          disabled={voices.length === 0}
        >
          {voices.map((voice, index) => (
            <option key={index} value={index}>
              {voice.name} {voice.lang && `(${voice.lang})`}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="rate">Speed: {rate}</label>
        <input
          id="rate"
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
        />
      </div>

      <div className="buttons">
        <button onClick={speakText} disabled={!text.trim()}>
          Speak
        </button>
        <button onClick={stopSpeech}>Stop</button>
      </div>
    </div>
  );
}

export default App;
