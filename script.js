// Efek saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function() {
    console.log("Portfolio Diva berhasil dibuka!");

    // Animasi sederhana saat elemen terlihat
    const cards = document.querySelectorAll(
        ".card, .skill, .about-box"
    );

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    });

    cards.forEach(card => observer.observe(card));
});