# Dashboard Visualisasi Data Titik Panas Indikasi Karhutla di Indonesia

## Latar Belakang
Kebakaran hutan dan lahan (karhutla) merupakan salah satu permasalahan lingkungan di Indonesia yang kembali meningkat pada tahun 2026. Menurut data Kementerian Kehutanan, luas karhutla pada Januari hingga Juli 2026 mencapai 202.004,3 hektare, lebih besar daripada periode yang sama pada tahun 2019 (137.007 hektare) dan 2023 (92.924 hektare). Kondisi kering akibat fenomena El Nino turut meningkatkan risiko kebakaran, di samping faktor aktivitas manusia. Oleh karena itu, visualisasi data titik panas diperlukan agar pola kemunculannya menurut waktu dan wilayah dapat dipahami dengan lebih mudah.

## Tujuan
1. Menyajikan tren jumlah titik panas tahunan dalam rentang 3, 5, atau 10 tahun terakhir hingga 2025.
2. Mengidentifikasi pola bulanan kemunculan titik panas.
3. Membandingkan jumlah titik panas antarprovinsi.

## Sumber Dataset
Silalahi, D. *Indonesia Fire Hotspots (NASA FIRMS, daily)* [Dataset]. Kaggle. Lisensi CC BY 4.0.
https://www.kaggle.com/datasets/danielaijdkx/indonesia-fire-hotspots-nasa-firms

## Deskripsi Dataset
Penelitian ini menggunakan berkas `monthly_province.csv` yang memuat jumlah titik panas bulanan per provinsi berdasarkan deteksi satelit Suomi NPP. Batas wilayah provinsi bersumber dari geoBoundaries. Titik panas merupakan indikasi anomali suhu permukaan sehingga tidak selalu menunjukkan kejadian kebakaran.

## Penjelasan Visualisasi
1. **Line chart**: menampilkan perubahan jumlah titik panas dari tahun ke tahun.
2. **Bar chart bulanan**: membandingkan akumulasi titik panas pada setiap bulan.
3. **Bar chart provinsi**: menampilkan sepuluh provinsi dengan jumlah titik panas tertinggi secara berurutan.
4. **Pie chart**: menunjukkan proporsi lima provinsi teratas terhadap keseluruhan titik panas.

Dashboard juga menyajikan ringkasan berupa total titik panas, tahun puncak, bulan puncak, dan provinsi dengan titik panas terbanyak.

## Teknologi
HTML, CSS, JavaScript, Chart.js, dan PapaParse.

## Tautan Aplikasi
https://visualisasidataberbasisweb-psi.vercel.app/

### Tampilan Dashboard
### Desktop
![Tampilan desktop 1](desktop1.png)
![Tampilan desktop 2](desktop2.png)

### Smartphone
<img src="Smartphone1.jpeg" alt="Tampilan smartphone 1" width="250"> <img src="Smartphone2.jpeg" alt="Tampilan smartphone 2" width="250"> <img src="Smartphone3.jpeg" alt="Tampilan smartphone 3" width="250">
## Hasil Pengamatan
Pada rentang 2017–2026 tercatat 2.021.611 titik panas. Jumlah tertinggi terjadi pada tahun 2026, meskipun datanya belum satu tahun penuh. Secara bulanan, puncaknya ada pada bulan September, dan provinsi dengan titik panas terbanyak adalah Kalimantan Tengah.

## Referensi:
- Katadata: https://katadata.co.id/ekonomi-hijau/ekonomi-sirkular/6a8470c75e6ce/karhutla-2026-lebih-luas-dari-2023-dan-2019-el-nino-terkuat-mengintai
- Tirto: https://tirto.id/karhutla-2026-manusia-menyulut-api-el-nino-memperparah-hBru
