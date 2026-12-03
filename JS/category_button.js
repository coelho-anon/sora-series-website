/*
  Category selector and multi-category filtering for the catalog page.
*/
var category = ['Filme','OVA','Tv','Ação','Aposta','Luta','Aventura','Comédia','Corrida',
'Cyberpunk','Drama','Demência','Ecchi','Escolar','Espaço','Esporte','Fantasia',
'Harem','Historico','Horror','Infantil','Jogo','Josei','Lolicon','Magia','Mecha',
'Militar','Mistério','Música','Ninja','Paródia','Policial','Romance','Psicologico',
'Pós-Apocalípse','Samurai','Sci-fi','Seinen','Shoujo Ai','Shounen','Shounen Ai',
'Slice of Life','Sobre-natural','Super-poderes','Thriller','Vampiros','Yaoi','Yuri','#'];

var categoria_ativas = [];
var array_actived_btn_genero_categorias = [];

for (var i = 0; i < category.length; i++) {
  (function (index) {
    var activeButton = document.createElement('button');
    activeButton.className = 'actived_categorias';
    activeButton.textContent = category[index] + ' ×';
    activeButton.style.display = 'none';
    document.getElementById('actived-group-categ').appendChild(activeButton);
    array_actived_btn_genero_categorias[index] = activeButton;

    activeButton.addEventListener('click', function () {
      categoria_ativas = categoria_ativas.filter(function (item) {
        return item !== category[index].toUpperCase();
      });
      activeButton.style.display = 'none';
      filterCatalog();
    });

    var button = document.createElement('button');
    button.className = 'categorias';
    button.textContent = category[index];
    button.addEventListener('click', function () {
      var value = category[index].toUpperCase();
      if (categoria_ativas.indexOf(value) === -1) {
        categoria_ativas.push(value);
        activeButton.style.display = 'inline-block';
      }
      filterCatalog();
    });
    document.getElementById('group-categ').appendChild(button);
  })(i);
}

function filterCatalog() {
  var cards = document.querySelectorAll('#cards-results .galeria-cards');
  var heading = document.getElementById('results-of-search');
  var visible = 0;

  for (var i = 0; i < movies.length; i++) {
    var matches = categoria_ativas.every(function (selected) {
      return movies[i].categorias.indexOf(selected) !== -1;
    });
    cards[i].style.display = categoria_ativas.length && matches ? 'block' : 'none';
    if (categoria_ativas.length && matches) visible++;
  }

  heading.style.display = categoria_ativas.length && visible ? 'block' : 'none';
  if (categoria_ativas.length) {
    heading.textContent = visible + ' SERIES FOUND';
    heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
