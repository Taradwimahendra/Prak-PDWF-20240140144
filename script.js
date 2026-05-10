document.getElementById('pendaftaranForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nama = document.getElementById('nama').value;
    const telp = document.getElementById('telp').value;
    const gender = document.getElementById('gender').value;
    const paket = document.getElementById('paketKursus').value;
    const tanggal = document.getElementById('tanggalMulai').value;

    document.getElementById('outNama').innerText = nama;
    document.getElementById('outTelp').innerText = telp;
    document.getElementById('outGender').innerText = gender;
    document.getElementById('outPaket').innerText = paket;
    document.getElementById('outTanggal').innerText = tanggal;

    document.getElementById('hasilOutput').style.display = 'block';

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: 'smooth'
    });
});