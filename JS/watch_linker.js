/*
  Restore the selected catalog item on the player page.
  If the page is opened directly, use the first catalog entry.
*/
var selectedIndex = parseInt(localStorage.getItem('movie_i'), 10);
if (isNaN(selectedIndex) || !movies[selectedIndex]) selectedIndex = 0;
showMovieDetails(selectedIndex);

var downloadButton = document.getElementById('btn_download');
downloadButton.addEventListener('click', function () {
  var movie = movies[selectedIndex];
  var downloadLink = document.createElement('a');
  downloadLink.href = movie.source;
  downloadLink.download = movie.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-sample.mp4';
  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);
});
