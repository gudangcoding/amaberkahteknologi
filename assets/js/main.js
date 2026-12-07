document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('[data-menu-toggle]');
  var menu = document.querySelector('[data-menu]');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden');
      // hidden class toggled means: if now hidden remove? we use opposite logic
    });
  }
  // mobile menu
  var btn = document.getElementById('menuBtn');
  var nav = document.getElementById('mobileNav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      nav.classList.toggle('hidden');
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
    });
  }
  // active year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  // simple contact form -> whatsapp
  var form = document.getElementById('waForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var service = document.getElementById('service').value;
      var city = document.getElementById('city').value.trim();
      var message = document.getElementById('message').value.trim();
      var text = "Halo AMA Berkah Teknologi, saya ingin konsultasi.%0A%0A" +
        "Nama: " + encodeURIComponent(name) + "%0A" +
        "No. HP: " + encodeURIComponent(phone) + "%0A" +
        "Layanan: " + encodeURIComponent(service) + "%0A" +
        "Lokasi: " + encodeURIComponent(city) + "%0A" +
        "Kebutuhan: " + encodeURIComponent(message);
      var wa = form.getAttribute('data-wa') || '6281234567890';
      window.open('https://wa.me/' + wa + '?text=' + text, '_blank');
    });
  }
});
