/*
  Search suggestions and catalog search.
*/
var boxSearch = document.createElement('div');
boxSearch.id = 'caixa_search';
document.getElementById('ul-list').appendChild(boxSearch);

var moviesNomeArray = movies.map(function (movie) { return movie.name; });
var idSearchElementos = [];

for (var i = 0; i < movies.length; i++) {
  (function (index) {
    var suggestion = document.createElement('button');
    suggestion.type = 'button';
    suggestion.textContent = movies[index].name;
    suggestion.id = 'elementosDoSearch' + index;
    suggestion.className = 'elementosDoSearch';
    suggestion.addEventListener('click', function () {
      document.getElementById('entrada').value = movies[index].name;
      boxSearch.style.display = 'none';
      aparecer();
    });
    boxSearch.appendChild(suggestion);
    idSearchElementos[index] = suggestion;
  })(i);
}

var searchInput = document.getElementById('entrada');
searchInput.addEventListener('input', function () {
  var term = searchInput.value.trim().toUpperCase();
  var matches = 0;
  for (var i = 0; i < moviesNomeArray.length; i++) {
    var found = term && moviesNomeArray[i].toUpperCase().indexOf(term) !== -1;
    idSearchElementos[i].style.display = found ? 'block' : 'none';
    if (found) matches++;
  }
  boxSearch.style.display = matches ? 'block' : 'none';
});

searchInput.addEventListener('keydown', function (event) {
  if (event.key === 'Enter') {
    boxSearch.style.display = 'none';
    aparecer();
  }
});

document.getElementById('procurar').addEventListener('click', aparecer);

function aparecer() {
  var term = searchInput.value.trim().toUpperCase();
  var cards = document.querySelectorAll('#cards-results .galeria-cards');
  var heading = document.getElementById('results-of-search');
  var found = 0;

  for (var i = 0; i < movies.length; i++) {
    var matches = movies[i].name.toUpperCase().indexOf(term) !== -1;
    cards[i].style.display = matches ? 'block' : 'none';
    if (matches) found++;
  }

  if (found) {
    heading.textContent = found + ' SEARCH RESULTS';
    heading.style.display = 'block';
    heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    heading.style.display = 'none';
    var message = document.getElementById('snackbar');
    message.className = 'show';
    setTimeout(function () { message.className = message.className.replace('show', ''); }, 2600);
  }
}

document.addEventListener('click', function (event) {
  if (!boxSearch.contains(event.target) && event.target !== searchInput) {
    boxSearch.style.display = 'none';
  }
});
