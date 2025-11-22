<nav class="navbar">
  <div class="logo">
    <img src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png" alt="Gym Logo">
    <span>BHARAT GYM</span>
  </div>

  <!-- Hamburger Icon -->
  <div class="menu-icon" onclick="toggleMenu()">
    ☰
  </div>

  <div class="links" id="navLinks">
    <a routerLink="/" routerLinkActive="active">Home</a>
    <a routerLink="/about" routerLinkActive="active">About</a>
    <a routerLink="/gallery" routerLinkActive="active">Gallery</a>
    <a routerLink="/blog" routerLinkActive="active">Blog</a>
    <a routerLink="/contact" routerLinkActive="active">Contact</a>
  </div>

  <div class="contact-info">
    <span>📞 +91 78512 23422</span>
    <span>💬 WhatsApp</span>
  </div>
</nav>

<script>
  function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("show");
  }
</script>
