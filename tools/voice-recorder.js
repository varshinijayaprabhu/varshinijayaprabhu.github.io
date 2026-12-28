// voice-recorder.js: records each line and saves it with the file name the site expects.
// Used only while developing; it is not part of the published site.
import { VOICE_LINES } from "../src/world/voiceLines";

const $ = (id) => document.getElementById(id);
const type = ["audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/webm;codecs=opus"].find((t) => MediaRecorder.isTypeSupported(t));
const ext = type?.includes("mp4") ? "m4a" : "webm";
const saved = new Set();
let folder = null;
let stream = null;
let active = null;

const note = (text) => {
  $("note").textContent = text;
};
const count = () => {
  $("count").textContent = `${saved.size} of ${VOICE_LINES.length} lines recorded`;
};

async function save(line, blob) {
  const name = `${line.id}.${ext}`;
  if (!folder) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    return "Saved to Downloads";
  }
  const file = await folder.getFileHandle(name, { create: true });
  const out = await file.createWritable();
  await out.write(blob);
  await out.close();
  return "Saved";
}

$("folder").onclick = async () => {
  if (!window.showDirectoryPicker) {
    note("This browser saves each recording to Downloads instead. Edge or Chrome can save into the folder directly.");
    return;
  }
  try {
    folder = await window.showDirectoryPicker({ mode: "readwrite" });
    note(`Saving into the folder "${folder.name}".`);
    for await (const name of folder.keys()) {
      const line = VOICE_LINES.find((l) => name.replace(/\.\w+$/, "") === l.id);
      if (line) {
        saved.add(line.id);
        document.querySelector(`[data-id="${line.id}"] .state`).textContent = "Recorded";
      }
    }
    count();
  } catch {
    note("No folder chosen. Recordings will go to Downloads.");
  }
};

for (const line of VOICE_LINES) {
  const item = document.createElement("li");
  item.dataset.id = line.id;
  const where = document.createElement("small");
  where.textContent = line.where;
  const text = document.createElement("p");
  text.textContent = line.text;
  const row = document.createElement("div");
  row.className = "row";
  const record = Object.assign(document.createElement("button"), { textContent: "Record", className: "main" });
  const play = Object.assign(document.createElement("button"), { textContent: "Listen", disabled: true });
  const state = Object.assign(document.createElement("span"), { className: "state done" });
  row.append(record, play, state);
  item.append(where, text, row);
  $("lines").append(item);

  let audio = null;
  record.onclick = async () => {
    if (active) {
      if (active.line === line) active.recorder.stop();
      return;
    }
    try {
      stream ||= await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      note("The microphone is blocked. Allow it for this page, then press Record again.");
      return;
    }
    const recorder = new MediaRecorder(stream, { mimeType: type, audioBitsPerSecond: 96000 });
    const parts = [];
    recorder.ondataavailable = (e) => parts.push(e.data);
    recorder.onstop = async () => {
      active = null;
      record.textContent = "Record again";
      record.classList.remove("on");
      const blob = new Blob(parts, { type });
      audio = new Audio(URL.createObjectURL(blob));
      play.disabled = false;
      try {
        state.textContent = await save(line, blob);
        saved.add(line.id);
        count();
      } catch {
        state.textContent = "Could not save. Choose the folder again.";
      }
    };
    active = { line, recorder };
    recorder.start();
    record.textContent = "Stop";
    record.classList.add("on");
    state.textContent = "Recording…";
  };
  play.onclick = () => {
    audio.currentTime = 0;
    audio.play();
  };
}
count();
