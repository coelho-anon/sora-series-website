/*
  Create hidden catalog cards used by search and category filters.
*/
for (var i = 0; i < movies.length; i++) {
  var link = document.createElement("a");
  link.href = "watch.html";
  link.className = "movie-card-link";
  (function (index) {
    link.addEventListener("click", function () { saveMovie(index); });
  })(i);

  var card = document.createElement("div");
  card.className = "galeria-cards";
  card.style.backgroundImage = "url('" + movies[i].poster + "')";
  card.style.display = "none";
  card.value = i;

  var title = document.createElement("span");
  title.className = "nomeFilme";
  title.textContent = movies[i].name;
  card.appendChild(title);
  link.appendChild(card);
  document.getElementById("cards-results").appendChild(link);
}
