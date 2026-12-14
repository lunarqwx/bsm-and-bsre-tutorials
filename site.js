const video = document.getElementById('customBox');

video.addEventListener("click", function() {
    if (video.paused) {
      video.play(); // Duruyorsa oynat
    } else {
      video.pause(); // Oynuyorsa durdur
    }
  });
