/**
 * BASIS DATA LENGKAP KBLI & SUB-AKTIVITAS DARI 8 SEKTOR TKBI OJK
 * Dituangkan persis seperti isi file teks asli tanpa penambahan nomor buatan
 */
const KBLI_DATA_SEKTOR = {
  "Energi": `D-Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin
35-Pengadaan Listrik, Gas, Uap/Air Panas dan Udara Dingin
351-Ketenagalistrikan
3510-Ketenagalistrikan
35101-Pembangkitan Tenaga Listrik
Tenaga surya
Tenaga angin
Tenaga gelombang laut
Tenaga air
Panas bumi
Tenaga bioenergi
Tenaga gas (termasuk gas dan uap)
Batu bara - Aktivitas percepatan pengakhiran masa operasional PLTU
Tenaga nuklir
Gas hidrogen
Storage of electricity (termasuk pumped storage)
Batu bara - Aktivitas PLTU Baru
Batu bara - Aktivitas PLTU Existing
Tenaga Sampah
35102-Transmisi Tenaga Listrik
35103-Distribusi Tenaga Listrik
35104-Aktivitas Penunjang Kelistrikan
Jasa Konservasi/Efisiensi Energi
Aktivitas Penunjang Kelistrikan
352-Pengadaan dan Distribusi Gas Alam dan Buatan
3520-Pengadaan dan Distribusi Gas Alam dan Buatan
35202-Distribusi Gas Alam dan Buatan
35301-Pengadaan Uap/Air Panas dan Dingin
Energi surya
Energi panas bumi
Bahan bakar gas dan cair non-fosil terbarukan
Fossil gas
Limbah panas
Pompa panas listrik (electric heat pump)
35203-Pengadaan Gas Bio
Penangkapan dan Pemanfaatan Gas TPA
B-Pertambangan dan Penggalian
07-Pertambangan Bijih Logam
071-Pertambangan Pasir Besi dan Bijih Besi
0710-Pertambangan Pasir Besi dan Bijih Besi
07101-Pertambangan Pasir Besi
07102-Pertambangan Bijih Besi
072-Pertambangan Bijih Logam Yang Tidak Mengandung Besi, Tidak Termasuk Bijih Logam Mulia
0729-Pertambangan Bijih Logam Lainnya Yang Tidak Mengandung Besi, Tidak Termasuk Bijih Logam Mulia
07292-Pertambangan Bijih Timah Hitam
07293-Pertambangan Bijih Bauksit/Aluminium
07294-Pertambangan Bijih Tembaga
07295-Pertambangan Bijih Nikel
07296-Pertambangan Bijih Mangan
07299-Pertambangan Bahan Galian Lainnya yang Tidak Mengandung Bijih Besi
08-Pertambangan dan Penggalian Lainnya
089-Pertambangan dan Penggalian Lainnya YTDL
0899-Pertambangan dan Penggalian Lainnya YTDL
08995-Penggalian Kuarsa/Pasir Kuarsa
08999-Pertambangan dan Penggalian Lainnya YTDL
Logam Tanah Jarang
09-Aktivitas Jasa Penunjang Pertambangan
099-Aktivitas Penunjang Pertambangan dan Penggalian Lainnya
0990-Aktivitas Penunjang Pertambangan dan Penggalian Lainnya
09900-Aktivitas Penunjang Pertambangan dan Penggalian Lainnya`,

  "Konstruksi dan Real Estate (C&RE)": `F-Konstruksi
41-Konstruksi Gedung
410-Konstruksi Gedung
4101-Konstruksi Gedung
41011-Konstruksi Gedung Tempat Tinggal
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
Gedung tempat tinggal untuk Masyarakat Berpenghasilan Rendah (MBR)
41012-Konstruksi Gedung Perkantoran
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41013-Konstruksi Gedung Industri
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41014-Konstruksi Gedung Perbelanjaan
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41015-Konstruksi Gedung Kesehatan
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41016-Konstruksi Gedung Pendidikan
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41017-Konstruksi Gedung Penginapan
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41018-Konstruksi Gedung Tempat Hiburan dan Olahraga
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41019-Konstruksi Gedung Lainnya
Konstruksi Gedung Baru
Konstruksi Gedung Existing/Renovasi
41020 -Pemasangan Bangunan Prapabrikasi Gedung
42-Konstruksi Bangunan Sipil
421-Konstruksi Jalan dan Jalan Rel
4211-Konstruksi Jalan dan Jalan Rel
42111-Konstruksi Jalan Raya
42112-Konstruksi Jembatan dan Jalan Layang
42114-Konstruksi Jalan Rel dan Jembatan Rel
42115-Konstruksi Terowongan
4212-Pemasangan Bangunan Prapabrikasi Untuk Konstruksi Jalan dan Jalan Rel
42120-Pemasangan Bangunan Prapabrikasi Untuk Konstruksi Jalan dan Jalan Rel
422-Konstruksi Jaringan Irigasi, Komunikasi dan Limbah
4221-Konstruksi Jaringan Irigasi, Komunikasi dan Limbah
42211-Konstruksi Jaringan Irigasi
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Pencegahan dan Perlindungan Risiko Banjir Atau Kekeringan, Termasuk Solusi Berbasis Alam
42214-Konstruksi Telekomunikasi Sarana Bantu Navigasi Laut dan Rambu Sungai
42215-Konstruksi Telekomunikasi Navigasi Udara
42216-Konstruksi Sinyal dan Telekomunikasi Kereta Api
42212 -Konstruksi Bangunan Pengolahan, Penyaluran dan Penampungan Air Minum, Air Limbah dan Drainase
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Pembaruan Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Pencegahan dan Perlindungan Risiko Banjir Atau Kekeringan, Termasuk Solusi Berbasis Alam
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan dan Pengolahan Air Limbah
Pembaruan Sistem Pengumpulan dan Pengolahan Air Limbah
4222-Pemasangan Bangunan Prapabrikasi Untuk Konstruksi Jaringan Saluran Irigasi, Komunikasi dan Limbah
42220-Pemasangan Bangunan Prapabrikasi Untuk Konstruksi Jaringan Saluran Irigasi, Komunikasi dan Limbah
429-Konstruksi Bangunan Sipil Lainnya
4291-Konstruksi Bangunan Sipil Lainnya
42911-Konstruksi Bangunan Prasarana Sumber Daya Air
Pembangunan dan pengelolaan bendungan
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Pembaruan Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Pencegahan dan Perlindungan Risiko Banjir Atau Kekeringan, Termasuk Solusi Berbasis Alam
42912 -Konstruksi Bangunan Pelabuhan Bukan Perikanan
Pembangunan dan pengelolaan bendungan
42913 -Konstruksi Bangunan Pelabuhan Perikanan
Pembangunan dan pengelolaan bendungan
42919 -Konstruksi Bangunan Sipil Lainnya YTDL
42915-Pengerukan
Pencegahan dan Perlindungan Risiko Banjir Atau Kekeringan, Termasuk Solusi Berbasis Alam
43-Konstruksi Khusus
431-Pembongkaran dan Penyiapan Lahan
4311-Pembongkaran
43110-Pembongkaran
Dokumen Rencana Teknis Pembongkaran (RTB)
4312-Penyiapan Lahan
43120-Penyiapan Lahan
Dokumen Rencana Teknis Pembongkaran (RTB)
432-Instalasi Sistem Kelistrikan, Air (Pipa) dan Instalasi Konstruksi Lainnya
4321-Instalasi Sistem Kelistrikan
43211-Instalasi Listrik
Pemeliharaan dan Perbaikan untuk Energi Baru dan Terbarukan yang merupakan bagian dari sebuah bangunan hunian
Stasiun Pengisian Kendaraan Listrik
43217-Instalasi Elektronika
Instalasi, Pemeliharaan, Perbaikan pengukuran, pengaturan dan pengendalian kinerja energi
43212-Instalasi Telekomunikasi
Terkait dengan Early Warning System (EWS)
43213-Instalasi Navigasi Laut dan Sungai
Terkait dengan Early Warning System (EWS)
43214-Instalasi Navigasi Udara
Terkait dengan Early Warning System (EWS)
43215-Instalasi Sinyal dan Telekomunikasi Kereta Api
Terkait dengan Early Warning System (EWS)
4322-Instalasi Saluran Air (Plambing), Pemanas dan Pendingin
43221-Instalasi Saluran Air (Plambing)
43224-Instalasi Pendinginan dan Ventilasi Udara
4329-Instalasi Konstruksi Lainnya
43291-Instalasi Mekanikal
Instalasi, Pemeliharaan, Perbaikan pengukuran, pengaturan dan pengendalian kinerja energi
433-Penyelesaian Kontruksi Bangunan
4330-Penyelesaian konstruksi banguna
43301-Pengerjaan Pemasangan Kaca dan Aluminium
Instalasi, pemeliharaan, perbaikan peralatan efisiensi energi (energy efficient equipment)
43302-Pengerjaan Lantai, Dinding, Peralatan Saniter dan Plafon
Instalasi, pemeliharaan, perbaikan peralatan efisiensi energi (energy efficient equipment)
43304-Dekorasi Interior
Instalasi, pemeliharaan, perbaikan peralatan efisiensi energi (energy efficient equipment)
43305-Dekorasi Eksterior
Instalasi, pemeliharaan, perbaikan peralatan efisiensi energi (energy efficient equipment)
L-Real estate
68-Real estate
681-Real estate Yang Dimiliki Sendiri atau Disewa dan Kawasan Pariwisata
6811-Real estate Yang Dimiliki Sendiri atau Disewa
68110-Real estate yang Dimiliki Sendiri atau Disewa
Real Estate atau Kawasan Pemukiman
Real Estate atau Kawasan Pemukiman yang didalamnya terdapat rumah untuk Masyarakat Berpenghasilan Rendah (MBR)`,

  "Pengangkutan dan Pergudangan (T&S)": `H-Pengangkutan dan Pergudangan
49-Angkutan Darat dan Angkutan Melalui Saluran Pipa
492-Angkutan Bus
4921-Angkutan Bus Dalam Trayek
49211-Angkutan Bus Antarkota Antar Provinsi (AKAP)
49212-Angkutan Bus Perbatasan
49213 -Angkutan Bus Antarkota Dalam Provinsi (AKDP)
49214 -Angkutan Bus Kota
49215-Angkutan Bus Lintas Batas Negara
49216-Angkutan Bus Khusus
49219-Angkutan Bus Bertrayek Lainnya
4922-Angkutan Bus Tidak Dalam Trayek
49221-Angkutan Bus Pariwisata
49229 -Angkutan Bus Tidak Bertrayek Lainnya
494-Angkutan Darat Bukan Bus
4941-Angkutan Darat Bukan Bus Untuk Penumpang, Dalam Trayek
49411 -Angkutan Perbatasan Bukan Bus, Bertrayek
49412-Angkutan Antarkota Dalam Provinsi (AKDP) Bukan Bus, Bertrayek
49413-Angkutan Perkotaan Bukan Bus, Bertrayek
49414 -Angkutan Perdesaan Bukan Bus, Bertrayek
49415-Angkutan Darat Khusus Bukan Bus
49419 -Angkutan Darat Bukan Bus Untuk Penumpang Lainnya, Dalam Trayek
49110 -Angkutan Jalan Rel Jarak Jauh Untuk Penumpang
4942-Angkutan darat lainnya untuk penumpang
49421-Angkutan Taksi
49422-Angkutan Sewa
49424 -Angkutan Ojek Motor
49425 -Angkutan Darat Wisata
49429-Angkutan Darat Lainnya Untuk Penumpang
49423-Angkutan Tidak Bermotor Untuk Penumpang
4943-Angkutan Darat Untuk Barang
49431-Angkutan Bermotor Untuk Barang Umum
49432-Angkutan Bermotor Untuk Barang Khusus
49433- Angkutan Tidak Bermotor Untuk Barang Umum
4944-Angkutan Jalan Rel Perkotaan dan Wisata Untuk Penumpang
49441-Angkutan Jalan Rel Perkotaan
49442-Angkutan Jalan Rel Wisata
4945-Angkutan Jalan Rel Lainnya
49450 -Angkutan Jalan Rel Lainnya
491-Angkutan Jalan Rel
4911-Angkutan Jalan Rel Jarak Jauh Untuk Penumpang
4912-Angkutan Jalan Rel untuk Barang
49120 -Angkutan Jalan Rel Untuk Barang
52-Pergudangan dan Aktivitas Penunjang Angkutan
522-Aktivitas Penunjang Angkutan
5221-Aktivitas Penunjang Angkutan Darat
52211-Aktivitas Terminal Darat
Menunjang angkutan darat
Penunjang mobilitas pribadi dan sepeda
52213-Aktivitas Jalan Tol
Menunjang angkutan darat
Penunjang mobilitas pribadi dan sepeda
52214-Aktivitas Perparkiran di Badan Jalan (On Street Parking)
Menunjang angkutan darat
Penunjang mobilitas pribadi dan sepeda
52215-Aktivitas Perparkiran di Luar Badan Jalan (Off Street Parking)
Menunjang angkutan darat
Penunjang mobilitas pribadi dan sepeda
52219 -Aktivitas Penunjang Angkutan Darat Lainnya
Menunjang angkutan darat
Penunjang mobilitas pribadi dan sepeda
52212-Aktivitas Stasiun Kereta Api
5229-Aktivitas Penunjang Angkutan Lainnya
52292 -Aktivitas Ekspedisi Muatan Kereta Api dan Ekspedisi Angkutan Darat (EMKA & EAD)
52293 -Aktivitas Ekspedisi Muatan Kapal Laut (EMKL)
52294-Aktivitas Ekspedisi Muatan Pesawat Udara (EMPU)
52291-Jasa Pengurusan Transportasi (JPT)
52299-Aktivitas Penunjang Angkutan Lainnya YTDL
52295-Angkutan Multimoda
5222-Aktivitas Penunjang Angkutan Perairan
52221-Aktivitas Pelayanan Kepelabuhanan Laut
52222 -Aktivitas Pelayanan Kepelabuhanan Sungai dan Danau
52223-Aktivitas Pelayanan Kepelabuhanan Penyeberangan
52225 -Aktivitas Pengelolaan Kapal
52229 -Aktivitas Penunjang Angkutan Perairan Lainnya
5223-Aktivitas Kebandarudaraan dan Jasa Pelayanan Navigasi Penerbangan
52230 -Aktivitas Kebandarudaraan
5224-Penanganan Kargo (Bongkar Muat Barang)
52240-Penanganan Kargo (Bongkar Muat Barang)
50-Angkutan Perairan
501-Angkutan Laut
5011-Angkutan Laut Dalam Negeri Untuk Penumpang
50111-Angkutan Laut Dalam Negeri Liner dan Tramper untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50112-Angkutan Laut Dalam Negeri Tramper Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50113-Angkutan Laut Dalam Negeri Untuk Wisata
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50114 -Angkutan Laut Dalam Negeri Perintis untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
5012-Angkutan Laut Luar Negeri Untuk Penumpang
50121-Angkutan Laut Luar Negeri Liner Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50122-Angkutan Laut Luar Negeri Tramper Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50123 -Angkutan Laut Luar Negeri Untuk Wisata
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
5013-Angkutan Laut Dalam Negeri Untuk Barang
50131 -Angkutan Laut Dalam Negeri Liner Untuk Barang
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
50132-Angkutan Laut Dalam Negeri Tramper Untuk Barang
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
50133-Angkutan Laut Dalam Negeri Untuk Barang Khusus
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
50134-Angkutan Laut Dalam Negeri Perintis Untuk Barang
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
50135 -Angkutan Laut Dalam Negeri Pelayaran Rakyat
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
5014-Angkutan Laut Luar Negeri Untuk Barang
50141 -Angkutan Laut Dalam Negeri Liner Untuk Barang
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
50142 -Angkutan Laut Dalam Negeri Tramper Untuk Barang
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
50143 -Angkutan Laut Luar Negeri Untuk Barang Khusus
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
50144-Angkutan Laut Luar Negeri Pelayaran Rakyat
Angkutan laut atau pesisir mengangkut barang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk barang
502-Angkutan Sungai, Danau dan Penyeberangan
5021-Angkutan Sungai, Danau dan Penyeberangan Untuk Penumpang
50214 -Angkutan Penyeberangan Antarprovinsi Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50215 -Angkutan Penyeberangan Perintis Antarprovinsi Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50216 -Angkutan Penyeberangan Antarkabupaten/Kota Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50217-Angkutan Penyeberangan Perintis Antarkabupaten/Kota Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50218-Angkutan Penyeberangan Dalam Kabupaten/Kota Untuk Penumpang
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50219 -Angkutan Penyeberangan Lainnya Untuk Penumpang Termasuk Penyeberangan Antarnegara
Angkutan laut atau pesisir mengangkut penumpang
Retrofit (perbaikan/penguatan) angkutan laut dan pesisir untuk penumpang
50211-Angkutan Sungai dan Danau Liner (Trayek Tetap dan Teratur) Untuk Penumpang
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk penumpang
Aktivitas angkutan sungai, danau dan penyeberangan untuk penumpang
50212-Angkutan Sungai dan Danau Tramper (Trayek Tidak Tetap Dan Tidak Teratur) Untuk Penumpang
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk penumpang
Aktivitas angkutan sungai, danau dan penyeberangan untuk penumpang
50213 -Angkutan Sungai dan Danau Untuk Wisata dan YBDI
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk penumpang
Aktivitas angkutan sungai, danau dan penyeberangan untuk penumpang
5022-Angkutan Sungai, Danau dan Penyeberangan Untuk Barang
50221 -Angkutan Sungai dan Danau Untuk Barang Umum Dan Atau Hewan
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50222 -Angkutan Sungai dan Danau untuk Barang Khusus
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50223-Angkutan Sungai dan Danau untuk Barang Berbahaya
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50224 -Angkutan Penyeberangan Umum Antarprovinsi untuk Barang
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50225-Angkutan Penyeberangan Perintis Antarprovinsi untuk Barang
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50226 -Angkutan Penyeberangan Umum Antarkabupaten/Kota untuk Barang
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50227-Angkutan Penyeberangan Perintis Antarkabupaten/Kota untuk Barang
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50228-Angkutan Penyeberangan Umum Dalam Kabupaten/Kota untuk Barang
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
50229 -Angkutan Penyeberangan Lainnya Untuk Barang Termasuk Penyeberangan Antarnegara
Retrofit (perbaikan/penguatan) angkutan sungai, danau dan penyeberangan untuk barang
Angkutan sungai, danau dan penyeberangan untuk barang
51-Angkutan Udara
511-Angkutan Udara untuk Penumpang
5110-Angkutan Udara untuk Penumpang
51101-Angkutan Udara Berjadwal Dalam Negeri Umum Untuk Penumpang
51102-Angkutan Udara Berjadwal Dalam Negeri Perintis Untuk Penumpang
51103-Angkutan Udara Berjadwal Luar Negeri Untuk Penumpang
51104-Angkutan Udara Tidak Berjadwal Dalam Negeri Umum Untuk Penumpang
51105-Angkutan Udara Tidak Berjadwal Dalam Negeri Perintis Untuk Penumpang
51106-Angkutan Udara Untuk Olahraga
51107-Angkutan Udara Untuk Wisata
51109-Angkutan Udara Untuk Penumpang Lainnya
512-Angkutan Udara untuk Barang
5120-Angkutan Udara untuk Barang
51201-Angkutan Udara Berjadwal Dalam Negeri Umum Untuk Barang
51202-Angkutan Udara Berjadwal Dalam Negeri Perintis Untuk Barang
51203-Angkutan Udara Berjadwal Luar Negeri Untuk Barang
51204-Angkutan Udara Tidak Berjadwal Dalam Negeri Umum Untuk Barang
51205-Angkutan Udara Tidak Berjadwal Dalam Negeri Perintis Untuk Barang`,

  "Pertanian, Kehutanan, dan Perikanan (AFF)": `A-Pertanian, Kehutanan dan Perikanan
02-Kehutanan dan Pemanenan Kayu dan Hasil Hutan Selain Kayu
021-Pengusahaan Hutan
0212-Pengusahaan Hutan Alam
02120 -Pengusahaan Hutan Alam
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
0211-Pengusahaan Hutan Tanaman
02111-Pengusahaan Hutan Jati
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02112-Pengusahaan Hutan Pinus
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02113-Pengusahaan Hutan Mahoni
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02114-Pengusahaan Hutan Sonokeling
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02115-Pengusahaan Hutan Sengon/Albasia/Jeunjing
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02116-Pengusahaan Hutan Cendana
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02117-Pengusahaan Hutan Akasia
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02118-Pengusahaan Hutan Ekaliptus
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02119-Pengusahaan Hutan Lainnya
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
0213-Pengusahaan Hasil Hutan Bukan Kayu Pengusahaan Rotan
02131 -Pengusahaan Rotan
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02132-Pengusahaan Getah Pinus
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02133-Pengusahaan Daun Kayu Putih
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02134-Pengusahaan Bambu
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02135-Pengusahaan Damar
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02136-Pengusahaan Gaharu
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02139-Pengusahaan Hutan Bukan Kayu Lainnya
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
0214-Pengusahaan Pembibitan Tanaman Kehutanan
02141-Pengusahaan Pembibitan Tanaman Jati
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02142-Pengusahaan Pembibitan Tanaman Pinus
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02143-Pengusahaan Pembibitan Tanaman Mahoni
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02144-Pengusahaan Pembibitan Tanaman Sonokeling
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02145-Pengusahaan Pembibitan Tanaman Sengon/Albasia/Jeunjing
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02146-Pengusahaan Pembibitan Tanaman Jabon
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02147-Pengusahaan Pembibitan Tanaman Akasia
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02148-Pengusahaan Pembibitan Tanaman Ekaliptus
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
02149-Pengusahaan Pembibitan Tanaman Kehutanan Lainnya
Pengusahaan Perbenihan Tanaman Kehutanan pada Hutan Produksi, Hutan Lindung, dan Hutan Konservasi
022 -Pemanenan dan Pemungutan Kayu
0220 -Pemanenan Kayu
02201 -Pemanenan Kayu
PBPH atau Hak Pengelolaan Pemanfaatan HHK di Hutan Produksi serta Pemanenan Kayu
Pemanenan Kayu yang berupa Pemanfaatan Kayu Kegiatan Non Kehutanan (PKKNK)
02209-Usaha Kehutanan Lainnya
Jasa Lingkungan Panas Bumi Tahap Eksplorasi pada Kawasan Konservasi
Jasa Lingkungan Panas Bumi Tahap Eksploitasi dan Pemanfaatan pada Kawasan Konservasi
Jasa Lingkungan Air pada Kawasan Konservasi (termasuk skala Mikro, Kecil, Menengah, Besar)
Jasa Lingkungan Energi Air pada Kawasan Konservasi (termasuk skala Mikro, Kecil, Menengah, Besar)
Pengusahaan Sarana Jasa Lingkungan Wisata Alam pada Kawasan Konservasi
Pemanfaatan Kawasan pada Hutan Produksi dan Hutan Lindung
Penyimpanan dan Penyerapan Karbon pada Hutan Produksi dan Hutan Lindung
023-Pemungutan Hasil Hutan Bukan Kayu
0230-Pemungutan Hasil Hutan Bukan Kayu
02301 -Pemungutan Getah Karet
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02302 -Pemungutan Rotan
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02303-Pemungutan Getah Pinus
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02304-Pemungutan Daun Kayu Putih
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02305-Pemungutan Kokon/Kepompong Ulat Sutera
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02306-Pemungutan Damar
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02307-Pemungutan Madu
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02308-Pemungutan Bambu
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
02309-Pemungutan Bukan Kayu Lainnya
PBPH Pemanfaatan Hasil Hutan Bukan Kayu di Hutan Produksi dan Hutan Lindung
024-Jasa Penunjang Kehutanan
0240-Jasa Penunjang Kehutanan
02402-Jasa Perlindungan hutan dan Konservasi Alam
01-Pertanian Tanaman, Peternakan, Perburuan dan Kegiatan YBDI
012-Pertanian Tanaman Tahunan
0126-Perkebunan Buah-Buahan Penghasil Minyak (Oleaginous)
01262-Perkebunan Buah Kelapa Sawit
01261-Perkebunan Buah Kelapa
01269-Perkebunan Buah Oleaginous Lainnya
0121-Pertanian Buah Anggur
01210-Pertanian Buah Anggur
0122-Pertanian Buah-Buahan Tropis dan Subtropis
01220-Pertanian Buah-Buahan Tropis dan Subtropis
0123-Pertanian Buah Jeruk
01230-Pertanian Buah Jeruk
0124-Pertanian Buah Apel dan Buah Batu (Pome And Stone Fruits)
01240-Pertanian Buah Apel dan Buah Batu (Pome And Stone Fruits)
0125-Pertanian Sayuran dan Buah Semak dan Buah Biji Kacang-Kacangan Lainnya
01251-Pertanian Buah Beri
01252-Pertanian Buah Biji Kacang-Kacangan
01253-Pertanian Sayuran Tahunan
01259-Pertanian Buah Semak Lainnya
0127-Pertanian Tanaman untuk Bahan Minuman
01270-Pertanian Tanaman untuk Bahan Minuman
0128-Perkebunan Tanaman Rempah-Rempah, Aromatik/Penyegar, Narkotik dan Obat
01281-Perkebunan Lada
01282-Perkebunan Cengkeh
01283-Pertanian Cabai
01284-Perkebunan Tanaman Aromatik/Penyegar
01285-Pertanian Tanaman Obat atau Biofarmaka Rimpang
01286-Pertanian Tanaman Obat atau Biofarmaka Non Rimpang
01289-Pertanian Tanaman Rempah-Rempah, Aromatik/Penyegar, dan Obat Lainnya
0129-Perkebunan Tanaman Tahunan Lainnya
01291-Perkebunan Karet dan Tanaman Penghasil Getah Lainnya
01299-Pertanian Cemara dan Tanaman Tahunan Lainnya
011-Pertanian Tanaman Semusim
0111-Pertanian Serealia (Bukan Padi), Aneka Kacang dan Biji-Bijian Penghasil Minyak
01111-Pertanian Jagung
01112-Pertanian Gandum
01113-Pertanian Kedelai
01114 -Pertanian Kacang Tanah
01115 -Pertanian Kacang Hijau
01116-Pertanian Aneka Kacang Hortikultura
01117-Pertanian Biji-Bijian Penghasil Minyak Makan
01118-Pertanian Biji-Bijian Penghasil Bukan Minyak Makan
01119-Pertanian Serealia Lainnya, Aneka Kacang dan Biji-Bijian Penghasil Minyak Lainnya
0112-Pertanian Padi
01121-Pertanian Padi Hibrida
01122-Pertanian Padi Inbrida
0113-Pertanian Sayuran, Buah dan Aneka Umbi
01131-Pertanian Hortikultura Sayuran Daun
01132-Pertanian Hortikultura Buah
01133-Pertanian Hortikultura Sayuran Buah
01134-Pertanian Hortikultura Sayuran Umbi
01135-Pertanian Aneka Umbi Palawija
01136-Pertanian Jamur
01137-Pertanian Bit Gula dan Tanaman Pemanis Bukan Tebu
01139 -Pertanian Hortikultura Sayuran Lainnya
0114-Perkebunan Tebu
01140-Perkebunan Tebu
0115-Perkebunan Tembakau
01150-Perkebunan Tembakau Kelompok
0116-Pertanian Tanaman Berserat
01160-Pertanian Tanaman Berserat
0119 -Pertanian Tanaman Semusim Lainnya
01191-Pertanian Tanaman Rumput-Rumputan dan Tanaman Pakan Ternak
01192-Pembibitan Bit (Bukan Bit Gula) dan Bibit Tanaman Pakan Ternak
01193-Pertanian Tanaman Bunga
01194-Pertanian Pembibitan Tanaman Bunga
01199-Pertanian Tanaman Semusim Lainnya YTDL
013-Pertanian Tanaman Hias dan Pengembangbiakan Tanaman
0130-Pertanian Tanaman Hias dan Pengembangbiakan Tanaman
01301-Pertanian Tanaman Hias
01302-Pertanian Pengembangbiakan Tanaman
016-Jasa Penunjang Pertanian dan Pasca Panen
0161-Jasa Penunjang Pertanian
01611-Jasa Pengolahan Lahan
01612-Jasa Pemupukan, Penanaman Bibit/Benih dan Pengendalian Hama dan Gulma
01613-Jasa Pemanenan
01614-Jasa Penyemprotan dan Penyerbukan melalui Udara
01619-Jasa Penunjang Pertanian Lainnya
0163-Jasa Pasca Panen
01630-Jasa Pasca Panen
0164-Pemilihan Benih Tanaman untuk Pengembangbiakan
01640-Pemilihan Benih Tanaman untuk Pengembangbiakan
0162-Jasa Penunjang Peternakan
01621-Jasa Pelayanan Kesehatan Ternak
01622-Jasa Perkawinan Ternak
01623-Jasa Penetasan Telur
01629-Jasa Penunjang Peternakan Lainnya
014-Peternakan
0141-Peternakan Sapi dan Kerbau
01411-Pembibitan dan Budidaya Sapi Potong
01412-Pembibitan dan Budidaya Sapi Perah
01413-Pembibitan dan Budidaya Kerbau Potong
01414-Pembibitan dan Budidaya Kerbau Perah
0142-Peternakan Kuda dan Sejenisnya
01420-Peternakan Kuda dan Sejenisnya
0143-Peternakan Unta dan Sejenisnya
01430-Peternakan unta dan sejenisnya
0144-Peternakan Domba dan Kambing
01441-Pembibitan dan Budidaya Domba
01442-Pembibitan dan Budidaya Kambing Potong
01443-Pembibitan dan Budidaya Kambing Perah
0145-Peternakan Babi
01450-Peternakan Babi
0146-Peternakan Unggas
01461-Budidaya Ayam Ras Pedaging
01462-Budidaya Ayam Ras Petelur
01463-Pembibitan dan Budidaya Ayam Buras
01464-Pembibitan dan Budidaya Itik dan Itik Manila
01465-Pembibitan dan Budidaya Kalkun
01466-Pembibitan dan Budidaya Burung Puyuh
01467-Pembibitan dan Budidaya Burung Merpati
01468-Pembibitan Ayam Ras
01469-Pembibitan dan Budidaya Ternak Unggas Lainnya
0149-Peternakan Lainnya
01491-Pembibitan dan Budidaya Burung Unta
01492-Pengusahaan Kokon/Kepompong Ulat Sutera
01493-Pembibitan dan Budidaya Lebah
01494-Pembibitan dan Budidaya Rusa
01495-Pembibitan dan Budidaya Kelinci
01496-Pembibitan dan Budidaya Cacing
01499-Pembibitan dan Budidaya Aneka Ternak Lainnya
017-Perburuan, Penangkapan dan Penangkaran Tumbuhan/ Satwa Liar
0172-Panangkaran Tumbuhan/Satwa Liar
01721-Penangkaran Primata
01722-Penangkaran Mamalia
01723-Penangkaran Reptil
01724-Penangkaran Burung
01725-Penangkaran Insekta
01726-Penangkaran Anggrek
01727-Penangkaran Ikan dan Coral/Karang
01729-Penangkaran Tumbuhan/Satwa Liar Lainnya
03-Perikanan
031-Perikanan Tangkap
0311-Penangkapan Ikan di Laut
03111-Penangkapan Pisces/Ikan Bersirip di Laut
03112-Penangkapan Krustasea di Laut
03113-Penangkapan Mollusca di Laut
03114-Penangkapan/Pengambilan Tumbuhan Air di Laut
03115-Penangkapan/Pengambilan Induk/Benih Ikan di Laut
03116-Penangkapan Echinodermata di Laut
03117-Penangkapan Coelenterata di Laut
03118-Penangkapan Ikan Hias Laut
03119-Penangkapan Biota Air Lainnya di Laut
0312-Penangkapan Ikan di Perairan Umum
03121-Penangkapan Pisces/Ikan Bersirip di Perairan Umum
03122-Penangkapan Krustasea di Perairan Umum
03123-Penangkapan Mollusca di Perairan Umum
03124-Penangkapan/Pengambilan Tumbuhan Air di Perairan Umum
03125-Penangkapan/Pengambilan Induk/Benih Ikan di Perairan Umum
03126-Penangkapan Ikan Hias di Perairan Umum
03129 -Penangkapan Biota Air Lainnya di Perairan Umum
0313-Jasa Penangkapan Ikan di Laut
03131-Jasa Sarana Produksi Penangkapan Ikan di Laut
03132-Jasa Produksi Penangkapan Ikan di Laut
03133-Jasa Pasca Panen Penangkapan Ikan di Laut
0314-Jasa Penangkapan Ikan di Perairan Umum
03141-Jasa Sarana Produksi Penangkapan Ikan di Perairan Umum
03142-Jasa Produksi Penangkapan Ikan di Perairan Umum
03143-Jasa Pasca Panen Penangkapan Ikan di Perairan Umum
032-Perikanan Budidaya
0321-Budidaya Ikan Laut
03211-Pembesaran Pisces/ Ikan Bersirip Laut
03212-Pembenihan Ikan Laut
03213-Budidaya Ikan Hias Air Laut
03214-Budidaya Karang (Coral)
03215-Pembesaran Mollusca Laut
03216-Pembesaran Krustasea Laut
03217-Pembesaran Tumbuhan air Laut
03219-Budidaya Biota Air Laut Lainnya
0322-Budidaya Ikan Air Tawar
03221-Pembesaran Ikan Air Tawar di Kolam
03222-Pembesaran Ikan Air Tawar di Karamba Jaring Apung/Karamba Jaring Tancap
03223-Pembesaran Ikan Air Tawar di Karamba
03224-Pembesaran Ikan Air Tawar di Sawah
03225-Budidaya Ikan Hias Air Tawar
03226-Pembenihan Ikan Air Tawar
03229-Budidaya Ikan Air Tawar Di Media Lainnya
0323-Jasa Budidaya Ikan Laut
03231-Jasa Sarana Produksi Budidaya Ikan Laut
03232-Jasa Produksi Budidaya Ikan Laut
03233-Jasa Pasca Panen Budidaya Ikan Laut
0325-Budidaya Ikan Air Payau
03251-Pembesaran Pisces/Ikan Bersirip Air Payau
03252-Pembenihan Ikan Air Payau
03253-Pembesaran Mollusca Air Payau
03254-Pembesaran Krustasea Air Payau
03255-Pembesaran Tumbuhan Air Payau
03259-Budidaya Biota Air Payau Lainnya
0324-Jasa Budidaya Ikan Air Tawar
03241-Jasa Sarana Produksi Budidaya Ikan Air Tawar
03242-Jasa Produksi Budidaya Ikan Air Tawar
03243-Jasa Pasca Panen Budidaya Ikan Air Tawar
0326-Jasa Budidaya Ikan Air Payau
03261-Jasa Sarana Produksi Budidaya Ikan Air Payau
03262-Jasa Produksi Budidaya Ikan Air Payau
03263-Jasa Pasca Panen Budidaya Ikan Air Payau
R-Kesenian, Hiburan dan Rekreasi
91-Perpustakaan, Arsip, Museum dan Kegiatan Kebudayaan Lainnya
910-Perpustakaan, Arsip, Museum dan Kegiatan Kebudayaan Lainnya
9103-Aktivitas Kebun Binatang, Taman Botani dan Cadagan Alam
91032-Taman Nasional
91033-Taman Hutan Raya (Tahura)
91034-Taman Wisata Alam
91035-Suaka Margasatwa (SM) dan Cagar Alam (CA)
91037-Taman Buru, Kebun Buru dan Areal`,

  "Informasi dan Komunikasi (IC)": `J-Informasi Dan Komunikasi
58-Aktivitas Penerbitan
581-Aktivitas Penerbitan Buku, Majalah, dan Terbitan Lainnya
5811-Penerbitan Buku
58110 -Penerbitan Buku
Pemrograman
Penyiaran
5812-Penerbitan Direktori Dan Mailing List
58120 -Penerbitan Direktori Dan Mailing List
Pemrograman
Penyiaran
5813-Penerbitan Surat Kabar, Jurnal Dan Majalah Atau Terbitan Berkala Lainnya
58130-Penerbitan Surat Kabar, Jurnal Dan Majalah Atau Terbitan Berkala Lainnya
Pemrograman
Penyiaran
5819-Aktivitas Penerbitan Lainnya
58190 -Aktivitas Penerbitan Lainnya
Pemrograman
Penyiaran
582-Penerbitan Piranti Lunak (Software)
5820-Penerbitan Piranti Lunak (Software)
58200-Penerbitan Piranti Lunak (Software)
59-Aktivitas Produksi Gambar Bergerak, Video Dan Program Televisi, Perekaman Suara Dan Penerbitan Musik
591-Aktivitas Produksi Gambar Bergerak, Video Dan Program Televisi
5911-Aktivitas Produksi Gambar Bergerak, Video Dan Program Televisi
59111 -Aktivitas Produksi Film, Video Dan Program Televisi Oleh Pemerintah
Pemrograman
Penyiaran
59112 -Aktivitas Produksi Film, Video Dan Program Televisi Oleh Swasta
Pemrograman
Penyiaran
5912-Aktivitas Pasca Produksi Film, Video Dan Program Televisi
59121-Aktivitas Pasca Produksi Film, Video Dan Program Televisi Oleh Pemerintah
Pemrograman
Penyiaran
59122 -Aktivitas Pasca Produksi Film, Video Dan Program Televisi Oleh Swasta
Pemrograman
Penyiaran
5913-Aktivitas Distribusi Gambar Bergerak, Video Dan Program Televisi
59131-Aktivitas Distribusi Film, Video Dan Program Televisi Oleh Pemerintah
Pemrograman
Penyiaran
59132-Aktivitas Distribusi Film, Video Dan Program Televisi Oleh Swasta
Pemrograman
Penyiaran
5914-Aktivitas Pemutaran Film
59140-Aktivitas Pemutaran Film
Pemrograman
Penyiaran
592-Aktivitas Perekaman Suara Dan Penerbitan Musik
5920-Aktivitas Perekaman Suara Dan Penerbitan Musik
59201-Aktivitas Perekaman Suara
Pemrograman
Penyiaran
59202-Aktivitas Penerbitan Musik Dan Buku Musik
Pemrograman
Penyiaran
60-Aktivitas Penyiaran Dan Pemrograman
601-Penyiaran Radio
6010 -Penyiaran Radio
60101-Penyiaran Radio Oleh Pemerintah
Pemrograman
Penyiaran
60102 -Penyiaran Radio Oleh Swasta
Pemrograman
Penyiaran
602-Aktivitas Penyiaran Dan Pemrograman Televisi
6020-Aktivitas Penyiaran Dan Pemrograman Televisi
60201-Aktivitas Penyiaran Dan Pemrogaman Televisi Oleh Pemerintah
Pemrograman
Penyiaran
60202 -Aktivitas Penyiaran Dan Pemrogaman Televisi Oleh Swasta
Pemrograman
Penyiaran
63-Aktivitas Jasa Informasi
639-Aktivitas Jasa Informasi Lainnya
6391-Aktivitas Kantor Berita
63911-Aktivitas Kantor Berita Oleh Pemerintah
Pemrograman
Penyiaran
63912-Aktivitas Kantor Berita Oleh Swasta
Pemrograman
Penyiaran
6399-Aktivitas Jasa Informasi Lainnya YTDL
63990-Aktivitas Jasa Informasi Lainnya YTDL
Pemrograman
Penyiaran
631-Aktivitas Pengolahan Data, Hosting Dan Kegiatan YBDI; Portal Web
6311-Aktivitas Pengolahan Data, Hosting Dan YBDI
63111-Aktivitas Pengolahan Data
Solusi Berbasis Data Termasuk TI/TO
Pemrosesan Data, Hosting, dan Kegiatan Terkait
63112-Aktivitas Hosting Dan YBDI
Pemrosesan Data, Hosting, dan Kegiatan Terkait
6312-Portal Web Dan / Atau Platform Digital
63121-Portal Web Dan/Atau Platform Digital Tanpa Tujuan Komersial
Solusi Berbasis Data Termasuk TI/TO
Pemrosesan Data, Hosting, dan Kegiatan Terkait
63122-Portal Web Dan/Atau Platform Digital Dengan Tujuan Komersial
Solusi Berbasis Data Termasuk TI/TO
Pemrosesan Data, Hosting, dan Kegiatan Terkait
62-Aktivitas Keinsinyuran Dan Konsultasi Teknis Ybdi
620-Aktivitas Pemrograman, Konsultasi Komputer Dan Kegiatan YBDI
6201-Aktivitas Pemrograman Komputer
62012-Aktivitas Pengembangan Aplikasi Perdagangan Melalui Internet (E-commerce)
62019-Aktivitas Pemrograman Komputer Lainnya
6202-Aktivitas Konsultasi Komputer dan Manajemen Fasilitas Komputer Lainnya
62029-Aktivitas Konsultasi Komputer dan Manajemen Fasilitas Komputer Lainnya`,

  "Manufaktur (IPPU)": `C-Industri Pengolahan
20-Industri Bahan Kimia dan Barang dari Bahan Kimia
201-Industri Bahan Kimia
2011-Industri Kimia Dasar
20111-Industri Kimia Dasar Anorganik Khlor dan Alkali
Industri Kimia Dasar Organik dan Anorganik
Industri Gas Rendah Karbon termasuk Hidrogen
20112-Industri Kimia Dasar Anorganik Gas Industri
Industri Kimia Dasar Organik dan Anorganik
Industri Gas Rendah Karbon termasuk Hidrogen
20113-Industri Kimia Dasar Anorganik Pigmen
Industri Kimia Dasar Organik dan Anorganik
20114-Industri Kimia Dasar Anorganik Lainnya
Industri Kimia Dasar Organik dan Anorganik
Industri Gas Rendah Karbon termasuk Hidrogen
20115-Industri Kimia Dasar Organik yang Bersumber dari Hasil Pertanian
Industri Kimia Dasar Organik dan Anorganik
Industri Gas Rendah Karbon termasuk Hidrogen
Industri Bahan Bakar Rendah Karbon termasuk Bahan Bakar Nabati
20116-Industri Kimia Dasar Organik untuk Bahan Baku Zat Warna dari Pigmen, Zat Warna dan Pigmen
Industri Kimia Dasar Organik dan Anorganik
20117-Industri Kimia Dasar Organik yang Bersumber dari Minyak Bumi, Gas Alam, dan Batu Bara
Industri Kimia Dasar Organik dan Anorganik
20118-Industri Kimia Dasar Organik yang Menghasilkan Bahan Kimia Khusus
Industri Kimia Dasar Organik dan Anorganik
20119-Industri Kimia Dasar Organik Lainnya
Industri Kimia Dasar Organik dan Anorganik
2012-Industri Pupuk dan Bahan Senyawa Nitrogen
20122-Industri Pupuk Buatan Tunggal Hara Makro Primer
Industri Kimia Dasar Organik dan Anorganik
Industri Gas Rendah Karbon termasuk Hidrogen
2013-Industri Plastik dan Karet Buatan dalam Bentuk Dasar
203-Industri Serat Buatan
2030-Industri Serat Buatan
20301-Industri Serat/Benang/Strip Filamen Buatan
20302-Industri Serat Stapel Buatan
202-Industri Barang Kimia Lainnya
2023-Industri Sabun Dan Deterjen, Bahan Pembersih Dan Pengilap, Parfum Dan Kosmetik
20232 -Industri Kosmetik, termasuk Pasta Gigi
22-Industri Karet, Barang dari Karet dan Plastik
222-Industri Barang dari Plastik
2221-Industri Barang dari Plastik untuk Bangunan
2222-Industri Barang dari Plastik untuk Pengemasan
2223-Industri Pipa Plastik dan Perlengkapannya
2229-Industri Barang dari Plastik Lainnya
22299-Industri Barang Plastik Lainnya YTDL
221-Industri Barang dari Karet Lainnya
2219-Industri Barang dari Karet Lainnya
22199-Industri Barang dari Karet Lainnya YTDL
24-Industri Logam Dasar
241-Industri Logam Dasar Besi dan Baja
2410-Industri Logam Dasar Besi dan Baja
24101-Industri Besi dan Baja Dasar (Iron and Steel Making)
24102-Industri Penggilingan Baja (Steel Rolling)
24103-Industri Pipa dan Sambungan Pipa dari Baja dan Besi
242-Industri Logam Dasar Mulia dan Logam Dasar bukan Besi Lainnya
2420-Industri Logam Dasar Mulia dan Logam Dasar bukan Besi Lainnya
24201-Industri Pembuatan Logam Dasar Mulia
24202-Industri Pembuatan Logam Dasar bukan Besi
24203-Industri Penggilingan Logam bukan Besi
24204-Industri Ekstrusi Logam bukan Besi
24205-Industri Pipa dan Sambungan Pipa dari Logam bukan Besi dan Baja
24206 -Industri Pengolahan Uranium dan Bijih Uranium
243-Industri Pengecoran Logam
2432-Industri Pengecoran Logam bukan Besi dan Baja
24320-Industri Pengecoran Logam bukan Besi dan Baja
23-Industri Barang Galian bukan Logam
239-Industri Barang Galian bukan Logam Lainnya
2394-Industri Semen, Kapur, dan Gips
23941-Industri Semen
2395-Industri Barang dari Semen, Kapur, Gips dan Asbes
23953-Industri Barang dari Semen dan Kapur untuk Konstruksi
23954-Industri Barang dari Gips untuk Konstruksi
23955-Industri Barang dari Asbes untuk Keperluan Bahan Bangunan
231-Industri Kaca dan Barang dari Kaca
2311-Industri Kaca Lembaran
23111-Industri Kaca Lembaran
23112-Industri Kaca Pengaman
23119-Industri Kaca Lainnya
2312-Industri Barang dari Kaca
23121-Industri Perlengkapan dan Peralatan Rumah Tangga dari Kaca
23122 -Industri Alat-Alat Laboratorium, Farmasi dan Kesehatan dari Kaca
23123-Industri Kemasan dari Kaca
23129-Industri Barang Lainnya dari Kaca
13-Industri Tekstil
131-Industri Permintalan, Pertenunan, dan Penyempurnaan Hasil
1311-Industri Persiapan dan Permintalan Serat Tekstil
13111-Industri Persiapan Serat Tekstil
13112-Industri Pemintalan Benang
13113-Industri Pemintalan Benang Jahit
1312-Industri Pertenunan Tekstil
13121-Industri Pertenunan (bukan Pertenunan Karung Goni dan Karung Lainnya)
13122-Industri Kain Tenun Ikat
13123-Industri Bulu Tiruan Tenunan
1313-Industri Penyempurnaan Tekstil
13131-Industri Penyempurnaan Benang
13132-Industri Penyempurnaan Kain
13133-Industri Pencetakan Kain
13134-Industri Batik
139-Industri Tekstil Lainnya
1391-Industri Kain Rajutan dan Sulaman
13911-Industri Kain Rajutan
13912 -Industri Kain Sulaman/Bordir
13913-Industri Bulu Tiruan Rajutan
1392-Industri Kain Rajutan dan Sulaman
13921-Industri Barang Jadi Tekstil untuk Keperluan Rumah Tangga
13922-Industri Barang Jadi Tekstil Sulaman
13923-Industri Bantal dan Sejenisnya
13924-Industri Barang Jadi Rajutan dan Sulaman
13925-Industri Karung Goni
13929-Industri Barang Jadi Tekstil Lainnya
13926-Industri Karung Bukan Goni
1393-Industri Karpet dan Permadani
13930-Industri Karpet dan Permadani
1394-Industri Tali dan Barang dari Tali
13941-Industri Tali
13942-Industri Barang dari Tali
1399-Industri Tekstil Lainnya YTDL
13991-Industri Kain Pita (Narrow Fabric)
13992-Industri yang Menghasilkan Kain Keperluan Industri
13993-Industri Non Woven (bukan Tenunan)
13994-Industri Kain Ban
13995-Industri Kapuk
13999-Industri Tekstil Lainnya YTDL
14-Industri Pakaian Jadi
141-Industri Pakaian Jadi dan Perlengkapannya, bukan Pakaian Jadi dari Kulit Berbulu
1411-Industri Pakaian Jadi (bukan Penjahitan dan Pembuatan Pakaian)
14111-Industri Pakaian Jadi (Konveksi) dari Tekstil
14112-Industri Pakaian Jadi (Konveksi) dari Kulit
14120-Penjahitan dan Pembuatan Pakaian Sesuai Pesanan
1412-Tailoring and Custom-Made Clothing
1413-Industri Perlengkapan Pakaian yang Utamanya Terbuat dari Tekstil
14131-Industri Perlengkapan Pakaian dari Tekstil
14132-Industri Perlengkapan Pakaian dari Kulit
142-Industri Pakaian Jadi dan Barang dari Kulit Berbulu
1420-Industri Pakaian Jadi dan Barang dari Kulit Berbulu
14200-Industri Pakaian Jadi dan Barang dari Kulit Berbulu
143-Industri Pakaian Jadi Rajutan dan Sulaman/Bordir
1430-Industri Pakaian Jadi Rajutan dan Sulaman/Bordir
14301-Industri Pakaian Jadi Rajutan
14302-Industri Pakaian Jadi Sulaman/Bordir
14303-Industri Rajutan Kaos Kaki dan Sejenisnya
15-Industri Kulit, Barang dari Kulit dan Alas Kaki
151-Industri Kulit, Barang dari Kulit termasuk Kulit Buatan
1511-Industri Kulit dan Kulit Komposisi, termasuk Pencelupan Kulit Bulu
1512-Industri Barang dari Kulit dan Kulit Komposisi, Koper, Tas Tangan dan Sejenisnya, Pelana dan Alat Pengekang (Harness)
152-Industri Alas Kaki
1520-Industri Alas Kaki
15201-Industri Alas Kaki untuk Keperluan Sehari-hari
15202-Industri Sepatu Olahraga
15203-Industri Sepatu Teknik Lapangan/Keperluan Industri
15209-Industri Alas Kaki Lainnya
17-Industri Kertas dan Barang dari Kertas
170-Industri Kertas dan Barang dari Kertas
1701-Industri Bubur Kertas, Kertas dan Papan Kertas
17011-Industri Bubur Kertas (Pulp)
17012-Industri Kertas Budaya
17013-Industri Kertas Berharga
17014-Industri Kertas Khusus
17019-Industri Kertas Lainnya
1702-Industri Kertas dan Papan Kertas Bergelombang dan Wadah dari Kertas dan Papan Kertas
17021-Industri Kertas dan Papan Kertas Bergelombang
17022-Industri Kemasan dan Kotak dari Kertas dan Karton
1709-Industri Barang dari Kertas dan Papan Kertas Lainnya
17091-Industri Kertas Tissue
17099-Industri Barang dari Kertas dan Papan Kertas Lainnya YTDL
16-Industri Kayu, Barang dari Kayu dan Gabus (Tidak termasuk Furnitur) dan Barang Anyaman dari Bambu, Rotan dan Sejenisnya
161-Industri Penggergajian dan Pengawetan Kayu, Rotan, Bambu dan Sejenisnya
1610-Industri Penggergajian dan Pengawetan Kayu, Rotan, Bambu dan Sejenisnya
16101-Industri Penggergajian Kayu
16102 -Industri Pengawetan Kayu
16103-Industri Pengawetan Rotan, Bambu, dan Sejenisnya
16104-Industri Pengolahan Rotan
162-Industri Barang dari Kayu; Industri Barang dari Gabus dan Barang Anyaman dari Jerami, Rotan, Bambu, dan Sejenis Lainnya
1621-Industri Veneer, Kayu Lapis, Kayu Laminasi dan Sejenisny
16211-Industri Kayu Lapis
16212 -Industri Kayu Lapis Laminasi, termasuk Decorative Plywood
16213 -Industri Panel Kayu Lainnya
16214-Industri Veneer
1622-Industri Barang Bangunan dari Kayu
16221-Industri Barang Bangunan dari Kayu
16222-Industri Bangunan Prafabrikasi dari Kayu
1623-Industri Wadah dari Kayu
16230 -Industri Wadah dari Kayu
1629-Industri Barang Lainnya dari Kayu; Industri Barang dari Gabus dan Barang Anyaman dari Jerami, Rotan, Bambu dan Sejenisnya
16291 -Industri Barang Anyaman dari Rotan dan Bambu
16292-Industri Barang Anyaman dari Tanaman bukan Rotan dan Bambu
16293-Industri Kerajinan Ukiran dari Kayu Bukan Mebeller
16294 -Industri Alat Dapur dari Kayu, Rotan dan Bambu
16295- Industri Kayu Bakar dan Pelet Kayu
16299 -Industri Barang dari Kayu, Rotan, Gabus Lainnya YTDL
31-Industri Furnitur
310-Industri Furnitur
3100-Industri Furnitur
31001 -Industri Furnitur dari Kayu
31002 -Industri Furnitur dari Rotan dan atau Bambu
31009 -Industri Furnitur Lainnya
10-Industri Makanan
101-Industri Pengolahan dan Pengawetan Daging
1011-Kegiatan Rumah Potong dan Pengepakan Daging bukan Unggas
10110 -Kegiatan Rumah Potong dan Pengepakan Daging bukan Unggas
1012-Kegiatan Rumah Potong dan Pengepakan Daging Unggas
10120-Kegiatan Rumah Potong dan Pengepakan Daging Unggas
1013-Industri Pengolahan dan Pengawetan Produk Daging dan Daging Unggas
10130-Industri Pengolahan dan Pengawetan Produk Daging dan Daging Unggas
102-Industri Pengolahan dan Pengawetan Ikan dan Biota Air
1021-Industri Pengolahan dan Pengawetan Ikan dan Produk Ikan
10211-Industri Penggaraman/ Pengeringan Ikan
10212-Industri Pengasapan/ Pemanggangan Ikan
10213 -Industri Pembekuan Ikan
10214 -Industri Pemindangan Ikan
10215-Industri Peragian/Fermentasi Ikan
10216 -Industri Berbasis Daging Lumatan dan Surimi
10217-Industri Pendinginan/Pengesan Ikan
10219-Industri Pengolahan dan Pengawetan Lainnya untuk Ikan
1022-Industri Pengolahan dan Pengawetan Ikan dan biota air dalam Kaleng
10221-Industri Pengolahan dan Pengawetan Ikan dan Biota Air (bukan Udang) dalam Kaleng
10222-Industri Pengolahan dan Pengawetan Udang dalam Kaleng
1029-Industri Pengolahan dan Pengawetan Biota Air Lainnya
10291 -Industri Penggaraman/Pengeringan Biota Air Lainnya
10292 -Industri Pengasapan/Pemanggangan Biota Air Lainnya
10293 -Industri Pembekuan Biota Air Lainnya
10294-Industri Pemindangan Biota Air Lainnya
10295-Industri Peragian/Fermentasi Biota Air Lainnya
10296-Industri Berbasis Lumatan Biota Air Lainnya
10297-Industri Pendinginan/Pengesan Biota Air Lainnya
10298-Industri Pengolahan Rumput Laut
10299-Industri Pengolahan dan Pengawetan Lainnya untuk Biota Air Lainnya
103-Industri Pengolahan dan Pengawetan Buah-Buahan dan Sayuran
1031-Industri Pengolahan dan Pengawetan Buah-Buahan dan Sayuran dengan Cara Diasinkan, Dilumatkan, Dikeringkan, dan Dibekukan
10311-Industri Pengasinan/Pemanisan Buah-Buahan dan Sayuran
10312-Industri Pelumatan Buah-Buahan dan Sayuran
10313-Industri Pengeringan Buah-Buahan dan Sayuran
10314-Industri Pembekuan Buah-Buahan dan Sayuran
1032-Industri Pengolahan dan Pengawetan Buah-Buahan dan Sayuran Dalam Kaleng
10320-Industri Pengolahan dan Pengawetan Buah-Buahan dan Sayuran Dalam Kaleng
1033-Industri Pengolahan Sari Buah dan Sayuran
10330-Industri Pengolahan Sari Buah dan Sayuran
1039-Industri Pengolahan dan Pengawetan Lainnya Buah-buahan dan Sayuran
10391-Industri Tempe Kedelai
10392-Industri Tahu Kedelai
10399-Industri Pengolahan dan Pengawetan Lainnya Buah-buahan dan Sayuran
104-Industri Minyak dan Lemak Nabati dan Hewani
1041-Industri Minyak dan Lemak Nabati dan Hewani (bukan Kelapa dan Kelapa Sawit)
10412-Industri Margarine
10411-Industri Minyak Mentah dan Lemak Nabati
10413-Industri Minyak Mentah dan Lemak Hewani Selain Ikan
10414-Industri Minyak Ikan
10415-Industri Minyak Goreng Bukan Minyak Kelapa dan Minyak Kelapa Sawit
1042-Industri Minyak dan Lemak Nabati dan Hewani
10421-Industri Kopra
10422-Industri Minyak Mentah Kelapa
10423-Industri Minyak Goreng Kelapa
10424-Industri Tepung dan Pelet Kelapa
1043-Industri Minyak Mentah/Murni Kelapa Sawit (Crude Palm Oil) dan Minyak Goreng Kelapa Sawit
10431-Industri Minyak Mentah Kelapa Sawit (Crude Palm Oil)
10432-Industri Minyak Mentah Inti Kelapa Sawit (Crude Palm Kernel Oil)
10433-Industri Pemisahan/Fraksinasi Minyak Mentah Kelapa Sawit dan Minyak Mentah Inti Kelapa Sawit
10434-Industri Pemurnian Minyak Mentah Kelapa Sawit dan Minyak Mentah Inti Kelapa Sawit
10435-Industri Pemisahan/Fraksinasi Minyak Murni Kelapa Sawit
10436 -Industri Pemisahan/Fraksinasi Minyak Murni Inti Kelapa Sawit
10437 -Industri Minyak Goreng Kelapa Sawit
1049-Industri Minyak Mentah dan Lemak Nabati dan Hewani Lainnya
10490 -Industri Minyak Mentah dan Lemak Nabati dan Hewani Lainnya
105-Industri Pengolahan Susu, Produk dari Susu, dan Es Krim
1051-Industri Pengolahan Susu Segar dan Krim
10510 -Industri Pengolahan Susu Segar dan Krim
1052-Industri Pengolahan Susu Bubuk dan Susu Kental
10520 -Industri Pengolahan Susu Bubuk dan Susu Kental
1053-Industri Pengolahan Es Krim dan Sejenisnya
10531-Industri Pengolahan Es Krim
10532 -Industri Pengolahan Es Sejenisnya yang Dapat Dimakan (bukan Es Batu dan Es Balok)
1059-Industri Pengolahan Produk dari Susu Lainnya
10590-Industri Pengolahan Produk dari Susu Lainnya
106-Industri Penggilingan Padi-Padian, Tepung dan Pati
1061-Industri Penggilingan Serelia dan Biji-Bijian Lainnya (bukan Beras dan Jagung)
10612 -Industri Penggilingan Aneka Kacang (termasuk Leguminous)
10613 -Industri Penggilingan Aneka Umbi dan Sayuran (termasuk Rhizoma)
10614 -Industri Tepung Campuran dan Adonan Tepung
10615-Industri Makanan Sereal
10616-Industri Tepung Terigu
10611-Industri Penggilingan Gandum dan Serelia Lainnya
1062-Industri Pati dan Produk Pati (bukan Beras dan Jagung)
10621-Industri Pati Ubi Kayu
10622-Industri Berbagai Macam Pati Palma
10623 -Industri Glukosa dan Sejenisnya
10629 -Industri Pati Lainnya
1063-Industri Penggilingan Beras dan Jagung dan Industri Tepung Beras dan Jagung
10631 -Industri Penggilingan Padi dan Penyosohan Beras
10632 -Industri Penggilingan dan Pembersihan Jagung
10633 -Industri Tepung Beras dan Tepung Jagung
10634 -Industri Pati Beras dan Jagung
107-Industri Makanan Lainnya
1071-Industri Produk Roti dan Kue
10710 -Industri Produk Roti dan Kue
1072-Industri Gula
10721 -Industri Gula Pasir
10722 -Industri Gula Merah
10723-Industri Sirop
10729-Industri Pengolahan Gula Lainnya bukan Sirop
1073-Industri Kakao, Cokelat, dan Kembang Gula
10731 -Industri Kakao
10732-Industri Makanan dari Cokelat dan Kembang Gula
10733-Industri Manisan Buah-Buahan dan Sayuran Kering
10739 -Industri Kembang Gula Lainnya
1075-Industri Makanan dan Masakan Olahan
10750-Industri Makanan dan Masakan Olahan
1076-Industri Pengolahan Kopi, Teh dan Herbal (Herb Infusion)
10761 -Industri Pengolahan Kopi
10762-Industri Pengolahan Herbal (Herb Infusion)
10763-Industri Pengolahan Teh
1077-Industri Bumbu-Bumbuan dan Produk Masak Lainnya
10771-Industri Kecap
10772 -Industri Bumbu Masak dan Penyedap Masakan
10773-Industri Produk Masak dari Kelapa
10774-Industri Pengolahan Garam
10779-Industri Produk Masak Lainnya
1079-Industri Produk Makanan Lainnya
10791 -Industri Makanan Bayi
10792-Industri Kue Basah
10793 -Industri Makanan dari Kedele dan Kacang-Kacangan Lainnya bukan Kecap, Tempe dan Tahu
10794 -Industri Kerupuk, Keripik, Peyek dan Sejenisnya
10795 -Industri Krimer Nabati
10799-Industri Produk Makanan Lainnya
1074-Industri Makaroni, Mie dan Produk Sejenisnya
10740-Industri Makaroni, Mie dan Produk Sejenisnya
108-Industri Makanan Hewan
1080-Industri Makanan Hewan
10801-Animal Feed Ration Industry
10802-Industri Konsentrat Makanan Hewan
11-Industri Minuman
110-Industri Minuman
1103-Industri Minuman Beralkohol hasil Fermentasi Malt dan Industri Malt
11032-Industri Malt
1104-Industri Minuman Ringan
11040-Industri Minuman Ringan
1105-Industri Air Kemasan dan Air Minum Isi Ulang
11050-Industri Air Minum dan Air Mineral
1109-Industri Minuman Lainnya
11090-Industri Minuman Lainnya
21-Industri Farmasi, Produk Obat Kimia dan Obat Tradisional
210-Industri Farmasi, Produk Obat Kimia dan Obat Tradisional
2101-Industri Farmasi dan Produk Obat Kimia
21011 -Industri Bahan Farmasi
21012 -Industri Produk Farmasi untuk Manusia
21013-Industri Produk Farmasi untuk Hewan
2102-Industri Obat Tradisional
21021 -Industri Bahan Baku Obat Tradisional
21022 -Industri Produk Obat Tradisional
27-Industri Peralatan Listrik
272-Industri Batu Baterai dan Akumulator Listrik
2720-Industri Batu Baterai dan Akumulator Listrik
27201 -Industri Batu Baterai
Industri Baterai
Industri Teknologi Rendah Karbon untuk Transportasi
27202 -Industri Akumulator Listrik
Industri Baterai
Industri Teknologi Rendah Karbon untuk Transportasi
273-Industri Kabel dan Perlengkapannya
2731-Industri Kabel Serat Optik
27310-Industri Kabel Serat Optik
2732-Industri Kabel Listrik dan Elektronik Lainnya
27320-Industri Kabel Listrik dan Elektronik Lainnya
2733-Industri Perlengkapan Kabel
27330-Industri Perlengkapan Kabel
274-Industri Peralatan Penerangan Listrik (termasuk peralatan penerangan bukan listrik)
2740-Industri Peralatan Penerangan Listrik (termasuk peralatan penerangan bukan listrik)
27401-Industri Bola Lampu Pijar, Lampu Penerangan Terpusat dan Lampu Ultra Violet
Industri Peralatan Listrik dan Elektronik
Industri Peralatan Efisiensi Energi untuk Bangunan
27402-Industri Lampu Tabung Gas (Lampu Pembuang Listrik)
27403-Industri Peralatan Penerangan untuk Alat Transportasi
27404-Industri Lampu LED
Industri Peralatan Listrik dan Elektronik
Industri Peralatan Efisiensi Energi untuk Bangunan
27409-Industri Peralatan Penerangan Lainnya
275-Industri Peralatan Rumah Tangga
2751-Industri Peralatan Listrik Rumah Tangga
27510-Industri Peralatan Listrik Rumah Tangga
Industri Peralatan Listrik dan Elektronik
Industri Peralatan Efisiensi Energi untuk Bangunan
2753-Industri Peralatan Pemanas dan Masak Bukan Listrik Rumah Tangga
27530-Industri Peralatan Pemanas dan Masak Bukan Listrik Rumah Tangga
2752-Industri Peralatan Elektrotermal Rumah Tangga
27520-Industri Peralatan Elektrotermal Rumah Tangga
Industri Peralatan Listrik dan Elektronik
Industri Peralatan Efisiensi Energi untuk Bangunan
279-Industri Peralatan Listrik Lainnya
2790-Industri Peralatan Listrik Lainnya
27900-Industri Peralatan Listrik Lainnya
Industri Peralatan Listrik dan Elektronik
Industri Teknologi Rendah Karbon Lainnya
271-Industri Motor Listrik, Generator, Transformator dan Peralatan Pengontrol dan Pendistribusian Listrik
2711-Industri Motor Listrik, Generator, dan Transformator
27111-Industri Motor Listrik
Industri Teknologi Energi Terbarukan
Industri Teknologi Rendah Karbon Lainnya
27112-Industri Mesin Pembangkit Listrik
Industri Teknologi Energi Terbarukan
Industri Teknologi Rendah Karbon Lainnya
27113-Industri Pengubah Tegangan (Transformator), Pengubah Arus (Rectifier), dan Pengontrol Tegangan (Voltage Stabilizer)
Industri Teknologi Rendah Karbon Lainnya
Industri Teknologi Energi Terbarukan
2712-Industri Peralatan Pengontrol dan Pendistribusian Listrik
27120-Industri Peralatan Pengontrol dan Pendistribusian Listrik
Industri Teknologi Energi Terbarukan
Industri Teknologi Rendah Karbon Lainnya
33-Reparasi dan Pemasangan Mesin dan Peralatan
331-Reparasi Produk Logam Pabrikasi, Mesin dan Peralatan
3314-Reparasi Peralatan Listrik
33142 -Reparasi Baterai dan Akumulator Listrik
33149-Reparasi Peralatan Listrik Lainnya
33141-Reparasi Motor Listrik, Generator dan Transformator
3313-Reparasi Peralatan Elektronik dan Optik
33131-Reparasi Alat Ukur, Alat Uji dan Peralatan Navigasi dan Pengontrol
33132-Reparasi Peralatan Irradiasi, Elektromedis dan Elektrotherapi
33133-Reparasi Peralatan Fotografi dan Optik
3311-Reparasi Produk Logam Pabrikasi
33111-Reparasi Produk Logam Siap Pasang untuk Bangunan, Tangki, Tandon Air dan Generator Uap
Industri Teknologi Energi Terbarukan
Industri Peralatan Efisiensi Energi untuk Bangunan
3312-Reparasi Mesin
33121-Reparasi Mesin untuk Keperluan Umum
33122-Reparasi Mesin untuk Keperluan Khusus
3315-Reparasi Alat Angkutan, bukan Kendaraan Bermotor
33151-Reparasi Kapal, Perahu dan Bangunan Terapung
33152-Reparasi Lokomotif dan Gerbong Kereta
33159-Reparasi Alat Angkutan Lainnya, bukan Kendaraan Bermotor
33153-Reparasi Pesawat Terbang
26-Industri Komputer, Barang Elektronik dan Optik
261-Industri Komponen dan Papan Elektronik
2611-Industri Tabung Elektron dan Konektor Elektronik
26110 -Industri Tabung Elektron dan Konektor Elektronik
2612-Industri Semi Konduktor dan Komponen Elektronik Lainnya
26120-Industri Semi Konduktor dan Komponen Elektronik Lainnya
Industri Peralatan Listrik dan Elektronik
Industri Teknologi Rendah Karbon Lainnya
262-Industri Komputer dan Perlengkapannya
2621-Industri Komputer dan/atau Perakitan Komputer
26210-Industri Komputer dan/atau Perakitan Komputer
2622-Industri Perlengkapan Komputer
26220 -Industri Perlengkapan Komputer
263-Industri Peralatan Komunikasi
2631-Industri Peralatan Telepon dan Faksimili
26310-Industri Peralatan Telepon dan Faksimili
2632-Industri Peralatan Komunikasi tanpa Kabel (Wireless)
26320-Industri Peralatan Komunikasi tanpa Kabel (Wireless)
2639-Industri Peralatan Komunikasi Lainnya
26391-Industri Kartu Cerdas (Smart Card)
26399-Industri Peralatan Komunikasi Lainnya
Industri Teknologi Rendah Karbon Lainnya
Industri Peralatan Listrik dan Elektronik
264-Industri Peralatan Audio dan Video Elektronik
2641-Industri Televisi dan/atau Perakitan Televisi
26410-Industri Televisi dan/atau Perakitan Televisi
2642-Industri Peralatan Perekam, Penerima dan Pengganda Audio dan Video, bukan Industri Televisi
26420-Industri Peralatan Perekam, Penerima, dan Pengganda Audio dan Video, bukan Industri Televisi
2649-Industri Peralatan Audio dan Video Elektronik Lainnya
26490-Industri Peralatan Audio dan Video Elektronik Lainnya
265-Industri Alat Ukur, Alat Uji, Peralatan Navigasi dan Kontrol dan Alat Ukur Waktu
2651-Industri Alat Ukur, Alat Uji, Peralatan Navigasi dan Kontrol
26511-Industri Alat Ukur dan Alat Uji Manual
26512-Industri Alat Ukur dan Alat Uji Elektrik
26513-Industri Alat Ukur dan Alat Uji Elektronik
26514-Industri Alat Uji dalam Proses Industri
2652-Industri Alat Ukur Waktu
26520-Industri Alat Ukur Waktu
266-Industri Peralatan Iradiasi, Elektromedikal dan Elektroterapi
2660-Industri Peralatan Iradiasi, Elektromedikal dan Elektroterapi
26601-Industri Peralatan Iradiasi/Sinar X, Perlengkapan Dan Sejenisnya
26602-Industri Peralatan Elektromedikal dan Elektroterapi
267-Industri Peralatan Fotografi dan Instrumen Optik bukan Kaca Mata
2671-Industri Peralatan Fotografi
26710-Industri Peralatan Fotografi
2679-Industri Peralatan Fotografi dan Instrumen Optik Lainnya
26791-Industri Kamera Cinematografi Proyektor dan Perlengkapannya
26792-Industri Teropong dan Instrumen Optik bukan Kaca Mata
268-Industri Media Magnetik dan Media Optik
2680-Industri Media Magnetik dan Media Optik
26800-Industri Media Magnetik dan Media Optik
25-Industri Barang Logam, bukan Mesin dan Peralatannya
251-Industri Barang Logam Siap Pasang Untuk Bangunan, Tangki, Tandon Air dan Generator Uap
2513-Industri Generator Uap, bukan Ketel Pemanas
25130-Industri Generator Uap, bukan Ketel Pemanas
Industri Teknologi Energi Terbarukan
Industri Teknologi Rendah Karbon Lainnya
2511-Industri Barang dari Logam Siap Pasang untuk Bangunan
25111-Industri Barang dari Logam bukan Aluminium Siap Pasang untuk Bangunan
25112-Industri Barang dari Logam Aluminium Siap Pasang untuk Bangunan
25113-Industri Konstruksi Berat Siap Pasang dari Baja untuk Bangunan
25119-Industri Barang dari Logam Siap Pasang untuk Konstruksi Lainnya
259-Industri Barang Logam Lainnya dan Jasa Pembuatan Barang Logam
2599-Industri Barang Logam Lainnya YTDL
25999-Industri Barang Logam Lainnya YTDL
28-Industri Mesin dan Perlengkapan YTDL
281-Industri Mesin untuk Keperluan Umum
2811-Industri Mesin dan Turbin, bukan Mesin Pesawat Terbang dan Kendaraan Bermotor
28111-Industri Mesin Uap, Turbin, dan Kincir
Industri Teknologi Energi Terbarukan
Industri Teknologi Rendah Karbon Lainnya
28112-Industri Motor Pembakaran Dalam
28113-Industri Komponen dan Suku Cadang Mesin dan Turbin
2812-Industri Peralatan Tenaga Zat Cair dan Gas
28120-Industri Peralatan Tenaga Zat Cair dan Gas
Industri Peralatan Efisiensi Energi untuk Bangunan
Industri Peralatan untuk Produksi dan Penggunaan Hidrogen
Industri Teknologi Rendah Karbon Lainnya
2813-Industri Pompa, Kompresor, Kran dan Klep/Katup
28130-Industri Pompa Lainnya, Kompresor, Kran dan Klep/Katup
Industri Peralatan Efisiensi Energi untuk Bangunan
Industri Teknologi Rendah Karbon untuk Transportasi
2819-Industri Mesin untuk Keperluan Umum Lainnya
28199-Industri Mesin untuk Keperluan Umum Lainnya YTDL
Industri Peralatan untuk Produksi dan Penggunaan Hidrogen
Industri Teknologi Rendah Karbon Lainnya
2814-Industri Bearing, Roda Gigi dan Elemen Penggerak Mesin
28140-Industri Bearing, Roda Gigi dan Elemen Penggerak Mesin
Industri Teknologi Rendah Karbon untuk Transportasi
Industri Teknologi Rendah Karbon Lainnya
282-Industri Mesin untuk Keperluan Khusus
2829-Industri Mesin untuk Keperluan Khusus Lainnya
28299-Industri Mesin Keperluan Khusus Lainnya
29-Industri kendaraan bermotor, trailer dan semi trailer
291-Industri Kendaraan Bermotor Roda Empat atau Lebih
2910-Industri Kendaraan Bermotor Roda Empat atau Lebih
29100-Industri Kendaraan Bermotor Roda Empat atau Lebih
292-Industri Karoseri Kendaraan Bermotor Roda Empat atau Lebih dan Industri Trailer dan Semi Trailer
2920-Industri Karoseri Kendaraan Bermotor Roda Empat atau Lebih dan Industri Trailer dan Semi Trailer
29200-Industri Karoseri Kendaraan Bermotor Roda Empat atau Lebih dan Industri Trailer dan Semi Trailer
293-Industri Suku Cadang dan Aksesori Kendaraan Bermotor Roda Empat atau Lebih
2930-Industri Suku Cadang dan Aksesori Kendaraan Bermotor Roda Empat atau Lebih
29300-Industri Suku Cadang dan Aksesori Kendaraan Bermotor Roda Empat atau Lebih
30-industri alat angkutan lainnya
301-Industri Pembuatan Kapal dan Perahu
3011-Industri Pembuatan Kapal, Perahu dan Struktur Bangunan Terapung
30111-Industri Kapal dan Perahu
30113-Industri Peralatan, Perlengkapan dan Bagian Kapal
302-Industri Lokomotif dan Gerbong Kereta
3020-Industri Lokomotif dan Gerbong Kereta
30200-Industri Lokomotif dan Gerbong Kereta
309-Industri Alat angkutan Lainnya YTDL
3091-Industri Sepeda Motor
30911-Industri Sepeda Motor Roda Dua dan Tiga
30912-Industri Komponen dan Perlengkapan Sepeda Motor Roda Dua dan Tiga
3092-Industri Sepeda Motor
30921-Industri Sepeda dan Kursi Roda Termasuk Becak
30922-Industri Perlengkapan Sepeda dan Kursi Roda termasuk Becak
3099-Industri Alat Angkutan Lainnya YTDL
30990-Industri Alat Angkutan Lainnya YTDL
303-Industri Lokomotif dan Gerbong Kereta
3030-Industri Lokomotif dan Gerbong Kereta
30300-Industri Pesawat Terbang dan Perlengkapannya`,

  "Profesional, Ilmiah, dan Teknis (PST)": `M-Aktivitas Profesional, Ilmiah dan Teknis
70-Aktivitas Kantor Pusat dan Konsultasi Manajemen
702-Aktivitas Konsultasi Manajemen
7020-Aktivitas Konsultasi Manajemen
70202-Aktivitas Konsultasi Transportasi
70209-Aktivitas Konsultasi Manajemen Lainnya
71-Aktivitas Arsitektur dan Keinsinyuran; Analisis dan Uji Teknis
711-Aktivitas Arsitektur dan Keinsinyuran Serta Konsultasi Teknis YBDI
7110-Aktivitas Arsitektur dan Keinsinyuran Serta Konsultasi Teknis YBDI
71101-Aktivitas Arsitektur
Aktivitas keinsinyuran dan konsultasi teknis terkait untuk jasa terkait lingkungan
Jasa profesional yang terkait dengan kinerja energi perindustrian
71102 -Aktivitas Keinsinyuran Dan Konsultasi Teknis YBDI
Jasa profesional yang terkait dengan kinerja energi perindustrian
Aktivitas keinsinyuran dan konsultasi teknis terkait untuk jasa terkait lingkungan
712-Analisis Dan Uji Teknis
7120-Analisis Dan Uji Teknis
71203-Jasa Inspeksi Periodik
Jasa Profesional Keinsinyuran dan Konsultasi Teknis untuk jasa terkait lingkungan
Jasa Profesional yang terkait Kinerja Energi Perindustrian
71204-Jasa Inspeksi Teknik Instalasi
Jasa Profesional Keinsinyuran dan Konsultasi Teknis untuk jasa terkait lingkungan
Jasa Profesional yang terkait Kinerja Energi Perindustrian
74-Aktivitas Profesional, Ilmiah Dan Teknis Lainnya
741-Aktivitas Perancangan Khusus
7410-Aktivitas Perancangan Khusus
74100-Aktivitas Perancangan Khusus
Jasa Profesional Keinsinyuran dan Konsultasi Teknis untuk jasa terkait lingkungan
72-Penelitian dan Pengembangan Ilmu Pengetahuan
721-Penelitian dan Pengembangan Ilmu Pengetahuan Alam dan Ilmu Teknologi dan Rekayasa
7210-Penelitian dan Pengembangan Ilmu Pengetahuan Alam dan Ilmu Teknologi dan Rekayasa
72101 -Penelitian Dan Pengembangan Ilmu Pengetahuan Alam
Penelitian Pasar, Pengembangan, dan Inovasi
Penelitian, Pengembangan, dan Inovasi untuk Penangkapan Karbon di Udara Langsung
72102-Penelitian Dan Pengembangan Teknologi Dan Rekayasa
Penelitian Pasar, Pengembangan, dan Inovasi
Penelitian, Pengembangan, dan Inovasi untuk Penangkapan Karbon di Udara Langsung
72104 -Penelitian Dan Pengembangan Bioteknologi
Penelitian Pasar, Pengembangan, dan Inovasi
72105 -Penelitian Dan Pengembangan Ilmu Pertanian Dan Peternakan
Penelitian Pasar, Pengembangan, dan Inovasi
72106-Penelitian Dan Pengembangan Ilmu Perikanan Dan Kelautan
Penelitian Pasar, Pengembangan, dan Inovasi
72109 -Penelitian Dan Pengembangan Ilmu Pengetahuan Alam Dan Teknologi Rekayasa Lainnya
Penelitian Pasar, Pengembangan, dan Inovasi
722-Penelitian Dan Pengembangan Ilmu Pengetahuan Sosial Dan Humaniora
7220-Penelitian Dan Pengembangan Ilmu Pengetahuan Sosial Dan Humaniora
72201 -Penelitian Dan Pengembangan Ilmu Pengetahuan Sosial
Penelitian Pasar, Pengembangan, dan Inovasi`,

  "Pengelolaan Air, Pengelolaan Air Limbah, Pengelolaan Sampah, dan Remediasi (WSSWMR)": `E-Treatment Air, Treatment Air Limbah, Treatment dan Pemulihan Material Sampah, dan Aktivitas Remediasi
38-Pengumpulan, Treatment dan Pembuangan Limbah dan Sampah serta Aktivitas Pemulihan Material
383-Pemulihan Material
3830-Pemulihan Material
38302 -Daur Ulang Barang Bukan Logam
Pemulihan Bahan dari Limbah yang Tidak Mengandung Bahan Berbahaya dan Beracun (non-B3)
Penanggulangan Pencemaran dan Pembongkaran Produk Akhir Masa Pakainya
38301-Daur Ulang Barang Logam
Pemulihan Bahan dari Limbah yang Tidak Mengandung Bahan Berbahaya dan Beracun (non-B3)
Penanggulangan Pencemaran dan Pembongkaran Produk Akhir Masa Pakainya
381-Pengumpulan Sampah
3811-Pengumpulan Sampah Tidak Berbahaya
38110 -Pengumpulan Sampah Tidak Berbahaya
Pengumpulan dan Pengangkutan Limbah Tidak Berbahaya (Non-B3) dan Limbah Berbahaya (B3)
3812-Pengumpulan Sampah Berbahaya
38120 -Pengumpulan Sampah Berbahaya
Pengumpulan dan Pengangkutan Limbah Tidak Berbahaya (Non-B3) dan Limbah Berbahaya (B3)
382-Pengelolaan dan Pembuangan Sampah
3821-Pengelolaan dan Pembuangan Sampah Tidak Berbahaya
38211-Pengelolaan dan Pembuangan Sampah Tidak Berbahaya
Penguraian Sampah Organik Secara Anaerobik
Waste-to-Energy
Penangkapan dan Pemanfaatan Gas TPA
Pengomposan Sampah Organik
38212-Produksi Kompos Sampah Organik
Pengomposan Sampah Organik
3822-Pengelolaan dan Pembuangan Sampah Berbahaya
38220-Pengelolaan dan Pembuangan Sampah Berbahaya
Pengolahan Limbah yang Mengandung Bahan Berbahaya dan Beracun (B3)
36-Pengelolaan Air
360-Pengelolaan Air
3600-Pengelolaan Air
36001-Penampungan, Penjernihan dan Penyaluran Air Minum
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Desalinasi
36002 -Penampungan dan Penyaluran Air Baku
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Desalinasi
36003-Aktivitas Penunjang Pengelolaan Air
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan, Pengolahan dan Penyediaan Air
Desalinasi
37-Pengelolaan Air Limbah
370-Pengelolaan Air Limbah
3701-Pengumpulan Air Limbah
37011-Pengumpulan Air Limbah Tidak Berbahaya
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan dan Pengolahan Air Limbah
37012-Pengumpulan Air Limbah Berbahaya
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan dan Pengolahan Air Limbah
3702-Pengelolaan dan Pembuangan Air Limbah
37021 -Pengelolaan dan Pembuangan Air Limbah Tidak Berbahaya
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan dan Pengolahan Air Limbah
37022-Pengelolaan dan Pembuangan Air Limbah Berbahaya
Konstruksi, Perluasan dan Pengoperasian Sistem Pengumpulan dan Pengolahan Air Limbah
39-Aktivitas Remediasi dan Pengelolaan Sampah Lainnya
390-Aktivitas Remediasi dan Pengelolaan Sampah Lainnya
3900- Aktivitas Remediasi dan Pengelolaan Sampah Lainnya
39000-Aktivitas Remediasi dan Pengelolaan Sampah Lainnya
Remediasi Lahan Terkontaminasi
Remediasi Tempat Pemrosesan Akhir (TPA) yang Tidak Sesuai Ketentuan Hukum dan Tempat Pembuangan Sampah Terbengkalai atau Ilegal
Aktivitas pengangkutan CO2
Penyimpanan CO2 geologis permanen bawah tanah
Pemanfaatan CO2 yang ditangkap`,

  "Rumah Tangga": `RT-Rumah Tangga (Use of Proceeds Konsumtif)
00-Rumah Tangga / Konsumtif (Kode SLIK OJK)
001-Pemilikan Properti Rumah Tangga
0011-Pemilikan Rumah Tinggal
00111-Rumah Tangga Untuk Pemilikan Rumah Tinggal s.d. Tipe 21
00112-Rumah Tangga Untuk Pemilikan Rumah Tinggal Tipe Diatas 21 s.d. 70
00113-Rumah Tangga Untuk Pemilikan Rumah Tinggal Tipe Diatas 70
0012-Pemilikan Flat atau Apartemen
00121-Rumah Tangga Untuk Pemilikan Flat Atau Apartemen s.d. Tipe 21
00122-Rumah Tangga Untuk Pemilikan Flat Atau Apartemen Tipe Diatas 21 s.d. 70
00123-Rumah Tangga Untuk Pemilikan Flat Atau Apartemen Tipe Diatas 70
0013-Pemilikan Ruko atau Rukan
00130-Rumah Tangga Untuk Pemilikan Rumah Toko (Ruko) Atau Rumah Kantor (Rukan)
002-Pemilikan Kendaraan Bermotor Rumah Tangga
0021-Pemilikan Mobil
00210-Rumah Tangga Untuk Pemilikan Mobil Roda Empat
0022-Pemilikan Sepeda Motor
00220-Rumah Tangga Untuk Pemilikan Sepeda Bermotor
0023-Pemilikan Truk
00230-Rumah Tangga Untuk Pemilikan Truk Dan Kendaraan Bermotor Roda Enam Atau Lebih
0029-Pemilikan Kendaraan Lainnya
00290-Rumah Tangga Untuk Pemilikan Kendaraan Bermotor Lainnya
003-Pemilikan Peralatan Lainnya
0039-Pemilikan Peralatan Lainnya
00390-Rumah Tangga Untuk Pemilikan Peralatan Lainnya`
};

/**
 * Parser Otomatis untuk Mengonversi Teks Baris Menjadi Pohon Indentasi Sesuai Gambar OJK
 */
function parseRawKBLI(sektor) {
  const rawText = KBLI_DATA_SEKTOR[sektor] || "";
  const lines = rawText.split('\n');
  const result = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    let lvl = 5; // Default: Sub-aktivitas tanpa nomor
    if (/^[A-Z]{1,2}\s*[-–]/.test(line)) lvl = 0;             // Kategori (D-, F-, B-, dll)
    else if (/^\d{2}\s*[-–]/.test(line)) lvl = 1;        // Golongan Pokok 2-digit (35-, 41-)
    else if (/^\d{3}\s*[-–]/.test(line)) lvl = 2;        // Golongan 3-digit (351-, 410-)
    else if (/^\d{4}\s*[-–]/.test(line)) lvl = 3;        // Sub-golongan 4-digit (3510-, 4101-)
    else if (/^\d{5}\s*[-–]/.test(line)) lvl = 4;        // Kelompok 5-digit (35101-, 41011-)

    result.push({ text: line, level: lvl });
  }

  return result;
}


/**
 * KAMUS DESKRIPSI RESMI KBLI 5-DIGIT TKBI OJK VERSI 3 (LENGKAP: 703 KODE: 696 MAPPING TKBI V.3 + 7 KODE OJK WEB MANUFAKTUR)
 * Gabungan ekstraksi resmi Lampiran 3 Buku TKBI OJK Versi 3, Taxonomy Navigator Web OJK,
 * dan pemetaan kode Rumah Tangga (00111-00390) dari sheet "Mapping TKBI v.3" (termasuk KPR Konsumtif 00112).
 */
const KAMUS_DESKRIPSI_KBLI = {
  "00111": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 111): Pembiayaan rumah tangga untuk pemilikan rumah tinggal s.d. tipe 21. Sesuai Buku Panduan TKBI Versi 3 (Lampiran 8 Bagian C), penilaian difokuskan pada pemenuhan kriteria teknis fisik bangunan/hunian (seperti PBG, SLF, dan sertifikasi Bangunan Gedung Hijau/BGH atau skema perumahan MBR) tanpa uji tuntas DNSH, RMT, maupun Aspek Sosial tingkat entitas.",
  "00112": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 112): Pembiayaan rumah tangga untuk pemilikan rumah tinggal tipe di atas 21 s.d. 70 (KPR). Catatan verifikasi: kode ini tidak tersedia di Web Simulator/Explorer OJK (masih berbasis TKBI v.2) dan bersumber dari sheet \"Mapping TKBI v.3\" serta Buku Panduan TKBI Versi 3 (Lampiran 8 Bagian C, hal. 838–842), sehingga penilaian difokuskan langsung pada kriteria teknis fisik bangunan/hunian (PBG, SLF, BGH Utama/Madya, EDGE/Greenship, atau MBR) tanpa DNSH, RMT, maupun Aspek Sosial tingkat entitas.",
  "00113": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 113): Pembiayaan rumah tangga untuk pemilikan rumah tinggal tipe di atas 70. Sesuai Buku Panduan TKBI Versi 3 (Lampiran 8 Bagian C), penilaian difokuskan pada kriteria teknis fisik bangunan/hunian ramah lingkungan tanpa uji tuntas entitas.",
  "00121": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 121): Pembiayaan rumah tangga untuk pemilikan flat atau apartemen s.d. tipe 21. Sesuai Buku Panduan TKBI Versi 3 (Lampiran 8 Bagian C), penilaian difokuskan pada kriteria teknis fisik bangunan gedung hunian ramah lingkungan.",
  "00122": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 122): Pembiayaan rumah tangga untuk pemilikan flat atau apartemen tipe di atas 21 s.d. 70. Sesuai Buku Panduan TKBI Versi 3 (Lampiran 8 Bagian C), penilaian difokuskan pada kriteria teknis fisik bangunan gedung hunian ramah lingkungan.",
  "00123": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 123): Pembiayaan rumah tangga untuk pemilikan flat atau apartemen tipe di atas 70. Sesuai Buku Panduan TKBI Versi 3 (Lampiran 8 Bagian C), penilaian difokuskan pada kriteria teknis fisik bangunan gedung hunian ramah lingkungan.",
  "00130": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 130): Pembiayaan rumah tangga untuk pemilikan rumah toko (ruko) atau rumah kantor (rukan). Sesuai Buku Panduan TKBI Versi 3, mengacu pada kriteria teknis bangunan gedung hijau/efisiensi energi.",
  "00210": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 210): Pembiayaan rumah tangga untuk pemilikan mobil roda empat (misalnya kendaraan listrik berbasis baterai / rendah emisi). Mengacu pada kriteria teknis transportasi rendah karbon TKBI Versi 3.",
  "00220": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 220): Pembiayaan rumah tangga untuk pemilikan sepeda bermotor (misalnya motor listrik / KBLBB). Mengacu pada kriteria teknis transportasi rendah karbon TKBI Versi 3.",
  "00230": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 230): Pembiayaan rumah tangga untuk pemilikan truk dan kendaraan bermotor roda enam atau lebih. Mengacu pada kriteria teknis angkutan barang rendah emisi TKBI Versi 3.",
  "00290": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 290): Pembiayaan rumah tangga untuk pemilikan kendaraan bermotor lainnya sesuai klasifikasi pelaporan SLIK/SEKOM OJK.",
  "00390": "Kategori khusus Use of Proceeds Konsumtif (kode pelaporan SLIK/SEKOM OJK 390): Pembiayaan rumah tangga untuk pemilikan peralatan lainnya (termasuk peralatan efisiensi energi / panel surya rumah tangga) sesuai klasifikasi pelaporan SLIK/SEKOM OJK.",
  "01111": "Kelompok ini mencakup usaha pertanian jagung mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman serealia jagung. Termasuk kegiatan pembibitan dan pembenihan tanaman jagung.",
  "01112": "Kelompok ini mencakup usaha pertanian gandum mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman serealia gandum, seperti sorgum/cantel, gandum (wheat/oats), jelai (barley), gandum hitam (rye), jawawut (millet) dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman gandum.",
  "01113": "Kelompok ini mencakup usaha pertanian kedelai mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman kedelai (kacang palawija). Termasuk kegiatan pembibitan dan pembenihan tanaman kedelai.",
  "01114": "Kelompok ini mencakup usaha pertanian kacang tanah mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman kacang tanah (kacang palawija). Termasuk kegiatan pembibitan dan pembenihan tanaman kacang tanah.",
  "01115": "Kelompok ini mencakup usaha pertanian kacang hijau mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman kacang hijau (kacang palawija). Termasuk kegiatan pembibitan dan pembenihan tanaman kacang hijau.",
  "01116": "Kelompok ini mencakup usaha pertanian aneka kacang hortikultura mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman aneka kacang hortikultura, seperti buncis, buncis besar, kacang panjang, kacang merah, gude, kara, kapri, kecipir, cow peas, miju-miju, lupin, kacang polong, pigeon peas dan tanaman aneka kacang lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman aneka kacang hortikultura.",
  "01117": "Kelompok ini mencakup usaha pertanian biji-bijian penghasil minyak makan mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman biji-bijian penghasil minyak makan, seperti biji wijen, biji bunga matahari dan tanaman biji-bijian penghasil minyak makan lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman biji-bijian penghasil minyak makan.",
  "01118": "Kelompok ini mencakup usaha pertanian biji-bijian penghasil bukan minyak makan mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman biji-bijian penghasil bukan minyak makan, seperti biji kapas, biji rami, biji mustard, niger seeds, biji jarak pohon dan tanaman biji-bijian penghasil bukan minyak makan lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman biji-bijian penghasil bukan minyak makan.",
  "01119": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman serealia lainnya bukan padi, jagung dan gandum, tanaman aneka kacang palawija lainnya dan pertanian tanaman lainnya yang belum diklasifikasikan pada kelompok 01111 s.d. 01118. Termasuk kegiatan pembibitan dan pembenihan tanaman serealia dan biji-bijian penghasil minyak lainnya.",
  "01121": "Kelompok ini mencakup usaha pertanian padi hibrida mulai dari kegiatan pengolahan lahan, penyemaian, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan sampai dengan dihasilkan komoditas gabah kering panen (GKP). Termasuk kegiatan pembibitan dan pembenihan tanaman padi hibrida. Padi hibrida adalah keturunan pertama (F1) yang dihasilkan dari persilangan antara dua galur atau lebih tetua pembentuknya dan/atau galur/inbrida homozigot. Contohnya: Bernas Super, Bernas Prima, Sembada B3, SL 11 SHS. Turunan dari padi hibrida tidak termasuk sebagai padi hibrida.",
  "01122": "Kelompok ini mencakup usaha pertanian inbrida (bukan hibrida) mulai dari kegiatan pengolahan lahan, penyemaian, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan sampai dengan dihasilkan komoditas gabah kering panen (GKP). Termasuk kegiatan pembibitan dan pembenihan tanaman padi inbrida. Padi inbrida adalah padi yang produksi benihnya dilakukan melalui penyerbukan sendiri atau terjadi secara alami. Terdiri dari Padi varietas Unggul Non Hibrida seperti Memberamo, Menkongga, Ciherang, IR-6, Inpari, Inpara, Inpago dan Padi Varietas Lokal yang telah ada dan dibudidayakan secara turun temurun oleh petani.",
  "01131": "Kelompok ini mencakup usaha pertanian hortikultura dan sayuran daun mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan, dan pasca panen jika menjadi satu kesatuan kegiatan tanaman hortikultura sayuran yang dipanen sekali, seperti petsai/sawi, asparagus, kubis/kol, kembang kol dan brokoli, selada dan seledri/chicory, daun bawang, bayam, kangkung, tumbuhan yang bunganya dimakan sebagai sayur dan sayuran daun dan batang lainnya. Bayam dan kangkung yang dipanen dengan akarnya juga dimasukkan dalam kelompok ini. Termasuk kegiatan pembibitan dan pembenihan tanaman hortikultura sayuran daun.",
  "01132": "Kelompok ini mencakup usaha pertanian hortikultura buah mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman hortikultura buah, seperti semangka, belewah, melon, timun suri dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman hortikultura buah.",
  "01133": "Kelompok ini mencakup usaha pertanian hortikultura sayuran buah mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman hortikultura buah yang dipakai sebagai sayuran (labu), seperti mentimun, terung, tomat, belimbing sayur dan labu sayur (siam), waluh/labu kuning, gambas/oyong dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman hortikultura sayuran buah.",
  "01134": "Kelompok ini mencakup usaha pertanian hortikultura sayuran umbi mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, pemanenan, dan pasca panen jika menjadi satu kesatuan kegiatan tanaman umbi-umbian hortikultura, seperti kentang, kentang manis, wortel, lobak cina, rebung, bawang putih, bawang bombay atau bawang merah, bawang perai dan sayuran alliaceous lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman hortikultura sayuran umbi.",
  "01135": "Kelompok ini mencakup usaha pertanian aneka umbi palawija mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, dan juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman aneka umbi palawija, seperti ubi kayu, ubi jalar, talas, ganyong dan irut, gembili dan tanaman umbi-umbian palawija lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman aneka umbi palawija.",
  "01136": "Kelompok ini mencakup usaha pertanian jamur mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman jamur dan truffle, seperti jamur merang, jamur tiram, jamur shitake, jamur kuping dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman jamur.",
  "01137": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman bit gula dan tanaman pemanis lainnya bukan tebu, seperti stevia dan sorgum manis. Termasuk kegiatan pembibitan dan pembenihan tanaman bit gula dan tanaman pemanis bukan tebu.",
  "01139": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penanaman, pemeliharaan, juga pemanenan dan pasca panen jika menjadi satu kesatuan kegiatan tanaman hortikultura sayuran lainnya yang dipanen lebih dari sekali; dan pertanian sayuran lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman sayuran lainnya, kecuali bibit tanaman bit.",
  "01140": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan jika menjadi satu kesatuan kegiatan tanaman tebu. Termasuk kegiatan pembibitan dan pembenihan tebu.",
  "01150": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan jika menjadi satu kesatuan kegiatan tanaman tembakau. Termasuk kegiatan pembersihan dan perajangan tembakau yang tidak dapat dipisahkan dari kegiatan perkebunannya. Kegiatan pembibitan dan pembenihan tanaman tembakau juga tercakup dalam kelompok ini.",
  "01160": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan, dan pemanenan jika menjadi satu kesatuan kegiatan tanaman berserat sebagai bahan baku tekstil, seperti kapuk, kapas, rosela, rami, yute, linen, agave, abaca dan kenaf, pertanian sisal dan tanaman bahan baku tekstil lainnya termasuk genus agave dan pertanian tanaman serat lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman berserat.",
  "01191": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan tanaman rumput-rumputan semusim lainnya yang tidak termasuk dalam kelompok manapun, seperti tanaman pupuk hijau, tanaman penutup tanah dan pertanian sewede, mangold, akar-akaran untuk makanan hewan, rumput gajah, semanggi, alfalfa, saifoin, tanaman jagung (maize) dan rumput-rumputan lainnya untuk makanan ternak dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman rumput-rumputan dan tanaman pakan ternak.",
  "01192": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan bit (bukan bit gula) dan bibit tanaman pakan ternak.",
  "01193": "Kelompok ini mencakup pertanian tanaman bunga, yang produksinya adalah bunga potong dan kuncup bunga. Tanaman bunga pada kelompok ini misalnya anggrek, anyelir, gerbera/hebras, gladiol, krisan, mawar, melati, sedap malam dan tanaman bunga lainnya. Termasuk tanaman bunga lainnya yang diambil bunganya. Pertanian tanaman bunga yang hasilnya adalah tanaman bunga hidup masuk ke golongan 013.",
  "01194": "Kelompok ini mencakup usaha pertanian pembibitan tanaman bunga.",
  "01199": "Kelompok ini mencakup pertanian tanaman semusim lainnya yang belum terklasifikasi di tempat lain dan kegiatan pembibitannya.",
  "01210": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan penyiapan atau pelaksanaan, penanaman, pembibitan, pemeliharaan, pemanenan dan pasca panen buah anggur. Termasuk kegiatan pembibitan dan pembenihan tanaman buah anggur.",
  "01220": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan penyiapan/pelaksanaan, penanaman, pembibitan, pemeliharaan, pemanenan dan pasca panen buah-buahan tropis dan subtropis, seperti rambutan, alpukat, durian, duku, pisang dan pisang raja, kurma, buah ara, pepaya, jambu biji, jambu air, lengkeng, nangka, nenas, mangga, manggis, sawo, belimbing, salak, sirsak, buah naga dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman buah tropis dan subtropis.",
  "01230": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan penyiapan/pelaksanaan, penanaman, pembibitan, pemeliharaan, pemanenan dan pasca panen buah jeruk besar dan jeruk keprok atau jeruk siam, seperti jeruk bali, jeruk lemon dan limau, jeruk orange, jeruk keprok, jeruk tangerin, jeruk mandarin dan clementine, dan buah jeruk lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman buah jeruk.",
  "01240": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan penyiapan/pelaksanaan, penanaman, pembibitan, pemeliharaan, pemanenan dan pasca panen buah apel dan buah batu, seperti apel, aprikot, cherry, peach dan nectarine, pear dan quince, plum dan sloe, markisa, kepel, terong Belanda dan buah delima, dan buah batu lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman buah apel dan buah batu.",
  "01251": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan penyiapan atau pelaksanaan, penanaman, pembibitan, pemeliharaan, pemanenan dan pasca panen buah beri, seperti blueberry, gooseberry, kiwi, raspberry, strawberry dan beri lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman buah beri.",
  "01252": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan, dan pemanenan tanaman buah biji kacang-kacangan yang dapat dimakan, seperti almond, kacang mede, chestnut, kenari, walnut dan kacang-kacangan yang lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman buah biji kacang-kacangan.",
  "01253": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan tanaman sayuran tahunan, seperti kluwih atau timbul, sukun, nangka sayur, petai, jengkol, melinjo dan sejenisnya. Kegiatan pembibitan dan pembenihan tanaman sayuran tahunan.",
  "01259": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan tanaman buah semak lainnya, termasuk locust beans. Termasuk kegiatan pembibitan dan pembenihan tanaman buah semak lainnya.",
  "01261": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan buah kelapa. Termasuk kegiatan pembibitan dan pembenihan tanaman buah kelapa.",
  "01262": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan buah kelapa sawit. Termasuk kegiatan pembibitan dan pembenihan tanaman buah kelapa sawit.",
  "01269": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan tanaman buah oleaginous lain, seperti buah zaitun dan lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman buah oleaginous lainnya.",
  "01270": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan tanaman untuk bahan minuman, seperti tanaman kopi, teh, mate dan kakao. Termasuk kegiatan pembibitan dan pembenihan tanaman untuk bahan minuman.",
  "01281": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan lada atau merica (piper spp.). Termasuk kegiatan pembibitan dan pembenihan tanaman lada.",
  "01282": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan cengkeh. Termasuk kegiatan pembibitan dan pembenihan tanaman cengkeh.",
  "01283": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan, pemanenan dan pasca panen sayuran cabai (capsicum spp.), seperti cabai besar, cabai rawit dan paprika. Termasuk kegiatan pembibitan dan pembenihan tanaman cabai.",
  "01284": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan tanaman perkebunan minyak atsiri, seperti sereh wangi, nilam, menthol, kenanga, ilang-ilang, gandapura, lawang. Termasuk kegiatan pembibitan dan pembenihan tanaman aromatik/penyegar.",
  "01285": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan, dan pemanenan tanaman obat atau biofarmaka rimpang (termasuk pula tanaman bahan insektisida dan fungisida dan yang sejenis), seperti jahe, kunyit, temulawak, temugiring, temuireng, temukunci, kencur, lengkuas, lempuyang, dlingo dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman obat atau biofarmaka rimpang.",
  "01286": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan, dan pemanenan tanaman obat atau biofarmaka non rimpang (termasuk pula tanaman bahan insektisida dan fungisida dan yang sejenis), seperti kina, adas, kapulaga, orang-aring, iles-iles, pinang, gambir, lidah buaya, kejibeling, sambiloto, kumis kucing, mengkudu atau pace, mahkota dewa dan sejenisnya. Termasuk kegiatan pembibitan dan pembenihan tanaman obat atau biofarmaka non rimpang.",
  "01289": "Kelompok ini mencakup usaha pertanian mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan, dan pemanenan tanaman rempah lainnya, seperti kemiri, panili, kayu manis dan pala. Termasuk kegiatan pembibitan dan pembenihannya.",
  "01291": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan tanaman karet dan tanaman penghasil getah lainnya, seperti getah perca dan kemenyan. Termasuk pengolahan hasil tanaman karet yang tidak dapat dipisahkan dari kegiatan perkebunan. Termasuk kegiatan pembibitan dan pembenihan tanaman karet dan tanaman penghasil getah lainnya.",
  "01299": "Kelompok ini mencakup usaha perkebunan mulai dari kegiatan pengolahan lahan, penyemaian, pembibitan, penanaman, pemeliharaan dan pemanenan pohon cemara, tanaman jarak pagar dan tanaman tahunan lainnya. Termasuk kegiatan pembibitan dan pembenihan tanaman cemara dan tanaman tahunan lainnya.",
  "01301": "Kelompok ini mencakup pertanian atau budidaya tanaman hias daun dan tanaman hias bunga hidup, seperti bonsai, suplir, kuping gajah, heliconia (pisang-pisangan), dracaena, phylodendrom, monstera, cordyline, anthurium daun, pakis, aglonema, difenbacia, sansifera (lidah mertua), caladium (keladi), palem dan tanaman hias bunga, seperti anggrek, mawar, adenium (kamboja jepang), anthurium bunga, euphorbia, ixora (soka) dan tanaman bunga lainnya. Termasuk penanaman tumbuhan untuk tujuan ornamen dan tanah berumput untuk transplantasi.",
  "01302": "Kelompok ini mencakup produksi semua bibit tanaman secara vegetatif termasuk batang stek, potongan dan pembibitan untuk kelangsungan pengembangbiakan tanaman atau membuat batang okulasi tanaman pada keturunannya terpilih yang diokulasi yang pada akhirnya ditanam untuk menghasilkan tanaman. Termasuk kegiatan penanaman tumbuhan untuk ditanam kembali, penanaman tumbuhan hidup untuk umbi-umbian, akar-akaran; pemotongan, stek dan cangkokan; spawn jamur dan kebun bibit tanaman, kecuali kebun bibit tanaman hutan.",
  "01411": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan sapi potong, untuk menghasilkan ternak bibit sapi potong, mani dan mudigah dan peternakan yang menyelenggarakan budidaya sapi potong (termasuk kegiatan penggemukan) untuk menghasilkan sapi bakalan dan sapi potong.",
  "01412": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan sapi perah, untuk menghasilkan ternak bibit sapi perah, mani dan mudigah dan peternakan yang menyelenggarakan budidaya sapi perah untuk menghasilkan susu.",
  "01413": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan kerbau potong, untuk menghasilkan ternak bibit kerbau potong, mani dan mudigah dan peternakan yang menyelenggarakan budidaya kerbau (termasuk kegiatan penggemukan) untuk menghasilkan kerbau bakalan dan kerbau potong.",
  "01414": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan kerbau perah, untuk menghasilkan ternak bibit kerbau perah, mani dan mudigah dan peternakan yang menyelenggarakan budidaya kerbau perah untuk menghasilkan susu.",
  "01420": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan kuda, untuk menghasilkan ternak bibit kuda, mani dan mudigah dan peternakan yang menyelenggarakan budidaya kuda untuk menghasilkan kuda potong, kuda pacu dan kuda tarik.",
  "01430": "Kelompok ini mencakup pembibitan dan budidaya unta dan sejenisnya.",
  "01441": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan domba, yang menghasilkan ternak bibit domba, mani dan mudigah dan peternakan yang menyelenggarakan budidaya domba (termasuk kegiatan penggemukan) untuk menghasilkan domba potong dan untuk diambil bulunya.",
  "01442": "Kelompok ini mencakup usaha yang menyelenggarakan pembibitan kambing potong, untuk menghasilkan ternak bibit kambing potong, mani dan mudigah dan peternakan yang menyelenggarakan budidaya kambing (termasuk kegiatan penggemukan) untuk menghasilkan kambing potong.",
  "01443": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan kambing perah, untuk menghasilkan ternak bibit kambing perah, mani dan mudigah dan peternakan yang menyelenggarakan budidaya kambing perah untuk menghasilkan susu.",
  "01450": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan ternak babi, untuk menghasilkan ternak bibit babi, mani dan mudigah dan peternakan yang menyelenggarakan budidaya babi untuk menghasilkan babi potong.",
  "01461": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan budidaya ayam ras untuk menghasilkan ayam pedaging dan lainnya.",
  "01462": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan budidaya ayam ras untuk menghasilkan telur konsumsi dan lainnya.",
  "01463": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan ayam buras (bukan ras), untuk menghasilkan ternak bibit ayam buras petelur dan atau telur tetas dan peternakan yang menyelenggarakan budidaya ayam buras untuk menghasilkan ayam buras potong, telur konsumsi dan lainnya.",
  "01464": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan itik dan/atau itik manila, untuk menghasilkan ternak bibit itik/itik manila dan atau telur tetas dan peternakan yang menyelenggarakan budidaya itik dan/atau itik manila untuk menghasilkan itik potong, telur konsumsi dan lainnya. Termasuk kegiatan pembibitan dan budidaya blengong, yaitu turunan persilangan dari itik dan itik manila.",
  "01465": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan kalkun, untuk menghasilkan ternak bibit kalkun dan atau telur tetas dan peternakan yang menyelenggarakan budidaya kalkun untuk menghasilkan kalkun potong, telur konsumsi dan lainnya.",
  "01466": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan burung puyuh, untuk menghasilkan ternak bibit burung puyuh dan atau telur tetas dan peternakan yang menyelenggarakan budidaya burung puyuh untuk menghasilkan burung puyuh potong atau telur konsumsi.",
  "01467": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan burung merpati, untuk menghasilkan ternak bibit burung merpati dan atau telur tetas dan peternakan yang menyelenggarakan budidaya burung merpati untuk menghasilkan burung merpati potong atau diambil bulunya.",
  "01468": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan ayam ras pedaging dan ayam ras petelur untuk menghasilkan ayam bibit, telur tetas, bibit niaga (final stock), day old chick (DOC) dari ayam ras pedaging dan ayam ras petelur.",
  "01469": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan ternak unggas lainnya, seperti entok, angsa dan unggas lainnya untuk menghasilkan bibit dan atau telur tetas dan peternakan yang menyelenggarakan budidaya unggas tersebut untuk menghasilkan daging, bulu dan telur.",
  "01491": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan burung unta, untuk menghasilkan ternak bibit burung unta dan atau telur tetas dan peternakan yang menyelenggarakan budidaya burung unta konsumsi untuk menghasilkan burung unta potong, telur dan atau lainnya.",
  "01492": "Kelompok ini mencakup usaha penanaman, pemeliharaan, pemungutan hasil, pengolahan dan pemasaran kokon/kepompong ulat sutera.",
  "01493": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan dan budidaya lebah, termasuk pengusahaan madu.",
  "01494": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan dan budidaya ternak rusa/kijang, baik untuk menghasilkan bibit dan daging, kulit dan lainnya.",
  "01495": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan dan budidaya ternak kelinci, baik untuk menghasilkan bibit dan daging, kulit dan lainnya.",
  "01496": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan dan budidaya ternak cacing, baik untuk menghasilkan bibit dan daging, dan lainnya.",
  "01499": "Kelompok ini mencakup usaha peternakan yang menyelenggarakan pembibitan aneka ternak, seperti marmut, anjing, kucing, kera/primata lainnya, ulat, jangkrik, burung walet dan aneka ternak lainnya, untuk menghasilkan bibit dan peternakan yang menyelenggarakan budidaya aneka ternak untuk menghasilkan daging, kulit dan lainnya.",
  "01611": "Kelompok ini mencakup usaha pengolahan lahan pertanian tanaman pangan dan perkebunan atas dasar balas jasa (fee) atau kontrak dengan tujuan untuk persiapan penanaman, baik di lahan sawah maupun di lahan kering.",
  "01612": "Kelompok ini mencakup usaha yang bergerak dalam pemupukan lahan pertanian, penanaman bibit/benih dan pengendalian hama penyakit dan tanaman pengganggu (gulma) tanaman pangan dan perkebunan atas dasar balas jasa (fee) atau kontrak.",
  "01613": "Kelompok ini mencakup usaha pemanenan tanaman atas dasar balas jasa (fee) atau kontrak.",
  "01614": "Kelompok ini mencakup usaha penyemprotan dan penyerbukan melalui udara dengan pesawat udara khusus berdasarkan keadaan tertentu.",
  "01619": "Kelompok ini mencakup jasa penunjang pertanian lainnya yang belum termasuk dalam kelompok jasa penunjang pertanian di atas, seperti penyelenggaraan pengairan/penyiraman serta penyediaan alat pertanian berikut operatornya, pemeliharaan dan perawatan alat pertanian atas dasar balas jasa (fee) atau kontrak. Penyewaan khusus alat pertanian tanpa operatornya dimasukkan dalam 77305.",
  "01621": "Kelompok ini mencakup usaha yang bergerak dalam bidang pelayanan kesehatan/pengobatan ternak atas dasar balas jasa (fee) atau kontrak.",
  "01622": "Kelompok ini mencakup usaha yang bergerak dalam bidang perkawinan ternak atas dasar balas jasa (fee) atau kontrak, seperti inseminasi buatan, pelayanan kuda biak.",
  "01623": "Kelompok ini mencakup usaha yang bergerak dalam bidang penetasan telur atas dasar balas jasa (fee) atau kontrak.",
  "01629": "Kelompok ini mencakup usaha yang bergerak dalam jasa penunjang peternakan lainnya atas dasar balas jasa (fee) atau kontrak, seperti pencukuran bulu ternak, pembersihan kandang ternak, termasuk juga usaha pelayanan pencari rumput, pemeliharaan dan perawatan hewan dan penggembalaan ternak. Termasuk juga kegiatan farrier (tukang tapal kuda).",
  "01630": "Kelompok ini mencakup usaha pasca panen meliputi usaha penyiapan hasil panen pertanian untuk dijual, seperti pembersihan, sortasi, pengupasan, pengeringan dengan sinar matahari dan pengepakan dari macam-macam hasil pertanian atas dasar balas jasa (fee) atau kontrak. Termasuk usaha disinfektan hasil panen, pemisahan biji kapas, penyiapan daun tembakau, penyiapan biji cokelat dan pemberian lilin pada buah-buahan.",
  "01640": "Kelompok ini mencakup semua kegiatan pasca panen yang ditujukan untuk meningkatkan perkembangan kualitas benih melalui pemilahan material non benih, benih berukuran terlalu kecil, benih yang rusak secara mekanik atau kerusakan benih karena serangga dan benih yang belum matang, dan juga menjaga kelembaban benih ke kondisi aman untuk penyimpan benih. Kegiatan ini mencakup pengeringan, pembersihan, sortasi dan lainnya sampai benih dipasarkan. Pemeliharaan benih yang telah dimodifikasi juga termasuk di sini.",
  "01721": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian orang utan, beruk, bekantan, kera ekor panjang, dan primata lainnya.",
  "01722": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian mamalia, seperti harimau, badak, anoa, dan mamalia lainnya.",
  "01723": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian reptil, seperti komodo, buaya, dan reptil lainnya.",
  "01724": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian burung, seperti kakatua, cendrawasih, rangkong, dan burung lainnya.",
  "01725": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian insekta, seperti kupu-kupu, lebah, dan insekta lainnya.",
  "01726": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian jenis anggrek, seperti anggrek hitam, dan jenis anggrek lainnya yang dilindungi.",
  "01727": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian berbagai jenis ikan dan coral/karang, seperti ikan arwana (super red, golden, green, banjar, jardini/payang Irian), kima, dan jenis lainnya.",
  "01729": "Kelompok ini mencakup usaha penangkaran, pembesaran, pembiakan dan penelitian untuk pelestarian tumbuhan/satwa liar lainnya, baik yang hidup di darat maupun di luar.",
  "02111": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman jati.",
  "02112": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman pinus.",
  "02113": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman mahoni.",
  "02114": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan, dan pemasaran jenis tanaman sonokeling.",
  "02115": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman sengon/albasia/jeunjing.",
  "02116": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman cendana.",
  "02117": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman akasia.",
  "02118": "Kelompok ini mencakup usaha persemaian, pembibitan, penanaman, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman ekaliptus.",
  "02119": "Kelompok ini mencakup pengusahaan kayu lainnya yang belum termasuk dalam kelompok 02111 s.d. 02118, seperti pengusahaan tanaman gmelina, jabon, gerunggang, rasamala, nyamplung, dan tanaman belukar.",
  "02120": "Kelompok ini mencakup usaha yang terpadu antara kegiatan pemanenan kayu dengan batas diameter, pengolahan, pemasaran, penanaman kembali serta pemeliharaan tanaman dari jenis-jenis alami, seperti meranti, kruing, pulai, ramin, kayu besi, kayu hitam, ulin dan sebagainya. Termasuk juga usaha pengangkutan kayu yang dilakukan oleh pengusaha hutan itu sendiri.",
  "02131": "Kelompok ini mencakup usaha persemaian/pembibitan, penanaman/pengayaan, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran jenis tanaman rotan.",
  "02132": "Kelompok ini mencakup usaha persemaian/pembibitan, penanaman/pengayaan, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran getah pinus.",
  "02133": "Kelompok ini mencakup usaha persemaian/pembibitan, penanaman/pengayaan, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran daun kayu putih.",
  "02134": "Kelompok ini mencakup usaha persemaian/pembibitan, penanaman/pengayaan, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran hasil-hasil hutan bambu.",
  "02135": "Kelompok ini mencakup usaha persemaian/pembibitan, penanaman/pengayaan, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran damar.",
  "02136": "Kelompok ini mencakup usaha persemaian/pembibitan, penanaman/pengayaan, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran hasil hutan gaharu.",
  "02139": "Kelompok ini mencakup usaha persemaian/pembibitan, penanaman/pengayaan, pemeliharaan, pemanenan hasil, pengolahan dan pemasaran hasil hutan bukan kayu lainnya, misalnya jernang, tengkawang, getah, shellak, buah-buahan dan hasil hutan bukan kayu lainnya.",
  "02141": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman jati dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02142": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman pinus dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02143": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman mahoni dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02144": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman sonokeling dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02145": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman sengon/albasia/jeunjing dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02146": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman jabon dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02147": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman akasia dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02148": "Subgolongan ini mencakup usaha pembibitan/penyemaian tanaman ekaliptus dan pemeliharaannya sampai dengan umur tertentu untuk ditanam dengan tujuan komersil.",
  "02149": "Subgolongan ini mencakup usaha pembibitan/penyemaian dan pemeliharaan sampai dengan umur tertentu untuk ditanam dengan tujuan komersil tanaman lainnya, seperti cendana dan tanaman kehutanan lainnya.",
  "02201": "Kelompok ini mencakup kegiatan produksi kayu gelondongan untuk industri pengolahan dan produksi kayu gelondongan digunakan dalam bentuk yang tidak diolah, seperti pit-props, tonggak pagar dan tiang listrik atau telepon.",
  "02209": "Kelompok ini mencakup usaha di bidang kehutanan yang tidak tercakup dalam kelompok manapun, seperti produksi arang di hutan dengan cara tradisional.",
  "02301": "Kelompok ini mencakup usaha pemungutan getah tanaman karet dan tanaman penghasil getah lainnya, seperti pemungutan getah tanaman karet hutan, getah perca, jelutung, dan getah lainnya.",
  "02302": "Kelompok ini mencakup usaha pemungutan hasil, pengolahan dan pemasaran jenis tanaman rotan.",
  "02303": "Kelompok ini mencakup usaha pemungutan hasil, pengolahan dan pemasaran getah pinus.",
  "02304": "Kelompok ini mencakup usaha pemungutan hasil, pengolahan dan pemasaran daun kayu putih.",
  "02305": "Kelompok ini mencakup usaha pemungutan hasil, pengolahan dan pemasaran kokon/kepompong ulat sutera.",
  "02306": "Kelompok ini mencakup usaha pemungutan hasil, pengolahan dan pemasaran damar.",
  "02307": "Kelompok ini mencakup usaha pemungutan hasil, pengolahan dan pemasaran madu.",
  "02308": "Kelompok ini mencakup usaha pemungutan hasil, pengolahan dan pemasaran bambu.",
  "02309": "Kelompok ini mencakup usaha pemungutan hasil bukan kayu yang tidak dicakup dalam 02301 s.d. 02308 yang terpisah dari usaha pengusahaan hasil hutan bukan kayu, misalnya pemungutan gumpalan shellak, jernang, daun ekaliptus, kulit kayu lawang dan kayu manis, kenanga, daun/kulit/ranting cendana, kopal, pandan, purun, jamur, berry, lumut, dan lainnya.",
  "02402": "Kelompok ini mencakup usaha dalam rangka menunjang kegiatan perlindungan hutan dan konservasi alam, seperti jasa AMDAL/PIL (Pemantauan Informasi Lingkungan), UKL (Usaha Kelola Lingkungan), UPL (Usaha Pemantauan Lingkungan). Termasuk didalamnya jasa penyimpanan dan penyerapan karbon.",
  "03111": "Kelompok ini mencakup usaha atau kegiatan penangkapan pisces atau ikan bersirip seperti kelompok ikan pelagis besar (ikan tuna mata besar, yellowfin tuna, albacore, cakalang, ikan hiu macan, ikan hiu gergaji, cucut tikus/monyet, cucut lanyam, cucut martil/capingan, cucut botol, dll.) ikan pelagis kecil (ikan layang, ikan lemuru, ikan julung-julung, dll.), ikan demersal (ikan bawal hitam, ikan bawal putih, ikan lidah, ikan pari kelelawar, ikan pari macan, ikan baracuda, dll.), ikan karang (ikan pisang-pisang, ikan blue line, ikan kerapu bebek, ikan honeycomb, ikan leopard, ikan baronang kuning, dll.) dan ikan lainnya di laut, muara sungai, laguna dan tempat lain yang dipengaruhi pasang surut. Termasuk pula kegiatan kapal yang digunakan baik untuk menangkap ikan maupun pengolahan dan pengawetan ikan.",
  "03112": "Kelompok ini mencakup usaha atau kegiatan penangkapan jenis udang (udang windu, udang putih, udang dogol), lobster dan crustacea laut lainnya (kepiting dan rajungan) di laut, muara sungai, laguna dan tempat lain yang dipengaruhi pasang surut.",
  "03113": "Kelompok ini mencakup usaha atau kegiatan penangkapan molusca, seperti jenis kerang mutiara, cumi-cumi, sotong, gurita dan mollusca laut lainnya (remis, simping, kerang darah, kerang hijau dan tiram) di laut, muara sungai, laguna dan tempat lain yang dipengaruhi pasang surut.",
  "03114": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan semua jenis tumbuhan air, seperti algae, rumput laut, ganggang laut dan tumbuhan hias di laut, muara sungai, laguna dan tempat lain yang dipengaruhi pasang surut.",
  "03115": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan induk/benih ikan seperti induk/benih ikan bersirip, induk/benih udang, induk/benih kerang, induk/benih kepiting, dan induk/benih biota lainnya di laut, muara sungai, laguna dan tempat lain yang dipengaruhi pasang surut.",
  "03116": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan jenis hewan laut, seperti bintang laut, teripang, bulu babi, lili laut, dan lainnya di laut, muara sungai, laguna, dan tempat lain yang dipengaruhi pasang surut.",
  "03117": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan biota berongga dan bersel banyak, seperti anemon laut, karang laut, terumbu karang, polip, ubur-ubur, dan lainnya di laut, muara sungai, laguna, dan tempat lain yang dipengaruhi pasang surut.",
  "03118": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan ikan hias laut, seperti kuda laut, angel fish, clown fish, lion fish, ikan sekar taji layar lurik, ikan buntel pasir, ikan kalong dan ikan hias lainnya di laut, muara sungai, laguna, dan tempat lain yang dipengaruhi pasang surut.",
  "03119": "Kelompok ini mencakup usaha atau kegiatan penangkapan dan pengumpulan biota laut lainnya seperti paus, penyu, cacing laut, siput laut di laut, muara sungai, laguna, dan tempat lain yang dipengaruhi pasang surut.",
  "03121": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan pisces/ikan bersirip air tawar (ikan jelawat, betutu, belida, patin, bilih, dan lele), dan ikan lainnya di perairan umum, seperti di danau, sungai, waduk, rawa dan genangan air lainnya.",
  "03122": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan crustacea air tawar, seperti udang galah, udang grago, udang putih, dan lainnya di perairan umum, seperti di danau, sungai, waduk, rawa, dan genangan air lainnya.",
  "03123": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan mollusca air tawar, seperti siput, remis, dan lainnya di perairan umum seperti di danau, sungai, waduk, rawa, dan genangan air lainnya.",
  "03124": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan semua jenis tumbuhan air, seperti ganggang, eceng gondok, lumut, dan tumbuhan hias di perairan umum seperti di danau, sungai, waduk, rawa, dan genangan air lainnya.",
  "03125": "Kelompok ini mencakup usaha atau kegiatan pengambilan induk/benih ikan seperti induk/benih ikan bandeng, induk/benih ikan belida, induk/benih udang galah, induk/benih ikan bilih, induk/benih ikan mujair, induk/benih ikan nila, dan lainnya di perairan umum seperti di danau, sungai, waduk, rawa, dan genangan air lainnya.",
  "03126": "Kelompok ini mencakup usaha atau kegiatan penangkapan ikan hias di perairan umum seperti di danau, sungai, waduk, rawa, dan genangan air lainnya, seperti ikan pelangi dan botia.",
  "03129": "Kelompok ini mencakup usaha atau kegiatan penangkapan/pengambilan hewan atau biota air tawar seperti katak, bulus, labi-labi, sidat, belut, dan lainnya di perairan umum seperti di danau, sungai, waduk, rawa, dan genangan air lainnya.",
  "03131": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha penyiapan sarana penangkapan ikan dan biota laut yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa penyediaan alat tangkap, jasa penyediaan armada penangkapan, jasa rumpon, jasa perbengkelan, jasa perbaikan alat tangkap, slipway/docking, dan lainnya.",
  "03132": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha produksi penangkapan ikan dan biota laut yang dilakukan atas dasar balas jasa (fee) atau kontrak seperti jasa penyediaan logistik kapal, dan lainnya.",
  "03133": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha pasca panen penangkapan ikan dan biota laut yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa persiapan lelang, jasa sortasi dan gradasi, jasa uji mutu dan sebagainya.",
  "03141": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha penyiapan sarana penangkapan ikan air tawar di perairan umum yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa pengolahan lahan, alat tangkap, jasa penyediaan logistik kapal, jasa perbengkelan, jasa perbaikan alat tangkap, dan sebagainya.",
  "03142": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha produksi penangkapan ikan air tawar di perairan umum yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa perubahan benih, jasa penebaran benih, jasa pengendalian jasad pengganggu, jasa pemantauan dan sebagainya.",
  "03143": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha pasca panen penangkapan ikan air tawar di perairan umum yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa pemanenan, jasa persiapan lelang, jasa sortasi dan gradasi, jasa uji mutu, jasa pengeringan, jasa pemberian es, jasa pengepakan dan penyimpanan dan sebagainya.",
  "03211": "Kelompok ini mencakup usaha atau kegiatan pemeliharaan dan pembesaran serta pemanenan pisces/ikan bersirip di laut, muara sungai, laguna, tempat lain yang dipengaruhi pasang surut dan fasilitas buatan lainnya, seperti ikan kerapu, kakap putih, cobia, bawal bintang, ikan bubara. Tidak termasuk kegiatan budidaya ikan hias air laut.",
  "03212": "Kelompok ini mencakup usaha pembenihan (produksi induk, telur, larva sampai dengan benih siap tebar) ikan bersirip, mollusca, crustacea, echinodermata dan biota air laut lainnya dengan media air laut, seperti benih ikan kerapu, benih kakap putih, benih bawal bintang, benih lobster, benih abalone, benih kerang mutiara, benih kerang darah, benih teripang, dan bibit rumput laut (mencakup semua jenis rumput laut). Termasuk pembibitan algae untuk menghasilkan bioenergi dan non-pangan lainnya. Tidak termasuk kegiatan pembenihan ikan hias air laut.",
  "03213": "Kelompok ini mencakup usaha atau kegiatan pembenihan, pemeliharaan, dan pembesaran serta pemanenan ikan hias air laut dengan menggunakan lahan perairan dan fasilitas buatan lainnya, seperti kuda laut, clownfish, cardinal fish, angel piyama, blue devil dan lainnya.",
  "03214": "Kelompok ini mencakup usaha atau kegiatan budidaya/pemeliharaan dan pembesaran serta pemanenan karang (coral) dan pemanfaatannya, seperti pembesaran ornamental coral, pembesaran sponge, dan pembesaran karang (soft coral maupun sel). Termasuk juga kegiatan transplantasinya.",
  "03215": "Kelompok ini mencakup usaha atau kegiatan pemeliharaan dan pembesaran serta pemanenan mollusca di laut, muara sungai, laguna, tempat lain yang dipengaruhi pasang surut dan fasilitas buatan lainnya, seperti kerang darah, kerang hijau, kerang mutiara, dan abalone.",
  "03216": "Kelompok ini mencakup usaha atau kegiatan pemeliharaan dan pembesaran serta pemanenan crustacea di laut, muara sungai, laguna, tempat lain yang dipengaruhi pasang surut dan fasilitas buatan lainnya, seperti lobster, udang barong.",
  "03217": "Kelompok ini mencakup usaha atau kegiatan pemeliharaan dan pembesaran serta pemanenan tumbuhan laut di laut, muara sungai, laguna, tempat lain yang dipengaruhi pasang surut dan fasilitas buatan lainnya, seperti rumput laut (makro algae penghasil karaginan, agar, dan alginat). Termasuk pembesaran algae untuk menghasilkan bioenergi dan non-pangan lainnya.",
  "03219": "Kelompok ini mencakup usaha atau kegiatan budidaya biota air laut lainnya di laut, muara sungai, laguna, tempat lain yang dipengaruhi pasang surut dan fasilitas buatan lainnya.",
  "03221": "Kelompok ini mencakup usaha atau kegiatan pemeliharaan dan pembesaran serta pemanenan ikan bersirip, mollusca, crustacea, katak dan biota air tawar lainnya seperti buaya, labi-labi, kura-kura, sidat, patin, ikan mas, nila, gurame, lele, lobster air tawar, dan udang galah di kolam tanah/kolam semen/kolam terpal. Termasuk pembesaran ikan tawar di bak, tong atau drum.",
  "03222": "Kelompok ini mencakup usaha pembesaran ikan bersirip, mollusca, crustacea, dan biota air tawar lainnya di karamba jaring apung/karamba jaring tancap dengan menggunakan lahan, perairan dan fasilitas buatan lainnya. Contohnya nila, patin, ikan mas, bandeng, dan lainnya.",
  "03223": "Kelompok ini mencakup usaha pembesaran ikan bersirip, crustacea, mollusca, dan pembesaran biota air tawar lainnya di karamba dengan menggunakan lahan, perairan dan fasilitas buatan lainnya. Contohnya nila, patin, ikan mas.",
  "03224": "Kelompok ini mencakup usaha pembesaran ikan bersirip, crustacea, mollusca, dan biota air tawar lainnya di sawah. Contohnya udang galah, nila, ikan mas, lele.",
  "03225": "Kelompok ini mencakup usaha pembenihan, pemeliharaan, pembesaran dan pemanenan ikan hias air tawar dengan menggunakan lahan, perairan dan fasilitas buatan lainnya seperti ikan diskus, botia, mas koki, mas koi, arwana, black ghost, cupang, silver dollar, palmas, rainbow, tetra, diamond tetra, barnabus fish dan manfish. Termasuk juga budidaya tanaman hias air tawar, seperti Cabomba, Egeria densa, Cryptocoryne longicauda, Anubias.",
  "03226": "Kelompok ini mencakup usaha atau kegiatan pembenihan (produksi induk, telur, larva sampai dengan benih siap tebar), ikan bersirip, mollusca, crustacea dan biota air tawar lainnya di air tawar. Contohnya patin, ikan mas, lele, gurame, lobster air tawar, nila, katak, dan buaya.",
  "03229": "Kelompok ini mencakup usaha atau kegiatan budidaya biota air tawar di media lainnya, seperti bekas galian tambang dan pasir, saluran irigasi (sariban) dan lainnya. Contohnya ikan lele, patin, nila dan ikan mas.",
  "03231": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha penyiapan sarana budidaya ikan yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa pengikatan bibit rumput laut, pembuatan jaring, pelampung, pakan/alami, karamba dan jaring apung dan sebagainya.",
  "03232": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha produksi budidaya ikan yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa sortir, pemberian pakan/pakan alami, pemantauan, pengendalian lingkungan dan penyakit, dan sebagainya. Contohnya KSO (kerjasama operasional).",
  "03233": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha pasca panen budidaya ikan yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa pemanenan, jasa sortasi dan gradasi, jasa uji mutu dan sebagainya.",
  "03241": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha penyiapan sarana budidaya ikan air tawar yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa penyediaan terpal, jaring, pakan, probiotik, vaksin, kapur, pupuk, pengolahan lahan, pembuatan kolam, karamba jaring apung, jasa penampungan hasil budidaya, dan sebagainya.",
  "03242": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha produksi budidaya ikan air tawar yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa sortasi, pemberian pakan, jasa pengendalian jasad pengganggu, jasa pemantauan dan sebagainya.",
  "03243": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha pasca panen budidaya ikan air tawar yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa pemanenan, jasa sortasi dan gradasi, jasa uji mutu, jasa pengeringan, jasa pemberian es, jasa pengepakan dan penyimpanan, dan sebagainya.",
  "03251": "Kelompok ini mencakup usaha atau kegiatan pembesaran pisces/ikan bersirip air payau (ikan bandeng, patin, nila, ikan mas dan kakap putih dan kerapu), di air payau dengan menggunakan lahan, perairan dan fasilitas buatan lainnya.",
  "03252": "Kelompok ini mencakup usaha atau kegiatan pembenihan (produksi induk, telur, larva sampai dengan benih siap tebar), ikan air payau (bandeng dan kakap putih), udang galah, udang windu, udang putih dan biota air payau lainnya (kepiting dan rumput laut/Gracilaria) di air payau dengan menggunakan lahan, perairan dan fasilitas buatan lainnya.",
  "03253": "Kelompok ini mencakup usaha atau kegiatan pembesaran mollusca air payau dengan menggunakan lahan, perairan dan fasilitas buatan lainnya.",
  "03254": "Kelompok ini mencakup usaha atau kegiatan pembesaran crustacea air payau seperti, udang galah, udang windu, udang putih, di air payau dengan menggunakan lahan, perairan dan fasilitas buatan lainnya.",
  "03255": "Kelompok ini mencakup usaha atau kegiatan pembesaran tumbuhan air payau seperti rumput laut/Gracilaria dengan menggunakan lahan, perairan dan fasilitas buatan lainnya.",
  "03259": "Kelompok ini mencakup usaha atau kegiatan budidaya biota air payau lainnya dengan menggunakan lahan, perairan dan fasilitas buatan lainnya.",
  "03261": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha penyiapan sarana budidaya ikan air payau yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa pembuatan tambak, dan sebagainya.",
  "03262": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha produksi budidaya ikan air payau yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa penebaran benih, jasa pengendalian jasad pengganggu, jasa pengendalian lingkungan dan penyakit, jasa pemberian pakan, jasa pemantauan dan sebagainya.",
  "03263": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha pasca panen budidaya ikan air payau yang dilakukan atas dasar balas jasa (fee) atau kontrak, seperti jasa pemanenan, jasa sortasi dan gradasi, jasa uji mutu, jasa pengeringan, jasa pemberian es, jasa pengepakan dan penyimpanan, dan sebagainya.",
  "07101": "Kelompok ini mencakup usaha penambangan pasir besi. Termasuk kegiatan pemurnian, sortasi, pemisahan dan pembersihan yang tidak dapat dipisahkan secara administratif dari usaha pertambangan pasir besi tersebut.",
  "07102": "Kelompok ini mencakup usaha penambangan bijih besi termasuk kegiatan peningkatan mutu dan aglomerasi bijih besi dan pengolahan lebih lanjut bijih besi menjadi bijih logam.",
  "07292": "Kelompok ini mencakup usaha penambangan dan pengolahan bijih timah hitam. Kegiatan pembersihan, pemisahan dan pemurnian yang tidak dapat dipisahkan secara administratif dari usaha pertambangan bijih timah hitam, dimasukkan dalam kelompok ini.",
  "07293": "Kelompok ini mencakup usaha penambangan, penampungan dan pengolahan bijih bauksit. Kegiatan pemurnian yang tidak dapat dipisahkan secara administratif dari usaha pertambangan bijih bauksit, dimasukkan dalam kelompok ini.",
  "07294": "Kelompok ini mencakup usaha penambangan dan pengolahan bijih tembaga, yang terdiri dari kalkosit serta batuan berupa campuran monticellit dan skarnyakut. Kegiatan pemurnian yang tidak dapat dipisahkan secara administratif dari usaha pertambangan bijih tembaga, dimasukkan dalam kelompok ini.",
  "07295": "Kelompok ini mencakup usaha penambangan dan pengolahan bijih nikel. Termasuk juga usaha pemanfaatannya yang tidak dapat dipisahkan secara administratif dari usaha pertambangan bijih nikel, dimasukkan dalam kelompok ini.",
  "07296": "Kelompok ini mencakup usaha penambangan, pengolahan dan pemurnian bijih mangan. Termasuk juga usaha pemanfaatannya yang tidak dapat dipisahkan dari usaha pertambangan bijih mangan, dimasukkan dalam kelompok ini.",
  "07299": "Kelompok ini mencakup usaha penambangan dan pengolahan bahan galian lainnya yang tidak mengandung bijih besi yang belum termasuk kelompok 07291 s.d. 07296, seperti bijih seng platinum dan silicon. Kegiatan pembersihan dan pemurnian yang tidak dapat dipisahkan secara administratif dari usaha pertambangan bijih logam lainnya, dimasukkan dalam kelompok ini.",
  "08995": "Kelompok ini mencakup usaha penggalian kuarsa/pasir kuarsa/pasir silika. Kegiatan pemecahan, penghancuran, penyaringan dan penghalusan, termasuk pengangkutan dan penjualan yang tidak dapat dipisahkan secara administratif dari usaha penggalian kuarsa/pasir kuarsa/pasir silika, dimasukkan dalam kelompok ini.",
  "08999": "Kelompok ini mencakup usaha penambangan dan penggalian bahan galian lainnya yang belum termasuk dalam golongan manapun. Termasuk kegiatan pemurnian, pemisahan/sortasi, pembersihan dan pengolahan dengan cara lain terhadap bahan tambang/galian yang tidak dapat dipisahkan secara administratif dari usaha pertambangan dan penggalian lainnya tersebut. Pertambangan dan penggalian ini antara lain mika, leusit, yarosit, zeolit, batu penggosok, grafit alam, steatite (talc), tepung fosil siliceous, oker, toseki dan lainnya.",
  "09900": "Kelompok ini mencakup jasa penunjang atas dasar balas jasa atau kontrak, yang dibutuhkan dalam kegiatan pertambangan golongan pokok 05, 07, dan 08, seperti jasa eksplorasi misalnya dengan cara tradisional seperti mengambil contoh bijih dan membuat observasi geologi, jasa pemompaan dan penyaluran hasil tambang dan jasa percobaan penggalian dan pengeboran ladang atau sumur tambang.",
  "10110": "Kelompok ini mencakup kegiatan operasional rumah potong hewan yang berkaitan dengan kegiatan pemotongan, pengulitan, pembersihan dan pengepakan daging, seperti daging sapi, babi, biri-biri, kelinci, domba, unta dan daging segar lainnya bukan unggas, kegiatan pengurusan hasil sampingan, seperti produksi kulit dan jangat dari tempat pemotongan hewan termasuk fellmongery, penjemuran tulang, pengolahan sisaan atau kotoran hewan, penyortiran wol dan bulu dan pembersihan lemak. Termasuk kegiatan pemotongan dan pengolahan paus di darat atau di kapal khusus. Pemotongan yang dilakukan oleh pedagang dimasukkan dalam golongan 462, 472 dan 478.",
  "10120": "Kelompok ini mencakup kegiatan operasional rumah potong unggas dan pengepakan daging unggas, termasuk kegiatan pengurusan hasil sampingan, seperti pemrosesan sisa atau kotoran unggas, pementangan kulit, penyortiran bulu dan pembersihan lemak. Pemotongan yang dilakukan oleh pedagang dimasukkan dalam golongan 462, 472 dan 478.",
  "10130": "Kelompok ini mencakup usaha pengolahan dan pengawetan produk daging dan daging unggas dengan cara pengalengan, pengasapan, penggaraman, pembekuan, pemanisan, pengiradiasian (dengan iradiator) dan sebagainya. Kegiatannya mencakup produksi daging beku dalam bentuk carcase, produksi daging beku yang telah dipotong, produksi daging beku dalam porsi tersendiri, produksi daging yang dikeringkan, daging yang diasinkan atau daging yang diasapkan, produksi produk-produk daging, seperti sosis, salami, puding, \"andovillettes\", saveloy, bologna, patc, rillet, dan daging ham. Termasuk kegiatan pengolahan daging paus di darat atau di kapal khusus.",
  "10211": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan (bersirip/pisces) melalui proses penggaraman/pengeringan, seperti ikan tembang asin, ikan teri asin, dan ikan kering tawar.",
  "10212": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan (bersirip/pisces) melalui proses pengasapan/pemanggangan seperti ikan bandeng asap, ikan julung-julung/roa asap, ikan fufu/asar asap, ikan lele asap, dan ikan patin asap.",
  "10213": "Kelompok ini mencakup usaha pengawetan ikan (bersirip/pisces) melalui proses pembekuan, seperti ikan bandeng beku, ikan tuna/cakalang beku dan kakap beku. Termasuk juga ikan utuh maupun dipotong (fillet, loin, saku, steak, chunk, brown meat) yang dibekukan. Kegiatan ini tidak termasuk usaha pendinginan ikan dengan es yang dimaksud untuk mempertahankan kesegaran ikan tersebut (10217).",
  "10214": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan (bersirip/pisces) melalui proses pemindangan, seperti pindang bandeng/paso, pindang tongkol, pindang cuwe, pindang naya, pindang lemuru/tembang, pindang layang, dan pindang cakalang.",
  "10215": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan (bersirip/pisces) melalui proses peragian/fermentasi, seperti peragian/fermentasi peda, dan ikan kayu.",
  "10216": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan (bersirip/pisces) melalui proses pelumatan daging ikan/penggilingan. Termasuk industri daging lumat yang dicampur bahan tambahan melalui proses pemasakan atau tidak dimasak kemudian dibekukan. Contoh berbasis daging lumatan dan surimi: mata goyang, kurisi, dll. Berbasis surimi: baso, nuget, otak-otak, kamaboko, sosis, pempek, siomay, dimsum, chikuwa, imitation crab.",
  "10217": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan (bersirip/pisces) melalui proses pendinginan/pengesan.",
  "10219": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan (bersirip/pisces) dengan cara selain yang tercakup dalam kelompok 10211 s.d. 10218. Termasuk kegiatan kapal yang digunakan hanya untuk pengolahan dan pengawetan ikan dan biota air lainnya (dalam hal ini tidak termasuk pengalengannya), produksi tepung ikan untuk konsumsi manusia dan makanan hewan dan produksi daging dan bagian dari ikan bukan untuk konsumsi manusia, konsentrat tepung ikan.",
  "10221": "Kelompok ini mencakup usaha pengolahan dan pengawetan ikan dan biota perairan lainnya kecuali udang melalui proses pengalengan, seperti ikan sardencis dalam kaleng, kerang dalam kaleng, lemuru dalam kaleng, mackarel dalam kaleng, cephalopoda (cumi/gurita/sotong) dalam kaleng, tuna dalam kaleng, rajungan/kepiting dalam kaleng. Kegiatan kapal pengolah ikan yang hanya melakukan pengolahan dan pengawetan dalam kaleng (tanpa melakukan kegiatan penangkapan) termasuk dalam kelompok ini.",
  "10222": "Kelompok ini mencakup usaha pengolahan dan pengawetan udang melalui proses pengalengan (udang dalam kaleng). Kegiatan kapal pengolah udang yang hanya melakukan pengolahan dan pengawetan dalam kaleng (tanpa melakukan kegiatan penangkapan) termasuk dalam kelompok ini.",
  "10291": "Kelompok ini mencakup usaha pengolahan dan pengawetan crustacea, mollusca, dan biota perairan lainnya melalui proses penggaraman/pengeringan, seperti udang asin, cumi-cumi asin, ebi, ubur-ubur asin, sotong asin, teripang kering, sotong kering, dan lainnya.",
  "10292": "Kelompok ini mencakup usaha pengolahan dan pengawetan crustacea, mollusca, dan biota perairan lainnya melalui proses pengasapan/pemanggangan, seperti sotong asap/panggang, teripang asap/panggang.",
  "10293": "Kelompok ini mencakup usaha pengawetan crustacea, mollusca, dan biota perairan lainnya melalui proses pembekuan, seperti udang beku, paha kodok beku, cephalopoda (cumi/sotong/gurita) beku, kepiting/rajungan beku, dan kerang beku. Kegiatan ini tidak termasuk usaha pendinginan crustacea, mollusca dan biota air lainnya dengan es yang dimaksud untuk mempertahankan kesegarannya (10297).",
  "10294": "Kelompok ini mencakup usaha pengolahan dan pengawetan crustacea, mollusca, dan biota perairan lainnya melalui proses pemindangan.",
  "10295": "Kelompok ini mencakup usaha pengolahan dan pengawetan crustacea, mollusca, dan biota perairan lainnya melalui proses peragian/fermentasi.",
  "10296": "Kelompok ini mencakup usaha pengolahan dan pengawetan biota air lainnya melalui proses pelumatan daging/penggilingan/pencampuran bahan tambahan/pengukusan, seperti lumatan cumi, lumatan udang, baso udang, baso cumi, baso kepiting, dan kaki naga udang.",
  "10297": "Kelompok ini mencakup usaha pengolahan dan pengawetan crustacea, mollusca, dan biota perairan lainnya melalui proses pendinginan/pengesan, seperti cumi segar, kerang segar, teripang segar, dan kepiting segar.",
  "10298": "Kelompok ini mencakup usaha pengolahan rumput laut menjadi rumput laut kering dan olahan (alkali treated carrageenan chips), gelatin, agar-agar, karagenan dan lainnya.",
  "10299": "Kelompok ini mencakup usaha pengolahan dan pengawetan crustacea, mollusca, dan biota perairan lainnya dengan cara selain yang tercakup dalam kelompok 10291 s.d. 10298, seperti tepung udang, tepung kerang, dan tepung kodok.",
  "10311": "Kelompok ini mencakup usaha pengawetan Buah-buahan dan sayuran dengan proses pengasinan, baik dalam bentuk kemasan ataupun tidak, seperti asinan kedondong, asinan wortel, manisan pala dan manisan mangga.",
  "10312": "Kelompok ini mencakup usaha pengawetan Buah-buahan dan sayuran dengan proses pelumatan, baik dalam bentuk kemasan ataupun tidak, seperti selai mangga, jelly murbai, dan cabe giling.",
  "10313": "Kelompok ini mencakup usaha pengawetan Buah-buahan dan sayuran dengan cara pengeringan, baik dalam bentuk kemasan ataupun tidak, seperti kismis (anggur), bawang merah, bawang putih, cabe kering, rebung kering dan jamur kering.",
  "10314": "Kelompok ini mencakup usaha pengawetan Buah-buahan dan sayuran dengan proses pembekuan, seperti Buah-buahan beku dan sayur-sayuran beku.",
  "10320": "Kelompok ini mencakup usaha pengolahan dan pengawetan Buah-buahan dan sayuran melalui proses pengalengan, seperti nanas dalam kaleng, rambutan dalam kaleng, kacang dalam kaleng dan wortel dalam kaleng. Yang dimaksud pengalengan di sini merupakan proses pengawetan dan bukan hanya pengemasan.",
  "10330": "Kelompok ini mencakup usaha pengawetan Buah-buahan dan sayuran dengan cara pengolahan sari Buah-buahan dan sayuran, seperti bubuk sari Buah-buahan, air/sari pekat Buah-buahan dan air/sari pekat sayuran.",
  "10391": "Kelompok ini mencakup usaha pembuatan tempe dari kedelai. Usaha pembuatan tempe yang bahan bakunya selain kedelai, seperti tempe bongkrek, dimasukkan dalam kelompok 10399.",
  "10392": "Kelompok ini mencakup usaha pembuatan tahu dari kedelai.",
  "10399": "Kelompok ini mencakup usaha pengawetan Buah-buahan dan sayuran dengan cara selain yang tercakup dalam subgolongan 1031 s.d. 1033, seperti industri pengupasan kentang dan produksi konsentrat dari buah dan sayuran segar.",
  "10411": "Kelompok ini mencakup usaha pengolahan bahan-bahan dari nabati menjadi minyak mentah (crude oil) yang masih perlu diolah lebih lanjut dan biasanya produk ini dipakai oleh industri lain (kecuali minyak mentah kelapa sawit (crude palm oil) dan minyak mentah kelapa) termasuk juga industri hasil lemak dari nabati yang dapat digunakan sebagai bahan makanan, seperti minyak bunga matahari.",
  "10412": "Kelompok ini mencakup usaha pembuatan margarine dari minyak makan nabati.",
  "10413": "Kelompok ini mencakup usaha pengolahan bahan-bahan dari hewani selain ikan menjadi minyak mentah dan lemak hewani, seperti minyak/lemak babi, lemak sapi dan lemak unggas.",
  "10414": "Kelompok ini mencakup usaha pembuatan minyak yang berbahan baku dari badan ikan yang berlemak tinggi, seperti lemuru, atau dari organ badan ikan seperti hati cucut. Mencakup juga industri minyak yang dihasilkan dari hasil sampingan pengalengan ikan, seperti hasil pengalengan sarden. Pengolahan minyak ikan/biota perairan lainnya yang digunakan untuk bahan farmasi ataupun kosmetik dimasukkan dalam subgolongan 2101 dan 2102.",
  "10415": "Kelompok ini mencakup usaha pembuatan minyak goreng lainnya, bukan minyak goreng kelapa dan minyak goreng kelapa sawit, seperti minyak bekatul, minyak goreng babi dan minyak goreng unggas.",
  "10421": "Kelompok ini mencakup usaha pembuatan kopra.",
  "10422": "Kelompok ini mencakup usaha pengolahan kelapa menjadi minyak mentah (crude oil) yang masih perlu diolah lebih lanjut dan biasanya produk ini dipakai oleh industri lain.",
  "10423": "Kelompok ini mencakup usaha pengolahan lebih lanjut (pemurnian, pemucatan dan penghilangan bau yang tidak dikehendaki) dari minyak mentah kelapa menjadi minyak goreng kelapa.",
  "10424": "Kelompok ini mencakup usaha pengolahan lebih lanjut kelapa, seperti tepung dan pelet kelapa.",
  "10431": "Kelompok ini mencakup usaha pengolahan kelapa sawit menjadi minyak mentah (Crude Palm Oil/CPO) yang masih perlu diolah lebih lanjut dan biasanya produk ini dipakai oleh industri lain.",
  "10432": "Kelompok ini mencakup usaha pengolahan inti kelapa sawit menjadi minyak mentah inti (Crude Palm Kernel Oil/CPKO) yang masih perlu diolah lebih lanjut dan biasanya produk ini dipakai oleh industri lain.",
  "10433": "Kelompok ini mencakup pemisahan fraksi padat dan fraksi cair dari minyak mentah kelapa sawit menjadi minyak mentah kelapa sawit olein (Crude Palm Olein) dan minyak mentah kelapa sawit stearin (Crude Palm Stearin) atau dari minyak mentah inti kelapa sawit menjadi minyak mentah inti kelapa sawit olein (Crude Palm Kernel Olein) dan minyak mentah inti kelapa sawit stearin (Crude Palm Kernel Stearin) yang masih perlu diolah lebih lanjut.",
  "10434": "Kelompok ini mencakup pemurnian minyak mentah dari kelapa sawit menjadi minyak murni kelapa sawit (Refined Bleached Deodorized Palm Oil) atau dari minyak inti kelapa sawit menjadi minyak murni inti kelapa sawit (Refined Bleached Deodorized Palm Kernel Oil) yang masih perlu diolah lebih lanjut.",
  "10435": "Kelompok ini mencakup usaha pemisahan fraksi padat dan fraksi cair dari minyak murni kelapa sawit menjadi minyak murni kelapa sawit olein (Refined Bleached Deodorized Palm Olein) dan minyak murni kelapa sawit stearin (Refined Bleached Deodorized Palm Stearin).",
  "10436": "Kelompok ini mencakup usaha pemisahan fraksi padat dan fraksi cair dari minyak murni inti kelapa sawit menjadi minyak murni inti kelapa sawit olein (Refined Bleached Deodorized Palm Kernel Olein) dan minyak murni inti kelapa sawit stearin (Refined Bleached Deodorized Palm Kernel Stearin).",
  "10437": "Kelompok ini mencakup usaha pengolahan lebih lanjut (pemurnian, pemucatan dan penghilangan bau yang tidak dikehendaki) dari minyak mentah kelapa sawit (CPO) menjadi minyak goreng kelapa sawit.",
  "10490": "Kelompok ini mencakup usaha pengolahan lainnya untuk minyak dan lemak, yang belum tercakup pada subgolongan 1041 s.d. 1043, seperti industri shorterning (minyak roti), industri minyak dan lemak dari binatang yang tidak dapat dimakan, produksi (linter) sisaan kapas, bungkil atau ampas dan hasil sisaan lainnya dari produksi minyak dan penyulingan minyak dari ikan dan mamalia laut.",
  "10510": "Kelompok ini mencakup usaha industri pengolahan susu cair segar, susu dipasteurisasi, disterilisasi, homogenisasi dan atau pemanasan ultra (UHT) dan industri pengolahan krim dari susu cair segar, pasteurisasi, sterilisasi dan homogenisasi.",
  "10520": "Kelompok ini mencakup usaha industri pengolahan susu bubuk atau susu kental dengan pemanis atau tidak dan industri pengolahan susu atau krim dalam bentuk yang padat.",
  "10531": "Kelompok ini mencakup usaha pembuatan berbagai macam es krim yang bahan utamanya dari susu. Pembuatan es krim yang bahan utamanya bukan dari susu dimasukkan dalam kelompok 10532.",
  "10532": "Kelompok ini mencakup usaha pembuatan berbagai macam es yang bahan utamanya bukan dari susu, seperti sorbet, es lilin, ice drop, es dengan berbagai rasa lainnya, es mambo dan es puter, premiks es rasa dan produk sejenis es untuk dimakan lainnya. Usaha es kering (dry ice) dimasukkan dalam kelompok 20112.",
  "10590": "Kelompok ini mencakup usaha pengolahan produk dari susu lainnya, seperti mentega, yoghurt, keju dan dadih, air dadih, kasein atau laktosa (susu manis), dan bubuk es krim. Pembuatan es krim yang bahan utamanya dari susu dimasukkan dalam kelompok 10531.",
  "10611": "Kelompok ini mencakup usaha penggilingan gandum dan serelia lainnya menjadi tepung dan pelet, seperti gandum dan sorghum, rye, oat dan serelia lainnya.",
  "10612": "Kelompok ini mencakup usaha pembuatan tepung dari aneka kacang melalui proses penggilingan, seperti tepung kacang hijau, tepung kacang kedelai dan tepung lainnya (seperti dari kacang tanah, kacang merah dan tanaman leguminous lainnya).",
  "10613": "Kelompok ini mencakup usaha pembuatan tepung dari aneka umbi dan sayuran melalui proses penggilingan, seperti tepung dari ubi kayu (gaplek), ubi jalar, talas, irut, jahe, temulawak, kunyit dan kapulaga dan sayuran.",
  "10614": "Kelompok ini mencakup usaha pembuatan tepung campuran dan adonan tepung yang sudah dicampur untuk roti, kue, biskuit, kue dadar.",
  "10615": "Kelompok ini mencakup usaha pembuatan makanan sereal.",
  "10616": "Kelompok ini mencakup usaha pembuatan tepung terigu.",
  "10621": "Kelompok ini mencakup usaha pembuatan pati ubi kayu melalui ekstraksi, seperti tepung tapioka.",
  "10622": "Kelompok ini mencakup usaha pembuatan pati dari berbagai macam tanaman suku palma, seperti pati sagu dan pati aren.",
  "10623": "Kelompok ini mencakup usaha pembuatan gula glukosa, selain yang termasuk dalam kelompok 10721 dan 10722, seperti glukosa, fruktosa, laktosa, maltosa, sakrosa dan gula stevia.",
  "10629": "Kelompok ini mencakup usaha pembuatan berbagai macam pati melalui proses ekstraksi yang belum termasuk kelompok 10621 s.d. 10623, seperti pati kentang, pati bengkoang, pati temulawak, pati irut dan pati biji mangga.",
  "10631": "Kelompok ini mencakup usaha penggilingan padi menjadi beras, termasuk penyosohan beras yang terpisah dengan usaha penggilingan padi.",
  "10632": "Kelompok ini mencakup usaha penggilingan dan pembersihan jagung.",
  "10633": "Kelompok ini mencakup usaha pembuatan tepung beras dan tepung jagung.",
  "10634": "Kelompok ini mencakup usaha pembuatan pati beras dan pati jagung (maizena).",
  "10710": "Kelompok ini mencakup usaha pembuatan berbagai macam roti dan kue, seperti industri roti tawar dan roti kadet; industri kue, pie, tart; industri biskuit dan produk roti kering lainnya; industri pengawetan kue kering dan cake; industri produk makanan ringan (cookies, cracker, kue kering) baik yang manis atau asin; industri tortillas; dan industri produk roti yang dibekukan, seperti pancake, waffle dan roti kadet.",
  "10721": "Kelompok ini mencakup usaha pembuatan gula yang berbentuk kristal (pasir), bahan utamanya dari tebu, bit ataupun lainnya.",
  "10722": "Kelompok ini mencakup usaha pembuatan gula merah yang tidak berbentuk kristal, dengan bahan utamanya tebu maupun nira (aren, kelapa dan sejenisnya).",
  "10723": "Kelompok ini mencakup usaha pengolahan gula menjadi sirop, seperti industri sirup gula dan produksi sirup dan gula maple. Kegiatan pembuatan sirop yang tergabung dengan pabrik gula dan tidak dapat dipisahkan tersendiri dimasukkan dalam kelompok 10721 atau 10722.",
  "10729": "Kelompok ini mencakup usaha pengolahan gula ke dalam bentuk lain, termasuk pembuatan gula batu, tepung gula, gula pengganti dari jus tebu, bit, maple dan kelapa, nira, aren dan molasse (harum manis).",
  "10731": "Kelompok ini mencakup usaha pengolahan biji kakao menjadi bubuk kakao, lemak kakao, pasta kakao, dan bungkil kakao.",
  "10732": "Kelompok ini mencakup usaha pembuatan segala macam makanan yang bahan utamanya dari cokelat seperti cokelat dan gula-gula dari cokelat dan pembuatan segala macam kembang gula seperti caramel, cachous, nougat, fondant dan cokelat putih. Termasuk industri minuman dari cokelat dalam bentuk bubuk maupun cair.",
  "10733": "Kelompok ini mencakup usaha pengawetan Buah-buahan dan sayuran baik buah, kacang, kulit buah dan bagian lain dari tumbuhan dengan proses pengasinan/pemanisan dan pengeringan, baik dalam bentuk kemasan ataupun tidak, seperti manisan pala dan manisan mangga kering, sayuran dan Buah-buahan kering lainnya.",
  "10739": "Kelompok ini mencakup usaha industri kembang gula lainnya, seperti permen karet dan permen obat batuk dan pastilles.",
  "10740": "Kelompok ini mencakup usaha pembuatan makaroni, mie, spaghetti, bihun, so'un dan sejenisnya, baik dimasak atau tidak dalam bentuk basah maupun kering. Termasuk industri couscous dan industri produk pasta yang dibekukan atau dikalengkan.",
  "10750": "Kelompok ini mencakup industri makanan siap saji (diolah, dibumbui dan dimasak) diolah untuk tujuan diawetkan dalam kaleng atau dibekukan dan biasanya dikemas dan dilabel untuk dijual kembali. Mencakup juga industri masakan daging atau unggas, industri masakan ikan (kecuali masakan ikan dan udang dalam kaleng), industri masakan sayuran siap saji, industri masakan rebusan dalam kaleng dan makanan di dalam wadah hampa udara dan industri masakan siap saji yang lain. Termasuk industri pizza beku, pepes, presto, dendeng ikan, baby fish goreng/crispy ikan, udang tepung dan ikan tepung.",
  "10761": "Kelompok ini mencakup usaha penyangraian, penggilingan dan pensarian (ekstraksi) kopi menjadi berbagai macam bubuk atau cairan, seperti kopi sangrai, kopi bubuk, kopi instan, ekstrak dan sari kopi. Termasuk industri pengganti kopi. Penggilingan kopi bubuk di tempat pedagang kopi dimasukkan dalam kelompok 47222 dan 47823.",
  "10762": "Kelompok ini mencakup usaha pengolahan herbal (mint, vervain, chamomile). Termasuk industri makanan suplemen dari herbal.",
  "10763": "Kelompok ini mencakup usaha pengolahan daun teh menjadi teh. Termasuk kegiatan pencampuran teh dan mate, industri ekstraksi dan olahan berbahan dasar teh dan mate.",
  "10771": "Kelompok ini mencakup usaha pembuatan kecap dari kedelai/kacang-kacangan lainnya, dan pembuatan tauco (baik dari kedelai/kacang-kacangan lainnya yang masih segar, maupun dari hasil sisa pembuatan kecap).",
  "10772": "Kelompok ini mencakup usaha pembuatan bumbu masak dalam keadaan sudah diramu atau belum, baik berbentuk bubuk ataupun lainnya, seperti bumbu gulai, bumbu kari, bumbu merica, bubuk jahe, bubuk jinten, bubuk pala, bubuk cabe dan bubuk kayu manis. Termasuk usaha industri penyedap masakan baik yang asli, natura maupun sintesa khemis, seperti vetsin dan serbuk panili dan industri bumbu-bumbu, saus dan rempah-rempah, seperti mayonais, tepung mustar, mustar olahan, sauce tomat, dan sauce selada.",
  "10773": "Kelompok ini mencakup usaha pembuatan produk masak dari kelapa yang belum tercakup dalam golongan manapun, seperti santan pekat dan santan cair, kecap kelapa, sari kelapa (nata de coco), kelapa parut kering (dicicated coconut), dan krim kelapa.",
  "10774": "Kelompok ini mencakup usaha pengolahan garam dapur.",
  "10779": "Kelompok ini mencakup usaha pembuatan petis, saus tiram, terasi, khitin/khitosan, atau yang sejenisnya, dengan bahan baku utamanya ikan dan udang ataupun bagian-bagiannya, industri madu dan karamel buatan, industri ekstraksi dan jus dari daging dan ikan, industri konsentrat buatan/pembuatan macam-macam makanan yang belum tercakup dalam golongan manapun, seperti cincau, gist, baking powder, essence dan cuka makan. Termasuk usaha pembuatan tempe dari kacang-kacangan lainnya dan oncom (dari kacang tanah/kacang-kacangan lainnya), seperti tempe bongkrek, tempe gembus. Tidak termasuk industri tempe dan tahu kedelai.",
  "10791": "Kelompok ini mencakup usaha pembuatan makanan bayi, seperti formula bayi, susu lanjutan dan makanan lanjutan lainnya, makanan bayi dan makanan yang mengandung bahan yang dihomogenisasi.",
  "10792": "Kelompok ini mencakup usaha pembuatan macam-macam makanan kue basah, yaitu sejenis kue yang relatif tidak tahan lama, seperti wajik, lemper, kue lapis, lumpia, dan martabak (termasuk pembuatan tape dan dodol).",
  "10793": "Kelompok ini mencakup usaha pembuatan makanan dari kedele/kacang-kacangan lainnya bukan kecap dan tempe, seperti keripik/peyek dari kacang-kacangan, daging sintetis, kacang kapri, kacang asin, kacang telur, kacang sukro, kacang bogor, kacang atom, kacang mete dan enting-enting.",
  "10794": "Kelompok ini mencakup usaha industri berbagai macam kerupuk, keripik, peyek dan sejenisnya, seperti kerupuk udang, kerupuk ikan dan kerupuk pati (kerupuk terung). Dan usaha pembuatan berbagai macam makanan sejenis kerupuk, seperti macam-macam emping, kecimpring, karak, gendar, opak, keripik paru, keripik bekicot dan keripik kulit, peyek teri, peyek udang. Kegiatan atau usaha pembuatan keripik/peyek dari kacang kacangan dimasukkan dalam kelompok 10793.",
  "10795": "Kelompok ini mencakup usaha pembuatan krimer nabati emulsi lemak nabati yang berasal dari kelapa atau kelapa sawit yang digunakan sebagai campuran makanan atau minuman.",
  "10799": "Kelompok ini mencakup usaha pembuatan produk makanan lainnya, seperti telur asin, soup dan kaldu, makanan yang tidak tahan lama, seperti sandwich, pizza mentah dan lainnya. Termasuk industri ragi, susu dan keju pengganti dari selain susu dan produk telur dan albumin telur.",
  "10801": "Kelompok ini mencakup usaha pembuatan berbagai macam ransum pakan ternak, unggas, ikan dan hewan lainnya.",
  "10802": "Kelompok ini mencakup usaha pembuatan konsentrat pakan ternak, unggas dan hewan lainnya. Pengolahan konsentrat pakan ternak, unggas dan hewan lainnya yang tidak dapat di pisahkan dari usaha peternakan dimasukkan dalam golongan 014 (Peternakan).",
  "11032": "Kelompok ini mencakup industri pembuatan malt (kecambah barley atau sereal lainnya yang dikeringkan).",
  "11040": "Kelompok ini mencakup usaha industri minuman yang tidak mengandung alkohol, kecuali bir dan anggur tanpa alkohol. Termasuk industri minuman ringan beraroma tanpa alkohol dan atau rasa manis, seperti lemonade, orangeade, cola, minuman buah, air tonik, limun, air soda, krim soda dan air anggur.",
  "11050": "Kelompok ini mencakup usaha pembuatan air minum dalam kemasan dan air mineral, air mineral alami, air demineral, termasuk industri air isi ulang.",
  "11090": "Kelompok ini mencakup usaha Industri minuman lainnya, seperti minuman penyegar, nira, dan air tebu.",
  "13111": "Kelompok ini mencakup usaha persiapan serat tekstil, seperti reeling (pilin/menggulung) dan pencucian serat sutera, degreasasi (penghilangan lemak) dan karbonisasi wol dan pencelupan bulu domba, termasuk proses penyusunan dan penyisiran (carding atau combing) serat semua jenis binatang, tumbuhan dan serat buatan manusia.",
  "13112": "Kelompok ini mencakup usaha pemintalan serat menjadi benang, kecuali benang jahit. Termasuk kegiatan penteksturan, penyimpulan, pelipatan dan pencucian benang rajutan filamen buatan atau sintetis dan industri benang rajutan dari bubur kayu.",
  "13113": "Kelompok ini mencakup usaha pembuatan benang jahit, baik dengan bahan baku serat maupun benang. termasuk kegiatan penteksturan, penyimpulan, pelipatan dan pencucian benang jahit.",
  "13121": "Kelompok ini mencakup usaha pertenunan, baik yang dibuat dengan alat gedogan, alat tenun bukan mesin (ATBM), alat tenun mesin (ATM) ataupun alat tenun lainnya, kecuali industri kain tenun ikat. Usaha pertenunan karung goni dan karung lainnya dimasukkan dalam kelompok 13995 atau 13996.",
  "13122": "Kelompok ini mencakup usaha pembuatan kain tenun ikat dan usaha pewarnaan benang dengan cara mengikat terlebih dahulu.",
  "13123": "Kelompok ini mencakup usaha pembuatan bulu tiruan dengan penenunan.",
  "13131": "Kelompok ini mencakup usaha pengelantangan, pencelupan dan penyempurnaan lainnya untuk benang maupun benang jahit.",
  "13132": "Kelompok ini mencakup usaha pengelantangan, pencelupan dan penyempurnaan lainnya untuk kain.",
  "13133": "Kelompok ini mencakup usaha pencetakan kain, termasuk juga pencetakan kain motif batik.",
  "13134": "Kelompok ini mencakup usaha pembatikan dengan proses malam (lilin), baik yang dilakukan dengan tulis, cap maupun kombinasi antara cap dan tulis.",
  "13911": "Kelompok ini mencakup usaha pembuatan kain yang dibuat dengan cara rajut ataupun renda.",
  "13912": "Kelompok ini mencakup usaha kain sulaman/bordir, baik yang dikerjakan dengan tangan maupun dengan mesin.",
  "13913": "Kelompok ini mencakup usaha pembuatan bulu tiruan rajutan.",
  "13921": "Kelompok ini mencakup usaha pembuatan barang-barang jadi tekstil, seperti selimut, seprei, taplak meja, sarung bantal, bed cover, gorden, handuk, selubung mobil dan selimut listrik dan lain-lain.",
  "13922": "Kelompok ini mencakup usaha barang jadi tekstil sulaman, baik yang dikerjakan dengan tangan maupun dengan mesin, seperti pakaian/barang jadi sulaman dan badge.",
  "13923": "Kelompok ini mencakup usaha pembuatan bantal dan sejenisnya, seperti bantal dan guling, selimut kapas, bantal kursi, kantong tidur dan lain-lain dari kapok, dakron dan sejenisnya.",
  "13924": "Kelompok ini mencakup usaha pembuatan barang jadi rajutan, seperti kaos lampu, deker, bando.",
  "13925": "Kelompok ini mencakup usaha pembuatan karung goni.",
  "13926": "Kelompok ini mencakup usaha pembuatan karung bagor (karung terigu/gula blacu) dan karung lainnya. Kecuali pembuatan karung plastik masuk dalam kelompok 22220.",
  "13929": "Kelompok ini mencakup usaha pembuatan barang jadi tekstil lainnya, seperti layar, tenda, bendera, terpal, parasut, pelampung penyelamat dan lain-lain.",
  "13930": "Kelompok ini mencakup usaha pembuatan karpet, permadani, sajadah, dan sejenisnya yang terbuat dari serat, baik serat alam, sintetis maupun serat campuran, baik yang dikerjakan dengan proses tenun (woven), tufting, braiding, flocking dan needle punching. Termasuk industri penutup lantai dari lakan atau bulu kempa yang dibuat dengan jarum tenun. Karpet yang terbuat dari bahan-bahan gabus, karet atau plastik masing-masing dimasukkan dalam kelompok 16299, 22191 atau 22210. Kain alas lantai dengan lapisan permukaan keras dimasukkan dalam kelompok 13999.",
  "13941": "Kelompok ini mencakup usaha pembuatan berbagai macam tali, baik terbuat dari serat alam maupun serat sintetis atau serat campuran, seperti tali rami, tali goni (yute), tali sisal (agave), tali rafia dan tali nilon.",
  "13942": "Kelompok ini mencakup usaha pembuatan barang-barang dari tali, seperti jaring ikan, jala ikan, tali kapal, tali sepatu, sumbu kompor dan sumbu lampu, baik terbuat dari tali serat alam, tali serat sintetis atau tali serat campuran.",
  "13991": "Kelompok ini mencakup usaha pembuatan kain pita, seperti kain pita, kain label, valcro, badges dan kain tulle.",
  "13992": "Kelompok ini mencakup usaha pembuatan kain dilapisi/ditutupi/diresapi dengan plastik atau karet dan selanjutnya digunakan untuk keperluan industri, seperti kain terpal, kain layar, kain tenda, kain payung, kain kanvas untuk melukis dan kulit imitasi dari media tekstil. Industri kulit imitasi dengan media selain tekstil dimasukkan dalam kelompok 15114.",
  "13993": "Kelompok ini mencakup usaha industri kain yang dibuat tanpa dengan proses anyaman atau perajutan, seperti kain kempa, kain felting dan kain laken.",
  "13994": "Kelompok ini mencakup usaha pembuatan kain ban dari benang sintetik kekuatan tinggi, seperti kain ban dari nylon dan kain ban dari polyester.",
  "13995": "Kelompok ini mencakup usaha pengolahan kapuk.",
  "13999": "Kelompok ini mencakup usaha industri tekstil lainnya yang belum/tidak tercakup dalam golongan industri tekstil manapun, seperti benang karet, benang logam dan pipa/selang kain dan lainnya.",
  "14111": "Kelompok ini mencakup usaha pembuatan pakaian jadi (konveksi) dari tekstil/kain (tenun maupun rajutan) dengan cara memotong dan menjahit sehingga siap dipakai, seperti kemeja, celana, kebaya, blus, rok, baju bayi, pakaian tari dan pakaian olahraga, baik dari kain tenun maupun kain rajut yang dijahit.",
  "14112": "Kelompok ini mencakup usaha pembuatan pakaian jadi (konveksi) dari kulit atau kulit imitasi, dengan cara memotong dan menjahit sehingga siap pakai, seperti jaket, mantel, rompi, celana dan rok. Termasuk pembuatan aksesori pakaian dari kulit seperti welder's leather aprons atau pakaian kerja tukang las dari kulit.",
  "14120": "Kelompok ini mencakup usaha penjahitan dan pembuatan pakaian sesuai pesanan yang melayani masyarakat umum dengan tujuan komersil.",
  "14131": "Kelompok ini mencakup usaha pembuatan perlengkapan pakaian jadi (konveksi) tekstil dan dari kain dengan cara memotong dan menjahit sehingga siap dipakai, seperti topi, peci, dasi, sarung tangan, mukena, selendang, kerudung, ikat pinggang, syal, bando, dasi tuksedo, dan lain-lain, baik dari kain tenun maupun kain rajut yang dijahit. Termasuk industri alas kaki dari bahan kain tanpa sol dan bagian-bagian dari produk yang disebutkan sebelumnya.",
  "14132": "Kelompok ini mencakup usaha pembuatan perlengkapan pakaian jadi dari kulit atau kulit imitasi, dengan cara memotong dan menjahit sehingga siap pakai, seperti topi, sarung tangan, ikat pinggang, dan lain-lain. Termasuk industri penutup kepala dari kulit berbulu dan bagian-bagian dari produk yang disebutkan sebelumnya.",
  "14200": "Kelompok ini mencakup usaha pembuatan pakaian jadi/barang jadi dari kulit berbulu dan/atau perlengkapannya, seperti mantel berbulu, berbagai barang dari kulit berbulu, misalnya gambar, tikar, keset dan barang lain dari kulit berbulu, seperti permadani, kain kilap industri.",
  "14301": "Kelompok ini mencakup usaha pembuatan pakaian jadi, seperti sweater, kardigan, baju kaos, mantel, dan barang sejenisnya, termasuk topi yang dibuat dengan cara dirajut ataupun renda, kecuali industri rajutan kaos kaki.",
  "14302": "Kelompok ini mencakup usaha pakaian jadi sulaman, baik yang dikerjakan dengan tangan maupun dengan mesin.",
  "14303": "Kelompok ini mencakup usaha pembuatan kaos kaki yang dibuat dengan cara rajut ataupun renda, seperti kaos kaki, termasuk kaos kaki, stocking, pantyhose.",
  "15201": "Kelompok ini mencakup usaha pembuatan alas kaki keperluan sehari-hari dari kulit dan kulit buatan, karet, kanvas dan kayu, seperti sepatu harian, sepatu santai (casual shoes), sepatu sandal, sandal kelom dan selop. Termasuk juga usaha pembuatan bagian-bagian dari alas kaki tersebut, seperti atasan, sol dalam, sol luar, penguat depan, penguat tengah, penguat belakang, lapisan dan aksesori dari kulit dan kulit buatan.",
  "15202": "Kelompok ini mencakup usaha pembuatan sepatu untuk olahraga dari kulit dan kulit buatan, karet dan kanvas, seperti sepatu sepak bola, sepatu atletik, sepatu senam, sepatu jogging dan sepatu ballet. Termasuk juga usaha pembuatan bagian-bagian dari sepatu olahraga tersebut, meliputi atasan, sol luar, sol dalam, lapisan dan aksesori.",
  "15203": "Kelompok ini mencakup usaha pembuatan sepatu termasuk pembuatan bagian-bagian dari sepatu untuk keperluan teknik lapangan/industri dari kulit, kulit buatan, karet dan plastik, seperti sepatu tahan kimia, sepatu tahan panas, sepatu pengaman.",
  "15209": "Kelompok ini mencakup usaha pembuatan alas kaki lainnya yang belum termasuk golongan manapun, seperti sepatu kesehatan dan sepatu lainnya, misalnya sepatu dari gedebog (pelepah batang pisang) dan eceng gondok. Termasuk industri gaiter, legging dan barang sejenisnya.",
  "16101": "Kelompok ini mencakup usaha penggergajian, penyerutan, pengirisan, pengulitan dan pemotongan kayu gelondongan menjadi balok, kaso (usuk), reng, papan dan sebagainya. Termasuk industri kayu untuk bantalan rel kereta, kayu untuk lantai dan wol kayu, tepung kayu, irisan dan partikel kayu.",
  "16102": "Kelompok ini mencakup usaha pengawetan kayu dengan cara pengeringan kayu, pengolahan kimia dan perendaman kayu dengan bahan pengawet atau bahan lainnya.",
  "16103": "Kelompok ini mencakup usaha pengawetan rotan, bambu dan sejenisnya.",
  "16104": "Kelompok ini mencakup usaha pengolahan rotan menjadi bahan setengah jadi, seperti rotan poles, hati rotan dan kulit rotan.",
  "16211": "Kelompok ini mencakup usaha pembuatan kayu lapis biasa, seperti kayu lapis tripleks, multipleks, kayu lapis interior, eksterior dan sejenisnya. Termasuk juga kayu lapis konstruksi, seperti kayu lapis cetak beton, kayu lapis tahan air dan sejenisnya.",
  "16212": "Kelompok ini mencakup usaha pembuatan kayu lapis yang dilaminasi, seperti teak wood, rose wood, polyester plywood dan sejenisnya. Termasuk juga bambu lapis yang dilaminasi.",
  "16213": "Kelompok ini mencakup usaha pembuatan panel kayu lainnya, seperti block board, particle board, chip board, lamin board, fibre board, Medium Density Fibreboard (MDF) dan sejenisnya.",
  "16214": "Kelompok ini mencakup usaha pembuatan serutan pelapis (veneer) dengan cara pengupasan (rotary), penyayatan (slicer) dan sejenisnya.",
  "16221": "Kelompok ini mencakup usaha pengerjaan kayu untuk bahan bangunan, seperti dowels, moulding, kusen, lis, daun pintu/jendela, tiang penopang yang dibuat dari kayu, lantai/lantai dari papan yang bergambar (lantai hias) atau kepingan atau potongan lantai dan lainnya yang terpasang menjadi panel, langit-langit, atap, kerei, tangga dari kayu dan susurannya, manik-manik dari kayu dan papan penghias tembok dan papan nama dan pengerjaan kayu untuk bahan bangunan lainnya. Termasuk industri rumah bergerak dan partisi kayu (tidak termasuk penyekat ruangan yang berdiri sendiri/furnitur).",
  "16222": "Kelompok ini mencakup usaha pengerjaan kayu untuk bangunan prafabrikasi.",
  "16230": "Kelompok ini mencakup usaha pembuatan segala macam wadah atau peti/kotak dari kayu untuk pengemasan, seperti kotak kemas, boks, peti kayu, drum kayu dan kemasan sejenisnya dari kayu; palet (pallets), kotak palet dan papan muat dari kayu lainnya; barel, tong, ember dan produk dari kayu lainnya; dan gulungan kawat dari kayu.",
  "16291": "Kelompok ini mencakup usaha pembuatan macam-macam tikar, webbing, lampit, tas, topi, tampah, kukusan, bakul, kipas, tatakan, bilik/gedek dan sejenisnya yang bahan utamanya dari rotan atau bambu.",
  "16292": "Kelompok ini mencakup usaha pembuatan macam-macam tikar, keset, tas, topi, tatakan dan kerajinan tangan lainnya yang bahan utamanya bukan rotan dan bambu, seperti pandan, mendong, serat, rumput dan sejenisnya.",
  "16293": "Kelompok ini mencakup usaha pembuatan macam-macam barang kerajinan dan ukir-ukiran dari kayu, seperti relief, topeng, patung, wayang, vas bunga, pigura dan kap lampu.",
  "16294": "Kelompok ini mencakup usaha pembuatan alat-alat dapur yang bahan utamanya kayu, bambu, dan rotan, seperti rak piring, rak bumbu masak, parutan, alu, lesung, talenan, cobek, dan sejenisnya.",
  "16295": "Kelompok ini mencakup industri kayu bakar dan pelet kayu yang dibuat dari serbuk kayu atau bahan substitusi seperti ampas kopi atau biji kedelai yang dipres.",
  "16299": "Kelompok ini mencakup usaha pembuatan barang-barang dari kayu, rotan dan gabus lainnya yang belum tercakup sebelumnya. Barang-barang dari kayu misalnya alat tenun, gantungan baju, chopstik, tusuk gigi, sempoa (alat hitung), penggaris dan papan tulis. Termasuk juga pembuatan alat-alat kerja dari kayu, seperti plesteran, palu, rumah serutan kayu, gagang pegangan perkakas, palet, papan cucian dan sejenisnya. Barang dari gabus misalnya gabus lembaran, sumbat, piringan, cincin, pelapis, pelampung dan lainnya.",
  "17011": "Kelompok ini mencakup usaha pembuatan bubur kertas dengan bahan dari kayu atau serat lainnya dan/atau kertas bekas. Kegiatannya mencakup industri bubur kertas yang diputihkan, separuh putihkan atau yang tidak diputihkan baik melalui proses mekanis, kimia (pelarutan atau non pelarutan), maupun semi kimia, industri bubur kertas cotton-linters dan penghilangan tinta dan industri bubur kertas dari kertas bekas.",
  "17012": "Kelompok ini mencakup usaha pembuatan kertas koran dan kertas tulis cetak.",
  "17013": "Kelompok ini mencakup usaha pembuatan kertas bandrol, bank notes, cheque paper, security paper, watermark paper, materai, perangko dan sejenisnya.",
  "17014": "Kelompok ini mencakup usaha pembuatan kertas khusus, seperti cardiopan, kertas litmus/lakmus, metalic paper, acid proof paper, kertas pola, kertas tersalut, kertas celopan dan sejenisnya. Pengerjaan kertas yang melapisi dengan segala cara, seperti coating, glazing, gumming, dan laminating serta pembuatan kertas karbon dan stensil dimasukkan dalam kelompok 17099, jika dalam bentuk potongan siap dijual ke konsumen. Pembuatan kertas fotografi dimasukkan dalam kelompok 20299. Pembuatan kertas penggosok/amplas (abrasive paper) dimasukkan dalam kelompok 23990.",
  "17019": "Kelompok ini mencakup usaha pembuatan kertas magnetik, kertas kerut (crep) dan gumpalan selulosa dan webs serat selulosa.",
  "17021": "Kelompok ini mencakup usaha pembuatan kertas konstruksi (kertas isolasi, condensor, roofing board, building board dan lain-lain), kertas bungkus dan pengepakan (kraftliner, medium liner/corrugating medium, ribbed kraft paper/kertas payung, kraft paper), board (post card karthotek, kertas londen, triplex, multiplex, bristol, straw board, chip board, duplex).",
  "17022": "Kelompok ini mencakup usaha pembuatan segala macam kemasan dan kotak dari kertas/karton yang digunakan untuk pembungkus/pengepakan, termasuk juga pembuatan kotak untuk rokok dan barang lainnya. Misalnya kemasan dan kotak dari kertas dan papan kertas bergelombang, kemasan dan kotak papan kertas yang dapat dilipat, kemasan dan kotak dari papan padat, kemasan dan kotak lain dari kertas dan papan kertas, sak dan kantong kertas dan kotak file kantor dan barang sejenisnya.",
  "17091": "Kelompok ini mencakup usaha pembuatan kertas untuk kertas rumah tangga, kertas kebersihan pribadi dan barang kertas kapas selulosa, seperti tisu pembersih, facial tissue, toilet tissue, lens tissue, sapu tangan, handuk, serbet, kertas toilet, napkin dan napkin untuk bayi dan cangkir, piring dan baki dan usaha pembuatan kertas kapas dan barang dari kertas kapas, seperti handuk/lap, tampon dan sebagainya dan kertas sigaret dan cork tipping paper.",
  "17099": "Kelompok ini mencakup usaha pembuatan barang dari kertas dan papan kertas atau karton yang belum tercakup dalam subgolongan lain, seperti industri kertas tulis dan kertas cetak siap pakai, industri kertas printout komputer siap pakai, industri kertas kopi siap pakai, industri kertas tempel atau berperekat siap pakai, industri buku register, buku akuntansi, binder, album dan alat-alat tulis baik yang bersifat komersil atau untuk pendidikan sejenisnya, industri kotak, kantong, dompet dan buku catatan yang mengandung susunan kertas, industri wallpaper (kertas dinding) dan jenis pelapis dinding lainnya, termasuk wallpaper berlapis vinyl dan tekstil, industri label, industri kertas filter dan papan kertas filter, industri gulungan kertas dan papan kertas, gelendong kertas dan papan kertas dan sebagainya, industri tempat telur dan barang lainnya yang dibuat dari cetakan bubur kertas dan sebagainya, dan industri kertas kreasi baru. Termasuk di sini pengerjaan kertas dan karton dengan segala cara, seperti coating, glazing, gumming, laminating, pembuatan kertas karbon dan kertas stensil sheet dalam bentuk potongan siap dijual ke konsumen. Termasuk juga pembuatan alat tulis kantor (stationeries) yang tidak dicetak, seperti amplop, kertas surat, kertas pembersih, dinner ware dari kertas dan sejenisnya. Pembuatan alat tulis kantor dan kartu yang dicetak dimasukkan dalam kelompok 58110.",
  "20111": "Kelompok ini mencakup usaha industri kimia dasar yang menghasilkan bahan kimia khlor dan alkali, seperti soda kostik, soda abu, natrium khlorida, kalium hidroksida dan senyawa khlor lainnya. Termasuk juga usaha industri yang menghasilkan logam alkali, seperti lithium, natrium dan kalium, serta senyawa alkali lainnya. Industri pembuatan garam dapur dimasukkan dalam kelompok 10774.",
  "20112": "Kelompok ini mencakup usaha industri kimia dasar yang menghasilkan bahan kimia gas industri, seperti zat asam, zat lemas, zat asam arang, amoniak dan dry ice. Termasuk juga usaha industri kimia dasar yang menghasilkan gas mulia, seperti helium, neon, argon dan radon; serta jenis-jenis gas industri lainnya.",
  "20113": "Kelompok ini mencakup usaha industri kimia dasar yang menghasilkan bahan anorganik pigment, seperti meni merah, chrome yellow, zinc yellow, barium sulphate, pigmen serbuk aluminium, oker dan pigment dengan dasar titanium.",
  "20114": "Kelompok ini mencakup usaha industri kimia dasar anorganik yang belum tercakup dalam golongan industri kimia dasar anorganik di atas, seperti fosfor dengan turunannya, belerang dengan turunannya, nitrogen dengan turunannya. Termasuk juga industri kimia dasar yang menghasilkan senyawa halogen dengan turunannya, logam kecuali logam alkali, senyawa oksida kecuali pigmen.",
  "20115": "Kelompok ini mencakup usaha industri kimia dasar organik yang menghasilkan bahan kimia dari hasil pertanian termasuk kayu dan getah (gum), seperti asam alufamat, asam asetat, asam citrat, asam benzoat, fatty acid, fatty alkohol, furfucal, sarbilol dan bahan kimia organik lainnya dari hasil pertanian. Termasuk pembuatan biofuel, arang kayu, arang batok kelapa, dan lainnya.",
  "20116": "Kelompok ini mencakup usaha industri kimia dasar yang menghasilkan bahan kimia organik, zat warna dan pigment dengan hasil antara siklisnya, seperti hasil antara phenol dan turunannya, zat warna tekstil dan zat warna untuk makanan dan obat-obatan.",
  "20117": "Kelompok ini mencakup usaha industri kimia dasar organik yang menghasilkan bahan kimia, yang bahan bakunya berasal dari minyak bumi dan gas bumi maupun batu bara, seperti ethylene, propilene, benzena, toluena, caprolactam termasuk pengolahan coaltar.",
  "20118": "Kelompok ini mencakup usaha industri kimia dasar organik yang menghasilkan bahan kimia khusus, seperti bahan kimia khusus untuk minyak dan gas bumi, pengolahan air, karet, kertas, konstruksi, otomotif, bahan tambahan makanan (food additive), tekstil, kulit, elektronik, katalis, minyak rem (brake fluid), serta bahan kimia khusus lainnya.",
  "20119": "Kelompok ini mencakup usaha industri Kimia Dasar Organik yang belum tercakup dalam golongan Industri Kimia Dasar Organik, seperti plasticizer, bahan untuk bahan baku pestisida, zat aktif permukaan, bahan pengawet.",
  "20122": "Kelompok ini mencakup usaha pembuatan pupuk hara makro primer jenis pupuk buatan tunggal seperti urea, ZA, TSP, DSP dan Kalsium Sulfat. Termasuk juga pembuatan gas CO2, asam sulfat, amoniak, asam fosfat, asam nitrat dan lain-lain yang berkaitan dengan pembuatan pupuk dan tidak dapat dilaporkan secara terpisah.",
  "20232": "Kelompok ini mencakup usaha pembuatan kosmetik, seperti tata rias muka, wangi-wangian atau parfum, produk perawatan rambut seperti shampo, obat pengeriting dan pelurus rambut, produk perawatan kuku atau menikur dan pedikur, produk perawatan kulit seperti krim atau lotion pencegah terbakar sinar matahari dan krim atau lotion agar kulit terlihat cokelat setelah berjemur, produk untuk kebersihan badan seperti sabun mandi, deodorant, garam mandi dan obat perontok bulu, krim cukur dan kosmetik tradisional. Termasuk pasta gigi dan produk untuk menjaga higienitas, termasuk produk pengkilap gigi dan perekat gigi.",
  "20301": "Kelompok ini mencakup usaha pembuatan serat (tow), benang (yarn) atau strip filamen buatan, seperti poliamid, polipropilen, akrilik, selulosa asetat dan sebagainya untuk diolah lebih lanjut dalam industri tekstil.",
  "20302": "Kelompok ini mencakup usaha pembuatan serat stapel buatan, seperti poliamid, poliester, rayon viscose, akrilik, selulosa asetat dan sebagainya (kecuali serat gelas dan serat optik) untuk diolah lebih lanjut dalam industri tekstil. Serat stapel adalah serat buatan yang putus-putus.",
  "21011": "Kelompok ini mencakup usaha pembuatan dan pengolahan bahan obat, bahan pembantu dan bahan pengemas, yang berasal dari bahan kimia, bahan alam, hewan dan tumbuh-tumbuhan termasuk yang berasal dari hasil biologis, seperti bahan obat-obatan, seperti antisera dan fraksi darah lainnya, vaksin dan preparat homeopatik. Termasuk industri substansi aktif obat untuk bahan farmakologi dalam industri obat-obatan, seperti antibiotik, vitamin, salisilik dan asam o-asetilsalisilik dan lain-lain, pengolahan darah, industri gula murni kimia dan pengolahan kelenjar dan industri ekstraksi kelenjar dan lain-lain.",
  "21012": "Kelompok ini mencakup usaha pembuatan dan pengolahan obat-obatan, suplemen kesehatan, yang berbentuk jadi (sediaan) untuk manusia, misalnya dalam bentuk tablet, kapsul, salep, bubuk, larutan, larutan parenteral dan suspensi, sabun antiseptic serta benang bedah. Termasuk industri produk kontrasepsi untuk penggunaan eksternal dan obat kontrasepsi hormonal, industri alat-alat diagnosa medis, termasuk uji kehamilan, industri substansi diagnosa in-vivo radioaktif, industri farmasi bioteknologi dan industri pembalut medis, perban dan sejenisnya dan kapas kosmetik.",
  "21013": "Kelompok ini mencakup usaha pembuatan dan pengolahan obat-obatan yang berbentuk jadi (sediaan) untuk hewan, misalnya dalam bentuk tablet, kapsul, salep, bubuk, larutan, dan lainnya.",
  "21021": "Kelompok ini mencakup usaha pengolahan macam-macam ekstrak dan simplisia, sediaan galenik, bahan tambahan atau bahan lainnya, baik yang berkhasiat maupun yang tidak berkhasiat, yang berubah maupun yang tidak berubah, yang digunakan dalam pengolahan obat tradisional, walaupun tidak semua bahan tersebut masih terdapat di dalam produk ruahan.",
  "21022": "Kelompok ini mencakup usaha pengolahan macam-macam produk obat tradisional yang bahannya berasal dari tumbuh-tumbuhan, bahan hewan, bahan mineral, sediaan sarian (galenik), atau campuran dari bahan tersebut yang berbentuk serbuk, rajangan, pil, dodol/jenang, pastiles, tablet, kapsul, cairan, larutan, emulsi dan suspensi, salep, krim dan gel, supositoria. Termasuk industri minuman jamu seperti temulawak, beraskencur, kunyit asam dan lainnya.",
  "22199": "Kelompok ini mencakup usaha pembuatan barang lainnya dari karet, seperti pembuatan barang dari ban bekas dan sisa macam-macam barang dari karet, antara lain sarung kontrasepsi (KB)/kondom, dot, botol air panas dan sarung tangan karet. Termasuk barang-barang karet untuk pakaian (jika hanya disatukan bersama, bukan dijahit), sisir, jepit rambut, rol rambut dan sejenisnya dari karet keras, kain tekstil yang diresapi, dilapisi atau dilaminasi dengan karet, di mana karet adalah bahan pokok, topi dan baju mandi dari karet, jas hujan dan pakaian menyelam dari karet dan alat-alat seks dari karet.",
  "22299": "Kelompok ini mencakup usaha pembuatan barang-barang yang belum diklasifikasikan dimanapun, seperti peralatan kantor/pendidikan, peralatan kesehatan/laboratorium dari plastik, film atau lembaran kertas kaca (cellophane), batu buatan dari plastik, tanda dari plastik (bukan listrik), berbagai barang plastik, seperti tutup kepala, peralatan penyekat, bagian dari peralatan penerangan, barang-barang kantor atau sekolah, barang-barang pakaian (jika hanya disegel atau disatukan, tidak dijahit), perlengkapan untuk furnitur, patung, tape perekat dari plastik, kertas dinding plastik, alas sepatu dari plastik, pegangan cerutu dan rokok dari plastik, sisir, pengeriting rambut dari plastik, barang kesenangan dari plastik dan sebagainya.\n\nTermasuk juga pembuatan barang dari busa plastik. Pembuatan barang-barang peralatan olahraga dimasukkan dalam kelompok 32300. Pembuatan mainan anak-anak dari plastik dimasukkan dalam kelompok 32402. Pembuatan tas, buku saku dan sejenisnya dari kulit dan kulit buatan diklasifikasikan dalam kelompok 15121.",
  "23111": "Kelompok ini mencakup usaha pembuatan macam-macam kaca lembaran, seperti kaca lembaran bening tak berwarna, kaca lembaran bening berwarna, kaca lembaran buram berwarna, kaca patri, kaca berukir dan kaca cermin.",
  "23112": "Kelompok ini mencakup usaha pembuatan macam-macam kaca pengaman seperti kaca pengaman diperkeras, kaca pengaman berlapis, kaca pengaman isolasi dan kaca pengaman lainnya.",
  "23119": "Kelompok ini mencakup usaha pembuatan macam-macam kaca yang belum termasuk kelompok 23111 dan 23112, seperti tubes, rods, kaca batangan atau kaca pipa.",
  "23121": "Kelompok ini mencakup usaha pembuatan macam-macam perlengkapan rumah tangga dari kaca, seperti cangkir, piring, mangkok, teko, stoples, asbak dan botol susu bayi. Termasuk juga usaha pembuatan barang-barang pajangan dari kaca, seperti patung atau arca dari kaca, vas, lampu kristal, semprong lampu tekan dan semprong lampu tempel.",
  "23122": "Kelompok ini mencakup usaha pembuatan macam-macam alat laboratorium, farmasi dan kesehatan dari gelas, seperti botol serum/infus, ampul, tabung uji, tabung ukur, kaca sorong mikroskop, cuvet dan desiccators.",
  "23123": "Kelompok ini mencakup usaha pembuatan macam-macam barang untuk kemasan dari kaca, seperti botol dan guci. Termasuk wadah lain dari kaca atau kristal.",
  "23129": "Kelompok ini mencakup usaha pembuatan macam-macam barang lainnya dari gelas yang belum tercakup dalam kelompok 23121 s.d. 23123 seperti tasbih, rosario, manik gelas, gelas enamel dan aquarium, serat kaca (fiberglass), termasuk produk-produk dari wol kaca dan non-woven kaca, kaca jam dinding atau kaca arloji, kaca dan elemen optik yang tidak bekerja secara optis, barang kaca yang digunakan pada perhiasan imitasi dan kaca isolasi dan perlengkapan isolasi kaca. Termasuk juga usaha pembuatan bahan bangunan dari gelas seperti bata, ubin, genteng, paving blocks dan sekat dinding dari kaca.",
  "23941": "Kelompok ini mencakup usaha pembuatan macam-macam semen (semen hidrolik dan arang atau kerak besi), seperti portland, natural, semen mengandung aluminium, semen terak dan semen superfosfat dan jenis semen lainnya.",
  "23953": "Kelompok ini mencakup usaha pembuatan macam-macam barang dari semen dan atau kapur atau batu buatan untuk keperluan konstruksi seperti ubin, bata/dinding, pipa beton dan beton praktekan, papan, lembaran, panel, tonggak dan sebagainya, komponen struktur prafabrik untuk gedung atau bangunan sipil dan bahan-bahan bangunan dari substansi tumbuh-tumbuhan (wol kayu, alang-alang, jerami dan lain-lain) yang disatukan dengan semen atau bahan pencampur mineral lainnya.",
  "23954": "Kelompok ini mencakup pembuatan barang dari gips yang digunakan dalam konstruksi, seperti papan, lembaran, panel dan lain-lain. Termasuk Industri bahan bangunan dari substansi tumbuh-tumbuhan (wol kayu, alang-alang, jerami dan lain-lain) yang disatukan plester gips.",
  "23955": "Kelompok ini mencakup usaha pembuatan macam-macam barang dari asbes untuk keperluan bahan bangunan seperti asbes gelombang, asbes rata, pipa asbes bertekanan dan asbes berlapis.",
  "24101": "Kelompok ini mencakup usaha pembuatan besi dan baja dalam bentuk dasar, seperti pellet bijih besi, besi spons, besi kasar (pig iron) dan pembuatan besi dan baja dalam bentuk baja kasar seperti ingot baja, billet baja, baja bloom dan baja slab. Termasuk juga pembuatan besi dan baja paduan. Termasuk kegiatan tungku pembakar, steel converter, pabrik penggulungan dan finishing; produksi besi kasar dalam bentuk dasar seperti balok; produksi besi campuran; produksi produk besi yang direduksi langsung dari bijih besi dan produk besi berongga lainnya; produksi besi dari hasil pemurnian dengan proses elektrolisis dan proses kimia lainnya; produksi butir besi dan bubuk besi; produksi baja batangan (ingot) atau bentuk dasar lainnya; peleburan kembali ingot sisaan besi atau baja; dan produksi baja setengah jadi.",
  "24102": "Kelompok ini mencakup usaha penggilingan baja, baik penggilingan panas maupun dingin, yang membuat produk-produk gilingan batang kawat baja, baja tulangan, baja profil (H-beam, I-beam dan sejenisnya), baja strip, baja rel, pelat baja, baja lembaran hasil gilingan panas (hot rolled sheet) dan baja lembaran hasil gilingan dingin (cold rolled sheet) dilapisi atau tidak dilapisi dengan logam atau non logam lainnya termasuk penggilingan baja scrap. Termasuk industri baja balok atau potongan gulungan panas, industri baja open section gulungan panas, industri baja balok dan baja solid section hasil proses cold drawing, grinding dan turning, industri baja open section hasil pembentukan dingin progresif pada mesin penggulung atau pelipatan pada mesin pres atau pada penggulungan flat baja, industri kawat baja hasil cold drawing atau stretching, industri lembaran tiang pancang baja atau baja las open section, industri material rel kereta api baja (rel belum terpasang).",
  "24103": "Kelompok ini mencakup usaha pembuatan tabung, pipa dan sambungan pipa dari besi dan baja. Termasuk Industri tabung, pipa dan profile berongga baja tanpa kelim hasil pembentukan gulungan panas, hot drawing atau hot extruding, gulungan dingin atau cold drawing; industri tabung dan pipa baja las hasil pengelasan dan pembentukan panas atau dingin, sebagai proses lanjutan dari gulungan dingin atau cold drawing; dan industri fittings pipa baja, seperti flat flanges dan flanges with forged collar, butt-welded fittings, threaded fittings dan socket-welded fittings.",
  "24201": "Kelompok ini mencakup usaha pemurnian, peleburan, pemaduan dan penuangan logam mulia dalam bentuk dasar (ingot, billet, slab, batang, pellet, block, sheet, pig, paduan dan bubuk) seperti ingot perak, ingot emas, pellet platina dan sebagainya.",
  "24202": "Kelompok ini mencakup usaha pemurnian, peleburan, pemaduan dan penuangan logam-logam bukan besi dalam bentuk dasar (ingot, billet, slab, batang, pellet, block, sheet, pig, paduan dan bubuk) seperti ingot kuningan, ingot aluminium, ingot seng, ingot tembaga, ingot timah, billet kuningan, billet aluminium, slab kuningan, slab aluminium, batang (rod) kuningan, batang aluminium, pellet kuningan, pellet aluminium, paduan perunggu, paduan nikel dan logam anti gesekan (bearing metal).",
  "24203": "Kelompok ini mencakup usaha penggilingan logam bukan besi, baik penggilingan panas maupun penggilingan dingin, seperti pelat tembaga, pelat aluminium, sheet (lembaran) tembaga, sheet aluminium, strip (jalur) perak, strip seng, strip aluminium, sheet tembaga, sheet magnesium, tin foil dan strip platina. Termasuk pembuatan kawat logam.",
  "24204": "Kelompok ini mencakup usaha ekstrusi logam bukan besi, seperti ekstrusi tembaga dan paduannya, ekstrusi aluminium dan ekstrusi tungsten.",
  "24205": "Kelompok ini mencakup usaha pembuatan tabung, pipa dan sambungan pipa dari logam bukan besi dan baja.",
  "24206": "Kelompok ini mencakup pemurnian logam uranium dari bijih uranium atau bijih lainnya yang mengandung uranium, pengolahan uranium alam dan persenyawaannya, pengayaan uranium dan persenyawaannya, plutonium dan persenyawaannya, atau pemisahan dan penggabungan persenyawaan tersebut.",
  "24320": "Kelompok ini mencakup usaha peleburan, pemaduan dan pengecoran atau penuangan logam-logam bukan besi dalam bentuk dasar, seperti tuangan tembaga dan paduannya, tuangan aluminium dan paduannya, tuangan nikel dan paduannya. Termasuk Pengecoran produk setengah jadi dari aluminium, magnesium, titanium, seng dan lain-lain, pengecoran logam ringan tuang, pengecoran logam berat tuang, pengecoran logam mulia tuang dan die-casting logam bukan besi.",
  "25111": "Kelompok ini mencakup usaha pembuatan bahan bangunan siap pasang dari logam bukan aluminium, seperti pagar besi, teralis, pintu/jendela, lubang angin, tangga dan produk-produk konstruksi ringan lainnya. Industri pembuatan bahan konstruksi berat siap pasang dari baja, seperti untuk jembatan, menara listrik tegangan tinggi, pintu air dan sejenisnya dimasukkan dalam kelompok 25113, sedangkan industri pembuatan ketel uap, bejana tekan dan sejenisnya dimasukkan dalam kelompok 25120.",
  "25112": "Kelompok ini mencakup usaha pembuatan bahan bangunan siap pasang dari logam aluminium, seperti kusen jendela, kusen pintu, teralis aluminium, atap aluminium (awning), rolling door, krei aluminium dan produk-produk konstruksi ringan lainnya.",
  "25113": "Kelompok ini mencakup usaha pembuatan bahan bangunan konstruksi berat siap pasang dari baja untuk jembatan, bangunan hanggar, menara listrik tegangan tinggi, pintu air dan sejenisnya.",
  "25119": "Kelompok ini mencakup usaha pembuatan barang-barang dari logam siap pasang untuk konstruksi yang belum tercakup dalam kelompok 25111 s.d. 25113.",
  "25130": "Kelompok ini mencakup usaha pembuatan generator uap, termasuk komponen dan perlengkapannya, seperti steam accumulatator, economizer dan sejenisnya. Termasuk industri mesin uap lainnya, mesin tambahan yang digunakan dengan generator uap (kondenser, economizer, superheater, steam collectors dan accumulators), reaktor nuklir kecuali pemisah isotop dan suku cadang ketel kapal laut atau ketel tenaga.",
  "25999": "Kelompok ini mencakup usaha pembuatan macam-macam barang dari logam, yang belum tercakup di subgolongan manapun seperti jepitan rambut, peniti, stapless, paper clips, jarum, jarum jahit, jarum bordir dan jarum sejenisnya, kepala gesper, rantai logam, bel, bingkai (lis) gambar, papan nama logam dan berbagai barang logam yang kecil. Termasuk baling-baling, rantai kapal, jangkar kapal, lonceng, perlengkapan tetap (fixture) rel kereta api yang terpasang, kabel logam yang dijalin pembalut sejenisnya, kabel logam yang tidak terisolasi atau kabel logam terisolasi yang tidak dapat digunakan sebagai konduktor listrik, paku dan paku payung, paku sumbat/keling, cincing penutup dan barang-barang tidak berulir sejenis, screw machine product, kantong timah, magnet logam permanen, botol atau kendi logam hampa udara, tanda logam (bukan listrik), lencana logam dan lencana militer logam dan pengeriting rambut dan sisir logam, kerangka dan pegangan payung.",
  "26110": "Kelompok ini mencakup pembuatan tabung gambar televisi, tabung kamera televisi, tabung dan katup amplifier dan receiver. Termasuk tabung elektron, konektor elektronik, kabel printer, kabel monitor, kabel USB, konektor dan lain-lain, katup elektronik dan tabung lampu.",
  "26120": "Kelompok ini mencakup pembuatan semi konduktor dan komponen elektronik lainnya, seperti transistor dan peralatan semi konduktor yang sejenis, integrated circuits, printed circuits, induktor, resistor, kapasitor dan berbagai komponen elektronik lainnya. Termasuk industri mikroprosesor, induktor jenis komponen elektronik (misalnya cok, gulungan, trafo), kristal elektronik dan crystal assemblies, solenoida, switch dan transducer untuk aplikasi elektronik, interface cards (misalnya sound (kartu suara), video (kartu video), kontroler, kartu jaringan, modem), komponen layar (plasma, polimer, LCD), light emitting diodes (LED), IC atau integrated circuit (analog, digital, maupun hibrid) dan dioda. Termasuk juga pembuatan sel fotovoltaik dan chip smartcard.",
  "26210": "Kelompok ini mencakup usaha pembuatan berbagai macam mesin komputasi, seperti komputer desktop, komputer laptop, komputer mainframe, komputer ukuran tangan (misal PDA), komputer tablet, dan server komputer. Termasuk kegiatan perakitan komputer.",
  "26220": "Kelompok ini mencakup pembuatan perlengkapan komputer, seperti disk drive magnetik, flash drive dan alat penyimpanan lainnya, disk drive optik (misalnya CD-RW, CD-ROM, DVD-ROM, DVD-RW), printer, monitor, keyboard, mouse, joystick, dan aksesori trackball, terminal komputer, scanner, bar code scanner, smart card reader, virtual reality helmets, proyektor komputer (video beamer). Termasuk industri terminal komputer, seperti anjungan tunai mandiri (ATM), terminal point of sale (POS), yang tidak dioperasikan secara mekanis dan peralatan kantor multifungsi, seperti kombinasi faks-scanner-fotokopi.",
  "26310": "Kelompok ini mencakup pembuatan alat-alat transmisi komunikasi, seperti peralatan pesawat telepon dan faksimili, termasuk di dalamnya mesin penjawab dan lainnya.",
  "26320": "Kelompok ini mencakup pembuatan alat-alat transmisi komunikasi, seperti peralatan pager, telepon selular dan peralatan komunikasi bergerak (mobile) dan lainnya.",
  "26391": "Kelompok ini mencakup pembuatan smart card, seperti perencanaan design chip (design house), perencanaan tata letak sirkuit smart card, industri chip foundry, industri chip module packaging, pembuatan firmware dan software yang berkaitan langsung dengan smart card, chip packaging. Contoh smart card seperti simcard, Near Field Communications (NFC), dengan teknologi 2G, 3G, 4G, 5G dst, kartu perbankan, kartu akses, micro dan macro payment, kartu kredit dan semua kartu yang menggunakan pengaman data dan atau komunikasi.",
  "26399": "Kelompok ini mencakup pembuatan alat-alat transmisi komunikasi lainnya, peralatan Private Branch Exchange (PBX), peralatan komunikasi data (bridge, router, gateway), pesawat telepon tanpa kabel, peralatan TV kabel, antena transmisi (pemancar) dan penerima, peralatan studio televisi dan radio dan peralatan siaran termasuk kamera televisi, modem peralatan carrier, sistem alarm kebakaran dan pencurian, transmitor radio dan televisi, peralatan infrared (misalnya remote kontrol) dan lainnya. Termasuk juga pembuatan set top box untuk terestrial dan satelit.",
  "26410": "Kelompok ini mencakup pembuatan televisi, seperti pesawat penerima televisi dan kombinasi, monitor televisi dan pertunjukan. Termasuk perakitan televisi.",
  "26420": "Kelompok ini mencakup pembuatan peralatan audio dan video elektronik untuk hiburan di rumah (home entertainment) untuk rumah tangga dan kendaraan bermotor, seperti pesawat penerima radio dan kombinasi, tape recorder dan video recorder. Termasuk industri peralatan stereo, pemutar CD dan VCD/DVD, kamera video jenis rumah tangga dan jukebox.",
  "26490": "Kelompok ini mencakup pembuatan peralatan elektronika untuk rumah tangga, seperti mikrofon, loudspeaker, headphone, amplifier dan sebagainya. Termasuk industri mesin karaoke, headphone (radio, stereo, komputer) dan konsol video game dan lainnya.",
  "26511": "Kelompok ini mencakup usaha pembuatan alat-alat pengukur, pemeriksa dan pengujian manual, baik yang ada maupun yang tidak ada hubungannya dengan penyelidikan ilmu pengetahuan dan bersifat mekanis, seperti pesawat ukur, thermometer, barometer, kompas, timbangan presisi, pesawat terapi mekanis, meteran air ledeng dan gas, serta instrumen ukur tanah. Termasuk juga perlengkapan dari peralatan-peralatan tersebut.",
  "26512": "Kelompok ini mencakup usaha pembuatan alat-alat pengukur, pemeriksa dan pengujian elektrik, baik yang ada maupun yang tidak ada hubungannya dengan penyelidikan ilmu pengetahuan, seperti meteran arus listrik. Termasuk juga perlengkapan dari peralatan-peralatan tersebut.",
  "26513": "Kelompok ini mencakup usaha pembuatan alat-alat laboratorium, alat-alat pengukur dan pemeriksa elektronik, baik yang ada maupun yang tidak ada hubungannya dengan penyelidikan ilmu pengetahuan, seperti pesawat pengatur elektronik otomatis, speedometer, argometer, elektronik sinar katoda, radar, radio kontrol dan instrumen navigasi, meteorologi, geofisika, hidrologi dan spektrofotometer. Termasuk juga perlengkapan dari peralatan-peralatan tersebut.",
  "26514": "Kelompok ini mencakup pembuatan berbagai peralatan pengukuran dan kontrol dari barang-barang yang sedang diproses, baik alat ukur panas, tekanan, kekentalan, maupun alat ukur sifat-sifat barang.",
  "26520": "Kelompok ini mencakup usaha pembuatan macam-macam jam seperti arloji tangan, arloji saku, arloji kalung, jam dinding, jam beker dan lonceng. Termasuk juga usaha pembuatan bagian-bagian dari jam/arloji, seperti movement part, dial plate/hand, pegas, batu baterai, lempeng jam, jarum dan bagian lainnya, case (badan) jam dan arloji, termasuk case (badan) dari logam mulia, alarm for watch, instrumen panel clocks, crono meter, stop watch, pencatat waktu parking, pencatat waktu datang dan pulang pegawai (pencatat waktu absen), Time/date stamps dan pencatat waktu proses, time locks (pengunci waktu) dan lain-lain.",
  "26601": "Kelompok ini mencakup usaha pembuatan peralatan dan tabung iradiasi (penyinaran) yang didasarkan pada penggunaan radiasi sinar X, Alpha, Beta, atau Gamma, baik yang digunakan pada manusia maupun hewan, seperti peralatan industri, peralatan iradiasi susu dan makanan, diagnosa medis, terapi medis, penelitian dan ilmu pengetahuan. Misalnya peralatan radiasi sinar X, beta, gamma dan sinar lainnya. Termasuk pula pembuatan tabung sinar X, kontrol panel, screen dan yang terkait, serta peralatan sterilisasi dengan sinar ultra violet.",
  "26602": "Kelompok ini mencakup pembuatan peralatan dan perlengkapan elektromedikal dan elektroterapi, seperti peralatan electrocardiograph, peralatan test mata (termasuk reflektor, endoscope dan lain-lain), ozone therapy, oxygen therapy, penangkap citra (scanner) untuk diagnosa medis, peralatan MRI (magnetic resonance imaging), peralatan ultrasound medis, peralatan endoskopi elektromedikal, peralatan laser medis, peralatan alat bantu dengar dan peralatan alat pacu jantung.",
  "26710": "Kelompok ini mencakup usaha pembuatan macam-macam kamera fotografi, seperti kamera foto biasa, kamera langsung jadi, kamera untuk micro film, kamera digital, kamera untuk still picture dan kamera untuk penelitian udara.",
  "26791": "Kelompok ini mencakup usaha pembuatan macam-macam kamera cinematografi, proyektor, seperti kamera cinematografi, proyektor cinematografi, image projector, slide projector, overhead transparency projector, aparat cahaya kilat fotografi, frame kamera, tempat film dan lensa kamera zoom. Termasuk alat pengukur cahaya untuk fotografi.",
  "26792": "Kelompok ini mencakup usaha pembuatan teropong dan alat optik serta bagian-bagiannya untuk ilmu pengetahuan dan percetakan seperti teropong monoculer, teropong astronomi, elbow telescope, periscope, optik, spectroscope, spectograph, lensa berlapis diasah, lensa prisma. Termasuk mikroskop optik, binokular dan teleskop, cermin optik, peralatan kaca pembesar optik, peralatan presisi (ketepatan) masinis optik, komparator optik, peralatan pembidik senjata optik, peralatan positioning optik, peralatan dan instrumen pengukuran dan pemeriksaan optik (misalnya peralatan pengontrol api/fire control equipment, pengukur jarak) dan peralatan laser. Kelompok ini juga mencakup industri pelapisan, penggosokan lensa dan mounting lensa (bukan opthalmik) dan lainnya.",
  "26800": "Kelompok ini mencakup usaha pembuatan media rekam magnetik dan optik untuk suara, gambar maupun data, yang bahan utamanya dari plastik, seperti pita audio dan video magnetik kosong, kaset audio dan video magnetik kosong, piringan hitam kosong, film yang belum peka terhadap cahaya, pita untuk merekam data dan disk/diskette kosong dan disk optik kosong dan media hard drive. Usaha pembuatan film yang peka terhadap cahaya dimasukkan dalam kelompok 20299. Usaha rekaman suara dengan media pita kaset, piringan hitam dimasukkan dalam kelompok 59201. Sedangkan rekaman gambar film dan pita video dimasukkan dalam subgolongan 5911 (Produksi gambar Bergerak, Video dan Program Televisi). Usaha rekaman data dengan pita, disk/diskette dan sejenisnya yang menggunakan jasa komputer dimasukkan dalam kelompok 62090.",
  "27111": "Kelompok ini mencakup usaha pembuatan motor listrik dan komponen/bagiannya, seperti motor AC, motor DC, stator, rotor, brush dan commutator, kecuali mesin pembakaran dalam untuk menyalakan motor.",
  "27112": "Kelompok ini mencakup usaha pembuatan generator dan komponen/bagiannya seperti generator arus bolak-balik, generator arus searah, generator set, stator, rotor, commutator dan rotary converter. Termasuk generator tenaga (kecuali alternator pengisi baterai untuk mesin pembakaran dalam), perangkat generator motor (kecuali perangkat generator turbin) dan perangkat generator penggerak utama.",
  "27113": "Kelompok ini mencakup usaha pembuatan transformator, pengubah arus, pengontrol tegangan dan komponen/bagiannya, seperti transformator distribusi, transformator tenaga, pengubah arus AC ke DC, pengontrol tegangan, radiator, ring bike lite dan commutator. Usaha pembuatan generator kendaraan dan cranking motor dimasukkan dalam kelompok 27403. Termasuk transformator distribusi listrik, transformator arc-welding, fluorescent ballast atau lighting ballast, transformator sub stasiun untuk distribusi tenaga listrik dan pengatur transmisi dan distribusi voltase listrik.",
  "27120": "Kelompok ini mencakup usaha pembuatan panel listrik dan switch gear serta komponen/bagiannya, seperti kontrol panel otomatis, lighting distribution board, pemutus aliran listrik, pemutus arus dan control desk, control panel dan pengaliran sakelar tertutup. Termasuk sakelar pemutus aliran listrik, angker dinamo untuk pabrik, surge suppressor/penindas sentakan listrik (untuk distribusi tingkat voltase), panel kontrol untuk distribusi tenaga listrik, relay listrik, pipa/saluran peralatan papan penghubung/switchboard aliran listrik, sekering listrik, peralatan pemindah tenaga (power switching), saklar tenaga listrik (kecuali tombol tekan, snap, solenoida, tumbler) dan KWH meter.",
  "27201": "Kelompok ini mencakup usaha pembuatan segala macam batu baterai, seperti sel dan baterai listrik primer, baterai alkali, dan baterai mercury. Termasuk baterai dan sel-sel utama, baik yang mengandung mangan dioksida, merkuri dioksida, perak oksida atau lainnya, baterai asam timah, baterai Ni-Cad, baterai Ni-Mh, baterai Lithium, baterai cell kering dan baterai cell basah. Termasuk penggunaan untuk baterai HP dan baterai laptop.",
  "27202": "Kelompok ini mencakup usaha pembuatan macam-macam akumulator listrik, aki dan komponennya seperti aki dari 6V atau 12V dengan kekuatan 200 amper atau kurang, pelat aki, separator, wadah, penutup, pole dan jepitan aki (tipe gigi).",
  "27310": "Kelompok ini mencakup usaha pembuatan kabel serat optik.",
  "27320": "Kelompok ini mencakup usaha pembuatan macam-macam kabel listrik dan kabel elektronik yang dibalut dengan isolator atau berpenyekat dari baja, tembaga atau aluminium, seperti kabel komunikasi atau telepon, kabel listrik jaringan tegangan rendah/menengah/tinggi. Usaha pembuatan kawat/kabel logam tanpa dibalut dimasukkan dalam kelompok 24202.",
  "27330": "Kelompok ini mencakup usaha pembuatan fitting, sakelar, stop kontak dan sebagainya, seperti batang penghantar, konduktor listrik (kecuali jenis switchgear), GFCI (ground fault circuit interrupter), lamp holder, penangkal petir dan koil, steker untuk perangkat kawat listrik (misalnya penekan, tombol tekan, snap, tumbler switcher), outlet dan soket listrik (stop kontak), kotak untuk peralatan kawat listrik (seperti junction, outlet, switch box), kabel dan peralatan listrik, kutub transmisi dan line hardware dan plastik untuk peralatan kawat bukan pembawa arus termasuk kotak plastik junction, face plates dan sejenisnya dan peralatan pole line plastik.",
  "27401": "Kelompok ini mencakup usaha pembuatan macam-macam lampu pijar untuk penerangan, seperti bohlam tidak termasuk fitting dan perlengkapannya, penerangan fotografi (flash bulbs) dan penerangan untuk panggung/lampu sorot (spot light). Termasuk lampu ultra violet dan infra red, lampu senter, penerangan pada alat-alat kedokteran. Usaha pembuatan peralatan penerangan pada sepeda dan kendaraan bermotor dimasukkan pada kelompok 27403.",
  "27402": "Kelompok ini mencakup usaha pembuatan macam-macam lampu tabung gas dan discharge, seperti lampu neon, lampu helium, lampu argon, lampu natrium dan lampu mercury. Termasuk lampu listrik serangga.",
  "27403": "Kelompok ini mencakup pembuatan peralatan penerangan untuk alat transportasi motor, mobil, pesawat, kapal dan alat transportasi lainnya (lampu rem, lampu tanda berbelok, lampu interior dan sebagainya). Termasuk usaha pembuatan komponen dan perlengkapannya.",
  "27404": "Kelompok ini mencakup usaha pembuatan lampu LED, baik berupa lampu LED terpisah maupun dirakit menjadi lampu untuk kebutuhan tertentu. Misalnya lampu LED lampu senter, kendaraan maupun pencahayaan umum.",
  "27409": "Kelompok ini mencakup usaha pembuatan atau industri peralatan penerangan yang dipasang di langit-langit, tempat lilin (chandeliers), lampu meja, perangkat lampu hias pohon natal, batang perapian listrik, lentera (dengan bahan bakar karbit, listrik, gas, bensin, minyak tanah), peralatan lampu jalan (kecuali rambu-rambu lalu lintas) dan peralatan penerangan bukan listrik. Termasuk komponen lampu listrik seperti stater, filamen dan reflektor. Industri ballast tercakup di kelompok 27113.",
  "27510": "Kelompok ini mencakup pembuatan selimut listrik, penghisap debu (vacuum cleaners), pengkilat lantai (floor polishers), tempat sampah listrik, peralatan untuk mengolah dan mempersiapkan makanan (grinders, blenders, pembuka kaleng, juicers, dan sebagainya) dan peralatan listrik lainnya seperti sikat gigi listrik, alat-alat cukur listrik dan alat-alat perawatan tubuh listrik lainnya, pengasah pisau listrik dan sebagainya. Termasuk kulkas (refrigerator), mesin pencuci piring, mesin pencuci dan pengering pakaian, unit pembuangan/tempat sampah dan kap ventilasi. Pembuatan mesin cuci, mesin pengering dan sejenisnya dalam bentuk yang besar atau untuk kepentingan niaga dimasukkan dalam kelompok 28262. Pembuatan mesin jahit baik untuk keperluan rumah tangga maupun tidak dimasukkan dalam kelompok 28262.",
  "27520": "Kelompok ini mencakup pembuatan kompor (misalnya oven, microwave oven, cookers, hot plates, toasters, pembuat kopi dan teh, frypans, roasters, penggorengan dan pemanggang listrik dan hoods dan sebagainya), alat pemanas dan alat masak dengan menggunakan arus listrik, kipas angin dan pemanas ruangan. Termasuk industri peralatan elektrotermal rumah tangga, seperti alat pemanas air listrik, selimut listrik, alat listrik untuk perawatan rambut (pengering, sisir, sikat, pengeriting), setrika listrik, alat resistor pemanas listrik dan lain-lain.",
  "27530": "Kelompok ini mencakup pembuatan atau industri peralatan masak dan pemanas bukan listrik rumah tangga, seperti kompor masak, panggangan, pemanas air, peralatan masak lain, penghangat makanan, penghangat piring dan lain-lain dan pemanas ruangan bukan listrik, seperti tungku atau perapian.",
  "27900": "Kelompok ini mencakup pembuatan dinamo lampu sepeda, dinamo magnetik, busi, alat-alat peringatan suara (sirine, klakson, alarm, bel, dan sebagainya), peralatan sinyal listrik seperti alat-alat pengatur lalu-lintas jalan raya, jalan kereta api, di pelabuhan laut dan udara dan sinyal untuk pejalan kaki, berbagai peralatan listrik dan elektronik yang tidak termasuk kelompok manapun, seperti charger (pengisi) baterai padat, alat pembuka dan penutup pintu listrik, mesin pembersih ultrasonik (kecuali untuk laboratorium, dokter gigi), penyamak kasur (tanning beds), peralatan solid state inverter, peralatan rektifikasi, fuel cells, penyuplai daya teregulasi dan tidak teregulasi, UPS (uninterruptible power supplies), supresor gelombang (kecuali untuk distribusi level voltase), kabel peralatan, kabel sambungan, perangkat kabel listrik lainnya yang berpenyekat dan berkonektor, karbon dan grafit elektroda, kontak dan produk karbon dan grafit listrik lainnya, akselerator partikel, kapasitor, resistor, kondenser listrik dan komponen sejenisnya, elektromagnet, papan skor listrik, reklame listrik, insulator (penyekat) listrik (kecuali penyekat kaca atau porselen), peralatan patri dan solder listrik, besi solder tangan dan pembuatan peralatan modul fotovoltaik (panel surya). Termasuk usaha pembuatan komponen dan perlengkapannya.",
  "28111": "Kelompok ini mencakup usaha pembuatan motor penggerak yang bukan berupa motor bakar dalam, seperti mesin uap, turbin dan bagian-bagiannya, turbin uap dan turbin sejenis lainnya, turbin hidrolik, kincir air dan regulatornya, turbin angin dan turbin gas/udara, kecuali turbojet atau turbo baling-baling untuk pesawat terbang; perangkat turbin-ketel (boiler-turbine), perangkat generator-turbin dan kincir angin.",
  "28112": "Kelompok ini mencakup usaha pembuatan motor penggerak mula dengan bahan pembakaran dalam, baik berupa motor bakar cetus api maupun motor bakar nyala kompresi, seperti motor diesel, motor bensin, motor bakar dalam dengan bahan bakar gas/alkohol, dan sejenisnya. Termasuk Industri mesin piston pembakaran dalam (kecuali mesin kendaraan bermotor, pesawat terbang dan mesin penggerak putaran), seperti mesin kapal laut dan mesin kereta api. Usaha pembuatan motor pembakaran dalam untuk kendaraan bermotor roda empat atau lebih dimasukkan dalam kelompok 29300. Usaha pembuatan motor pembakaran dalam untuk kendaraan bermotor roda dua dan tiga dimasukkan dalam kelompok 30912, dan motor pembakaran dalam untuk pesawat terbang dimasukan dalam kelompok 30300.",
  "28113": "Kelompok ini mencakup usaha pembuatan komponen/suku cadang, dari mesin-mesin penggerak mula (kelompok 28111 dan 28112), seperti engine block, piston, cincin piston, karburator cylinder head dan sejenisnya untuk semua jenis mesin pembakaran dalam, mesin diesel dan sebagainya dan inlet dan klep/katup pelepas gas dari mesin pembakaran dalam.",
  "28120": "Kelompok ini mencakup usaha pembuatan komponen hidrolik dan pneumatik, termasuk didalamnya pompa hidrolik, motor hidrolik, silinder hidrolik dan pneumatik, klep/katup hidrolik dan pneumatik, perkakas dan pipa karet hidrolik dan pneumatik; peralatan pengolahan udara yang digunakan dalam sistem pneumatik; sistem tenaga zat cair dan gas; dan peralatan transmisi hidrolik.",
  "28130": "Kelompok ini mencakup usaha pembuatan kompresor udara dan gas, kompresor untuk refrigerator dan AC, kompresor untuk kendaraan bermotor, pompa laboratorium, pompa air, pompa udara, pompa vakum atau pompa udara, kompresor udara dan gas lainnya, pompa untuk zat cair baik terpasang alat pengukur ataupun tidak, pompa yang didesain untuk mesin pembakaran dalam, seperti pompa bahan bakar, oli, dan air untuk kendaraan bermotor dan sebagainya. Termasuk katup dan keran air dari logam, seperti klep/katup dan kran untuk keperluan industri, mencakup klep/katup regulasi dan kran pipa masuk; kran dan katup untuk kebersihan (sanitasi); kran dan katup untuk pemanasan; dan pompa tangan. Katup dari karet dimasukkan ke subgolongan 2219. Keran dari porselen dimasukkan ke subgolongan 23932.",
  "28140": "Kelompok ini mencakup usaha pembuatan bola dan bantalan poros (ball and roller bearings), termasuk bola, bantalan guling, ring dan bagian-bagian lain dari bearings. Termasuk pula pembuatan komponen dan suku cadang peralatan transmisi mekanik, antara lain cam shafts, poros engkol (crank shafts), engkol, kerangka bearing dan bearing poros sederhana, persneling, roda gigi, bantalan blok, kopling dan poros kopling, roda gendeng dan kerek/katrol, mata rantai bersambung, rantai transmisi tenaga (rantai keteng) dan sebagainya.",
  "28199": "Kelompok ini mencakup pembuatan mesin umum lainnya, seperti fire sprinklers, mesin penyaring dan pembersih cairan dan gas, unit penyulingan cairan, peralatan untuk proyeksi, penyebaran atau penyemprotan cairan atau bubuk, seperti pistol semprot, pemadam api, mesin penyemprot pasir, mesin pembersih dengan uap air dan lain-lain, mesin penyulingan atau rektifikasi untuk kilang minyak, industri kimia, industri minuman dan lain-lain, mesin penukar panas (heat exchanger), mesin untuk mencairkan udara atau gas, generator gas, mesin penggulung lainnya dan silindernya (kecuali untuk logam dan kaca) termasuk calendering machine (mesin pres), mesin sentrifugal (kecuali mesin pemisah krim dan pengering pakaian), mesin paking dan tali untuk isolasi dan sejenisnya yang terbuat dari kombinasi bahan atau lapisan bahan yang sama, mesin penjual barang otomatis, kipas ventilasi loteng (kipas gable/dinding, ventilasi atap dan lain-lain), meteran pita dan perkakas tangan sejenis, alat presisi masinis (bukan optik) dan peralatan patri dan solder bukan listrik. Termasuk pembuatan komponen dan peralatannya.",
  "28299": "Kelompok ini mencakup industri berbagai mesin-mesin industri khusus lainnya yang belum termasuk kelompok sebelumnya, seperti mesin untuk pengerjaan karet atau plastik lunak atau untuk pembuatan produk dari bahan tersebut, seperti mesin extrude, pencetak, mesin pembuatan ban angin (pneumatik) atau ban vulkanisir, mesin lainnya untuk pembuatan produk dari plastik atau karet khusus, mesin cetak dan penjilidan buku dan mesin untuk pendukung pencetakan pada berbagai macam bahan, mesin untuk memproduksi ubin, batu bata, perekat keramik potongan, pipa, grafit elektroda, kapur tulis, cetakan besi tuang dan lain-lain, mesin pabrik semi konduktor, robot industri yang menjalankan berbagai tugas untuk keperluan khusus, mesin untuk merakit lampu listrik dan lampu elektronik, tabung atau bola lampu, mesin untuk memproduksi atau pekerjaan panas dari kaca atau barang-barang dari kaca, serat kaca atau benang dan mesin atau peralatan untuk pemisahan isotopik, peralatan meluruskan dan menyeimbangkan ban (kecuali penyeimbang roda), sistem pelumasan pusat, persneling pesawat terbang (launching gear), pelontar pembawa pesawat terbang (carrier catapult) dan peralatan yang terkait, peralatan arena bowling otomatis (pin-setter), peralatan jalan berputar (roundabouts), ayunan, galeri menembak, gelanggang hiburan atau permainan lainnya dan mesin-mesin khusus lainnya.",
  "29100": "Kelompok ini mencakup usaha pembuatan atau perakitan kendaraan bermotor untuk penumpang atau barang, seperti sedan, jeep, truck, pick up, bus dan station wagon. Termasuk pembuatan kendaraan untuk keperluan khusus, seperti mobil pemadam kebakaran, mobil toko, mobil penyapu jalan, ambulans, mobil salju, mobil golf, kendaraan amfibi, perpustakaan mobil (travelling libraries), mobil berlapis baja, lori pencampur beton dan ATV, go cart, mobil balap dan sejenisnya. Kelompok ini juga mencakup usaha pembuatan mesin kendaraan bermotor, chasis mesin dan industri pembangunan kembali mesin kendaraan bermotor.",
  "29200": "Kelompok ini mencakup usaha pembuatan bagian-bagian mobil atau karoseri kendaraan bermotor, seperti bak truk, bodi bus, bodi pick up, bodi untuk kendaraan penumpang, dan kendaraan bermotor untuk penggunaan khusus, seperti kontainer, caravan dan mobil tangki. Termasuk pembuatan trailer, semi trailer dan bagian-bagiannya.",
  "29300": "Kelompok ini mencakup usaha pembuatan komponen dan suku cadang kendaraan bermotor roda empat atau lebih, seperti leaf sporing, radiator, fuel tank, muffle, rem, gearboxes/persnelling, AS roda, road wheel, suspension shock absorber, silencer, pipa pembuangan, kataliser pengubah, kopling, roda kemudi, sistem kolom kemudi dan kotak kemudi; suku cadang dan aksesori untuk bodi karoseri kendaraan bermotor, seperti sabuk pengaman, pintu, bamper, airbag; tempat duduk mobil; peralatan listrik kendaraan bermotor, seperti generator, alternator, busi, ignition wiring harnesses/starter, sistem buka tutup pintu dan jendela otomatis, pemasangan argometer ke dalam panel instrumen, pengatur voltase; dan lain-lain.",
  "30111": "Kelompok ini mencakup usaha pembuatan atau perakitan macam-macam kapal dan perahu komersil, yang terbuat dari baja, fibre glass, kayu atau ferro cement, baik yang bermotor maupun yang tidak bermotor, seperti kapal penumpang, kapal ferry, kapal kargo, kapal tanker, kapal penyeret, kapal layar untuk komersil, kapal perang, kapal untuk penelitian, kapal penangkap ikan dan kapal untuk pabrik pengolahan ikan.",
  "30113": "Kelompok ini mencakup usaha pembuatan perlengkapan, peralatan dan bagian kapal, seperti perlengkapan lambung, akomodasi kerja mesin geladak, alat kemudi dan alat bongkar muat.",
  "30200": "Kelompok ini mencakup usaha pembuatan atau perakitan lokomotif kereta api listrik, diesel, uap dan lainnya; gerbong kereta api self propelled (pendorong sendiri) atau gerbong kereta api listrik atau trem, vans dan truk, termasuk perawatan atau perbaikannya; gerbong keretra api atau kereta api listrik, tidak self-propelled (pendorong sendiri), seperti gerbong penumpang, gerbong barang, gerbong tangki, gerbong bengkel, gerbong mobil derek, gerbong dan kereta pembongkar, gerobak dan lain-lain; suku cadang khusus kereta api atau kereta api listrik atau gerbong, seperti bogies, as dan roda, rem dan suku cadang rem, peralatan kopling dan hook, buffer dan suku cadang buffer, sok breker, kerangka lokomotif dan gerbong; bodi karoseri, penghubung antarkoridor dan lain-lain; peralatan sinyal mekanik dan elektromagnetik, peralatan pengaman dan pengontrol rambu-rambu kereta api, kereta api listrik, lalu lintas air, jalan raya, fasilitas parkir, lapangan udara dan lain-lain; lokomotif tambang dan kendaraan rel tambang; dan tempat duduk kereta api.",
  "30300": "Kelompok ini mencakup usaha pembuatan atau perakitan dan modifikasi pesawat terbang untuk penumpang atau barang, seperti pesawat terbang bermesin jet, pesawat terbang propeller, helikopter, balon udara dan pesawat layang. Kelompok ini juga mencakup usaha pembuatan pesawat terbang untuk angkatan bersenjata, olahraga atau tujuan lain, pesawat peluncur dan pesawat peluncur gantung, kapal seplin/balon berkemudi dan balon udara panas, suku cadang dan aksesori pesawat terbang, seperti rakitan utama seperti badan pesawat terbang, sayap, pintu, pengontrol permukaan, roda gigi untuk mendarat, tanki bahan bakar, nacelles dan lain-lain; baling-baling, pisau rotor helikopter dan rotor pendorong; berbagai macam motor dan mesin yang terdapat di pesawat terbang; dan suku cadang jet turbo dan pendorong turbo untuk pesawat terbang, pesawat terbang latih darat, pesawat ruang angkasa dan pesawat peluncuran, satelit, satelit yang berhubungan dengan planet, stasiun orbit, shuttles dan intercontinental ballistic missiles (ICBM)/roket antarbenua. Termasuk pemeriksaan dan konversi pesawat atau mesin pesawat dan pembuatan tempat duduk pesawat terbang.",
  "30911": "Kelompok ini mencakup usaha pembuatan dan perakitan secara lengkap dari macam-macam kendaraan bermotor roda dua dan tiga, seperti sepeda motor, moped, skuter, bemo, a side-cars dan sejenisnya dengan menggunakan mesin piston pembakaran dalam bolak-balik cetus api atau berputar, atau motor listrik untuk penggerak. Termasuk sepeda yang dilengkapi motor.",
  "30912": "Kelompok ini mencakup usaha pembuatan komponen dan suku cadang kendaraan bermotor roda dua dan tiga, seperti motor pembakaran dalam, suspensi dan knalpot.",
  "30921": "Kelompok ini mencakup usaha pembuatan dan perakitan macam-macam sepeda dan becak, seperti sepeda tanpa motor, sepeda roda tiga (pengantar), tandem (sepeda gandeng), dan sepeda anak-anak baik roda dua maupun roda tiga, termasuk pula pembuatan kendaraan orang cacat atau kursi roda baik bermotor maupun tidak.",
  "30922": "Kelompok ini mencakup usaha pembuatan suku cadang atau komponen dan aksesori sepeda, kursi roda dan becak, seperti sadel, pedal, velg, rem, jari-jari, roda dan tire ventil. Usaha pembuatan ban sepeda (luar dan dalam) dimasukkan dalam kelompok 22111 dan 22112.",
  "30990": "Kelompok ini mencakup usaha pembuatan alat angkut yang belum termasuk kelompok lainnya, baik kendaraan yang didorong oleh tangan maupun kendaraan yang ditarik binatang, seperti truk barang, handcart, sledge, troli, gerobak, delman, lori, kereta dorong, wheel barrows, kereta balap (sulkies), pedati yang ditarik keledai, kereta jenazah (keranda) dan alat pengangkutan lainnya.",
  "31001": "Kelompok ini mencakup usaha pembuatan furnitur dari kayu untuk rumah tangga dan kantor, seperti meja, kursi, bangku, tempat tidur, lemari, rak, kabinet, penyekat ruangan dan sejenisnya.",
  "31002": "Kelompok ini mencakup pembuatan furnitur dengan bahan utamanya dari rotan dan atau bambu, seperti meja, kursi, bangku, tempat tidur, lemari, rak, penyekat ruangan dan sejenisnya.",
  "31009": "Kelompok ini mencakup usaha pembuatan furnitur yang bahan utamanya bukan kayu, rotan, bambu, logam, plastik dan bukan barang imitasi, seperti bahan pelengkap matras atau kasur, matras atau kasur dengan per atau pegas atau yang diisi atau disumpal atau dilengkapi dengan bahan pelengkap lainnya (kapok, dakron) dan matras atau kasur plastik atau karet yang tidak dilapisi dan matras atau kasur sejenisnya. Termasuk kereta restoran dekorasi, seperti kereta desert, kereta makanan.",
  "33111": "Kelompok ini mencakup reparasi dan perawatan produk logam pabrikasi di golongan 251, seperti reparasi tangki, reservoir dan kontainer atau wadah logam, drum pengapalan baja, generator uap atau uap air lainnya, mesin tambahan yang digunakan dalam generator uap (Kondensator, pemanas, pengumpul/kolektor dan akumulator uap), reactor nuklir kecuali separator isotop, suku cadang mesin kapal laut atau ketel uap tenaga dan peralatan kerja dari radiator dan pemanas pusat dan sejenisnya.",
  "33121": "Kelompok ini mencakup reparasi mesin untuk keperluan umum yang tercakup dalam golongan 281, seperti reparasi dan perawatan mesin kapal laut atau kereta api, pompa dan peralatan yang terkait, peralatan tenaga uap atau zat cair, katup atau klep, roda gigi (persneling) dan peralatan kemudi, tungku pembakar pada proses industri, alat pengangkat dan pemindah, mesin dan peralatan kantor kecuali komputer dan perlengkapannya (cash register, mesin fotokopi, kalkulator, mesin ketik), perkakas tangan yang digerakkan tenaga, peralatan pendingin dan pembersih udara, timbangan, mesin penjual otomatis dan keperluan umum lainnya.",
  "33122": "Kelompok ini mencakup reparasi dan perawatan mesin untuk keperluan khusus yang tercakup dalam golongan 282, seperti reparasi dan perawatan traktor pertanian, mesin pertanian dan mesin kehutanan dan penebangan, perkakas mesin pemotong logam dan pembentuk logam dan aksesorinya, perkakas mesin lainnya, mesin metalurgi, mesin pertambangan dan penggalian termasuk mesin pada ladang minyak dan gas, mesin konstruksi, mesin pengolahan makanan dan minuman, mesin pengolahan tembakau, mesin tekstil, mesin pembuatan pakaian dan pakaian dari kulit, mesin pembuatan kertas dan mesin keperluan khusus lainnya.",
  "33131": "Kelompok ini mencakup reparasi dan perawatan peralatan yang diproduksi dalam golongan 265, seperti reparasi dan perawatan peralatan mesin pesawat terbang, peralatan pengujian emisi mobil, peralatan meteorologi, peralatan pengujian dan pemeriksaan perlengkapan secara fisik, listrik dan kimia, peralatan penelitian atau survei, peralatan pendeteksi dan pemantauan radiasi dan sejenisnya.",
  "33132": "Kelompok ini mencakup reparasi dan perawatan peralatan irradiasi, elektromedis dan elektrotherapi dalam golongan 266, seperti reparasi dan perawatan peralatan penggambaran resonansi magnetik (magnetic resonance imaging/MRI), peralatan kesehatan ultrasound, peralatan pembuka jalan (pacemaker), peralatan bantu pendengaran (hearing aids), peralatan elektrokardiografi, peralatan endoskopis elektromedis, peralatan irradiasi dan sejenisnya.",
  "33133": "Kelompok ini mencakup reparasi dan perawatan peralatan fotografi dan optik dalam golongan 267, jika utamanya digunakan secara komersial, seperti reparasi dan perawatan teropong, mikroskop (kecuali mikroskop elektron, proton), teleskop, prisma dan lensa (kecuali ophtalmik), peralatan fotografi dan sejenisnya.",
  "33141": "Kelompok ini mencakup reparasi dan perawatan mesin dan peralatan yang diproduksi dalam golongan 271, seperti reparasi dan perawatan mesin tenaga, distribusi dan khususnya transformator, motor listrik, generator dan perangkat motor generator, peralatan saklar dan papan hubung, peralatan relay dan pengontrol industri.",
  "33142": "Kelompok ini mencakup reparasi dan perawatan baterai dan akumulator motor listrik dan lainnya yang termasuk dalam golongan 272.",
  "33149": "Kelompok ini mencakup reparasi dan perawatan peralatan listrik lainnya dalam golongan 273, 274 dan 279, seperti reparasi dan perawatan peralatan penerangan listrik, peralatan kawat pembawa arus dan bukan pembawa arus untuk sirkuit kabel listrik dan peralatan listrik sejenis lainnya.",
  "33151": "Kelompok ini mencakup jasa reparasi dan perawatan alat angkutan dalam golongan 301, seperti jasa reparasi dan perawatan kapal, perahu, kapal pesiar, kapal atau perahu untuk keperluan rekreasi dan olahraga dan sejenisnya. Termasuk usaha jasa reparasi dan perawatan dan modifikasi bangunan lepas pantai.",
  "33152": "Kelompok ini mencakup jasa reparasi dan perawatan lokomotif dan gerbong kereta api dan kendaraan jalan rel lainnya (kecuali industri pembangunan kembali dan pengubahan) dalam golongan 302.",
  "33153": "Kelompok ini mencakup reparasi dan perawatan pesawat terbang (kecuali industri pengubahan, pemeriksaan, dan pembangunan kembali), mesin pesawat terbang dan perlengkapannya dalam golongan 303.",
  "33159": "Kelompok ini mencakup reparasi dan perawatan alat angkut lainnya bukan sepeda motor dan sepeda (subgolongan 3092), seperti reparasi dan perawatan kendaraan perang, andong dan kereta yang ditarik binatang dan alat angkut sejenis lainnya.",
  "35101": "Kelompok ini mencakup usaha pembangkitan tenaga listrik dan pengoperasian fasilitas pembangkit yang menghasilkan energi listrik, yang berasal dari berbagai sumber energi, seperti tenaga air (hidroelektrik), batu bara, gas (turbin gas), bahan bakar minyak, diesel dan energi yang dapat diperbarui, tenaga surya, angin, arus laut, panas bumi (energi termal), tenaga nuklir dan lain-lain.",
  "35102": "Kelompok ini mencakup usaha pengoperasian sistem transmisi atau usaha penyaluran tenaga listrik dari pembangkit ke jaringan distribusi melalui jaringan tenaga listrik yang bertegangan tinggi (antara 35 kilovolt s.d. 245 kilovolt) dan atau bertegangan ekstra tinggi (lebih besar dari 245 kilovolt) termasuk gardu-gardu induknya, baik berasal dari produksi sendiri maupun dari produksi pihak lain.",
  "35103": "Kelompok ini mencakup usaha pengoperasian sistem distribusi atau usaha penyaluran tenaga listrik melalui jaringan tenaga listrik yang bertegangan menengah ke bawah (di bawah 35 kilovolt) sampai ke konsumen atau pelanggan termasuk dengan gardu-gardu distribusinya baik berasal dari produksi sendiri maupun dari produksi pihak lain.",
  "35104": "Kelompok ini mencakup usaha/kegiatan yang secara langsung berhubungan dengan usaha ketenagalistrikan, seperti jasa pencatatan meteran dan pemberian tagihan. Termasuk kegiatan perdagangan listrik ke konsumen, kegiatan agen tenaga listrik yang melakukan penjualan listrik melalui sistem distribusi tenaga listrik yang dioperasikan oleh pihak lain, kegiatan pengoperasian pertukaran kapasitas transmisi dan daya tenaga listrik, serta kegiatan perdagangan pulsa/token listrik dan kegiatan penunjang kelistrikan lainnya.",
  "35202": "Kelompok ini mencakup usaha penyaluran gas melalui jaringan yang bertekanan ekstra tinggi (lebih dari 10 bar); yang bertekanan tinggi (antara 4 bar s.d. 10 bar); dan yang bertekanan menengah ke bawah (di bawah 4 bar) baik berasal dari produksi sendiri maupun produksi pihak lain sampai ke konsumen atau pelanggan. Penyaluran gas melalui pipa atas dasar balas jasa atau fee, dimasukkan dalam kelompok 49300. Termasuk penyaluran, distribusi dan pengadaan semua jenis bahan bakar gas melalui sistem saluran, perdagangan gas kepada konsumen melalui saluran, kegiatan agen gas yang melakukan perdagangan gas melalui sistim distribusi gas yang dioperasikan oleh pihak lain dan pengoperasian pertukaran komoditas dan kapasitas pengangkutan bahan bakar gas.",
  "35203": "Kelompok ini mencakup usaha pengolahan bahan bakar gas yang dapat dimanfaatkan secara langsung sebagai bahan bakar yang dihasilkan dari produk sampingan pertanian, perkebunan, peternakan, atau sampah/limbah dimana pembuatannya disertai usaha peningkatan mutu gas, seperti pemurnian, pencampuran dan proses lainnya.",
  "35301": "Kelompok ini mencakup kegiatan memproduksi dan mendistribusikan uap dan air panas untuk pemanasan, pembangkit tenaga dan penggunaan lainnya. Kegiatannya seperti produksi, pengumpulan dan distribusi uap dan air panas untuk pemanas, energi dan kegunaan lain dan kegiatan produksi dan distribusi udara dingin.",
  "36001": "Kelompok ini mencakup usaha pengambilan air secara langsung dari mata air dan air tanah serta penjernihan air permukaan dari sumber air dan penyaluran air minum secara langsung dari terminal air melalui saluran pipa, mobil tangki (asal mobil tangki tersebut masih dalam satu pengelolaan administratif dari perusahaan air minum tersebut) untuk dijual kepada konsumen atau pelanggan, seperti rumah tangga, instansi/lembaga/badan pemerintah, badan-badan sosial, badan usaha milik negara, perusahaan/usaha swasta antara lain hotel, industri pengolahan dan pertokoan.",
  "36002": "Kelompok ini mencakup usaha pengadaan dan penyaluran air baku untuk keperluan industri, pembangkit listrik dan lain-lain. Kelompok ini juga mencakup kegiatan pengelolaan jaringan irigasi, namun tidak mencakup pengoperasian peralatan irigasi seperti alat penyemprot untuk keperluan pertanian.",
  "36003": "Kelompok ini mencakup usaha atau kegiatan yang secara langsung berhubungan dengan usaha pengadaan dan penyaluran air bersih, seperti jasa pencatatan meteran, pemberian tagihan dan kegiatan penunjang lainnya. Kegiatan pada kelompok ini termasuk distribusi air yang dilakukan perorangan seperti pedagang air pikulan/dorongan/mobil tangki.",
  "37011": "Kelompok ini mencakup kegiatan pengumpulan dan pengangkutan air limbah industri atau air limbah rumah tangga yang tidak berbahaya melalui saluran dari jaringan pembuangan air limbah, pengumpul air limbah dan fasilitas pengangkutan lainnya (kendaraan pengangkutan limbah/kotoran). Kelompok ini juga mencakup kegiatan penyedotan dan pembersihan tangki septik (perigi jamban), bak dan lubang pembuangan limbah/kotoran; pengumpulan air limbah dari toilet kimia (contoh: toilet portable, toilet pesawat, toilet kereta).",
  "37012": "Kelompok ini mencakup kegiatan pengumpulan dan pengangkutan air limbah industri atau air limbah rumah tangga yang berbahaya melalui saluran dari jaringan pembuangan air limbah, pengumpul air limbah dan fasilitas pengangkutan lainnya (kendaraan pengangkutan limbah/kotoran). Kelompok ini juga mencakup kegiatan penyedotan dan pembersihan tangki, bak dan lubang pembuangan air limbah berbahaya.",
  "37021": "Kelompok ini mencakup kegiatan pengoperasian sistem pembuangan air limbah atau fasilitas pengolahan air limbah tidak berbahaya; pengolahan air limbah tidak berbahaya (mencakup air limbah industri dan rumah tangga, air dari kolam renang dan lain-lain) melalui saluran secara proses fisika, kimia dan biologi seperti pengenceran, penyaringan dan sedimentasi dan lain-lain. Kelompok ini juga mencakup kegiatan pengelolaan dan pembersihan saluran air limbah tidak berbahaya dan saluran pembuangannya.",
  "37022": "Kelompok ini mencakup kegiatan pengoperasian sistem pembuangan air limbah atau fasilitas pengolahan air limbah berbahaya; pengolahan air limbah berbahaya (mencakup air limbah industri dan rumah tangga dan lain-lain) melalui saluran secara proses fisika, kimia dan biologi seperti pengenceran, penyaringan dan sedimentasi dan lain-lain. Kelompok ini juga mencakup kegiatan pengelolaan dan pembersihan saluran air limbah berbahaya dan saluran pembuangannya.",
  "38110": "Kelompok ini mencakup pengumpulan sampah padat yang tidak berbahaya dalam suatu daerah, misalnya pengumpulan sampah rumah tangga dan usaha dengan menggunakan tempat sampah, tempat sampah beroda, kontainer sampah dan lain-lain yang meliputi campuran bahan-bahan yang dapat dipulihkan, pengumpulan bahan-bahan yang dapat didaur ulang, pengumpulan minyak dan lemak masak bekas pakai dan pengumpulan sampah dari tempat sampah di tempat umum. Termasuk juga usaha pengumpulan sampah konstruksi dan pembongkaran bangunan, pengumpulan dan pembersihan runtuhan atau puing, pengumpulan sampah dari pabrik tekstil dan pengoperasian pos pemindah sampah untuk sampah yang tidak berbahaya.",
  "38120": "Kelompok ini mencakup pengumpulan sampah padat maupun tidak padat yang berbahaya, misalnya bahan peledak, pengoksidasi, bahan yang mudah terbakar, racun, iritan, karsinogenik, korosif, penginfeksi dan substansi dan preparat lainnya yang berbahaya untuk kesehatan manusia dan lingkungan. Kegiatan ini juga memerlukan identifikasi, penanganan, pengemasan dan pelabelan sampah. Kelompok ini mencakup usaha pengumpulan sampah yang berbahaya, seperti minyak bekas pakai dari kapal atau bengkel, sampah biologis yang berbahaya (bio-hazardous) dan baterai bekas pakai.",
  "38211": "Kelompok ini mencakup usaha pengoperasian lahan untuk pembuangan sampah yang tidak berbahaya, pembuangan sampah yang tidak berbahaya melalui pembakaran atau metode lain dengan atau tanpa menghasilkan produk berupa listrik atau uap, bahan bakar substitusi, biogas, abu atau produk ikutan lainnya untuk kegunaan lebih lanjut, dan sebagainya dan pengelolaan sampah organik untuk pembuangan.",
  "38212": "Kelompok ini mencakup usaha produksi kompos dari sampah organik dan abu tanaman (pupuk alam organik).",
  "38220": "Kelompok ini mencakup usaha jasa kebersihan yang dikelola baik oleh pemerintah dan swasta, seperti pembuangan dan pengelolaan sampah padat atau sampah tidak padat yang berbahaya, mencakup sampah bahan peledak, oksidasi, bahan yang mudah terbakar, racun, iritan, karsinogenik, korosif atau mudah menginfeksi dan substansi dan preparat lainnya yang berbahaya untuk kesehatan manusia dan lingkungan. Kegiatannya adalah usaha pengoperasian fasilitas untuk pembuangan sampah berbahaya, pengelolaan dan pembuangan binatang hidup atau mati yang beracun dan sampah terkontaminasi lainnya, pembakaran sampah berbahaya, pengelolaan, pembuangan dan penyimpanan sampah nuklir radioaktif, seperti pengelolaan dan pembuangan sampah radioaktif transisi, mencakup pembusukan pada masa/periode pembuangan sampah dan pembungkusan, penyiapan dan pengelolaan lainnya terhadap sampah nuklir untuk penyimpanan.",
  "38301": "Kelompok ini mencakup usaha pengolahan barang bekas dari logam dan sisa-sisa barang logam menjadi bahan baku sekunder. Hasil dari daur ulang barang logam adalah bahan baku sekunder berbagai bentuk seperti potongan-potongan atau serpihan logam dan lainnya. Kegiatan pada kelompok ini mencakup pemisahan dan pemilihan sampah logam, penghancuran secara mekanik sampah logam, reduksi mekanik sampah logam, pembongkaran, pemotongan dan pengirisan sampah logam, pemotongan kapal dan alat apung lainnya (ship breaking) dan lainnya. Pembuatan barang logam baru yang menggunakan bahan baku sekunder, barang logam bekas dan sisa-sisa barang logam dimasukkan dalam kelompok industri yang sesuai.",
  "38302": "Kelompok ini mencakup usaha pengolahan barang bekas dari bukan logam dan sisa-sisa barang bukan logam menjadi bahan baku sekunder. Hasil dari daur ulang barang bukan logam adalah bahan baku sekunder berbagai bentuk seperti potongan-potongan atau serpihan bukan logam dan lainnya. Kegiatan pada kelompok ini mencakup pemisahan dan pemilihan sampah bukan logam, reklamasi karet dan ban bekas, pemilihan plastik, pengolahan sampah plastik atau karet menjadi butiran, penghancuran, pembersihan dan pemilihan kaca, pengolahan minyak dan lemak bekas pakai menjadi bahan sekunder, pengolahan sampah makanan, minuman dan tembakau dan sampah non logam lainnya. Pembuatan barang bukan logam yang baru dari bahan baku sekunder, barang bekas bukan logam dan sisa-sisa barang bukan logam dimasukkan dalam kelompok industri yang sesuai.",
  "39000": "Kelompok ini mencakup usaha jasa pembersihan dan pengelolaan sampah lainnya oleh pemerintah dan swasta, seperti dekontaminasi tanah dan air tanah di tempat yang terkena polusi, baik in situ dan ex situ, menggunakan metode mekanik, kimia atau biologi; dekontaminasi tempat atau pabrik industri, termasuk tempat dan penanaman nuklir; dekontaminasi dan pembersihan air permukaan akibat polusi, contoh karena terkumpulnya polutan atau karena bahan kimia; pembersihan minyak yang jatuh dan polusi lain pada tanah, air permukaan, di samudera dan laut, termasuk pesisir pantai; pengurangan asbes, cat dan bahan-bahan beracun lainnya; kegiatan pengontrol polusi khusus lainnya; dan penyemprotan kuman, dan usaha jasa kebersihan lainnya yang sejenis.",
  "41011": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk tempat tinggal, seperti rumah tempat tinggal, apartemen dan kondominium. Termasuk pembangunan gedung untuk tempat tinggal yang dikerjakan oleh perusahaan real estate dengan tujuan untuk dijual dan kegiatan perubahan dan renovasi gedung tempat tinggal (Bangunan gedung fungsi hunian, fungsi ekonomi, fungsi sosial budaya, fungsi keagamaan dan fungsi khusus).",
  "41012": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk perkantoran, seperti kantor dan rumah kantor (rukan). Termasuk pembangunan gedung untuk perkantoran yang dikerjakan oleh perusahaan real estate dengan tujuan untuk dijual dan kegiatan perubahan dan renovasi gedung perkantoran (Fungsi Usaha).",
  "41013": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk industri, seperti pabrik dan bengkel kerja. Termasuk kegiatan perubahan dan renovasi gedung industri (Fungsi Usaha).",
  "41014": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk perbelanjaan, seperti mall, toserba, toko, rumah toko (ruko) dan warung. Termasuk pembangunan ruko yang dikerjakan oleh perusahaan real estate dengan tujuan untuk dijual dan kegiatan perubahan dan renovasi gedung perbelanjaan (Fungsi Usaha).",
  "41015": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk sarana kesehatan, seperti rumah sakit, poliklinik, puskesmas dan balai pengobatan. Termasuk kegiatan perubahan dan renovasi gedung kesehatan (Fungsi Usaha).",
  "41016": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk sarana pendidikan, seperti sekolah, tempat kursus, laboratorium dan bangunan penunjang pendidikan lainnya. Termasuk kegiatan perubahan dan renovasi gedung pendidikan (Fungsi Sosial Budaya).",
  "41017": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk penginapan, seperti hotel, hostel dan losmen. Termasuk kegiatan perubahan dan renovasi gedung penginapan (Fungsi Sosial Budaya).",
  "41018": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk tempat hiburan, seperti bioskop, gedung kesenian dan gelanggang olahraga. Termasuk pembangunan gedung untuk tempat hiburan yang dikerjakan oleh perusahaan real estate dengan tujuan untuk dijual dan kegiatan perubahan dan renovasi gedung tempat hiburan dan olahraga (Fungsi Sosial Budaya).",
  "41019": "Kelompok ini mencakup usaha pembangunan gedung yang dipakai untuk penggunaan selain dalam Kelompok 41011 s.d. 41018, seperti tempat ibadah, terminal/stasiun, bangunan monumental, bangunan bandara, gudang dan lainnya. Termasuk kegiatan perubahan dan renovasi gedung lainnya. - tempat ibadah: fungsi keagamaan-terminal/stasiun, bangunan bandara: fungsi usaha-bangunan monumental: fungsi usaha-bangunan gedung pusat data-gudang dan lainnya: fungsi usaha.",
  "41020": "Kelompok ini mencakup kegiatan khusus pemasangan bangunan prapabrikasi yang utamanya dari beton untuk gedung sebagai bagian dari pekerjaan yang tercakup dalam konstruksi gedung dan biasanya dikerjakan atas dasar subkontrak. Termasuk ke dalam usaha jasa konstruksi.",
  "42111": "Kelompok ini mencakup usaha pembangunan, peningkatan, pemeliharaan dan perbaikan jalan, jalan raya dan jalan tol. Termasuk juga kegiatan pembangunan, peningkatan, pemeliharaan penunjang, pelengkap dan perlengkapan jalan, seperti pagar/tembok penahan, drainase jalan, marka jalan dan rambu-rambu.",
  "42112": "Kelompok ini mencakup usaha pembangunan, peningkatan, pemeliharaan dan perbaikan jembatan dan jalan layang. Termasuk juga kegiatan pembangunan, peningkatan, pemeliharaan penunjang, pelengkap dan perlengkapan jembatan dan jalan layang, seperti pagar/tembok penahan, drainase jalan, marka jalan, dan rambu-rambu.",
  "42114": "Kelompok ini mencakup usaha pembangunan, pemeliharaan dan perbaikan jalan rel dan jembatan rel. Seperti jalan rel dan jembatan rel untuk kereta api.",
  "42115": "Kelompok ini mencakup usaha pembangunan, pemeliharaan dan perbaikan bangunan terowongan di bawah permukaan air, di bukit atau pegunungan dan di bawah permukaan tanah.",
  "42120": "Kelompok ini mencakup kegiatan khusus pemasangan bangunan prapabrikasi yang utamanya dari beton untuk konstruksi jalan dan jalan rel (kegiatan sub golongan 4211) sebagai bagian dari pekerjaan yang tercakup dalam konstruksi bangunan sipil dan biasanya dikerjakan atas dasar subkontrak.",
  "42211": "Kelompok ini mencakup usaha pembangunan, peningkatan, pemeliharaan dan perbaikan konstruksi jaringan air, sistem irigasi (kanal), reservoir dan sifon dan drainase irigasi.",
  "42212": "Kelompok ini mencakup usaha pembangunan, pemeliharaan dan perbaikan bangunan penyadap dan penyalur air baku, bangunan pengolahan air baku, bangunan menara air dan reservoir air, jaringan penyalur dan distribusi serta tangki air minum, bangunan jaringan air limbah dalam kota (jaringan pengumpul air limbah domestik/manusia dan air limbah industri) dan bangunan pengolahan air limbah, jaringan drainase pemukiman, kolam penampungan, bangunan pompa dan konstruksi bangunan sejenisnya.",
  "42214": "Kelompok ini mencakup kegiatan pembangunan, pemeliharaan dan perbaikan konstruksi telekomunikasi sarana bantu navigasi laut, dan rambu sungai, seperti bangunan menara suar, rambu suar, pelampung suar, lampu sinyal pelabuhan, dan bagian rambu suar lainnya.",
  "42215": "Kelompok ini mencakup kegiatan pembangunan, pemeliharaan dan perbaikan konstruksi bangunan telekomunikasi navigasi udara, termasuk bangunan pemancar/penerima radar, bangunan antena dan bangunan sejenisnya.",
  "42216": "Kelompok ini mencakup kegiatan pembangunan, pemeliharaan dan perbaikan konstruksi bangunan sinyal dan telekomunikasi kereta api.",
  "42220": "Kelompok ini mencakup kegiatan khusus pemasangan bangunan Prapabrikasi yang utamanya dari beton untuk konstruksi jaringan saluran irigasi, komunikasi dan limbah sebagai bagian dari pekerjaan yang tercakup dalam konstruksi bangunan sipil dan biasanya dikerjakan atas dasar subkontrak. Pada KBLI 2020, aktivitas 42120 dan 42220 digabung menjadi: 42930-Jasa Pekerjaan Konstruksi Prapabrikasi Bangunan Sipil Kelompok ini mencakup kegiatan pemasangan bahan hasil produksi pabrik seperti beton pracetak, baja, plastik, karet, dan hasil produksi pabrik lainnya dengan metode pabrikasi, erection, dan/atau perakitan untuk bangunan sipil.",
  "42911": "Kelompok ini mencakup usaha pembangunan, peningkatan, pemeliharaan dan perbaikan konstruksi bangunan prasarana sumber daya air seperti bendungan (dam), bendung (weir), embung, pintu air, talang, chek dam, tanggul pengendali banjir, tanggul laut, krib, waduk dan sejenisnya.",
  "42912": "Kelompok ini mencakup usaha pembangunan, pemeliharaan dan perbaikan dermaga, sarana pelabuhan, penahan gelombang dan sejenisnya pelabuhan bukan perikanan. Termasuk konstruksi jalan air atau terusan, pelabuhan dan sarana jalur sungai, dok (pangkalan), lock (panama canal lock, Hoover Dam) dan lain-lain.\n\n[KBLI 2020: 42922-Jasa Pekerjaan Konstruksi Pelindung Pantai] Kelompok ini mencakup kegiatan pembangunan, pemeliharaan, dan/atau pembangunan kembali bangunan pelindung pantai termasuk groin, breakwater, seawall, artificial headland, beach nourishment, terumbu buatan dan pekerjaan lainnya yang sejenis.",
  "42913": "Kelompok ini mencakup usaha pembangunan, pemeliharaan dan perbaikan bangunan pelabuhan, dermaga, sarana pelabuhan, penahan gelombang dan sejenisnya pelabuhan perikanan. Termasuk konstruksi jalan air atau terusan, pelabuhan dan sarana jalur sungai, dok (pangkalan), lock (panama canal lock, Hoover Dam), tempat pelelangan ikan, dan lain-lain.\n\n[KBLI 2020: 42922-Jasa Pekerjaan Konstruksi Pelindung Pantai] Kelompok ini mencakup kegiatan pembangunan, pemeliharaan, dan/atau pembangunan kembali bangunan pelindung pantai termasuk groin, breakwater, seawall, artificial headland, beach nourishment, terumbu buatan dan pekerjaan lainnya yang sejenis.",
  "42915": "Kelompok ini mencakup usaha pengerukan dan pemeliharaan sungai, pelabuhan, rawa, danau, alur pelayaran, kolam dan kanal, baik dengan sifat pekerjaan ringan, sedang, maupun berat. Termasuk pengerukan untuk pembuatan jalur transportasi air.",
  "42919": "Kelompok ini mencakup usaha pembangunan, pemeliharaan dan perbaikan bangunan sipil lainnya yang belum tercakup dalam kelompok 42911 s.d. 42918, seperti lapangan parkir dan sarana lingkungan pemukiman (di luar gedung) lainnya. Kelompok ini mencakup pembagian lahan dengan pengembangannya (misalnya penambahan jalan, prasarana umum dan lain-lain). Termasuk pengadaan dan pelaksanaan konstruksi fasilitas mikroelektronika dan pabrik pengolahan, seperti yang memproduksi mikroprosesor, cip silikon dan wafer, mikrosirkuit, dan semikonduktor; pengadaan dan pelaksanaan konstruksi pabrik pengolahan tekstil dan pakaian; pengadaan dan pelaksanaan konstruksi pengolahan besi dan baja; dan/atau pengadaan dan pelaksanaan konstruksi pabrik pengolahan lainnya.\n\n[KBLI 2020: 42918-Konstruksi Bangunan Sipil Fasilitas Olah Raga] Kelompok ini mencakup kegiatan pembangunan, pemeliharaan, dan/atau pembangunan kembali bangunan fasilitas olah raga seperti bangunan stadion, olah raga lapangan (sepakbola, baseball, rugby, lintasan balap mobil dan motor), lapangan basket, hockey, lapangan tenis, lapangan golf, kolam renang termasuk kolam renang berdinding baja galvanized stainless steel standar olympic, lintasan atletik, lapangan panahan, gelanggang olahraga dan lain-lain.\n\n[KBLI 2020: 42923-Konstruksi Bangunan Sipil Fasilitas Pengolahan Produk Kimia, Petrokimia, Farmasi, dan Industri Lainnya] Kelompok ini mencakup kegiatan pembangunan, pemeliharaan, dan/atau pembangunan kembali pabrik pengolahan bahan kimia dasar; pengolahan pupuk; pabrik plastik dan pabrik pengolahan karet; pengolahan hasil agrokimia; pabrik pengolahan kimia lainnya termasuk pabrik pengolahan produk farmasi dan petrokimia.\n\n[KBLI 2020: 42924-Konstruksi Bangunan Sipil Fasilitas Militer dan Peluncuran Satelit] Kelompok ini mencakup kegiatan pembangunan, pemeliharaan, dan/atau pembangunan kembali konstruksi bangunan untuk fasilitas militer seperti benteng, lubang perlindungan, pusat pengujian militer. Termasuk tempat peluncuran satelit.\n\n[KBLI 2020: 42929-Konstruksi Khusus Bangunan Sipil Lainnya YTDL] Kelompok ini mencakup kegiatan pembangunan, pemeliharaan, dan/atau pembangunan kembali konstruksi khusus bangunan sipil lainnya yang belum tercakup dalam kelompok 42921 s.d. 42924.",
  "43110": "Kelompok ini mencakup usaha pembongkaran dan penghancuran atau perataan gedung atau bangunan lainnya serta pembersihannya. Tidak termasuk penyiapan lahan untuk pertambangan minyak dan gas.",
  "43120": "Kelompok ini mencakup usaha penyiapan lahan untuk kegiatan konstruksi yang berikutnya, seperti jalan raya, pekerjaan gedung, pekerjaan sipil pertanian, perhubungan dan penyiapan lahan lainnya, seperti peledakan bukit, tes pengeboran, pengurukan, perataan, pemindahan tanah dan reklamasi pantai, pembuatan saluran drainase. Kegiatan yang termasuk pada kelompok ini antara lain, seperti pembersihan tempat yang digunakan untuk bangunan, pembukaan lahan (penggalian, pengurukan, perataan lahan konstruksi, penggalian parit, pemindahan, penghancuran atau peledakan batu dan sebagainya), penggalian, pengeboran dan pengambilan contoh untuk keperluan konstruksi, geofisika, geologi atau keperluan sejenis, persiapan lahan untuk penambangan meliputi pemindahan timbunan dan pengembangan serta persiapan lahan dan properti mineral, tidak termasuk penyiapan lahan untuk pertambangan minyak dan gas. Termasuk pembangunan lahan drainase dan pengeringan lahan pertanian atau kehutanan.",
  "43211": "Kelompok ini mencakup kegiatan pembangunan, pemasangan, pemeliharaan, pembangunan kembali instalasi listrik pada pembangkit, transmisi, gardu induk, distribusi tenaga listrik, sistem catu daya, dan instalasi listrik pada bangunan gedung baik untuk hunian maupun non hunian, seperti pemasangan instalasi jaringan listrik tegangan rendah. Termasuk kegiatan pemasangan dan pemeliharaan instalasi listrik pada bangunan sipil, seperti jalan raya, jalan kereta api dan lapangan udara.",
  "43212": "Kelompok ini mencakup kegiatan pemasangan instalasi telekomunikasi pada bangunan gedung baik untuk tempat tinggal maupun bukan tempat tinggal, seperti pemasangan antena. Kelompok ini juga mencakup kegiatan pemasangan, pemeliharaan dan perbaikan instalasi telekomunikasi pada sentral telepon/telegraf, stasiun pemancar radar gelombang mikro, stasiun bumi kecil/stasiun satelit dan sejenisnya. Termasuk kegiatan pemasangan transmisi dan jaringan telekomunikasi.",
  "43213": "Kelompok ini mencakup kegiatan pemasangan dan pemeliharaan navigasi laut dan sungai, termasuk instalasi pada menara suar, rambu suar, pelampung suar, lampu pelabuhan dan bagian rambu suar lainnya.",
  "43214": "Kelompok ini mencakup kegiatan pemasangan instalasi udara, seperti instalasi pada bangunan telekomunikasi navigasi udara dan pemancar/penerima radar, vasi approach light, penerangan landasan pacu, Doppler Very High Frequency Omni-Directional Range (DVOR), Instrument Landing System (ILS), Non-Directional Beacon (NDB) dan sejenisnya. Pada KBLI 2020, aktivitas 43213 dan 43214 digabung menjadi: 43214-Jasa Instalasi Konstruksi Navigasi Laut, Sungai, dan Udara Kelompok ini mencakup kegiatan pemasangan dan perawatan konstruksi dan peralatan terkait dengan sarana bantu navigasi laut, sungai dan udara, telekomunikasi-pelayaran/penerbangan, hidrografi dan meteorologi, alur perlintasan, pemanduan, untuk kepentingan keselamatan pelayaran dan penerbangan.",
  "43215": "Kelompok ini mencakup pemasangan, pemeliharaan dan perbaikan instalasi sinyal dan telekomunikasi kereta api.",
  "43217": "Kelompok ini mencakup kegiatan pemasangan instalasi elektronika pada bangunan gedung baik untuk tempat tinggal maupun bukan tempat tinggal, seperti pemasangan sistem alarm, close circuit TV dan sound system.",
  "43221": "Kelompok ini mencakup kegiatan instalasi air bersih, air limbah dan saluran drainase pada bangunan gedung baik untuk tempat tinggal maupun bukan tempat tinggal. Termasuk kegiatan pemeliharaan dan perbaikan instalasi saluran air.",
  "43224": "Kelompok ini mencakup kegiatan khusus pemasangan dan pemeliharaan sarana pendingin udara (Air Conditioner/AC) pada bangunan gedung baik untuk tempat tinggal maupun bukan tempat tinggal.",
  "43291": "Kelompok ini mencakup kegiatan pemasangan dan pemeliharaan instalasi mekanikal pada bangunan gedung, seperti lift, tangga berjalan (eskalator), ban berjalan (conveyor), gondola dan pintu otomatis.",
  "43301": "Kelompok ini mencakup kegiatan pemasangan kaca dan aluminium dalam rangka penyelesaian bangunan gedung tempat tinggal maupun bukan tempat tinggal. Termasuk instalasi atau pemasangan pintu (kecuali pintu otomatis dan pintu putar), jendela, rangka pintu dan jendela dari kayu atau bahan lainnya.",
  "43302": "Kelompok ini mencakup kegiatan pengerjaan lantai, dinding, peralatan saniter dan plafon dalam rangka penyelesaian bangunan gedung tempat tinggal maupun bukan tempat tinggal. Termasuk aplikasi bangunan atau proyek konstruksi lainnya dari plester (pelapisan) interior dan eksterior, termasuk bahan-bahan lathing yang berkaitan, penyelesaian interior seperti langit-langit, pelapisan dinding dengan kayu, partisi/sekat yang dapat dibongkar pasang dan sebagainya, pengubinan, penggantungan atau pemasangan dalam bangunan atau proyek konstruksi lainnya dari keramik, dinding beton atau ubin lantai, parket (lantai dari papan yang bergambar) dan pelapisan lantai dengan kayu, pelapisan lantai linoleum dan karpet, termasuk karet atau plastik, teraso, marmer, granit atau pelapisan lantai atau dinding dan wallpaper (kertas dinding).",
  "43304": "Kelompok ini mencakup kegiatan pengerjaan lantai, dinding, peralatan saniter dan plafon dalam rangka penyelesaian bangunan gedung tempat tinggal maupun bukan tempat tinggal. Termasuk aplikasi bangunan atau proyek konstruksi lainnya dari plester (pelapisan) interior dan eksterior, termasuk bahan-bahan lathing yang berkaitan, penyelesaian interior seperti langit-langit, pelapisan dinding dengan kayu, partisi/sekat yang dapat dibongkar pasang dan sebagainya, pengubinan, penggantungan atau pemasangan dalam bangunan atau proyek konstruksi lainnya dari keramik, dinding beton atau ubin lantai, parket (lantai dari papan yang bergambar) dan pelapisan lantai dengan kayu, pelapisan lantai linoleum dan karpet, termasuk karet atau plastik, teraso, marmer, granit atau pelapisan lantai atau dinding dan wallpaper (kertas dinding)",
  "43305": "Kelompok ini mencakup kegiatan pengerjaan dekorasi eksterior pada bangunan gedung tempat tinggal maupun bukan tempat tinggal, seperti konstruksi taman. Kegiatan pengerjaan dekorasi eksterior mencakup pelapisan eksterior bangunan atau proyek konstruksi lainnya dari plester, termasuk bahan-bahan lathing yang berkaitan, pelapisan eksterior dinding dengan keramik, teraso, marmer dan granit, kaca, batu alam, dan bahan lainnya.",
  "49110": "Kelompok ini mencakup usaha pengangkutan penumpang antarkota dengan kereta api. Termasuk pengoperasian kereta tidur atau kere ta makan sebagai operasi yang terpadu dari perusahaan kereta api.",
  "49120": "Kelompok ini mencakup usaha pengangkutan barang melalui jalur utama jaringan rel kereta api jarak jauh maupun jalur khusus angkutan barang jarak pendek, seperti barang hasil pertanian pertambangan dan penggalian, serta industri dan lainnya.",
  "49211": "Kelompok ini mencakup usaha pengangkutan dengan menggunakan kendaraan bermotor bus umum tingkat, maxi, besar, sedang, dan/atau kecil berdasarkan jadwal tertentu dan dalam trayek AKAP yang ditetapkan.",
  "49212": "Kelompok ini mencakup usaha pengangkutan pada kabupaten/kota yang berbatasan langsung menggunakan kendaraan bermotor bus umum tingkat, maxi, besar, sedang, dan/atau kecil dan belum terlayani dalam trayek AKAP/AKDP.",
  "49213": "Kelompok ini mencakup usaha pengangkutan dengan menggunakan mobil bus umum tingkat, maxi, besar, dan/atau sedang dengan jadwal dan dalam trayek AKDP yang ditetapkan.",
  "49214": "Kelompok ini mencakup usaha pengangkutan dari satu tempat ke tempat lain dalam satu daerah kota atau wilayah ibu kota kabupaten atau dalam daerah khusus ibu kota dengan menggunakan mobil bus umum (bus besar/sedang) yang terikat dalam trayek.",
  "49215": "Kelompok ini mencakup usaha pengangkutan dari satu kota ke kota lain yang melewati batas negara dengan menggunakan mobil bus umum (besar/sedang) yang terikat dalam trayek.",
  "49216": "Kelompok ini mencakup usaha pengangkutan penumpang yang mempunyai asal dan/atau tujuan tetap, meliputi angkutan antar jemput, angkutan karyawan, angkutan permukiman dan angkutan pemadu moda menggunakan mobil bus umum (besar/sedang). Termasuk pengoperasian shuttle bus.",
  "49219": "Kelompok ini mencakup usaha pengangkutan penumpang yang menggunakan bus dalam trayek lainnya yang tidak diklasifikasikan di tempat lain, seperti pengoperasian angkutan bus dengan jurusan kota ke bandara atau kota ke stasiun.",
  "49221": "Kelompok ini mencakup usaha pengangkutan penumpang dengan menggunakan kendaraan bus umum untuk keperluan pariwisata atau keperluan lain di luar pelayanan angkutan dalam trayek, seperti untuk keperluan perjalanan wisata perorangan atau kelompok menggunakan mobil bus umum kecil, sedang, besar, maxi, tempel, dan tingkat.",
  "49229": "Kelompok ini mencakup angkutan darat bus tidak dalam trayek, selain angkutan bus pariwisata, seperti angkutan bus carter, ekskursi, dan angkutan bus berkala lainnya.",
  "49411": "Kelompok ini mencakup usaha pengangkutan orang pada kabupaten/kota yang berbatasan langsung menggunakan kendaraan bermotor bukan bus dan belum terlayani dalam trayek AKAP/AKDP.",
  "49412": "Kelompok ini mencakup usaha pengangkutan orang dengan menggunakan kendaraan bermotor bukan bus dengan jadwal dan dalam trayek AKDP yang ditetapkan.",
  "49413": "Kelompok ini mencakup usaha pengangkutan orang dalam kawasan perkotaan menggunakan kendaraan bermotor bukan bus dalam trayek tetap (merujuk pada penamaan Mapping TKBI v.3 / KBLI 2017–2020).",
  "49414": "Kelompok ini mencakup usaha pengangkutan orang dari satu tempat ke tempat lain dalam kawasan perkotaan dengan menggunakan kendaraan bermotor bukan bus yang terikat dalam trayek.",
  "49415": "Kelompok ini mencakup usaha pengangkutan penumpang yang mempunyai asal dan/atau tujuan tetap, meliputi angkutan permukiman dan angkutan pemadu moda menggunakan kendaraan bermotor bukan bus.",
  "49419": "Kelompok ini mencakup pengangkutan darat untuk penumpang lainnya melalui sistem angkutan perkotaan atau perdesaan. Angkutan tersebut dalam trayek melalui rute normal dan menaikkan dan menurunkan penumpang pada tempat dan waktu yang tepat.",
  "49421": "Kelompok ini mencakup usaha pengangkutan penumpang dengan menggunakan mobil penumpang yang diberi tanda khusus dan dilengkapi dengan argometer yang melayani angkutan dari pintu ke pintu, dengan wilayah operasi terbatas.",
  "49422": "Kelompok ini mencakup usaha pengangkutan penumpang dengan menggunakan mobil penumpang umum yang melayani angkutan dari pintu ke pintu, dalam wilayah operasi yang tidak dibatasi oleh wilayah administratif dan tarif berdasarkan kesepakatan antara pengguna dengan penyedia angkutan. Termasuk layanan carter, ekskursi, dan angkutan carter musiman lainnya serta penyewaan mobil atau angkutan pribadi lainnya dengan sopir. Kelompok ini juga mencakup angkutan sewa bajaj, kancil, bentor dan lain-lain. Kelompok ini tidak mencakup angkutan taksi (49421) dan angkutan ojek motor (49424).\n\n[KBLI 2020: 49426-Angkutan Sewa Khusus] Kelompok ini mencakup usaha pelayanan angkutan dari pintu ke pintu dengan pengemudi, menggunakan kendaraan bermotor umum (sedan/bukan sedan), memiliki wilayah operasi dalam wilayah perkotaan, dari dan ke bandar udara, pelabuhan, atau simpul transportasi lainnya serta pemesanan menggunakan aplikasi berbasis teknologi informasi, dengan besaran tarif tercantum dalam aplikasi. Kelompok ini tidak mencakup angkutan taksi (49421) dan angkutan ojek motor (49424).",
  "49423": "Kelompok ini mencakup usaha pengangkutan penumpang dengan kendaraan tidak bermotor, seperti angkutan delman/bendi/andong/dokar, becak dan sepeda. Kelompok ini tidak mencakup angkutan tidak bermotor untuk penumpang di kawasan wisata (49425).",
  "49424": "Kelompok ini mencakup usaha pengangkutan penumpang dengan kendaraan bermotor roda dua seperti ojek sepeda motor dan ojek online.",
  "49425": "Kelompok ini mencakup pengoperasian angkutan darat berupa kendaraan bermotor maupun tidak bermotor di destinasi/kawasan pariwisata.",
  "49429": "Kelompok ini mencakup pengoperasian angkutan darat lainnya untuk penumpang, seperti usaha angkutan antar jemput, angkutan karyawan, angkutan pemukiman dan angkutan pemadu moda menggunakan kendaraan bermotor bukan bus.",
  "49431": "Kelompok ini mencakup operasional angkutan barang dengan kendaraan bermotor dan dapat mengangkut lebih dari satu jenis barang, seperti angkutan dengan truk, pick up, bak terbuka dan bak tertutup (box).",
  "49432": "Kelompok ini mencakup operasional angkutan barang dengan kendaraan bermotor untuk barang yang secara khusus mengangkut satu jenis barang, seperti angkutan bahan bakar minyak, minyak bumi, hasil olahan, LPG, LNG dan CNG, angkutan barang berbahaya, limbah bahan berbahaya dan beracun, angkutan barang alat-alat berat, angkutan peti kemas, angkutan tumbuhan hidup, angkutan hewan hidup dan pengangkutan kendaraan bermotor.",
  "49433": "Kelompok ini mencakup usaha pengangkutan barang dengan kendaraan tidak bermotor, seperti gerobak, pedati dan hewan/ternak beban.",
  "49441": "Kelompok ini mencakup usaha pengangkutan penumpang dengan berbagai moda angkutan jalan rel perkotaan, seperti trem, monorel, kereta listrik, kereta bawah tanah, kereta layang dan lain-lain. Mencakup juga pengoperasian kereta gantung, kereta api bukit, kereta kabel (gondola) dan lainnya apabila merupakan bagian dari sistem trayek perkotaan. Termasuk angkutan rel dengan jurusan kota ke bandara atau kota ke stasiun.",
  "49442": "Kelompok ini mencakup pengoperasian kereta yang menggunakan jalur khusus untuk wisata seperti angkutan jalan rel di kawasan wisata, seperti kereta wisata mak itam di Sumatera Barat, kereta wisata danau Singkarak Sumatera Barat, kereta wisata lori Kaliraga Jawa Timur, kereta wisata Ambawara Jawa Tengah.",
  "49450": "Kelompok ini mencakup pengoperasian kereta gantung, kereta api bukit, kereta kabel (gondola) dan lainnya apabila merupakan bukan bagian dari sistem trayek perkotaan.",
  "50111": "Kelompok ini mencakup usaha pengangkutan penumpang melalui laut dengan menggunakan kapal laut antarpelabuhan dalam negeri dengan pelayanan angkutan laut yang dilakukan secara tetap dan teratur dengan berjadwal dan menyebutkan pelabuhan singgah. Termasuk kegiatan kapal penumpang yang dioperasikan PT. PELNI dan perusahaan swasta lainnya, serta usaha persewaan angkutan laut berikut operatornya.",
  "50112": "Kelompok ini mencakup usaha pengangkutan penumpang melalui laut dengan menggunakan kapal laut antarpelabuhan dalam negeri dengan melayari trayek tidak tetap dan tidak teratur atau tramper, termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50113": "Kelompok ini mencakup usaha pengangkutan untuk wisata atau untuk rekreasi di laut, termasuk dan/atau wisata bahari yang kegiatan utamanya untuk rekreasi pemancingan ikan di laut dengan menggunakan sarana kapal penangkapan ikan. Termasuk usaha persewaan/penyewaan angkutan laut berikut operatornya.",
  "50114": "Kelompok ini mencakup usaha angkutan laut untuk penumpang yang menghubungkan daerah-daerah terpencil serta daerah yang potensial namun belum berkembang serta belum menguntungkan untuk dilayari secara komersial ke daerah-daerah yang telah berkembang. Kegiatan angkutan laut perintis ditetapkan oleh Direktur Jenderal dengan trayek tetap dan teratur (liner) serta penempatan kapalnya untuk mendorong pengembangan daerah terpencil yang bersumber dari dana APBN dan dikelola melalui DIP pada setiap tahun anggaran. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50121": "Kelompok ini mencakup usaha pengangkutan penumpang melalui laut dengan menggunakan kapal laut antarpelabuhan di Indonesia dengan pelabuhan di luar negeri dengan melayari trayek tetap dan teratur atau liner. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50122": "Kelompok ini mencakup usaha pengangkutan penumpang melalui laut dengan menggunakan kapal laut antarpelabuhan di Indonesia dengan pelabuhan di luar negeri dengan melayari trayek tidak tetap dan tidak teratur atau tramper. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50123": "Kelompok ini mencakup usaha pengangkutan penumpang melalui laut dengan menggunakan kapal laut antarpelabuhan di Indonesia dengan pelabuhan di luar negeri dengan melayari trayek tidak tetap dan tidak teratur atau tramper. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50131": "Kelompok ini mencakup usaha pengangkutan barang umum melalui laut dengan menggunakan kapal laut antarpelabuhan dalam negeri dengan melayari trayek tetap dan teratur atau liner. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50132": "Kelompok ini mencakup usaha pengangkutan barang umum melalui laut dengan menggunakan kapal laut antarpelabuhan dalam negeri dengan melayari trayek tidak tetap dan tidak teratur atau tramper. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50133": "Kelompok ini mencakup usaha pengangkutan barang dengan menggunakan kapal laut yang dirancang secara khusus untuk mengangkut suatu jenis barang tertentu. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50134": "Kelompok ini mencakup usaha pengangkutan barang dengan menggunakan kapal laut yang dirancang secara khusus untuk mengangkut suatu jenis barang tertentu. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50135": "Kelompok ini mencakup usaha angkutan laut yang ditujukan untuk mengangkut barang dan/atau hewan dengan menggunakan kapal layar, kapal motor tradisional dan kapal motor dengan ukuran tertentu. Perusahaan pelayaran rakyat merupakan perusahaan angkutan laut berbadan hukum Indonesia yang diterbitkan dan dilegalisir oleh Pejabat Kepala Kantor wilayah Departemen Perhubungan setempat. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50141": "Kelompok ini mencakup usaha pengangkutan barang melalui laut dengan menggunakan kapal laut antarpelabuhan di Indonesia dengan pelabuhan di luar negeri dengan melayari trayek tetap dan teratur atau liner. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50142": "Kelompok ini mencakup usaha pengangkutan barang melalui laut dengan menggunakan kapal laut antarpelabuhan di Indonesia dengan pelabuhan di luar negeri dengan melayari trayek tidak tetap dan tidak teratur atau tramper. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50143": "Kelompok ini mencakup usaha angkutan laut internasional khusus untuk barang. Angkutan laut khusus dengan menggunakan kapal berbendera Indonesia dengan kondisi dan persyaratan kapalnya disesuaikan dengan jenis kegiatan usaha pokoknya serta untuk melayani trayek tidak tetap dan tidak teratur atau tramper antarpelabuhan di Indonesia dengan pelabuhan di luar negeri. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50144": "Kelompok ini mencakup usaha angkutan laut yang ditujukan untuk mengangkut barang dan/atau hewan dengan menggunakan kapal layar, kapal motor tradisional dan kapal motor dengan ukuran tertentu antarpelabuhan di Indonesia dengan pelabuhan di luar negeri. Perusahaan pelayaran rakyat merupakan perusahaan angkutan laut berbadan hukum Indonesia. Termasuk usaha persewaan angkutan laut berikut operatornya.",
  "50211": "Kelompok ini mencakup usaha angkutan penumpang pada sungai dan danau yang dilakukan dalam jaringan trayek secara tetap dan teratur, dengan jadwal tetap dan berjadwal. Menurut jenisnya terdiri dari pelayanan angkutan dalam kabupaten/kota, pelayanan angkutan antarkabupaten/kota dalam provinsi dan pelayanan lintas batas antarnegara dan antarprovinsi.",
  "50212": "Kelompok ini mencakup usaha angkutan penumpang pada sungai dan danau dengan trayek yang tidak tetap dan tidak berjadwal serta tidak untuk keperluan pariwisata.",
  "50213": "Kelompok ini mencakup usaha angkutan penumpang di sungai dan danau untuk keperluan pariwisata atau keperluan lain diluar pelayanan angkutan dalam trayek, seperti untuk keperluan keluarga dan sosial lainnya. Misalnya kapal di Sungai Musi dan Barito, kapal tradisional Bali-Flores.",
  "50214": "Kelompok ini mencakup usaha angkutan penumpang dari satu provinsi ke provinsi lain dengan menggunakan kapal penyeberangan yang terikat dalam trayek.",
  "50215": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, danau, selat dan teluk antarprovinsi untuk penumpang yang menghubungkan daerah-daerah terpencil serta daerah yang potensial namun belum berkembang serta belum menguntungkan untuk dilayari secara komersial ke daerah-daerah yang telah berkembang. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50216": "Kelompok ini mencakup usaha pengangkutan penyeberangan untuk penumpang di laut, danau, selat dan teluk, antarpelabuhan penyeberangan antarkabupaten/kota sebagai jembatan bergerak yang menghubungkan dua tempat tertentu, yang merupakan kelanjutan dari jaringan jalan raya dan atau kereta api. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50217": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, danau, selat dan teluk antarkabupaten/kota untuk penumpang yang menghubungkan daerah-daerah terpencil serta daerah yang potensial namun belum berkembang serta belum menguntungkan untuk dilayari secara komersial ke daerah-daerah yang telah berkembang. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50218": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, danau, selat dan teluk, antarpelabuhan penyeberangan dalam kabupaten/kota sebagai jembatan bergerak yang menghubungkan dua tempat tertentu, yang merupakan kelanjutan dari jaringan jalan raya dan atau kereta api. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50219": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, selat, dan teluk, antarpelabuhan penyeberangan di Indonesia dengan pelabuhan di Luar Negeri sebagai jembatan bergerak yang menghubungkan dua tempat tertentu, yang merupakan kelanjutan dari jaringan jalan raya dan atau kereta api. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50221": "Kelompok ini mencakup usaha angkutan barang di sungai dan danau, dan barang yang diangkut bisa lebih dari satu jenis, kecuali barang berbahaya, barang khusus atau alat berat.",
  "50222": "Kelompok ini mencakup usaha angkutan barang di sungai dan danau dengan kapal atau perahu barang yang dimodifikasi secara khusus dan hanya mengangkut satu jenis barang, termasuk kapal yang memenuhi persyaratan teknis/kelaikan, sesuai dengan barang khusus yang diangkut dan diklasifikasikan sebagai berikut, yaitu angkutan kayu gelondongan/logs, angkutan batangan pipa/besi/rel, angkutan barang curah, angkutan barang cair, angkutan barang yang memerlukan fasilitas pendingin, angkutan tumbuh-tumbuhan dan hewan hidup, angkutan peti kemas, angkutan alat-alat berat dan angkutan barang khusus lainnya.",
  "50223": "Kelompok ini mencakup usaha angkutan barang di sungai dan danau yang melakukan kegiatan pengangkutan bahan berbahaya dari tempat kegiatan pemuatan sampai ke tempat pembongkaran akhir, termasuk limbah bahan berbahaya dan beracun, bahan bakar minyak, minyak bumi, hasil olahan, LPG, LNG dan CNG.",
  "50224": "Kelompok ini mencakup usaha angkutan barang dari satu provinsi ke provinsi lain dengan menggunakan kapal penyeberangan yang terikat dalam trayek.",
  "50225": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, danau, selat dan teluk antarprovinsi untuk barang yang menghubungkan daerah-daerah terpencil serta daerah yang potensial namun belum berkembang serta belum menguntungkan untuk dilayari secara komersial ke daerah-daerah yang telah berkembang. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50226": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, danau, selat dan teluk, antarpelabuhan penyeberangan antarkabupaten/kota sebagai jembatan bergerak yang menghubungkan dua tempat tertentu, yang merupakan kelanjutan dari jaringan jalan raya dan atau kereta api. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50227": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, danau, selat dan teluk, antarpelabuhan penyeberangan antarkabupaten/kota untuk barang sebagai jembatan bergerak yang menghubungkan dua tempat tertentu dan merupakan kelanjutan dari jaringan jalan raya dan/atau kereta api, yang melayani daerah-daerah terpencil serta daerah potensial namun belum berkembang serta belum menguntungkan untuk dilayari secara komersial ke daerah-daerah yang telah berkembang. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50228": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, danau, selat dan teluk, antarpelabuhan penyeberangan dalam kabupaten/kota sebagai jembatan bergerak yang menghubungkan dua tempat tertentu, yang merupakan kelanjutan dari jaringan jalan raya dan atau kereta api. Termasuk usaha persewaan angkutan penyeberangan berikut operatornya.",
  "50229": "Kelompok ini mencakup usaha pengangkutan penyeberangan di laut, selat, dan teluk, antara pelabuhan penyeberangan di Indonesia dengan pelabuhan di luar negeri sebagai jembatan bergerak yang menghubungkan dua tempat tertentu, yang merupakan kelanjutan dari jaringan jalan raya dan atau kereta api. Termasuk angkutan perairan pelabuhan untuk penumpang selain angkutan laut, serta usaha persewaan angkutan penyeberangan berikut operatornya.",
  "51101": "Kelompok ini mencakup usaha pengangkutan penumpang dengan pesawat udara berdasarkan pada rute dan jadwal tertentu dengan tujuan kota-kota atau provinsi di dalam negeri. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51102": "Kelompok ini mencakup usaha pengangkutan penumpang dengan pesawat udara berdasarkan pada rute dan jadwal tertentu pada penerbangan dalam negeri yang digunakan untuk menghubungkan daerah terpencil atau pedalaman (daerah yang moda tranportasi lain tidak ada dan atau kapasitas kurang memenuhi permintaan) dan atau untuk mendorong pertumbuhan dan pengembangan wilayah, dan atau untuk mewujudkan stabilitas pertahanan keamanan Negara. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51103": "Kelompok ini mencakup usaha pengangkutan penumpang dengan pesawat udara berdasarkan pada rute dan jadwal tertentu dengan tujuan kota-kota di luar negeri. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51104": "Kelompok ini mencakup usaha pengangkutan penumpang dengan pesawat udara berdasarkan pada rute dan jadwal tertentu dengan tujuan kota-kota di luar negeri. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51105": "Kelompok ini mencakup usaha pengangkutan penumpang dengan pesawat udara berdasarkan pada penerbangan tidak berjadwal yang dilakukan secara komersial pada penerbangan dalam negeri yang menghubungkan daerah-daerah pedalaman yang belum terdapat moda transportasi. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51106": "Kelompok ini mencakup usaha angkutan udara untuk keperluan olahraga. Termasuk usaha persewaan angkutan udara dengan operatornya",
  "51107": "Kelompok ini mencakup usaha pengangkutan untuk wisata dengan pesawat udara berdasarkan penerbangan tidak berjadwal yang dilakukan secara komersial pada penerbangan dalam negeri. Termasuk kegiatan penerbangan wisata yang menghubungkan daerah-daerah pedalaman yang belum ada moda transportasi. Misalnya Pelita Air Service. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51109": "Kelompok ini mencakup usaha pengangkutan udara untuk penumpang yang tidak diklasifikasikan di tempat lain. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51201": "Kelompok ini mencakup usaha pengangkutan barang, kargo dan pos dengan pesawat udara berdasarkan pada rute dan jadwal tertentu dengan tujuan kota-kota atau provinsi di dalam negeri.",
  "51202": "Kelompok ini mencakup usaha pengangkutan barang, kargo dan pos dengan pesawat udara berdasarkan pada rute dan jadwal tertentu pada penerbangan dalam negeri yang digunakan untuk menghubungkan daerah terpencil atau pedalaman (daerah yang moda tranportasi lain tidak ada dan atau kapasitas kurang memenuhi permintaan) dan atau untuk mendorong pertumbuhan dan pengembangan wilayah, dan atau untuk mewujudkan stabilitas pertahanan keamanan Negara. Termasuk usaha persewaan angkutan udara dengan operatornya.",
  "51203": "Kelompok ini mencakup usaha pengangkutan barang, kargo dan pos dengan pesawat udara berdasarkan pada rute dan jadwal tertentu dengan tujuan kota-kota di luar negeri.",
  "51204": "Kelompok ini mencakup usaha pengangkutan barang, kargo dan pos dengan pesawat udara berdasarkan penerbangan tidak berjadwal yang dilakukan secara komersial pada penerbangan dalam negeri.",
  "51205": "Kelompok ini mencakup usaha pengangkutan barang, kargo dan pos dengan pesawat udara berdasarkan pada penerbangan tidak berjadwal yang dilakukan secara komersial pada penerbangan dalam negeri yang menghubungkan daerah-daerah pedalaman yang belum terdapat moda transportasi.",
  "52211": "Kelompok ini mencakup kegiatan usaha terminal darat, seperti pelayanan parkir, penjadwalan keberangkatan kendaraan (angkutan umum) dan pelayanan naik turun penumpang.",
  "52212": "Kelompok ini mencakup kegiatan usaha stasiun kereta api, seperti pelayanan parkir, penjadwalan keberangkatan kereta api dan pelayanan naik turun penumpang.",
  "52213": "Kelompok ini mencakup kegiatan usaha pelayanan lalu lintas kendaraan melalui jalan atau jembatan tol.",
  "52214": "Kelompok ini mencakup kegiatan usaha penyelenggaraan parkir yang dilakukan di badan jalan.",
  "52215": "Kelompok ini mencakup kegiatan usaha penyelenggaraan parkir diluar badan jalan, seperti gedung parkir, lapangan parkir yang terdapat di gedung perkantoran, pusat perbelanjaan, rumah sakit dan jasa perpakiran di luar badan jalan lainnya.",
  "52219": "Kelompok ini mencakup kegiatan usaha penggantian (switching) dan pelangsiran (shunting), bantuan derek, pencairan gas untuk tujuan transportasi dan jasa penunjang angkutan darat lainnya.",
  "52221": "Kelompok ini mencakup kegiatan usaha pelayanan kepelabuhan laut, yang berhubungan dengan angkutan perairan untuk penumpang, hewan atau barang, seperti pengoperasian fasilitas terminal misalnya pelabuhan dan dermaga, operasi penguncian jalur air dan lain-lain, navigasi, pelayaran dan kegiatan berlabuh, jasa penambatan dan jasa pemanduan.",
  "52222": "Kelompok ini mencakup kegiatan usaha penyelenggaraan pelabuhan sungai dan danau. Termasuk kegiatan yang berhubungan dengan angkutan perairan untuk penumpang, hewan atau barang, seperti pengoperasian fasilitas terminal misalnya pelabuhan dan dermaga, operasi penguncian jalur air dan lain-lain, navigasi, pelayaran dan kegiatan berlabuh, jasa penambatan dan jasa pemanduan.",
  "52223": "Kelompok ini mencakup kegiatan usaha penyelenggaraan pelabuhan penyeberangan. Termasuk kegiatan yang berhubungan dengan angkutan perairan untuk penumpang, hewan atau barang, seperti pengoperasian fasilitas terminal misalnya pelabuhan dan dermaga, operasi penguncian jalur air dan lain-lain, navigasi, pelayaran dan kegiatan berlabuh, jasa penambatan dan jasa pemanduan.",
  "52225": "Kelompok ini mencakup kegiatan jasa pengelolaan kapal di bidang teknis kapal meliputi perawatan, persiapan docking, penyediaan suku cadang, perbekalan, pengawakan, pengurusan asuransi dan pengurusan sertifikasi kelautan kapal.",
  "52229": "Kelompok ini mencakup kegiatan navigasi, pelayaran dan kegiatan berlabuh, kapal lighterage, kegiatan salvage/pekerjaan bawah air (PBA), kegiatan mercusuar dan jasa penunjang angkutan perairan lainnya.",
  "52230": "[KBLI 2020: 52231-Aktivitas Kebandarudaraan] Kelompok ini mencakup kegiatan atau usaha jasa pelayanan pesawat udara dan penumpang yang terdiri atas penyediaan dan/atau pengembangan fasilitas untuk kegiatan pelayanan pendaratan, lepas landas, manuver, parkir dan penyimpanan pesawat udara (PJP4U) termasuk semua fasilitas yang terdapat di landas pacu (runway), taxiway, apron serta penanganan kecelakaan pesawat udara dan pemadam kebakaran, fasilitas terminal untuk pelayanan angkutan penumpang (PJP2U) termasuk pelayanan pemakaian garbarata (aviobridge) dan pelayanan pemakaian tempat pelaporan keberangkatan (check-in counter), dan kegiatan atau usaha jasa terkait untuk menunjang kegiatan pelayanan operasi pesawat udara di bandar udara termasuk penyediaan hanggar pesawat udara, perbengkelan pesawat udara, pelayanan teknis penanganan pesawat udara di darat (ground handling), pelayanan penumpang dan bagasi, pemeriksaan barang muatan dalam kargo dan/atau peti kemas dengan menggunakan sumber radiasi pengion (zat radioaktif dan pembangkit radiasi pengion), dan depo pengisian bahan bakar pesawat udara (DPPU).\n\n[KBLI 2020: 52232-Jasa Pelayanan Navigasi Penerbangan] Kelompok ini mencakup kegiatan atau usaha Pelayanan Lalu Lintas Penerbangan (air traffic services/ATS) seperti pelayanan pemanduan lalu lintas penerbangan, informasi penerbangan dan kesiagaan, Pelayanan Telekomunikasi Penerbangan (aeronautical telecommunication/COM) seperti pelayanan aeronautika tetap, aeronautika bergerak dan radio navigasi aeronautika, Pelayanan informasi aeronautika (aeronautical information service/AIS) seperti pelayanan informasi aeronautika dan peta penerbangan, penerbitan dan penyebarluasan NOTAM (notice to airmen), pelayanan informasi aeronautika bandar udara, Pelayanan informasi meteorologi penerbangan (aeronautical meteorological service/MET), Pelayanan informasi pencarian dan pertolongan (search and rescue/SAR). Termasuk juga jasa penyediaan bangunan operasi dan bangunan penunjang kegiatan lalu lintas udara, misalnya menara pengawas, bangunan khusus penyimpanan peralatan, briefing office untuk koordinasi terkait kegiatan lalu lintas penerbangan. Kegiatan yang berhubungan dengan pelayanan lalu lintas penerbangan, telekomunikasi penerbangan, konstruksi telekomunikasi navigasi penerbangan, instalasi peralatan navigasi penerbangan, dan pemberian informasi-informasi terkait penerbangan, misalnya pengoperasian fasilitas atau peralatan-peralatan navigasi penerbangan, telekomunikasi penerbangan, informasi aeronautika, informasi meteorologi penerbangan, dan informasi pencarian dan pertolongan, berikut fasilitas atau peralatan pendukungnya yaitu mekanikal, elektrikal, elektronika dan teknologi informasi.",
  "52240": "Kelompok ini mencakup usaha penanganan bongkar muat barang kargo dari angkutan darat, angkutan jalan, angkutan air dan angkutan atas dasar balas jasa (fee) atau kontrak. Kegiatannya mencakup kegiatan memuat dan membongkar barang kargo terlepas dari jenis angkutan yang digunakan, Kegiatan terminal kargo berikut fasilitas pendukungnya, kegiatan bongkar muat kapal dan kegiatan bongkar muat kendaraan dengan kereta gerbong barang.",
  "52291": "Kelompok ini mencakup usaha pengiriman dan atau pengepakan barang dalam volume besar, melalui angkutan kereta api, angkutan darat, angkutan laut maupun angkutan udara.",
  "52292": "Kelompok ini mencakup usaha pengiriman dan atau pengepakan barang dalam volume besar, baik yang diangkut melalui kereta api maupun alat angkutan darat.",
  "52293": "Kelompok ini mencakup usaha pengiriman dan atau pengepakan barang dalam volume besar, yang diangkut melalui angkutan laut.",
  "52294": "Kelompok ini mencakup usaha pengiriman dan atau pengepakan barang dalam volume besar, yang diangkut melalui alat angkutan udara.",
  "52295": "Kelompok ini mencakup angkutan barang dengan menggunakan paling sedikit 2 (dua) moda angkutan yang berbeda atas dasar 1 (satu) kontrak sebagai dokumen angkutan multimoda dari satu tempat diterimanya barang oleh badan usaha angkutan multimoda ke suatu tempat yang ditentukan untuk penyerahan barang kepada penerima barang angkutan multimoda. Badan usaha angkutan multimoda tidak semata-mata memberikan layanan angkutan barang dari tempat asal sampai ke tujuan, tetapi juga memberikan jasa tambahan berupa jasa pengurusan transportasi (freight forwarding), jasa pergudangan, jasa konsolidasi muatan, penyediaan ruang muatan, serta pengurusan kepabeanan untuk angkutan multimoda ke luar negeri dan ke dalam negeri.",
  "52299": "Kelompok ini mencakup usaha pengiriman dan/atau pengepakan barang dalam volume besar lainnya, selain yang tercakup dalam kelompok 52291 s.d. 52298, seperti jasa pengiriman dan/atau pengepakan benda berharga asal muatan kapal yang tenggelam dan benda budaya lainnya. Jasa pengepakan atas dasar balas jasa (fee) atau kontrak yang tidak ada hubungannya dengan kegiatan pengangkutan dimasukkan dalam Jasa Pengepakan (82920).",
  "58110": "Kelompok ini mencakup kegiatan penerbitan buku dalam bentuk cetak, elektronik (CD, CD-ROM, DVD dan lain-lain), audio, atau pada internet. Kegiatan usahanya meliputi penerbitan buku, brosur, leaflet dan publikasi sejenis, termasuk penerbitan kamus dan ensiklopedia, penerbitan atlas, peta dan grafik, penerbitan buku dalam bentuk audio dan penerbitan ensiklopedia dan lain-lain dalam CD-ROM dan publikasi lainnya. Termasuk penerbitan elektroniknya.",
  "58120": "Kelompok ini mencakup penerbitan daftar informasi (database). Penerbitan ini dapat dipublikasikan baik dalam bentuk elektronik atau cetak. Kegiatan usahanya meliputi penerbitan daftar alamat (mailing list), penerbitan buku telepon dan penerbitan direktori dan kompilasi lainnya, seperti perkara hukum, kompendium farmasi, dan lain-lain.",
  "58130": "Kelompok ini mencakup usaha penerbitan surat kabar dan surat kabar iklan, jurnal, buletin, majalah umum dan teknis, komik, termasuk penerbitan jadwal siaran radio dan televisi dan sebagainya. Informasi ini dapat dipublikasikan dalam bentuk elektronik maupun cetak, termasuk di internet.",
  "58190": "Kelompok ini mencakup usaha penerbitan foto-foto, seni grafis dan kartu pos, formulir, poster, reproduksi karya seni (lukisan) dan material periklanan dan materi cetakan lainnya. Termasuk penerbitan statistik dan informasi lainnya secara online dan rekaman mikro film.",
  "58200": "Kelompok ini mencakup kegiatan usaha penerbitan perangkat lunak yang siap pakai (bukan atas dasar pesanan), seperti sistem operasi, aplikasi bisnis dan lainnya dan video game untuk semua platform sistem operasi.",
  "59111": "Kelompok ini mencakup usaha pembuatan dan produksi gambar bergerak, film, video, program televisi atau iklan bergerak televisi yang dikelola oleh pemerintah atas dasar balas jasa juga usaha pembuatan film untuk televisi dan jasa pengiriman film dan agen pembukuan film. Duplikasi film dan reproduksi audio/video dari master copies dimasukkan dalam kelompok 18202.",
  "59112": "Kelompok ini mencakup usaha pembuatan dan produksi gambar bergerak, film, video, program televisi, atau iklan bergerak televisi yang dikelola oleh swasta atas dasar balas jasa juga usaha pembuatan film untuk televisi dan jasa pengiriman film dan agen pembukuan film. Duplikasi film dan reproduksi audio/video dari master copies dimasukkan dalam kelompok 18202.",
  "59121": "Kelompok ini mencakup kegiatan usaha pasca produksi, seperti editing, cutting, dubbing, titling dan credit film, closed captioning, pembuatan grafis komputer, animasi dan special effects dan transfer film atau tape termasuk kegiatan studio perfilman dan studio khusus film animasi yang melakukan pengembangan dan pemrosesan film dan reproduksi film untuk distribusi ke bioskop serta kegiatan dokumentasi potongan film atau gambar bergerak yang dikelola oleh pemerintah atas dasar balas jasa.",
  "59122": "Kelompok ini mencakup kegiatan usaha pasca produksi, seperti editing, cutting, dubbing, titling dan credit film, closed captioning, pembuatan grafis komputer, animasi dan special effects dan transfer film atau tape termasuk kegiatan studio perfilman dan studio khusus film animasi yang melakukan pengembangan dan pemrosesan film dan reproduksi film untuk distribusi ke bioskop serta kegiatan dokumentasi potongan film atau gambar bergerak yang dikelola oleh swasta atas dasar balas jasa.",
  "59131": "Kelompok ini mencakup usaha pendistribusian film, video tape, DVD dan produksi sejenis untuk bioskop gambar bergerak atau film layar lebar, jaringan dan stasiun televisi dan penyelenggara pameran yang dikelola oleh pemerintah atas dasar balas jasa. Termasuk kegiatan perolehan hak distribusi gambar bergerak, film, video tape, dan DVD.",
  "59132": "Kelompok ini mencakup usaha pendistribusian film, video tape, DVD dan produksi sejenis untuk bioskop gambar bergerak atau film layar lebar, jaringan dan stasiun televisi dan penyelenggara pameran yang dikelola oleh swasta atas dasar balas jasa. Termasuk kegiatan perolehan hak distribusi gambar bergerak, film, video tape, dan DVD.",
  "59140": "Kelompok ini mencakup usaha penyelenggara pemutaran film atau video tape di bioskop, di ruang terbuka atau di tempat pemutaran film lainnya dan kegiatan kelab cinema yang dikelola baik oleh pemerintah maupun swasta.",
  "59201": "Kelompok ini mencakup usaha pembuatan master rekaman suara asli di piringan hitam, pita tape, compact disc (CD) dan sejenisnya dan kegiatan jasa perekaman suara di studio atau tempat lain, termasuk hasil pemrograman radio yang direkam (tidak langsung), audio untuk film, televisi dan lain-lain. Penerbitan rekaman film dan video termasuk kelompok 59131 dan 59132. Penerbitan perangkat lunak komputer termasuk kelompok 58200.",
  "59202": "Kelompok ini mencakup usaha penerbitan musik, seperti perolehan dan pencatatan hak cipta untuk gubahan musik, promosi, pengesahan dan penggunaan gubahan dalam perekaman, radio, televisi, film, pertunjukkan langsung, media cetak dan lainnya dan pendistribusian rekaman suara ke pedagang besar, eceran atau langsung ke masyarakat. Termasuk penerbitan buku musik dan buku lembaran musik.",
  "60101": "Kelompok ini mencakup kegiatan pemerintah dalam usaha penyelenggaraan siaran radio, seperti penyiaran sinyal suara melalui studio penyiaran radio dan fasilitas untuk transmisi pemrograman sinyal suara kepada masyarakat atau pendengar; kegiatan jaringan radio, yaitu mengumpulkan dan mengirimkan program sinyal suara untuk para pendengar lewat udara, kabel atau satelit; kegiatan penyiaran radio lewat internet (stasiun radio internet); dan penyiaran data yang terintegrasi dengan penyiaran radio. Termasuk juga station relay (pemancar kembali) siaran radio. Kegiatan pemancaran radio dan televisi secara langsung atau pemancaran ulang yang didasarkan atas dasar balas jasa (fee) dan kontrak dimasukkan dalam kelompok 61991.",
  "60102": "Kelompok ini mencakup kegiatan dalam usaha penyelenggaraan siaran radio yang dikelola oleh swasta, seperti penyiaran sinyal suara melalui studio penyiaran radio dan fasilitas untuk transmisi pemrograman sinyal suara kepada masyarakat atau pendengar; kegiatan jaringan radio, yaitu mengumpulkan dan mengirimkan program sinyal suara untuk para pendengar lewat udara, kabel atau satelit; kegiatan penyiaran radio lewat internet (stasiun radio internet); dan penyiaran data yang terintegrasi dengan penyiaran radio. Termasuk juga station relay (pemancar kembali) siaran radio. Kegiatan pemancaran radio dan televisi secara langsung atau pemancaran ulang yang didasarkan atas dasar balas jasa (fee) dan kontrak dimasukkan dalam kelompok 61991.",
  "60201": "Kelompok ini mencakup kegiatan pemerintah dalam usaha penyelenggaraan siaran televisi, termasuk juga station relay (pemancar kembali) siaran televisi, seperti pembuatan program saluran televisi lengkap dari komponen program yang dibeli (seperti film, dokumenter dan lain-lain), komponen program yang dihasilkan sendiri (seperti berita lokal, laporan langsung) atau kombinasi keduanya; pemrograman dari saluran video atas dasar permintaan; dan penyiaran data yang diintegrasikan dengan siaran televisi. Program televisi lengkap dapat disiarkan sendiri atau melalui distribusi pihak ketiga, seperti perusahaan kabel atau provider televisi satelit. Pemograman dapat bersifat umum atau khusus (misalnya format terbatas seperti program berita, olahraga, pendidikan, atau program yang ditujukan untuk anak muda), dapat dibuat dengan bebas tersedia untuk pemakai atau dapat hanya tersedia atas dasar langganan. Kegiatan pemancaran radio dan televisi secara langsung atau pemancaran ulang yang didasarkan atas dasar balas jasa (fee) dan kontrak dimasukkan dalam kelompok 61933.",
  "60202": "Kelompok ini mencakup kegiatan dalam usaha penyelenggaraan siaran televisi yang dikelola oleh swasta, termasuk juga station relay (pemancar kembali) siaran televisi, seperti pembuatan program saluran televisi lengkap dari komponen program yang dibeli (seperti film, dokumenter dan lain-lain), komponen program yang dihasilkan sendiri (seperti berita lokal, laporan langsung) atau kombinasi keduanya; pemrograman dari saluran video atas dasar permintaan; dan penyiaran data yang diintegrasikan dengan siaran televisi. Program televisi lengkap dapat disiarkan sendiri atau melalui distribusi pihak ketiga, seperti perusahaan kabel atau provider televisi satelit. Pemograman dapat bersifat umum atau khusus (misalnya format terbatas seperti program berita, olahraga, pendidikan atau program yang ditujukan untuk anak muda), dapat dibuat dengan bebas tersedia untuk pemakai atau dapat hanya tersedia atas dasar langganan. Kegiatan pemancaran radio dan televisi secara langsung atau pemancaran ulang yang didasarkan atas dasar balas jasa (fee) dan kontrak dimasukkan dalam kelompok 61933.",
  "62012": "Kelompok ini mencakup kegiatan pengembangan aplikasi perdagangan melalui internet (e-commerce). Kegiatan meliputi konsultasi, analisis dan pemrograman aplikasi untuk kegiatan perdagangan melalui internet.",
  "62019": "Kelompok ini mencakup konsultasi yang berkaitan dengan analisis, desain dan pemrograman dari sistem yang siap pakai lainnya (selain yang sudah dicakup di kelompok 62011 dan 62012). Kegiatan ini biasanya menyangkut analisis kebutuhan pengguna komputer dan permasalahannya, pemecahan permasalahan, dan membuat perangkat lunak berkaitan dengan pemecahan masalah tersebut.\n\nTermasuk pula penulisan program sederhana sesuai kebutuhan pengguna komputer. Perancangan struktur dan isi dari, dan/atau penulisan kode komputer yang diperlukan untuk membuat dan mengimplementasikan, seperti piranti lunak sistem (pemutakhiran dan perbaikan), piranti lunak aplikasi (pemutakhiran dan perbaikan), basis data dan laman web. Termasuk penyesuaian perangkat lunak, misalnya modifikasi dan penyesuaian konfigurasi aplikasi yang sudah ada sehingga berfungsi dalam lingkungan sistem informasi klien. Kegiatan sejenis yang dilaksanakan sebagai bagian yang tak terpisahkan dari penjualan perangkat lunak dimasukkan dalam subgolongan 47413.",
  "62029": "Kelompok ini mencakup usaha konsultasi tentang tipe dan konfigurasi dari perangkat keras komputer dengan atau tanpa dikaitkan dengan aplikasi piranti lunak. Perencanaan dan perancangan sistem komputer yang mengintegrasikan perangkat keras, piranti lunak dan teknologi komunikasi komputer. Konsultasi biasanya menyangkut analisis kebutuhan pengguna komputer dan permasalahannya, serta memberikan jalan keluar yang terbaik. Unit yang diklasifikasikan dalam subgolongan ini dapat menyediakan komponen sistem perangkat keras dan piranti lunak sebagai bagian dari jasa yang terintegrasi atau komponen ini dapat disediakan oleh pihak ketiga atau vendor. Unit yang diklasifikasikan dalam subgolongan ini pada umumnya menginstal sistem dan melatih serta mendukung pengguna sistem. Termasuk penyediaan manajemen dan pengoperasian sistem komputer klien dan/atau fasilitas pengolahan data di tempat klien, demikian juga jasa pendukung terkait. Kegiatan sejenis yang dilakukan oleh unit penjualan perusahaan komputer dimasukkan didalam kelompok 47411.",
  "63111": "Kelompok ini mencakup kegiatan pengolahan dan tabulasi semua jenis data. Kegiatan ini bisa meliputi keseluruhan tahap pengolahan dan penulisan laporan dari data yang disediakan pelanggan, atau hanya sebagian dari tahapan pengolahan. Termasuk pembagian fasilitas mainframe ke klien dan penyediaan entri data dan kegiatan pengelolaan data besar (big data).",
  "63112": "Kelompok ini mencakup usaha jasa pelayanan yang berkaitan dengan penyediaan infrastruktur hosting, layanan pemrosesan data dan kegiatan YBDI dan spesialisasi dari hosting, seperti web-hosting, jasa streaming dan aplikasi hosting. Termasuk di sini penyimpanan Cloud Computing seperti DropBox, Google Drive, 4shared.",
  "63121": "Kelompok ini mencakup: 1. Pengoperasian situs web tanpa tujuan komersial yang menggunakan mesin pencari untuk menghasilkan dan memelihara basis data (database) besar dari alamat dan isi internet dalam format yang mudah dicari. 2. Pengoperasian situs web yang bertindak sebagai portal ke internet, seperti situs media yang menyediakan isi yang diperbarui secara berkala tanpa tujuan komersial. Pengoperasian platform digital dan/atau situs/portal web yang melakukan transaksi elektronik berupa kegiatan usaha fasilitasi dan/atau mediasi pemindahan kepemilikan barang dan/atau jasa dan/atau layanan lainnya melalui internet dan/atau perangkat elektronik dan/atau cara dengan system elektronik lainnya tanpa tujuan komersial.",
  "63122": "Kelompok ini mencakup: 1. Pengoperasian situs web dengan tujuan komersial yang menggunakan mesin pencari untuk menghasilkan dan memelihara basis data (database) besar dari alamat dan isi internet dalam format yang mudah dicari. 2. Pengoperasian situs web yang bertindak sebagai portal ke internet, seperti situs media yang menyediakan isi yang diperbarui secara berkala, baik secara langsung ataupun tidak langsung dengan tujuan komersial. 3. Pengoperasian platform digital dan/atau situs/portal web yang melakukan transaksi elektronik berupa kegiatan usaha fasilitasi dan/atau mediasi pemindahan kepemilikan barang dan/atau jasa dan/atau layanan lainnya melalui internet dan/atau perangkat elektronik dan/atau cara sistem elektronik lainnya yang dilakukan dengan tujuan komersial (profit) yang mencakup Aktivitas baik salah satu, sebagian ataupun keseluruhan transaksi elektronik yaitu: 1. pemesanan dan/atau 2. Pembayaran dan/atau 3. Pengiriman atas kegiatan tersebut. Termasuk dalam kelompok ini adalah situs/portal web dan/atau platform digital yang bertujuan komersial (profit) merupakan aplikasi yang digunakan untuk fasilitasi dan/atau mediasi layanan-layanan transaksi elektronik seperti namun tidak terbatas pada: pengumpul pedagang (marketplace), digital advertising, financial technology (FinTech) dan on-demand online services.",
  "63911": "Kelompok ini mencakup kegiatan pemerintah dalam usaha mencari, mengumpulkan, mengolah dan sekaligus mempublikasikan berita melalui media cetak elektronik, dengan tujuan untuk menyampaikannya kepada masyarakat sebagai informasi, seperti Kantor Berita Antara.",
  "63912": "Kelompok ini mencakup usaha mengumpulkan dan menyebarluaskan berita melalui media cetak maupun elektronik dengan tujuan untuk menyampaikannya kepada masyarakat sebagai informasi yang dikelola oleh swasta.",
  "63990": "Kelompok ini mencakup usaha jasa informasi lainnya yang tidak dapat diklasifikasikan di tempat lain, seperti jasa informasi berbasis telepon, jasa pencarian informasi atas dasar balas jasa atau kontrak dan jasa kliping berita, jasa kliping pers dan lain-lain. Termasuk dalam kelompok ini kegiatan jasa penyedia konten.",
  "68110": "Kelompok ini mencakup usaha pembelian, penjualan, persewaan dan pengoperasian real estate baik yang dimiliki sendiri maupun disewa, seperti bangunan apartemen, bangunan tempat tinggal dan bangunan bukan tempat tinggal (seperti tempat pameran, fasilitas penyimpanan pribadi, mall, pusat perbelanjaan dan lainnya) serta penyediaan rumah dan flat atau apartemen dengan atau tanpa perabotan untuk digunakan secara permanen, baik dalam bulanan atau tahunan. Termasuk kegiatan penjualan tanah, pengembangan gedung untuk dioperasikan sendiri (untuk penyewaan ruang-ruang di gedung tersebut), pembagian real estate menjadi tanah kaveling tanpa pengembangan lahan dan pengoperasian kawasan tempat tinggal untuk rumah yang bisa dipindah-pindah. Termasuk menyewakan tempat dan fasilitas untuk penyelenggaraan kegiatan pertemuan, perjalanan insentif, konvensi, dan pameran atau untuk penyelenggaraan event khusus. Penyewaan dilakukan dalam periode tertentu untuk masa persiapan, penyelenggaraan acara, dan masa pembongkaran. Tempat yang dimaksud mencakup convention center, exhibition center, special venue/multi purpose venue.",
  "70202": "Kelompok ini mencakup kegiatan konsultan transportasi, antara lain penyampaian pandangan, saran, penyusunan studi kelayakan, perencanaan, pengawasan, manajemen dan penelitian di bidang transportasi baik darat, laut, maupun udara.",
  "70209": "Kelompok ini mencakup ketentuan bantuan nasihat, bimbingan dan operasional usaha dan permasalahan organisasi dan manajemen lainnya, seperti perencanaan strategi dan organisasi; keputusan berkaitan dengan keuangan; tujuan dan kebijakan pemasaran; perencanaan, praktik dan kebijakan sumber daya manusia; perencanaan penjadwalan dan pengontrolan produksi.\n\nPenyediaan jasa usaha ini dapat mencakup bantuan nasihat, bimbingan dan operasional berbagai fungsi manajemen, konsultasi manajemen olah agronomist dan agricultural economis pada bidang pertanian dan sejenisnya, rancangan dari metode dan prosedur akuntansi, program akuntansi biaya, prosedur pengawasan anggaran belanja, pemberian nasihat dan bantuan untuk usaha dan pelayanan masyarakat dalam perencanaan, pengorganisasian, efisiensi dan pengawasan, informasi manajemen dan lain-lain.",
  "71101": "Kelompok ini mencakup kegiatan penyediaan jasa konsultasi arsitek, seperti jasa arsitektur perancangan gedung dan drafting, jasa arsitektur perencanaan perkotaan dan arsitektur landscape, jasa arsitektur pemugaran bangunan bersejarah, termasuk jasa inspeksi gedung atau bangunan.",
  "71102": "Kelompok ini mencakup kegiatan perancangan teknik dan konsultasi, seperti permesinan, pabrik dan proses industri; proyek yang melibatkan teknik sipil, teknik hidrolik, teknik lalu lintas; perluasan dan realisasi proyek yang berhubungan dengan teknik listrik dan elektro, teknik pertambangan, teknik kimia, mekanik, teknik industri dan teknik sistem dan teknik keamanan; proyek manajemen air; dan kegiatan manajemen proyek yang berkaitan dengan konstruksi; kegiatan perluasan proyek yang menggunakan AC, pendingin, kebersihan dan teknik pengontrolan polusi, teknik akustik dan lain-lain; kegiatan survei geofisika, geologi dan survei seismik atau gempa bumi; kegiatan survei geodetik meliputi kegiatan survei batas dan tanah, survei hidrologi, survei keadaan di bawah permukaan tanah dan kegiatan informasi spasial dan kartografi termasuk kegiatan pemetaan.",
  "71203": "Kelompok ini mencakup kegiatan pemeriksaan suatu desain produk, produk, jasa dan proses. Kegiatan yang tercakup dalam kegiatan ini misalnya pemeriksaan, peralatan tekan, pre-shipment, proses produksi, pemeliharaan atau perawatan, pemeriksaan periodik mengenai kemananan jalannya kendaraan bermotor. Tidak termasuk jasa inspeksi bangunan atau gedung (71100).",
  "71204": "Kelompok ini mencakup kegiatan pemeriksaan suatu desain instalasi dan proses instalasi, misalnya pemeriksaan instalasi tenaga listrik, dan instalasi lainnya.",
  "72101": "Kelompok ini mencakup usaha penelitian dan pengembangan yang dilakukan secara teratur (sistematis), yang diselenggarakan oleh swasta berkaitan dengan ilmu pengetahuan alam, seperti penelitian dan pengembangan matematika, fisika, biologi, kimia, astronomi, geologi, botani, zoologi, dan lainnya.",
  "72102": "Kelompok ini mencakup usaha penelitian dan pengembangan yang dilakukan secara teratur (sistematik), yang diselenggarakan oleh swasta, berkaitan dengan teknologi dan rekayasa (engineering). Kegiatan yang tercakup dalam kelompok ini seperti penelitian dan pengembangan ilmu teknik dan teknologi, serta antar cabang ilmu pengetahuan terutama ilmu pengetahuan alam dan Teknik.",
  "72104": "Kelompok ini mencakup usaha penelitian dan pengembangan yang dilakukan secara teratur (sistematik), yang diselenggarakan oleh swasta, berkaitan dengan bioteknologi.",
  "72105": "Kelompok ini mencakup usaha penelitian dan pengembangan yang dilakukan secara teratur (sistematik), yang diselenggarakan oleh swasta, berkaitan dengan ilmu pertanian dan peternakan.",
  "72106": "Kelompok ini mencakup usaha penelitian dan pengembangan yang dilakukan secara teratur (sistematik), yang diselenggarakan oleh swasta, berkaitan dengan ilmu perikanan dan kelautan.",
  "72109": "Kelompok ini mencakup usaha penelitian dan pengembangan yang dilakukan secara teratur (sistematik), yang diselenggarakan oleh swasta, berkaitan dengan teknologi dan rekayasa (engineering) lainnya.",
  "72201": "Kelompok ini mencakup usaha penelitian dan pengembangan yang dilakukan secara teratur (sistematis), yang diselenggarakan oleh swasta, berkaitan dengan ilmu sosial, seperti penelitian dan pengembangan ilmu ekonomi, sosiologi, antropologi, politik, hukum, pemerintahan, pendidikan, perdagangan, komunikasi, kebiasaan, adat istiadat, dan lainnya.",
  "74100": "Kelompok ini mencakup kegiatan penyediaan jasa perancangan khusus, seperti perancangan mode yang berhubungan dengan tekstil, pakaian jadi, sepatu, perhiasan, furnitur dan dekorasi interior lain serta barang mode lainnya seperti halnya barang pribadi atau rumah tangga; perancang industrial, yaitu penciptaan dan pengembangan desain dan spesifikasi yang mengoptimalkan penggunaan, nilai dan tampilan produk, termasuk penentuan bahan, konstruksi, mekanisme, bentuk, warna dan penyelesaian akhir permukaan produk, pendekatan kepada kebutuhan dan karakteristik manusia, keamanan, pengenalan pasar dan efisien dalam produksi, distribusi, penggunaan dan produksi; kegiatan perancangan grafis, kegiatan desainer interior dan kegiatan dekorator interior.",
  "91032": "Kelompok ini mencakup kegiatan kawasan pelestarian alam yang mempunyai ekosistem asli untuk menyelenggarakan usaha sarana dan prasarana pariwisata alam di zona pemanfaatan yang bertujuan meningkatkan pemanfaatan gejala keunikan dan keindahan alam untuk kegiatan pariwisata dan rekreasi, penelitian, ilmu pengetahuan, pendidikan, dan kebudayaan, menunjang budidaya, penyimpanan dan/atau penyerapan karbon serta konservasi sumber daya alam yang diselenggarakan oleh pemerintah, seperti: Taman Nasional Gunung Gede Pangrango (di Jawa Barat), Taman Nasional Gunung Leuser (Aceh), Danau Kalimutu dan Taman Nasional Komodo (NTT), Gunung Palung (Kalimatan Barat) dan Taman Nasional Bromo Tengger Semeru (di Jawa Timur).",
  "91033": "Kelompok ini mencakup kegiatan kawasan pelestarian alam untuk tujuan koleksi tumbuhan dan atau satwa yang alami atau bukan alami, jenis asli dan atau bukan asli, untuk menyelenggarakan usaha sarana dan prasarana pariwisata alam di zona pemanfaatan yang bertujuan meningkatkan pemanfaatan gejala keunikan dan keindahan alam untuk kegiatan pariwisata dan rekreasi, penelitian, ilmu pengetahuan, pendidikan, dan kebudayaan, menunjang budidaya, penyimpanan dan/atau penyerapan karbon serta konservasi sumber daya alam, seperti Seulawah (Aceh), Bukit Barisan (Sumatra Utara), Tahura Juanda, Curug Dago (Jawa Barat), Sultan Adam (Kalimantan Selatan), Tahura R. Suryo (Jawa timur), dan Tahura Ngurah Rai (Bali).",
  "91034": "Kelompok ini mencakup kegiatan kawasan pelestarian alam untuk menyelenggarakan usaha sarana dan prasarana pariwisata alam di blok pemanfaatan yang bertujuan untuk pariwisata dan rekreasi alam, seperti Pulau Weh (Aceh), Tangkuban Perahu (Jawa Barat), dan Bukit Soeharto (Kalimantan Timur), Taman Wisata Alam Maribaya dan air terjun, Pangandaran dan Batu Putih.",
  "91035": "Kelompok ini mencakup kegiatan penyelenggaraan dan pengelolaan rekreasi terbatas, seperti suaka margasatwa, yaitu kawasan suaka alam yang mempunyai ciri khas berupa keanekaragaman dan atau keunikan jenis satwa dan untuk kelangsungan hidup dilakukan pembinaan terhadap habitatnya; dan cagar alam, yaitu kawasan suaka alam yang mempunyai kekhasan tumbuhan, satwa dan ekosistemnya atau ekosistem tertentu yang dilindungi dan perkembangannya berlangsung secara alami. Misalnya Cagar Alam raya Pasi (Kalimantan Barat) dan Suaka Margasatwa Danau Sentarum (Kalimantan Barat), SM Pulau Rambut (DKI Jakarta), SM Rawa Singkil (Aceh), CA Gunung Krakatau (Lampung), CA Pulau Bawean (Jawa Timur), dan CA Gunung Mutis (NTT).",
  "91037": "Kelompok ini mencakup kegiatan suatu kawasan yang didalamnya terdapat potensi satwa buru, yang diperuntukan untuk rekreasi berburu, mencakup penyediaan sarana dan prasarana berburu di blok pemanfaatan, cagar alam dan suaka margasatwa, seperti Taman Buru Lingga Isaq (Aceh), Taman Buru Gunung Masigit Kareumbi (Jawa Barat), Taman Buru Komara (Sulawesi Selatan) dan Taman Buru Moyo."
};

/**
 * Mengembalikan hierarki lengkap (Level 1 s.d. Level 5), nama sub-aktivitas, kode 5-digit,
 * serta deskripsi resmi KBLI sesuai pilihan aktivitas pada pohon KBLI TKBI OJK.
 * Mendukung parameter opsional ke-3 (kodeIndukOpsional) untuk sub-aktivitas yang namanya berulang di beberapa KBLI.
 */
function dapatkanHierarkiDanDeskripsiKBLI(sektor, teksKBLI, kodeIndukOpsional) {
  const cleanStr = (s) => (s || "").toString().replace(/\s+/g, " ").trim();
  const target = cleanStr(teksKBLI);
  const targetLow = target.toLowerCase();
  const mInduk5 = (kodeIndukOpsional || "").toString().match(/\b(\d{5})\b/);
  const parent5 = mInduk5 ? mInduk5[1] : "";
  const sektorList = (sektor && KBLI_DATA_SEKTOR[sektor]) ? [sektor] : Object.keys(KBLI_DATA_SEKTOR);

  let foundHier = null;

  for (let sIdx = 0; sIdx < sektorList.length; sIdx++) {
    const sName = sektorList[sIdx];
    const items = parseRawKBLI(sName);
    let cur0 = "-", cur1 = "-", cur2 = "-", cur3 = "-", cur4 = "-";

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const txt = cleanStr(it.text);

      if (it.level === 0) { cur0 = txt; cur1 = "-"; cur2 = "-"; cur3 = "-"; cur4 = "-"; }
      else if (it.level === 1) { cur1 = txt; cur2 = "-"; cur3 = "-"; cur4 = "-"; }
      else if (it.level === 2) { cur2 = txt; cur3 = "-"; cur4 = "-"; }
      else if (it.level === 3) { cur3 = txt; cur4 = "-"; }
      else if (it.level === 4) { cur4 = txt; }

      const isMatch = (txt === target) || (txt.toLowerCase() === targetLow) ||
        (it.level === 5 && targetLow.replace(/[:;]+$/, "") === txt.toLowerCase().replace(/[:;]+$/, ""));

      if (isMatch) {
        if (parent5 && it.level === 5) {
          const mCur4 = cur4.match(/^(\d{5})/);
          if (mCur4 && mCur4[1] !== parent5) continue;
        }

        if (it.level === 4) {
          const m5 = txt.match(/^(\d{5})\s*[-–:]\s*(.+)$/);
          foundHier = {
            lvl1: cur0,
            lvl2: cur1,
            lvl3: cur2,
            lvl4: cur3,
            lvl5: txt,
            sub: m5 ? m5[2].trim() : txt,
            kode5: m5 ? m5[1] : ""
          };
        } else if (it.level === 5) {
          const m5Parent = cur4.match(/^(\d{5})\s*[-–:]\s*(.+)$/);
          foundHier = {
            lvl1: cur0,
            lvl2: cur1,
            lvl3: cur2,
            lvl4: cur3,
            lvl5: (cur4 !== "-") ? cur4 : txt,
            sub: txt,
            kode5: m5Parent ? m5Parent[1] : parent5
          };
        } else {
          foundHier = {
            lvl1: cur0,
            lvl2: cur1,
            lvl3: cur2,
            lvl4: cur3,
            lvl5: txt,
            sub: txt.replace(/^[A-Z0-9]+\s*[-–:]\s*/, "").trim(),
            kode5: ""
          };
        }
        break;
      }
    }
    if (foundHier) break;
  }

  // Fallback jika parent5 diketahui tetapi teks sub-aktivitas tidak cocok persis
  if (!foundHier && parent5) {
    for (let sIdx = 0; sIdx < sektorList.length; sIdx++) {
      const items = parseRawKBLI(sektorList[sIdx]);
      let cur0 = "-", cur1 = "-", cur2 = "-", cur3 = "-", cur4 = "-";
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const txt = cleanStr(it.text);
        if (it.level === 0) { cur0 = txt; cur1 = "-"; cur2 = "-"; cur3 = "-"; cur4 = "-"; }
        else if (it.level === 1) { cur1 = txt; cur2 = "-"; cur3 = "-"; cur4 = "-"; }
        else if (it.level === 2) { cur2 = txt; cur3 = "-"; cur4 = "-"; }
        else if (it.level === 3) { cur3 = txt; cur4 = "-"; }
        else if (it.level === 4) {
          cur4 = txt;
          const m4 = txt.match(/^(\d{5})/);
          if (m4 && m4[1] === parent5) {
            foundHier = { lvl1: cur0, lvl2: cur1, lvl3: cur2, lvl4: cur3, lvl5: cur4, sub: target, kode5: parent5 };
            break;
          }
        }
      }
      if (foundHier) break;
    }
  }

  if (!foundHier) {
    const mDirect = target.match(/^(\d{5})\s*[-–:]\s*(.+)$/);
    foundHier = {
      lvl1: "-",
      lvl2: "-",
      lvl3: "-",
      lvl4: "-",
      lvl5: target,
      sub: mDirect ? mDirect[2].trim() : target,
      kode5: mDirect ? mDirect[1] : parent5
    };
  }

  const kode5 = foundHier.kode5;
  const deskripsiResmi = (kode5 && KAMUS_DESKRIPSI_KBLI[kode5])
    ? KAMUS_DESKRIPSI_KBLI[kode5]
    : `Kelompok ini mencakup aktivitas usaha dan operasional yang sesuai dengan klasifikasi resmi ${foundHier.lvl5 || target} berdasarkan Taksonomi untuk Keuangan Berkelanjutan Indonesia (TKBI) OJK.`;

  return {
    lvl1: foundHier.lvl1,
    lvl2: foundHier.lvl2,
    lvl3: foundHier.lvl3,
    lvl4: foundHier.lvl4,
    lvl5: foundHier.lvl5,
    sub: foundHier.sub,
    kode5: kode5,
    deskripsi: deskripsiResmi
  };
}
