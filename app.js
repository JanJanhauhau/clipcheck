// ClipCheck — mini clip maker.
// Rules, each traced to a customer ticket in tickets.md:
// T1: export requires a non-empty caption.
// T2: clip end must be after clip start.
// T3: only video files are accepted on upload.
// T4: caption is capped at 100 characters.
// T5: TikTok export is 9:16 (1080x1920), YouTube is 16:9 (1920x1080).
// T6: uploading a new video clears the old caption, clip range and export.

const uploadInput = document.getElementById('upload-input');
const sampleButton = document.getElementById('sample-button');
const fileName = document.getElementById('file-name');
const uploadError = document.getElementById('upload-error');
const videoPreview = document.getElementById('video-preview');
const startInput = document.getElementById('start-input');
const endInput = document.getElementById('end-input');
const clipError = document.getElementById('clip-error');
const clipLength = document.getElementById('clip-length');
const captionInput = document.getElementById('caption-input');
const captionCount = document.getElementById('caption-count');
const captionError = document.getElementById('caption-error');
const formatSelect = document.getElementById('format-select');
const previewBox = document.getElementById('preview-box');
const previewLabel = document.getElementById('preview-label');
const exportButton = document.getElementById('export-button');
const exportError = document.getElementById('export-error');
const exportSummary = document.getElementById('export-summary');

let hasVideo = false;
let videoDuration = null;

function clearExport() {
  exportSummary.style.display = 'none';
  exportSummary.textContent = '';
}

function resetForNewVideo() {
  // T6: a new upload must not keep the previous clip's caption or export.
  captionInput.value = '';
  captionCount.textContent = '0';
  captionError.textContent = '';
  startInput.value = '0';
  endInput.value = '10';
  clipError.textContent = '';
  clipLength.textContent = '';
  exportError.textContent = '';
  clearExport();
}

function loadVideo(name, url) {
  hasVideo = true;
  fileName.textContent = 'Loaded: ' + name;
  uploadError.textContent = '';
  videoPreview.src = url;
  videoPreview.style.display = 'block';
}

uploadInput.addEventListener('change', () => {
  const file = uploadInput.files && uploadInput.files[0];
  if (!file) return;
  // T3: reject non-video files instead of accepting them.
  if (!file.type || !file.type.startsWith('video/')) {
    uploadError.textContent = 'That file is not a video. Please choose a video file.';
    uploadInput.value = '';
    return;
  }
  resetForNewVideo();
  loadVideo(file.name, URL.createObjectURL(file));
});

sampleButton.addEventListener('click', () => {
  resetForNewVideo();
  // Public sample video, used so the app and tests work without an upload.
  loadVideo(
    'sample-video.mp4',
    'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  );
});

videoPreview.addEventListener('loadedmetadata', () => {
  videoDuration = videoPreview.duration;
  if (Number.isFinite(videoDuration)) {
    endInput.value = String(Math.min(10, Math.floor(videoDuration)));
    updateClip();
  }
});

function updateClip() {
  const start = parseFloat(startInput.value);
  const end = parseFloat(endInput.value);
  if (Number.isFinite(start) && Number.isFinite(end) && end > start) {
    clipError.textContent = '';
    clipLength.textContent = 'Clip length: ' + (end - start).toFixed(1) + ' seconds';
    return true;
  }
  // T2: end must be after start.
  clipError.textContent = 'Clip end must be after clip start.';
  clipLength.textContent = '';
  return false;
}

startInput.addEventListener('input', updateClip);
endInput.addEventListener('input', updateClip);

captionInput.addEventListener('input', () => {
  const len = captionInput.value.length;
  captionCount.textContent = String(len);
  // T4: hard cap at 100 characters; maxlength enforces it, this is the visible guard.
  if (len > 100) {
    captionInput.value = captionInput.value.slice(0, 100);
    captionCount.textContent = '100';
    captionError.textContent = 'Caption is limited to 100 characters.';
  } else {
    captionError.textContent = '';
  }
});

formatSelect.addEventListener('change', () => {
  if (formatSelect.value === 'tiktok') {
    previewBox.classList.remove('youtube');
    previewBox.classList.add('tiktok');
    previewLabel.textContent = 'Preview: 9:16';
  } else {
    previewBox.classList.remove('tiktok');
    previewBox.classList.add('youtube');
    previewLabel.textContent = 'Preview: 16:9';
  }
});

exportButton.addEventListener('click', () => {
  exportError.textContent = '';
  if (!hasVideo) {
    exportError.textContent = 'Upload a video before exporting.';
    return;
  }
  // T1: export requires a caption — show an error and export nothing.
  if (!captionInput.value.trim()) {
    exportError.textContent = 'Add a caption before exporting.';
    clearExport();
    return;
  }
  if (!updateClip()) {
    exportError.textContent = 'Fix the clip range before exporting.';
    clearExport();
    return;
  }
  const start = parseFloat(startInput.value);
  const end = parseFloat(endInput.value);
  const isTikTok = formatSelect.value === 'tiktok';
  const resolution = isTikTok ? '1080 × 1920' : '1920 × 1080';
  const formatName = isTikTok ? 'TikTok 9:16' : 'YouTube 16:9';
  exportSummary.textContent =
    'Export ready: ' + formatName + ' — ' + resolution +
    ' — clip ' + start.toFixed(1) + 's to ' + end.toFixed(1) + 's (' + (end - start).toFixed(1) + 's)' +
    ' — caption: "' + captionInput.value.trim() + '"';
  exportSummary.style.display = 'block';
});

updateClip();
