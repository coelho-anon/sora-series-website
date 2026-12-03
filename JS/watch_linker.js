/*
  Restore the selected catalog item on the player page.
  If the page is opened directly, use the first catalog entry.
*/
var selectedIndex = parseInt(localStorage.getItem('movie_i'), 10);
if (isNaN(selectedIndex) || !movies[selectedIndex]) selectedIndex = 0;
showMovieDetails(selectedIndex);
