Chart.defaults.font.family = "'Poppins', sans-serif"; 
const TAHUN_AKHIR = 2026;
const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const UTAMA = '#e76f51', MUDA = '#8fbfb8';
let data = [];
const grafik = {};
const el = id => document.getElementById(id);
const dasar = { responsive: true, maintainAspectRatio: false };
const tanpaLegenda = { legend: { display: false } };
const judul = teks => ({ display: true, text: teks });
const angka = n => n.toLocaleString('id-ID');
Chart.defaults.color = '#24403d';

function olah(hasil) {
  const kolom = hasil.meta.fields || [];
  const cari = pola => kolom.find(k => pola.test(k));
  const kTahun = cari(/^(year|tahun)$/i) || cari(/month|date|period/i);
  const kBulan = cari(/^(month|bulan)$/i) || cari(/month|date|period/i);
  const kProv = cari(/^province$|province_name|provinsi/i) || cari(/province(?!.*(id|code))/i);
  const kNilai = cari(/^hotspots$/i) || cari(/^(snpp|hotspot)/i);
  if (!kTahun || !kProv || !kNilai) {
    el('status').textContent = 'Nama kolom tidak cocok. Kolom di file: ' + kolom.join(', ');
    return;
  }
  data = hasil.data.map(b => {
    const teks = String(b[kBulan] || '');
    return {
      tahun: parseInt(String(b[kTahun]).slice(0, 4), 10),
      bulan: parseInt(/^\d{4}-/.test(teks) ? teks.slice(5, 7) : teks, 10),
      provinsi: b[kProv],
      nilai: Number(b[kNilai]) || 0
    };
  }).filter(b => b.tahun && b.provinsi);
  el('status').textContent = '';
  el('berkas').hidden = true;
  gambar();
}

function jumlahkan(baris, kunci) {
  const total = {};
  baris.forEach(b => total[b[kunci]] = (total[b[kunci]] || 0) + b.nilai);
  return total;
}

const sorot = nilai => nilai.map(n => n === Math.max(...nilai) ? UTAMA : MUDA);

function buat(id, config) {
  if (grafik[id]) grafik[id].destroy();
  grafik[id] = new Chart(el(id), config);
}

function gambar() {
  const awal = TAHUN_AKHIR - Number(el('rentang').value) + 1;
  const pilih = data.filter(b => b.tahun >= awal && b.tahun <= TAHUN_AKHIR);
  const perTahun = jumlahkan(pilih, 'tahun');
  const perBulan = jumlahkan(pilih, 'bulan');
  const musim = BULAN.map((_, i) => perBulan[i + 1] || 0);
  const urut = Object.entries(jumlahkan(pilih, 'provinsi')).sort((a, b) => b[1] - a[1]);
  const total = urut.reduce((s, p) => s + p[1], 0);

  el('total').textContent = angka(total);
  el('tahun').textContent = Object.entries(perTahun).sort((a, b) => b[1] - a[1])[0][0];
  el('bulan').textContent = BULAN[musim.indexOf(Math.max(...musim))];
  el('provinsi').textContent = urut[0][0];

  const sumbu = x => ({ x: { title: judul(x), grid: { display: false } }, y: { beginAtZero: true, title: judul('Titik panas') } });

  buat('line', {
    type: 'line',
    data: { labels: Object.keys(perTahun), datasets: [{ label: 'Titik panas', data: Object.values(perTahun), borderColor: UTAMA, backgroundColor: '#e76f5133', pointBackgroundColor: UTAMA, pointRadius: 5 }] },
    options: { ...dasar, plugins: tanpaLegenda, scales: sumbu('Tahun') }
  });

  buat('musim', {
    type: 'bar',
    data: { labels: BULAN, datasets: [{ label: 'Titik panas', data: musim, backgroundColor: sorot(musim) }] },
    options: { ...dasar, plugins: tanpaLegenda, scales: sumbu('Bulan (gabungan semua tahun terpilih)') }
  });

  const top = urut.slice(0, 10);
  buat('bar', {
    type: 'bar',
    data: { labels: top.map(p => p[0]), datasets: [{ label: 'Titik panas', data: top.map(p => p[1]), backgroundColor: sorot(top.map(p => p[1])) }] },
    options: { ...dasar, indexAxis: 'y', plugins: tanpaLegenda, scales: { x: { beginAtZero: true, title: judul('Titik panas') }, y: { title: judul('Provinsi'), grid: { display: false } } } }
  });

  const semua = [...urut.slice(0, 5), ['Lainnya', urut.slice(5).reduce((s, p) => s + p[1], 0)]];
  buat('pie', {
    type: 'pie',
    data: { labels: semua.map(p => `${p[0]} (${(p[1] / total * 100).toFixed(1)}%)`), datasets: [{ data: semua.map(p => p[1]), backgroundColor: [UTAMA, '#0f6b66', '#8fbfb8', '#d9b77a', '#f2a98f', '#cfc8b8'] }] },
    options: { ...dasar, plugins: { legend: { position: 'bottom' } } }
  });
}

const opsi = { header: true, skipEmptyLines: true };
el('rentang').addEventListener('change', () => data.length && gambar());
el('berkas').addEventListener('change', e => Papa.parse(e.target.files[0], { ...opsi, complete: olah }));

fetch('monthly_province.csv')
  .then(r => { if (!r.ok) throw new Error(); return r.text(); })
  .then(teks => olah(Papa.parse(teks, opsi)))
  .catch(() => {
    el('status').textContent = 'Upload file monthly_province.csv:';
    el('berkas').hidden = false;
  });