// Data absensi (disimpan di localStorage)
let dataAbsensi = JSON.parse(localStorage.getItem('absensiYayasan')) || [];

// Elemen DOM
const form = document.getElementById('formAbsensi');
const listAbsensi = document.getElementById('listAbsensi');
const searchInput = document.getElementById('search');

// Format tanggal Indonesia
function formatTanggal(tanggal) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(tanggal).toLocaleDateString('id-ID', options);
}

// Format waktu
function formatWaktu(waktu) {
    return waktu.substring(0, 5);
}

// Simpan ke localStorage
function simpanData() {
    localStorage.setItem('absensiYayasan', JSON.stringify(dataAbsensi));
}

// Tambah data absensi
function tambahAbsensi(event) {
    event.preventDefault();
    
    const nama = document.getElementById('nama').value;
    const tanggal = document.getElementById('tanggal').value;
    const waktu = document.getElementById('waktu').value;
    const status = document.getElementById('status').value;
    const keterangan = document.getElementById('keterangan').value;
    
    if (!nama || !tanggal || !waktu || !status) {
        alert('Harap isi semua field yang wajib!');
        return;
    }
    
    const absensiBaru = {
        id: Date.now(),
        nama: nama,
        tanggal: tanggal,
        waktu: waktu,
        status: status,
        keterangan: keterangan,
        timestamp: new Date().toISOString()
    };
    
    dataAbsensi.unshift(absensiBaru);
    simpanData();
    tampilkanAbsensi();
    
    // Reset form
    form.reset();
    document.getElementById('tanggal').valueAsDate = new Date();
    document.getElementById('waktu').value = new Date().toTimeString().substring(0, 5);
    
    alert('Absensi berhasil disimpan!');
}

// Tampilkan data absensi
function tampilkanAbsensi(data = dataAbsensi) {
    if (data.length === 0) {
        listAbsensi.innerHTML = '<div class="absensi-item">Belum ada data absensi.</div>';
        return;
    }
    
    listAbsensi.innerHTML = data.map(item => `
        <div class="absensi-item">
            <div class="absensi-item-header">
                <span class="nama">${item.nama}</span>
                <span class="status status-${item.status.toLowerCase()}">${item.status}</span>
            </div>
            <div class="absensi-detail">
                <div>📅 ${formatTanggal(item.tanggal)}</div>
                <div>⏰ ${formatWaktu(item.waktu)}</div>
                ${item.keterangan ? `<div class="keterangan">💬 ${item.keterangan}</div>` : ''}
            </div>
        </div>
    `).join('');
}

// Filter absensi
function filterAbsensi() {
    const keyword = searchInput.value.toLowerCase();
    const filtered = dataAbsensi.filter(item => 
        item.nama.toLowerCase().includes(keyword) ||
        item.status.toLowerCase().includes(keyword)
    );
    tampilkanAbsensi(filtered);
}

// Reset filter
function resetFilter() {
    searchInput.value = '';
    tampilkanAbsensi();
}

// Hapus data absensi (opsional)
function hapusAbsensi(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        dataAbsensi = dataAbsensi.filter(item => item.id !== id);
        simpanData();
        tampilkanAbsensi();
    }
}

// Set nilai default tanggal dan waktu
function setDefaultDateTime() {
    const now = new Date();
    document.getElementById('tanggal').valueAsDate = now;
    document.getElementById('waktu').value = now.toTimeString().substring(0, 5);
}

// Event Listeners
form.addEventListener('submit', tambahAbsensi);
searchInput.addEventListener('keyup', filterAbsensi);

// Inisialisasi
document.addEventListener('DOMContentLoaded', function() {
    setDefaultDateTime();
    tampilkanAbsensi();
});

// Export data (opsional - untuk fitur lanjutan)
function exportData() {
    const dataStr = JSON.stringify(dataAbsensi, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `absensi-yayasan-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}