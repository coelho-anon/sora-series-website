/*
  Render the featured and first-release sections from the catalog.
*/
function createCatalogCard(index, containerId) {
  var movie = movies[index];
  var link = document.createElement("a");
  link.href = "watch.html";
  link.className = "movie-card-link";
  link.addEventListener("click", function () { saveMovie(index); });

  var card = document.createElement("div");
  card.className = "galeria-cards";
  card.style.backgroundImage = "url('" + movie.poster + "')";
  card.setAttribute("aria-label", "Open " + movie.name);

  var title = document.createElement("span");
  title.className = "nomeFilme";
  title.textContent = movie.name;

  var meta = document.createElement("span");
  meta.className = "movie-card-meta";
  meta.textContent = movie.time + " · " + movie.age + "+";

  card.appendChild(title);
  card.appendChild(meta);
  link.appendChild(card);
  document.getElementById(containerId).appendChild(link);
}

for (var i = 0; i < movies.length; i++) {
  if (i >= movies.length - 9) createCatalogCard(i, "div-galeria-cards");
  if (i < 9) createCatalogCard(i, "div-galeria-cards-movies");
}
