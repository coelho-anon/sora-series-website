/*
  Paginated movie catalog for the Movies page.
*/
for (var i = 0; i < movies.length; i++) {
  (function (index) {
    var link = document.createElement('a');
    link.href = 'watch.html';
    link.className = 'movie-card-link';
    link.addEventListener('click', function () { saveMovie(index); });
    document.getElementById('div-galeria-cards-movies').appendChild(link);

    var card = document.createElement('div');
    card.className = 'galeria-cards';
    card.id = 'movie_galeria_cards' + index;
    card.style.backgroundImage = "url('" + movies[index].poster + "')";
    card.value = index;
    if (index > 8) card.style.display = 'none';

    var title = document.createElement('span');
    title.className = 'nomeFilme';
    title.textContent = movies[index].name;
    card.appendChild(title);
    link.appendChild(card);
  })(i);
}

var pageCount = Math.ceil(movies.length / 9);
for (var page = 1; page <= pageCount; page++) {
  (function (pageNumber) {
    var button = document.createElement('button');
    button.className = 'prev_next';
    button.value = pageNumber;
    button.textContent = pageNumber;
    document.getElementById('div_prev_next').appendChild(button);
    button.addEventListener('click', function () {
      var start = (pageNumber - 1) * 9;
      var end = Math.min(start + 9, movies.length);
      for (var index = 0; index < movies.length; index++) {
        var card = document.getElementById('movie_galeria_cards' + index);
        card.style.display = index >= start && index < end ? 'block' : 'none';
      }
      document.getElementById('div-galeria-cards-movies').scrollIntoView({ behavior: 'smooth' });
    });
  })(page);
}

document.getElementById('all_index').addEventListener('click', function () {
  var cards = document.querySelectorAll('#div-galeria-cards-movies .galeria-cards');
  cards.forEach(function (card) { card.style.display = 'block'; });
  document.getElementById('div_all_index').style.display = 'none';
});
