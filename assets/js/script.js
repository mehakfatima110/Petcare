var toggle = document.querySelector('.nav-toggle');
var menu = document.getElementById('menu');
var categories = document.querySelectorAll('.pet');
var products = document.querySelectorAll('.product');
var empty = document.getElementById('empty');
var dialog = document.getElementById('details');
var dialogImage = document.getElementById('details-img');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  toggle.dataset.open = String(open);
}

toggle.addEventListener('click', function () {
  setMenu(!menu.classList.contains('is-open'));
});

menu.addEventListener('click', function (e) {
  if (e.target.closest('a')) setMenu(false);
});

function filter(pet) {
  var shown = 0;
  for (var i = 0; i < products.length; i++) {
    var hide = Boolean(pet) && products[i].dataset.pet !== pet;
    products[i].hidden = hide;
    if (!hide) shown++;
  }
  for (var j = 0; j < categories.length; j++) {
    categories[j].classList.toggle('is-active', categories[j].dataset.pet === pet);
  }
  empty.hidden = shown > 0;
  empty.textContent = shown ? '' : 'No featured products for ' + pet + ' yet.';
}

for (var k = 0; k < categories.length; k++) {
  categories[k].addEventListener('click', function () {
    filter(this.dataset.pet);
    document.getElementById('products').scrollIntoView();
  });
}

document.getElementById('see-all').addEventListener('click', function () {
  filter('');
});

for (var m = 0; m < products.length; m++) {
  products[m].querySelector('.product-btn').addEventListener('click', function () {
    var img = this.parentElement.querySelector('img');
    dialogImage.src = img.src;
    dialogImage.alt = img.alt;
    dialog.showModal();
  });
}
