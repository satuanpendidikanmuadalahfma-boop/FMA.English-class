// Data penyimpanan sementara
let dataGuru = [];
let dataSantri = [];
let dataRoom = [];
let dataAbsensi = [];
let dataKelulusan = [];
let dataLaporan = [];

// Inisialisasi data awal
function initializeData() {
    // Data Guru
    dataGuru = [
        { id: 1, nis: "G001", nama: "Ust. Ahmad Fauzi, M.Pd.", jabatan: "Guru Senior", kelasMengajar: "Intermediate", alamat: "Jl. Pendidikan No. 123" },
        { id: 2, nis: "G002", nama: "Ustzh. Siti Aminah, S.Pd.", jabatan: "Guru Madya", kelasMengajar: "Advanced", alamat: "Jl. Ilmu No. 45" },
        { id: 3, nis: "G003", nama: "Ust. Muhammad Rizki, S.Pd.", jabatan: "Guru Junior", kelasMengajar: "Beginner", alamat: "Jl. Santri No. 67" },
        { id: 4, nis: "G004", nama: "Ustzh. Fatimah Azzahra, M.Pd.", jabatan: "Guru Senior", kelasMengajar: "Advanced", alamat: "Jl. Pesantren No. 89" },
        { id: 5, nis: "G005", nama: "Ust. Abdul Hamid, S.Pd.", jabatan: "Guru Madya", kelasMengajar: "Intermediate", alamat: "Jl. Ulama No. 101" }
    ];

    // Data Santri
    dataSantri = [
        { id: 1, nis: "2023001", nama: "Muhammad Rizki", jk: "Laki-laki", kelas: "Intermediate", alamat: "Jl. Merdeka No. 1" },
        { id: 2, nis: "2023002", nama: "Aisyah Nurhaliza", jk: "Perempuan", kelas: "Advanced", alamat: "Jl. Pelajar No. 2" },
        { id: 3, nis: "2023003", nama: "Ahmad Syafiq", jk: "Laki-laki", kelas: "Beginner", alamat: "Jl. Santri No. 3" },
        { id: 4, nis: "2023004", nama: "Fatimah Zahra", jk: "Perempuan", kelas: "Intermediate", alamat: "Jl. Pesantren No. 4" },
        { id: 5, nis: "2023005", nama: "Abdullah Al-Farouq", jk: "Laki-laki", kelas: "Advanced", alamat: "Jl. Ilmu No. 5" },
        { id: 6, nis: "2023006", nama: "Siti Khadijah", jk: "Perempuan", kelas: "Beginner", alamat: "Jl. Pendidikan No. 6" },
        { id: 7, nis: "2023007", nama: "Bilal bin Rabah", jk: "Laki-laki", kelas: "Intermediate", alamat: "Jl. Ulama No. 7" },
        { id: 8, nis: "2023008", nama: "Zainab binti Jahsy", jk: "Perempuan", kelas: "Advanced", alamat: "Jl. Cendekia No. 8" }
    ];

    // Data Room
    dataRoom = [
        { id: 1, kelas: "Beginner", namaGuru: "Ust. Muhammad Rizki, S.Pd.", jumlahSiswa: 12, kapasitas: 20, siswa: [3, 6] },
        { id: 2, kelas: "Intermediate", namaGuru: "Ust. Ahmad Fauzi, M.Pd.", jumlahSiswa: 15, kapasitas: 25, siswa: [1, 4, 7] },
        { id: 3, kelas: "Advanced", namaGuru: "Ustzh. Siti Aminah, S.Pd.", jumlahSiswa: 10, kapasitas: 20, siswa: [2, 5, 8] },
        { id: 4, kelas: "Advanced", namaGuru: "Ustzh. Fatimah Azzahra, M.Pd.", jumlahSiswa: 8, kapasitas: 15, siswa: [] }
    ];

    // Data Absensi
    dataAbsensi = [
        { id: 1, tanggal: "2023-06-26", sesi: "Pagi (08.00 WIB)", nis: "2023001", nama: "Muhammad Rizki", kelas: "Intermediate", hadir: true, izin: false, alpa: false, sakit: false },
        { id: 2, tanggal: "2023-06-26", sesi: "Pagi (08.00 WIB)", nis: "2023002", nama: "Aisyah Nurhaliza", kelas: "Advanced", hadir: true, izin: false, alpa: false, sakit: false },
        { id: 3, tanggal: "2023-06-26", sesi: "Pagi (08.00 WIB)", nis: "2023003", nama: "Ahmad Syafiq", kelas: "Beginner", hadir: false, izin: true, alpa: false, sakit: false },
        { id: 4, tanggal: "2023-06-26", sesi: "Malam (20.00 WIB)", nis: "2023001", nama: "Muhammad Rizki", kelas: "Intermediate", hadir: true, izin: false, alpa: false, sakit: false },
        { id: 5, tanggal: "2023-06-25", sesi: "Pagi (08.00 WIB)", nis: "2023004", nama: "Fatimah Zahra", kelas: "Intermediate", hadir: false, izin: false, alpa: true, sakit: false },
        { id: 6, tanggal: "2023-06-25", sesi: "Pagi (08.00 WIB)", nis: "2023005", nama: "Abdullah Al-Farouq", kelas: "Advanced", hadir: false, izin: false, alpa: false, sakit: true }
    ];

    // Data Kelulusan
    dataKelulusan = [
        { id: 1, nis: "2022001", nama: "Abdul Rahman", alamat: "Jl. Sukses No. 10", tanggalKelulusan: "2023-01-15", generasi: "2022", noSertifikat: "CERT-2022-001" },
        { id: 2, nis: "2022002", nama: "Sarah Amelia", alamat: "Jl. Bahagia No. 20", tanggalKelulusan: "2023-01-15", generasi: "2022", noSertifikat: "CERT-2022-002" },
        { id: 3, nis: "2022003", nama: "Muhammad Ali", alamat: "Jl. Jaya No. 30", tanggalKelulusan: "2023-06-15", generasi: "2023", noSertifikat: "CERT-2023-001" },
        { id: 4, nis: "2022004", nama: "Fatimah Zahra", alamat: "Jl. Berkah No. 40", tanggalKelulusan: "2023-06-15", generasi: "2023", noSertifikat: "CERT-2023-002" }
    ];

    // Data Laporan
    dataLaporan = [
        { id: 1, bulan: "Januari 2023", kelas: "Beginner", jumlahSantri: 10, hadir: 85, izin: 5, alpa: 7, sakit: 3 },
        { id: 2, bulan: "Januari 2023", kelas: "Intermediate", jumlahSantri: 15, hadir: 90, izin: 3, alpa: 5, sakit: 2 },
        { id: 3, bulan: "Januari 2023", kelas: "Advanced", jumlahSantri: 12, hadir: 88, izin: 4, alpa: 6, sakit: 2 },
        { id: 4, bulan: "Februari 2023", kelas: "Beginner", jumlahSantri: 10, hadir: 87, izin: 4, alpa: 6, sakit: 3 },
        { id: 5, bulan: "Februari 2023", kelas: "Intermediate", jumlahSantri: 15, hadir: 92, izin: 2, alpa: 4, sakit: 2 },
        { id: 6, bulan: "Februari 2023", kelas: "Advanced", jumlahSantri: 12, hadir: 89, izin: 3, alpa: 5, sakit: 3 }
    ];

    updateDashboardStats();
    renderAllTables();
}

// Update statistik dashboard
function updateDashboardStats() {
    document.getElementById('totalGuru').textContent = dataGuru.length;
    document.getElementById('totalSantri').textContent = dataSantri.length;
    document.getElementById('totalRoom').textContent = dataRoom.length;
    document.getElementById('totalAbsensi').textContent = dataAbsensi.length;
    document.getElementById('totalLulus').textContent = dataKelulusan.length;
}

// Render semua tabel
function renderAllTables() {
    renderGuruTable();
    renderSantriTable();
    renderRoomTable();
    renderAbsensiTable();
    renderKelulusanTable();
    renderLaporanTable();
    renderChart();
}

// Render tabel guru
function renderGuruTable() {
    const tbody = document.getElementById('guruTableBody');
    tbody.innerHTML = '';
    
    dataGuru.forEach((guru, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${guru.nis}</td>
            <td>${guru.nama}</td>
            <td>${guru.jabatan}</td>
            <td>${guru.kelasMengajar}</td>
            <td>${guru.alamat}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editGuru(${guru.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="hapusGuru(${guru.id})">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Inisialisasi DataTable
    if ($.fn.DataTable.isDataTable('#tableGuru')) {
        $('#tableGuru').DataTable().destroy();
    }
    
    $('#tableGuru').DataTable({
        pageLength: 10,
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data per halaman",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            paginate: {
                first: "Pertama",
                last: "Terakhir",
                next: "Selanjutnya",
                previous: "Sebelumnya"
            }
        }
    });
}

// Render tabel santri
function renderSantriTable() {
    const tbody = document.getElementById('santriTableBody');
    tbody.innerHTML = '';
    
    dataSantri.forEach((santri, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${santri.nis}</td>
            <td>${santri.nama}</td>
            <td>${santri.jk}</td>
            <td>${santri.kelas}</td>
            <td>${santri.alamat}</td>
            <td>
                <button class="action-btn view-btn" onclick="lihatDetailSantri(${santri.id})">
                    <i class="fas fa-eye"></i> Detail
                </button>
                <button class="action-btn edit-btn" onclick="editSantri(${santri.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="hapusSantri(${santri.id})">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Inisialisasi DataTable
    if ($.fn.DataTable.isDataTable('#tableSantri')) {
        $('#tableSantri').DataTable().destroy();
    }
    
    $('#tableSantri').DataTable({
        pageLength: 10,
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data per halaman",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            paginate: {
                first: "Pertama",
                last: "Terakhir",
                next: "Selanjutnya",
                previous: "Sebelumnya"
            }
        }
    });
}

// Render tabel room
function renderRoomTable() {
    const tbody = document.getElementById('roomTableBody');
    tbody.innerHTML = '';
    
    dataRoom.forEach((room, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${room.kelas}</td>
            <td>${room.namaGuru}</td>
            <td>${room.jumlahSiswa}</td>
            <td>${room.kapasitas}</td>
            <td>
                <button class="action-btn view-btn" onclick="lihatDetailRoom(${room.id})">
                    <i class="fas fa-eye"></i> Detail
                </button>
                <button class="action-btn edit-btn" onclick="editRoom(${room.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="hapusRoom(${room.id})">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Inisialisasi DataTable
    if ($.fn.DataTable.isDataTable('#tableRoom')) {
        $('#tableRoom').DataTable().destroy();
    }
    
    $('#tableRoom').DataTable({
        pageLength: 10,
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data per halaman",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            paginate: {
                first: "Pertama",
                last: "Terakhir",
                next: "Selanjutnya",
                previous: "Sebelumnya"
            }
        }
    });
}

// Render tabel absensi
function renderAbsensiTable() {
    const tbody = document.getElementById('absensiTableBody');
    tbody.innerHTML = '';
    
    dataAbsensi.forEach((absensi, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${absensi.tanggal}</td>
            <td>${absensi.sesi}</td>
            <td>${absensi.nis}</td>
            <td>${absensi.nama}</td>
            <td>${absensi.kelas}</td>
            <td>${absensi.hadir ? '✓' : ''}</td>
            <td>${absensi.izin ? '✓' : ''}</td>
            <td>${absensi.alpa ? '✓' : ''}</td>
            <td>${absensi.sakit ? '✓' : ''}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editAbsensi(${absensi.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="hapusAbsensi(${absensi.id})">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Inisialisasi DataTable
    if ($.fn.DataTable.isDataTable('#tableAbsensi')) {
        $('#tableAbsensi').DataTable().destroy();
    }
    
    $('#tableAbsensi').DataTable({
        pageLength: 10,
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data per halaman",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            paginate: {
                first: "Pertama",
                last: "Terakhir",
                next: "Selanjutnya",
                previous: "Sebelumnya"
            }
        }
    });
}

// Render tabel kelulusan
function renderKelulusanTable() {
    const tbody = document.getElementById('kelulusanTableBody');
    tbody.innerHTML = '';
    
    dataKelulusan.forEach((kelulusan, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${kelulusan.nis}</td>
            <td>${kelulusan.nama}</td>
            <td>${kelulusan.alamat}</td>
            <td>${kelulusan.tanggalKelulusan}</td>
            <td>${kelulusan.generasi}</td>
            <td>${kelulusan.noSertifikat}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editKelulusan(${kelulusan.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="action-btn delete-btn" onclick="hapusKelulusan(${kelulusan.id})">
                    <i class="fas fa-trash"></i> Hapus
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    // Inisialisasi DataTable
    if ($.fn.DataTable.isDataTable('#tableKelulusan')) {
        $('#tableKelulusan').DataTable().destroy();
    }
    
    $('#tableKelulusan').DataTable({
        pageLength: 10,
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data per halaman",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            paginate: {
                first: "Pertama",
                last: "Terakhir",
                next: "Selanjutnya",
                previous: "Sebelumnya"
            }
        }
    });
}

// Render tabel laporan
function renderLaporanTable() {
    const tbody = document.getElementById('laporanTableBody');
    tbody.innerHTML = '';
    
    dataLaporan.forEach((laporan, index) => {
        const rataRata = ((laporan.hadir + laporan.izin) / 2).toFixed(1);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${laporan.bulan}</td>
            <td>${laporan.kelas}</td>
            <td>${laporan.jumlahSantri}</td>
            <td>${laporan.hadir}%</td>
            <td>${laporan.izin}%</td>
            <td>${laporan.alpa}%</td>
            <td>${laporan.sakit}%</td>
            <td>${rataRata}%</td>
        `;
        tbody.appendChild(row);
    });
    
    // Inisialisasi DataTable
    if ($.fn.DataTable.isDataTable('#tableLaporan')) {
        $('#tableLaporan').DataTable().destroy();
    }
    
    $('#tableLaporan').DataTable({
        pageLength: 10,
        language: {
            search: "Cari:",
            lengthMenu: "Tampilkan _MENU_ data per halaman",
            info: "Menampilkan _START_ sampai _END_ dari _TOTAL_ data",
            paginate: {
                first: "Pertama",
                last: "Terakhir",
                next: "Selanjutnya",
                previous: "Sebelumnya"
            }
        }
    });
}

// Render chart untuk laporan
function renderChart() {
    const ctx = document.getElementById('chartLaporan').getContext('2d');
    
    // Siapkan data untuk chart
    const labels = dataLaporan.map(l => l.bulan + ' - ' + l.kelas);
    const hadirData = dataLaporan.map(l => l.hadir);
    const izinData = dataLaporan.map(l => l.izin);
    const alpaData = dataLaporan.map(l => l.alpa);
    const sakitData = dataLaporan.map(l => l.sakit);
    
    if (window.laporanChart) {
        window.laporanChart.destroy();
    }
    
    window.laporanChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Hadir (%)',
                    data: hadirData,
                    backgroundColor: '#2ECC71',
                    borderColor: '#27AE60',
                    borderWidth: 1
                },
                {
                    label: 'Izin (%)',
                    data: izinData,
                    backgroundColor: '#3498DB',
                    borderColor: '#2980B9',
                    borderWidth: 1
                },
                {
                    label: 'Alpa (%)',
                    data: alpaData,
                    backgroundColor: '#F39C12',
                    borderColor: '#D68910',
                    borderWidth: 1
                },
                {
                    label: 'Sakit (%)',
                    data: sakitData,
                    backgroundColor: '#E74C3C',
                    borderColor: '#C0392B',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Persentase (%)'
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Statistik Kehadiran Santri'
                }
            }
        }
    });
}

// Fungsi untuk guru
function tambahGuru() {
    document.getElementById('modalGuruTitle').textContent = 'Tambah Guru Baru';
    document.getElementById('guruId').value = '';
    document.getElementById('modalNis').value = '';
    document.getElementById('modalNamaGuru').value = '';
    document.getElementById('modalJabatan').value = '';
    document.getElementById('modalKelasMengajar').value = '';
    document.getElementById('modalAlamatGuru').value = '';
    document.getElementById('modalGuru').style.display = 'flex';
}

function editGuru(id) {
    const guru = dataGuru.find(g => g.id === id);
    if (guru) {
        document.getElementById('modalGuruTitle').textContent = 'Edit Data Guru';
        document.getElementById('guruId').value = guru.id;
        document.getElementById('modalNis').value = guru.nis;
        document.getElementById('modalNamaGuru').value = guru.nama;
        document.getElementById('modalJabatan').value = guru.jabatan;
        document.getElementById('modalKelasMengajar').value = guru.kelasMengajar;
        document.getElementById('modalAlamatGuru').value = guru.alamat;
        document.getElementById('modalGuru').style.display = 'flex';
    }
}

function hapusGuru(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data guru ini?')) {
        dataGuru = dataGuru.filter(g => g.id !== id);
        renderGuruTable();
        updateDashboardStats();
        alert('Data guru berhasil dihapus!');
    }
}

// Fungsi untuk santri
function tambahSantri() {
    document.getElementById('modalSantriTitle').textContent = 'Tambah Santri Baru';
    document.getElementById('santriId').value = '';
    document.getElementById('modalNisSantri').value = '';
    document.getElementById('modalNamaSantri').value = '';
    document.getElementById('modalJenisKelamin').value = '';
    document.getElementById('modalKelasSantri').value = '';
    document.getElementById('modalAlamatSantri').value = '';
    document.getElementById('modalSantri').style.display = 'flex';
}

function editSantri(id) {
    const santri = dataSantri.find(s => s.id === id);
    if (santri) {
        document.getElementById('modalSantriTitle').textContent = 'Edit Data Santri';
        document.getElementById('santriId').value = santri.id;
        document.getElementById('modalNisSantri').value = santri.nis;
        document.getElementById('modalNamaSantri').value = santri.nama;
        document.getElementById('modalJenisKelamin').value = santri.jk;
        document.getElementById('modalKelasSantri').value = santri.kelas;
        document.getElementById('modalAlamatSantri').value = santri.alamat;
        document.getElementById('modalSantri').style.display = 'flex';
    }
}

function hapusSantri(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data santri ini?')) {
        dataSantri = dataSantri.filter(s => s.id !== id);
        renderSantriTable();
        updateDashboardStats();
        alert('Data santri berhasil dihapus!');
    }
}

function lihatDetailSantri(id) {
    const santri = dataSantri.find(s => s.id === id);
    if (santri) {
        alert(`Detail Santri:\n\nNIS: ${santri.nis}\nNama: ${santri.nama}\nJenis Kelamin: ${santri.jk}\nKelas: ${santri.kelas}\nAlamat: ${santri.alamat}`);
    }
}

// Fungsi untuk room
function tambahRoom() {
    document.getElementById('modalRoomTitle').textContent = 'Tambah Room Baru';
    document.getElementById('roomId').value = '';
    document.getElementById('modalKelasRoom').value = '';
    document.getElementById('modalNamaGuruRoom').innerHTML = '<option value="">Pilih Guru</option>';
    
    // Isi opsi guru
    dataGuru.forEach(guru => {
        const option = document.createElement('option');
        option.value = guru.nama;
        option.textContent = guru.nama;
        document.getElementById('modalNamaGuruRoom').appendChild(option);
    });
    
    // Isi opsi siswa
    document.getElementById('modalTambahkanSiswa').innerHTML = '';
    dataSantri.forEach(santri => {
        const option = document.createElement('option');
        option.value = santri.id;
        option.textContent = `${santri.nis} - ${santri.nama}`;
        document.getElementById('modalTambahkanSiswa').appendChild(option);
    });
    
    document.getElementById('modalKapasitasRoom').value = 25;
    document.getElementById('modalJumlahSiswa').value = 0;
    document.getElementById('modalRoom').style.display = 'flex';
}

function editRoom(id) {
    const room = dataRoom.find(r => r.id === id);
    if (room) {
        document.getElementById('modalRoomTitle').textContent = 'Edit Data Room';
        document.getElementById('roomId').value = room.id;
        document.getElementById('modalKelasRoom').value = room.kelas;
        
        // Isi opsi guru
        document.getElementById('modalNamaGuruRoom').innerHTML = '<option value="">Pilih Guru</option>';
        dataGuru.forEach(guru => {
            const option = document.createElement('option');
            option.value = guru.nama;
            option.textContent = guru.nama;
            if (guru.nama === room.namaGuru) {
                option.selected = true;
            }
            document.getElementById('modalNamaGuruRoom').appendChild(option);
        });
        
        // Isi opsi siswa
        document.getElementById('modalTambahkanSiswa').innerHTML = '';
        dataSantri.forEach(santri => {
            const option = document.createElement('option');
            option.value = santri.id;
            option.textContent = `${santri.nis} - ${santri.nama}`;
            if (room.siswa.includes(santri.id)) {
                option.selected = true;
            }
            document.getElementById('modalTambahkanSiswa').appendChild(option);
        });
        
        document.getElementById('modalKapasitasRoom').value = room.kapasitas;
        document.getElementById('modalJumlahSiswa').value = room.jumlahSiswa;
        document.getElementById('modalRoom').style.display = 'flex';
    }
}

function hapusRoom(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data room ini?')) {
        dataRoom = dataRoom.filter(r => r.id !== id);
        renderRoomTable();
        updateDashboardStats();
        alert('Data room berhasil dihapus!');
    }
}

function lihatDetailRoom(id) {
    const room = dataRoom.find(r => r.id === id);
    if (room) {
        let siswaList = 'Tidak ada siswa';
        if (room.siswa.length > 0) {
            const siswaNames = room.siswa.map(siswaId => {
                const santri = dataSantri.find(s => s.id === siswaId);
                return santri ? santri.nama : 'Tidak diketahui';
            });
            siswaList = siswaNames.join(', ');
        }
        
        alert(`Detail Room:\n\nKelas: ${room.kelas}\nNama Guru: ${room.namaGuru}\nJumlah Siswa: ${room.jumlahSiswa}\nKapasitas: ${room.kapasitas}\nSiswa: ${siswaList}`);
    }
}

// Fungsi untuk kelulusan
function tambahKelulusan() {
    document.getElementById('modalKelulusanTitle').textContent = 'Tambah Kelulusan';
    document.getElementById('kelulusanId').value = '';
    document.getElementById('modalPilihSantri').innerHTML = '<option value="">Pilih Santri</option>';
    
    // Isi opsi santri
    dataSantri.forEach(santri => {
        // Cek apakah santri sudah lulus
        const sudahLulus = dataKelulusan.some(k => k.nis === santri.nis);
        if (!sudahLulus) {
            const option = document.createElement('option');
            option.value = santri.id;
            option.textContent = `${santri.nis} - ${santri.nama}`;
            document.getElementById('modalPilihSantri').appendChild(option);
        }
    });
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('modalTanggalKelulusan').value = today;
    document.getElementById('modalGenerasi').value = '';
    document.getElementById('modalNoSertifikat').value = '';
    document.getElementById('modalKelulusan').style.display = 'flex';
}

function editKelulusan(id) {
    const kelulusan = dataKelulusan.find(k => k.id === id);
    if (kelulusan) {
        document.getElementById('modalKelulusanTitle').textContent = 'Edit Data Kelulusan';
        document.getElementById('kelulusanId').value = kelulusan.id;
        
        // Isi opsi santri
        document.getElementById('modalPilihSantri').innerHTML = '<option value="">Pilih Santri</option>';
        const santri = dataSantri.find(s => s.nis === kelulusan.nis);
        if (santri) {
            const option = document.createElement('option');
            option.value = santri.id;
            option.textContent = `${santri.nis} - ${santri.nama}`;
            option.selected = true;
            document.getElementById('modalPilihSantri').appendChild(option);
        }
        
        document.getElementById('modalTanggalKelulusan').value = kelulusan.tanggalKelulusan;
        document.getElementById('modalGenerasi').value = kelulusan.generasi;
        document.getElementById('modalNoSertifikat').value = kelulusan.noSertifikat;
        document.getElementById('modalKelulusan').style.display = 'flex';
    }
}

function hapusKelulusan(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data kelulusan ini?')) {
        dataKelulusan = dataKelulusan.filter(k => k.id !== id);
        renderKelulusanTable();
        updateDashboardStats();
        alert('Data kelulusan berhasil dihapus!');
    }
}

// Fungsi untuk absensi
function tambahAbsensi() {
    document.getElementById('modalAbsensiTitle').textContent = 'Buat Absensi Baru';
    document.getElementById('absensiId').value = '';
    
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('modalTanggalAbsensi').value = today;
    document.getElementById('modalSesiAbsensi').value = '';
    document.getElementById('modalKelasAbsensi').value = '';
    
    // Isi opsi guru
    document.getElementById('modalGuruAbsensi').innerHTML = '<option value="">Pilih Guru</option>';
    dataGuru.forEach(guru => {
        const option = document.createElement('option');
        option.value = guru.nama;
        option.textContent = guru.nama;
        document.getElementById('modalGuruAbsensi').appendChild(option);
    });
    
    // Kosongkan daftar santri
    document.getElementById('daftarSantriAbsensi').innerHTML = '';
    document.getElementById('modalAbsensi').style.display = 'flex';
}

function editAbsensi(id) {
    const absensi = dataAbsensi.find(a => a.id === id);
    if (absensi) {
        document.getElementById('modalAbsensiTitle').textContent = 'Edit Absensi';
        document.getElementById('absensiId').value = absensi.id;
        document.getElementById('modalTanggalAbsensi').value = absensi.tanggal;
        document.getElementById('modalSesiAbsensi').value = absensi.sesi;
        document.getElementById('modalKelasAbsensi').value = absensi.kelas;
        
        // Isi opsi guru
        document.getElementById('modalGuruAbsensi').innerHTML = '<option value="">Pilih Guru</option>';
        dataGuru.forEach(guru => {
            const option = document.createElement('option');
            option.value = guru.nama;
            option.textContent = guru.nama;
            if (guru.nama === absensi.guru) {
                option.selected = true;
            }
            document.getElementById('modalGuruAbsensi').appendChild(option);
        });
        
        // Tampilkan daftar santri
        renderDaftarSantriAbsensi(absensi.kelas, absensi);
        document.getElementById('modalAbsensi').style.display = 'flex';
    }
}

function hapusAbsensi(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data absensi ini?')) {
        dataAbsensi = dataAbsensi.filter(a => a.id !== id);
        renderAbsensiTable();
        updateDashboardStats();
        alert('Data absensi berhasil dihapus!');
    }
}

function renderDaftarSantriAbsensi(kelas, absensiData = null) {
    const container = document.getElementById('daftarSantriAbsensi');
    container.innerHTML = '<h4>Daftar Santri</h4>';
    
    // Filter santri berdasarkan kelas
    const santriKelas = dataSantri.filter(s => s.kelas === kelas);
    
    santriKelas.forEach(santri => {
        const div = document.createElement('div');
        div.className = 'form-row';
        div.innerHTML = `
            <div class="form-group">
                <label>${santri.nis} - ${santri.nama}</label>
                <div class="absensi-options">
                    <div class="absensi-option">
                        <input type="radio" id="hadir_${santri.id}" name="status_${santri.id}" value="hadir" 
                            ${absensiData && absensiData.nis === santri.nis && absensiData.hadir ? 'checked' : ''}>
                        <label for="hadir_${santri.id}">Hadir</label>
                    </div>
                    <div class="absensi-option">
                        <input type="radio" id="izin_${santri.id}" name="status_${santri.id}" value="izin"
                            ${absensiData && absensiData.nis === santri.nis && absensiData.izin ? 'checked' : ''}>
                        <label for="izin_${santri.id}">Izin</label>
                    </div>
                    <div class="absensi-option">
                        <input type="radio" id="alpa_${santri.id}" name="status_${santri.id}" value="alpa"
                            ${absensiData && absensiData.nis === santri.nis && absensiData.alpa ? 'checked' : ''}>
                        <label for="alpa_${santri.id}">Alpa</label>
                    </div>
                    <div class="absensi-option">
                        <input type="radio" id="sakit_${santri.id}" name="status_${santri.id}" value="sakit"
                            ${absensiData && absensiData.nis === santri.nis && absensiData.sakit ? 'checked' : ''}>
                        <label for="sakit_${santri.id}">Sakit</label>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

// Update tanggal dan waktu realtime
function updateDateTime() {
    const now = new Date();
    
    // Format tanggal
    const optionsDate = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = now.toLocaleDateString('id-ID', optionsDate);
    
    // Format waktu
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const formattedTime = `${hours}:${minutes}:${seconds}`;
    
    // Update elemen HTML
    document.getElementById('currentDate').textContent = formattedDate;
    document.getElementById('currentTime').textContent = formattedTime;
}

// Login function
function login(username, password) {
    const correctUsername = "bidangpendidikanfma";
    const correctPassword = "Englishclass";
    
    return username === correctUsername && password === correctPassword;
}

// Toggle menu aktif
function setActiveMenu(menuId) {
    // Hapus kelas aktif dari semua menu
    const menuItems = document.querySelectorAll('.nav-menu a');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Tambahkan kelas aktif ke menu yang dipilih
    const activeMenuItem = document.getElementById(menuId);
    if (activeMenuItem) {
        activeMenuItem.classList.add('active');
    }
    
    // Update breadcrumb
    const breadcrumb = document.getElementById('breadcrumb');
    const menuText = activeMenuItem ? activeMenuItem.textContent.trim() : 'Dashboard';
    breadcrumb.textContent = menuText;
}

// Tampilkan konten berdasarkan menu yang dipilih
function showContent(contentId) {
    // Sembunyikan semua konten
    const contentSections = document.querySelectorAll('#contentArea > div');
    contentSections.forEach(section => {
        section.classList.add('hidden');
    });
    
    // Tampilkan konten yang dipilih
    const activeContent = document.getElementById(contentId);
    if (activeContent) {
        activeContent.classList.remove('hidden');
    }
    
    // Update judul konten
    const contentHeader = document.querySelector('.content-header h2');
    const menuItems = {
        'dashboardContent': 'Dashboard',
        'guruContent': 'Data Guru',
        'santriContent': 'Data Santri',
        'roomContent': 'Data Room',
        'absensiContent': 'Absensi',
        'laporanContent': 'Laporan',
        'kelulusanContent': 'Kelulusan',
        'pengaturanContent': 'Pengaturan'
    };
    
    const iconClass = {
        'dashboardContent': 'fas fa-tachometer-alt',
        'guruContent': 'fas fa-chalkboard-teacher',
        'santriContent': 'fas fa-user-graduate',
        'roomContent': 'fas fa-door-open',
        'absensiContent': 'fas fa-clipboard-check',
        'laporanContent': 'fas fa-chart-bar',
        'kelulusanContent': 'fas fa-award',
        'pengaturanContent': 'fas fa-cog'
    };
    
    if (contentId in menuItems) {
        contentHeader.innerHTML = `<i class="${iconClass[contentId]}"></i> ${menuItems[contentId]}`;
    }
}

// Toggle sidebar mobile
function toggleMobileSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('mobileOverlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Event Listeners saat DOM siap
document.addEventListener('DOMContentLoaded', function() {
    // Update waktu setiap detik
    updateDateTime();
    setInterval(updateDateTime, 1000);
    
    // Cek apakah sudah login
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    
    if (loggedIn) {
        document.getElementById('loginPage').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        initializeData();
    }
    
    // Login form submit
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorElement = document.getElementById('loginError');
        
        if (login(username, password)) {
            // Login berhasil
            localStorage.setItem('isLoggedIn', 'true');
            document.getElementById('loginPage').classList.add('hidden');
            document.getElementById('app').classList.remove('hidden');
            initializeData();
            
            // Reset form
            document.getElementById('loginForm').reset();
            errorElement.style.display = 'none';
        } else {
            // Login gagal
            errorElement.style.display = 'block';
            document.getElementById('password').value = '';
        }
    });
    
    // Menu navigation
    const menuLinks = [
        'dashboardLink', 'guruLink', 'santriLink', 'roomLink', 
        'absensiLink', 'laporanLink', 'kelulusanLink', 'pengaturanLink'
    ];
    
    menuLinks.forEach(linkId => {
        document.getElementById(linkId).addEventListener('click', function(e) {
            e.preventDefault();
            
            // Dapatkan ID konten dari ID link
            const contentId = linkId.replace('Link', 'Content');
            
            // Set menu aktif
            setActiveMenu(linkId);
            
            // Tampilkan konten
            showContent(contentId);
            
            // Tutup sidebar di mobile
            if (window.innerWidth <= 1024) {
                toggleMobileSidebar();
            }
        });
    });
    
    // Dashboard cards click
    document.querySelectorAll('.card[data-link]').forEach(card => {
        card.addEventListener('click', function() {
            const link = this.getAttribute('data-link');
            const linkId = link + 'Link';
            const contentId = link + 'Content';
            
            // Set menu aktif
            setActiveMenu(linkId);
            
            // Tampilkan konten
            showContent(contentId);
        });
    });
    
    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('isLoggedIn');
        document.getElementById('app').classList.add('hidden');
        document.getElementById('loginPage').classList.remove('hidden');
    });
    
    // Mobile menu button
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileOverlay = document.getElementById('mobileOverlay');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileSidebar);
        mobileOverlay.addEventListener('click', toggleMobileSidebar);
    }
    
    // Tampilkan mobile menu button di layar kecil
    function checkScreenSize() {
        if (window.innerWidth <= 1024) {
            document.getElementById('sidebar').classList.add('mobile-sidebar');
            mobileMenuBtn.classList.remove('hidden');
        } else {
            document.getElementById('sidebar').classList.remove('mobile-sidebar');
            mobileMenuBtn.classList.add('hidden');
            
            // Pastikan sidebar dan overlay tidak aktif
            document.getElementById('sidebar').classList.remove('active');
            mobileOverlay.classList.remove('active');
        }
    }
    
    // Cek ukuran layar saat load dan saat resize
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    // Event listeners untuk tombol tambah
    document.getElementById('tambahGuruBtn').addEventListener('click', tambahGuru);
    document.getElementById('tambahSantriBtn').addEventListener('click', tambahSantri);
    document.getElementById('tambahRoomBtn').addEventListener('click', tambahRoom);
    document.getElementById('tambahKelulusanBtn').addEventListener('click', tambahKelulusan);
    document.getElementById('tambahAbsensiBtn').addEventListener('click', tambahAbsensi);
    
    // Event listeners untuk tombol close modal
    document.getElementById('closeModalGuru').addEventListener('click', function() {
        document.getElementById('modalGuru').style.display = 'none';
    });
    
    document.getElementById('closeModalSantri').addEventListener('click', function() {
        document.getElementById('modalSantri').style.display = 'none';
    });
    
    document.getElementById('closeModalRoom').addEventListener('click', function() {
        document.getElementById('modalRoom').style.display = 'none';
    });
    
    document.getElementById('closeModalKelulusan').addEventListener('click', function() {
        document.getElementById('modalKelulusan').style.display = 'none';
    });
    
    document.getElementById('closeModalAbsensi').addEventListener('click', function() {
        document.getElementById('modalAbsensi').style.display = 'none';
    });
    
    // Event listeners untuk form modal
    document.getElementById('formModalGuru').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('guruId').value;
        const nis = document.getElementById('modalNis').value;
        const nama = document.getElementById('modalNamaGuru').value;
        const jabatan = document.getElementById('modalJabatan').value;
        const kelasMengajar = document.getElementById('modalKelasMengajar').value;
        const alamat = document.getElementById('modalAlamatGuru').value;
        
        if (id) {
            // Edit data guru
            const index = dataGuru.findIndex(g => g.id === parseInt(id));
            if (index !== -1) {
                dataGuru[index] = {
                    id: parseInt(id),
                    nis,
                    nama,
                    jabatan,
                    kelasMengajar,
                    alamat
                };
                alert('Data guru berhasil diupdate!');
            }
        } else {
            // Tambah data guru baru
            const newId = dataGuru.length > 0 ? Math.max(...dataGuru.map(g => g.id)) + 1 : 1;
            dataGuru.push({
                id: newId,
                nis,
                nama,
                jabatan,
                kelasMengajar,
                alamat
            });
            alert('Data guru berhasil ditambahkan!');
        }
        
        document.getElementById('modalGuru').style.display = 'none';
        renderGuruTable();
        updateDashboardStats();
        this.reset();
    });
    
    document.getElementById('formModalSantri').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('santriId').value;
        const nis = document.getElementById('modalNisSantri').value;
        const nama = document.getElementById('modalNamaSantri').value;
        const jk = document.getElementById('modalJenisKelamin').value;
        const kelas = document.getElementById('modalKelasSantri').value;
        const alamat = document.getElementById('modalAlamatSantri').value;
        
        if (id) {
            // Edit data santri
            const index = dataSantri.findIndex(s => s.id === parseInt(id));
            if (index !== -1) {
                dataSantri[index] = {
                    id: parseInt(id),
                    nis,
                    nama,
                    jk,
                    kelas,
                    alamat
                };
                alert('Data santri berhasil diupdate!');
            }
        } else {
            // Tambah data santri baru
            const newId = dataSantri.length > 0 ? Math.max(...dataSantri.map(s => s.id)) + 1 : 1;
            dataSantri.push({
                id: newId,
                nis,
                nama,
                jk,
                kelas,
                alamat
            });
            alert('Data santri berhasil ditambahkan!');
        }
        
        document.getElementById('modalSantri').style.display = 'none';
        renderSantriTable();
        updateDashboardStats();
        this.reset();
    });
    
    document.getElementById('formModalRoom').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('roomId').value;
        const kelas = document.getElementById('modalKelasRoom').value;
        const namaGuru = document.getElementById('modalNamaGuruRoom').value;
        const kapasitas = parseInt(document.getElementById('modalKapasitasRoom').value);
        
        // Hitung jumlah siswa yang dipilih
        const siswaSelect = document.getElementById('modalTambahkanSiswa');
        const selectedSiswa = Array.from(siswaSelect.selectedOptions).map(option => parseInt(option.value));
        const jumlahSiswa = selectedSiswa.length;
        
        if (id) {
            // Edit data room
            const index = dataRoom.findIndex(r => r.id === parseInt(id));
            if (index !== -1) {
                dataRoom[index] = {
                    id: parseInt(id),
                    kelas,
                    namaGuru,
                    jumlahSiswa,
                    kapasitas,
                    siswa: selectedSiswa
                };
                alert('Data room berhasil diupdate!');
            }
        } else {
            // Tambah data room baru
            const newId = dataRoom.length > 0 ? Math.max(...dataRoom.map(r => r.id)) + 1 : 1;
            dataRoom.push({
                id: newId,
                kelas,
                namaGuru,
                jumlahSiswa,
                kapasitas,
                siswa: selectedSiswa
            });
            alert('Data room berhasil ditambahkan!');
        }
        
        document.getElementById('modalRoom').style.display = 'none';
        renderRoomTable();
        updateDashboardStats();
        this.reset();
    });
    
    document.getElementById('formModalKelulusan').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('kelulusanId').value;
        const santriId = document.getElementById('modalPilihSantri').value;
        const tanggalKelulusan = document.getElementById('modalTanggalKelulusan').value;
        const generasi = document.getElementById('modalGenerasi').value;
        const noSertifikat = document.getElementById('modalNoSertifikat').value;
        
        // Cari data santri berdasarkan ID
        const santri = dataSantri.find(s => s.id === parseInt(santriId));
        if (!santri) {
            alert('Santri tidak ditemukan!');
            return;
        }
        
        if (id) {
            // Edit data kelulusan
            const index = dataKelulusan.findIndex(k => k.id === parseInt(id));
            if (index !== -1) {
                dataKelulusan[index] = {
                    id: parseInt(id),
                    nis: santri.nis,
                    nama: santri.nama,
                    alamat: santri.alamat,
                    tanggalKelulusan,
                    generasi,
                    noSertifikat
                };
                alert('Data kelulusan berhasil diupdate!');
            }
        } else {
            // Tambah data kelulusan baru
            const newId = dataKelulusan.length > 0 ? Math.max(...dataKelulusan.map(k => k.id)) + 1 : 1;
            dataKelulusan.push({
                id: newId,
                nis: santri.nis,
                nama: santri.nama,
                alamat: santri.alamat,
                tanggalKelulusan,
                generasi,
                noSertifikat
            });
            alert('Data kelulusan berhasil ditambahkan!');
        }
        
        document.getElementById('modalKelulusan').style.display = 'none';
        renderKelulusanTable();
        updateDashboardStats();
        this.reset();
    });
    
    document.getElementById('formModalAbsensi').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const id = document.getElementById('absensiId').value;
        const tanggal = document.getElementById('modalTanggalAbsensi').value;
        const sesi = document.getElementById('modalSesiAbsensi').value;
        const kelas = document.getElementById('modalKelasAbsensi').value;
        const guru = document.getElementById('modalGuruAbsensi').value;
        
        // Ambil data absensi untuk semua santri dalam kelas
        const santriKelas = dataSantri.filter(s => s.kelas === kelas);
        let absensiData = [];
        
        santriKelas.forEach(santri => {
            const hadir = document.getElementById(`hadir_${santri.id}`)?.checked || false;
            const izin = document.getElementById(`izin_${santri.id}`)?.checked || false;
            const alpa = document.getElementById(`alpa_${santri.id}`)?.checked || false;
            const sakit = document.getElementById(`sakit_${santri.id}`)?.checked || false;
            
            // Hanya simpan jika ada status yang dipilih
            if (hadir || izin || alpa || sakit) {
                absensiData.push({
                    id: id ? parseInt(id) + santri.id : Date.now() + santri.id,
                    tanggal,
                    sesi,
                    nis: santri.nis,
                    nama: santri.nama,
                    kelas,
                    guru,
                    hadir,
                    izin,
                    alpa,
                    sakit
                });
            }
        });
        
        // Hapus data absensi lama jika edit
        if (id) {
            dataAbsensi = dataAbsensi.filter(a => !(a.tanggal === tanggal && a.sesi === sesi && a.kelas === kelas));
        }
        
        // Tambahkan data absensi baru
        dataAbsensi.push(...absensiData);
        
        alert('Absensi berhasil disimpan!');
        document.getElementById('modalAbsensi').style.display = 'none';
        renderAbsensiTable();
        updateDashboardStats();
        this.reset();
    });
    
    // Event listener untuk perubahan kelas pada form absensi
    document.getElementById('modalKelasAbsensi').addEventListener('change', function() {
        const kelas = this.value;
        if (kelas) {
            renderDaftarSantriAbsensi(kelas);
        }
    });
    
    // Event listener untuk form logo
    document.getElementById('formLogo').addEventListener('submit', function(e) {
        e.preventDefault();
        const fileInput = document.getElementById('logoUpload');
        
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            
            // Validasi ukuran file (maksimal 2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert('Ukuran file terlalu besar. Maksimal 2MB.');
                return;
            }
            
            // Validasi tipe file
            const validTypes = ['image/jpeg', 'image/png', 'image/gif'];
            if (!validTypes.includes(file.type)) {
                alert('Format file tidak didukung. Gunakan JPG, PNG, atau GIF.');
                return;
            }
            
            // Simulasi upload logo
            const reader = new FileReader();
            reader.onload = function(e) {
                const logoContainer = document.getElementById('logoContainer');
                logoContainer.innerHTML = `<img src="${e.target.result}" alt="Logo Pesantren">`;
                alert('Logo berhasil diubah!');
            };
            reader.readAsDataURL(file);
        } else {
            alert('Pilih file logo terlebih dahulu.');
        }
    });
    
    // Event listener untuk form pengaturan akun
    document.getElementById('formAkun').addEventListener('submit', function(e) {
        e.preventDefault();
        const passwordBaru = document.getElementById('passwordBaru').value;
        const konfirmasiPassword = document.getElementById('konfirmasiPassword').value;
        
        if (passwordBaru && passwordBaru !== konfirmasiPassword) {
            alert('Password baru dan konfirmasi password tidak cocok!');
            return;
        }
        
        alert('Pengaturan akun berhasil diperbarui!');
        this.reset();
    });
    
    // Event listeners untuk tombol export
    document.getElementById('exportGuru').addEventListener('click', function() {
        exportToExcel('Data Guru', dataGuru);
    });
    
    document.getElementById('exportSantri').addEventListener('click', function() {
        exportToExcel('Data Santri', dataSantri);
    });
    
    document.getElementById('exportRoom').addEventListener('click', function() {
        exportToExcel('Data Room', dataRoom);
    });
    
    document.getElementById('exportAbsensi').addEventListener('click', function() {
        exportToExcel('Data Absensi', dataAbsensi);
    });
    
    document.getElementById('exportKelulusan').addEventListener('click', function() {
        exportToExcel('Data Kelulusan', dataKelulusan);
    });
    
    document.getElementById('exportLaporan').addEventListener('click', function() {
        exportToExcel('Data Laporan', dataLaporan);
    });
    
    // Event listeners untuk tombol print
    const printButtons = ['printGuru', 'printSantri', 'printRoom', 'printAbsensi', 'printKelulusan', 'printLaporan'];
    printButtons.forEach(btnId => {
        document.getElementById(btnId).addEventListener('click', function() {
            window.print();
        });
    });
});

// Fungsi untuk export data ke Excel (simulasi)
function exportToExcel(namaFile, data) {
    if (data.length === 0) {
        alert('Tidak ada data untuk diexport!');
        return;
    }
    
    // Simulasi export ke Excel
    let csvContent = "data:text/csv;charset=utf-8,";
    
    // Ambil headers dari objek pertama
    const headers = Object.keys(data[0]);
    csvContent += headers.join(",") + "\r\n";
    
    // Tambahkan data
    data.forEach(item => {
        const row = headers.map(header => {
            return typeof item[header] === 'string' ? `"${item[header]}"` : item[header];
        });
        csvContent += row.join(",") + "\r\n";
    });
    
    // Buat link untuk download
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${namaFile}_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert(`Data ${namaFile} berhasil diexport!`);
}