// Mengambil elemen dari HTML berdasarkan ID-nya
const inputAngka1 = document.getElementById('angka1');
const inputAngka2 = document.getElementById('angka2');
const tombolJumlah = document.getElementById('btnJumlah');
const divHasil = document.getElementById('hasil');

// Menambahkan "Event Listener" (nunggu tombol diklik)
tombolJumlah.addEventListener('click', function() {
    // Mengambil nilai dari input (dan diubah jadi angka pakai parseInt / parseFloat)
    const angka1 = parseFloat(inputAngka1.value);
    const angka2 = parseFloat(inputAngka2.value);

    // Validasi: Cek kalau input kosong
    if (isNaN(angka1) || isNaN(angka2)) {
        divHasil.textContent = "⚠️ Mohon isi kedua angka!";
        divHasil.style.color = "red";
    } else {
        // Hitung hasilnya
        const total = angka1 + angka2;
        
        // Tampilkan ke layar
        divHasil.textContent = "Hasil: " + total;
        divHasil.style.color = "green";
    }
});