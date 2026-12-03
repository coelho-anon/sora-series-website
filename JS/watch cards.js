/*
  Render recommendations and update the player when a recommendation is selected.
*/
function showMovieDetails(index) {
  var movie = movies[index];
  if (!movie) return;
  document.getElementById("movie").src = movie.source;
  var fields = document.getElementsByClassName("info_text");
  fields[0].textContent = movie.name;
  fields[1].textContent = movie.sinopse;
  fields[2].textContent = movie.age + "+";
  fields[3].textContent = movie.time;

  if (typeof category !== "undefined") {
    for (var j = 0; j < category.length; j++) {
      var categoryCard = document.getElementById("category_card" + j);
      var categoryButton = document.getElementById("categoria_btn" + j);
      if (categoryCard) categoryCard.style.display = "none";
      if (categoryButton) categoryButton.style.backgroundColor = "";
    }
    for (var k = 0; k < movie.categorias.length; k++) {
      var categoryIndex = category.findIndex(function (item) {
        return item.toUpperCase() === movie.categorias[k];
      });
      if (categoryIndex >= 0) {
        var activeCard = document.getElementById("category_card" + categoryIndex);
        var activeButton = document.getElementById("categoria_btn" + categoryIndex);
        if (activeCard) activeCard.style.display = "";
        if (activeButton) activeButton.style.backgroundColor = "#2563eb";
      }
    }
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

for (var i = Math.max(0, movies.length - 9); i < movies.length; i++) {
  (function (index) {
    var card = document.createElement("div");
    card.className = "galeria-cards";
    card.style.backgroundImage = "url('" + movies[index].poster + "')";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", "Show " + movies[index].name);

    var title = document.createElement("span");
    title.className = "nomeFilme";
    title.textContent = movies[index].name;
    card.appendChild(title);
    card.addEventListener("click", function () { showMovieDetails(index); });
    card.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") showMovieDetails(index);
    });
    document.getElementById("div-galeria-cards").appendChild(card);
  })(i);
}
