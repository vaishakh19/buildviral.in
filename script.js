// VIDEO MODAL FUNCTIONS (REQUIRED)
function openVideo(url) {
  const modal = document.getElementById('videoModal');
  const frame = document.getElementById('videoFrame');

  frame.src = url;
  modal.style.display = 'flex';
}

function closeVideo() {
  const modal = document.getElementById('videoModal');
  const frame = document.getElementById('videoFrame');

  frame.src = '';
  modal.style.display = 'none';
}