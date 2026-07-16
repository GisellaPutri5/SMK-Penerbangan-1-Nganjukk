const form = document.getElementById("formKontak");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Pesan berhasil dikirim. Terima kasih telah menghubungi kami!");
        form.reset();
    });
}
const btnDaftar = document.getElementById("btnDaftar");

if (btnDaftar) {
    btnDaftar.addEventListener("click", function () {
        alert("Pendaftaran berhasil dibuka. Silakan lengkapi formulir PPDB.");
    });
}
