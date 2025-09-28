<!DOCTYPE html>
<html lang="sr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kontakt – Ime Firme</title>
  <link rel="stylesheet" href="style.css">
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
</head>
<body>
  <!-- Header -->
  <header>
    <img src="assets/logo.png" alt="Logo" class="logo">
    <a href="index.html" id="backBtn">BACK</a>
  </header>

  <main>
    <h1 class="company-name fade-in">Kontaktirajte nas</h1>

    <div class="contact-container fade-in">
      <!-- Email -->
      <div class="contact-box slide-up" style="animation-delay:0.1s;">
        <h2>Email</h2>
        <p>info@imefirme.rs</p>
        <a href="mailto:info@imefirme.rs" class="contact-btn">Pošalji email</a>
      </div>

      <!-- Telefon -->
      <div class="contact-box slide-up" style="animation-delay:0.3s;">
        <h2>Telefon</h2>
        <p>+381 60 123 4567</p>
        <a href="tel:+381601234567" class="contact-btn">Pozovi</a>
      </div>

      <!-- WhatsApp -->
      <div class="contact-box slide-up" style="animation-delay:0.5s;">
        <h2>WhatsApp</h2>
        <p>+381 60 123 4567</p>
        <a href="https://wa.me/381601234567" class="contact-btn whatsapp-btn">Pošalji poruku</a>
      </div>
    </div>
  </main>

  <script>
    // Fade-in on scroll
    const faders = document.querySelectorAll('.fade-in, .slide-up');
    const appearOptions = { threshold: 0.2 };
    const appearOnScroll = new IntersectionObserver(function(entries, observer){
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, appearOptions);
    faders.forEach(fader=>appearOnScroll.observe(fader));
  </script>
</body>
</html>
