// People and small talk. Everyone here is made up.
// {s} = Mas/Mbak, {n} and {p} = the player's name. "@id " switches speaker, "~aksi " adds a gesture.
export const NAMA = { raka: 'Pram', nisa: 'Nisa', abun: 'Abun' };
const P2 = Math.PI / 2;
export const NPC = {
  ratih: { name: 'Nidi', job: 'Divisi Business', sex: 'f', seat: 27, table: 1 },
  dimas: { name: 'Zoel', job: 'Divisi Business', sex: 'm', seat: 37, look: [-5.6, 1.4, -1.55] },
  yoga: { name: 'Yoga', job: 'Divisi Business, analis', sex: 'm', pos: [5.3, -6.2, Math.PI], lean: 1 },
  lestari: { name: 'Bu Lestari', job: 'Sekretariat', sex: 'f', seat: 7, table: 1 },
  nadine: { name: 'Nadine', job: 'Divisi Human', sex: 'f', seat: 21, table: 1 },
  tasya: { name: 'Mahis', job: 'Divisi Human', sex: 'f', seat: 12, table: 1 },
  ujang: { name: 'Pak Acil', job: 'Pramubakti', sex: 'm', pos: [2.95, -5.35, 0.25] },
  kevin: { name: 'Maik', job: 'Magang Divisi Business', sex: 'm', pos: [-13.95, -2.85, P2] },
  bram: { name: 'Pak Hendra', job: 'Kepala Divisi', sex: 'm', pos: [-15, 2.6, 1.57], boss: 1 },
  wulan: { name: 'Mbak Wulan', job: 'Divisi Human', sex: 'f', pos: [-1.5, 12.2, 2.6] },
  gilang: { name: 'Gilang', job: 'Divisi Human', sex: 'm', pos: [1.55, 13.0, -2.4] },
  joko: { lv: 1, name: 'Pak Joko', job: 'Satpam', sex: 'm', pos: [-7.7, -7.35, 1.9] },
  maya: { lv: 1, name: 'Maya', job: 'Resepsionis', sex: 'f', pos: [-7.62, -2.0, P2] },
  sinta: { lv: 1, name: 'Sinta', job: 'Kasir Laswon', sex: 'f', pos: [16.6, 25.75, Math.PI] },
  rudi: { lv: 1, name: 'Mas Rudi', job: 'Ojek online', sex: 'm', pos: [-8.9, 12.6, .9], ps: 'phone' },
  abun: { lv: 1, name: 'Abun', job: 'Divisi Human, anak baru', sex: 'm', pos: [-3.4, 2.6, 2.2] },
  udin: { lv: 1, name: 'Mang Udin', job: 'Penjual pentol', sex: 'm', pos: [11.0, 12.95, Math.PI] },
  tamu1: { lv: 1, name: 'Pak Anwar', job: 'Tamu', sex: 'm', pos: [-2.6, -3.4, 2.6], walk: 1 },
  tamu2: { lv: 1, name: 'Dinda', job: 'Mau wawancara', sex: 'f', seat: 1, ps1: 1 },
  tamu3: { lv: 1, name: 'Pak Tono', job: 'Antre ATM', sex: 'm', pos: [8.02, 1.8, P2] },
  intan: { lv: 1, name: 'Mbak Intan', job: 'Galeri emas', sex: 'f', pos: [3.95, -12.32, 0] },
  salim: { lv: 1, name: 'Pak Salim', job: 'Pengurus masjid', sex: 'm', pos: [-38.4, 2.3, P2] },
  nur: { lv: 1, name: 'Bu Nur', job: 'Soto Empang', sex: 'f', kam: [1.24, 1.56, .60], pos: [12.85, -55.85, P2] },
  min: { lv: 1, name: 'Pak Min', job: 'Mie ayam Empang', sex: 'm', kam: [1.24, 1.56, .60], pos: [12.85, -49.0, P2] },
  ratna: { lv: 1, name: 'Bu Ratna', job: 'Tamu dari Surabaya', sex: 'f', pos: [-32.6, 28.6, 0], off: 1 },
  rt: { lv: 9, name: 'Pak RT', job: 'Ketua RT sebelah', sex: 'm', pos: [0, -30, 0] },
  wati: { lv: 9, name: 'Bu Wati', job: 'Warga', sex: 'f', pos: [1, -30, 0] },
  eko: { lv: 9, name: 'Mas Eko', job: 'Warga', sex: 'm', pos: [2, -30, 0] },
  darmi: { lv: 9, name: 'Mbok Darmi', job: 'Penjual jamu', sex: 'f', pos: [3, -30, 0] },
  lembur: { lv: 9, name: 'Si Lembur', job: 'Karyawan sejak 2009', sex: 'm', pos: [4, -30, 0], suara: 'bos' },
  bagus: { lv: 2, name: 'Mas Bagus', job: 'ICT', sex: 'm', pos: [-1.45, 14.35, Math.PI] },
  rani: { lv: 2, name: 'Rani', job: 'ICT', sex: 'f', seat: 3, table: 1 }
};
// Small talk. ch: only on that day (f: part of the last day). c: [what you say, what they answer].
export const CHAT = {
  ratih: [
    { t: 'Eh, udah makan belum? Aku baru mulai nih, tadi antre microwave dulu.', c: [['Belum, ini baru mau', 'Buruan gih, bentar lagi yang dari lantai empat pada numpang ke sini.'], ['Udah, kenyang', 'Cepet amat. Kamu makannya dikunyah nggak sih?']] },
    { t: 'Eh, reimburse bensin kamu udah aku kirim ya, tadi pagi.', c: [['Makasih ya, Nidi', '~ya Sama-sama. Lain kali struknya difoto dulu ya, yang kemarin udah pudar.'], ['Yang bulan lalu udah juga belum?', ['Bulan lalu... bentar, aku inget-inget dulu.', 'Oh, itu kurang tanda tangan! Nanti formulirnya aku kirim lagi ya.']]] },
    { t: 'Sabtu kemarin ke mana aja?', c: [['Di rumah aja, nyuci', 'Sama dong. Jemuran udah penuh, eh, hujan. Diangkat, terus dijemur lagi.'], ['Jalan-jalan ke Bogor', 'Ih, enak banget. Macet nggak? Ya macet lah ya, ngapain aku nanya.']] },
    { t: 'Bekalku hari ini orek tempe lho. Mau nyobain?', c: [['Mau, dikit aja', ['Nih, ambil aja.', 'Pedes ya? Aku lupa bilang, cabenya sepuluh.']], ['Makasih ya, aku udah kenyang', '~ya Oke. Kalau berubah pikiran bilang ya.']] },
    { t: 'Kamu tahu nggak, kursi yang di pojok itu bunyi kalau diduduki. Aku kira badanku yang bunyi.', c: [['Aku juga pernah ketipu', '~ketawa Tuh, kan! Aku sampai olahraga seminggu lho.'], ['Lapor ke Pak Acil aja', 'Udah kok. Katanya nanti sore dikasih minyak.']] }
  ],
  dimas: [
    { t: 'Eh, {p}. Sini, duduk. Gue lagi ngadem nih, AC di meja gue mati.', x: 'suit', c: [['Udah dilaporin belum?', ['Udah dari Senin. Katanya nunggu barangnya datang.', '~angkat Eh, ternyata yang harus mesen barangnya itu gue.']], ['Aku duluan ya', '~ya Yo. Nanti gue nyusul.']] },
    { t: 'Semalam nonton bola nggak? Gue ketiduran pas babak kedua.', x: 'suit', c: [['Nonton. Kalah dua kosong', 'Yah. Untung gue tidur.'], ['Nggak nonton', 'Bagus. Berarti kita sama-sama nggak sakit hati.']] },
    { t: 'Gue lagi nyoba nggak makan gorengan nih. Udah tiga hari.', x: 'suit', c: [['Wah, kuat juga kamu', 'Ya baru tiga hari sih. Bau tempe dari pantry itu lho, berat banget.'], ['Kerupuk itungannya gorengan nggak?', '~ketawa Jangan gitu lah. Ini gue baru mau ambil.']] },
    { t: 'Motor gue udah dua minggu bunyinya tek, tek, tek. Tiap dibawa ke bengkel, bunyinya ilang.', x: 'suit', c: [['Motorku juga gitu', 'Kayaknya mereka janjian deh.'], ['Biarin aja', 'Iya sih. Selama masih jalan, gue pura-pura nggak denger.']] },
    { t: 'Nanti malam futsal, kurang satu orang nih. Lo ikut nggak?', x: 'suit', c: [['Boleh, jam berapa?', 'Jam delapan. Bawa air sendiri ya, minggu lalu satu botol diminum bertujuh.'], ['Lain kali deh', 'Yah. Ya udah deh, gue ajak satpam bawah aja.']] }
  ],
  yoga: [
    { t: 'Nanti sore hujan nggak ya? Gue nggak bawa jas hujan nih.', c: [['Kayaknya hujan', 'Padahal sekarang terang gini. Ya udah, gue pulang tenggo aja.'], ['Pulangnya naik kereta aja', 'Terus motor gue nginep di sini? Nggak deh.']] },
    { t: 'Kalau lagi mentok, gue larinya ke sini. Lihatin atap orang.', c: [['Mentoknya di mana?', 'Angkanya beda di dua file. Yang bener yang mana, gue juga belum tahu.'], ['Enak ya, adem', 'Jam segini doang. Jam dua, mataharinya udah masuk.']] },
    { t: 'Lo pernah ngitung nggak, sehari kita naik lift berapa kali?', c: [['Belum pernah', 'Sebelas. Kemarin gue itung, gara-gara rapatnya pindah-pindah lantai.'], ['Kamu gabut ya?', '~ketawa Bukan gabut. Liftnya aja yang lama.']] },
    { t: 'Teh yang kotak hijau enak tuh. Nyelupnya jangan lama-lama, nanti sepet.', c: [['Berapa lama emangnya?', 'Semenit. Pas lah buat balas satu chat.'], ['Aku sih tim kopi', 'Ya nggak apa-apa. Kita tetep temenan kok.']] }
  ],
  lestari: [
    { t: 'Makan yang bener ya, Nak. Kemarin Ibu lihat kamu makannya mi cup doang.', c: [['Kemarin lagi buru-buru, Bu', 'Besok bawa dari rumah aja. Nasinya masak malam, paginya tinggal goreng telur.'], ['Hari ini Ibu bawa apa?', 'Rendang, sisa arisan. Kalau mau, di kulkas masih ada. Yang ada tulisan Ibu ya.']] },
    { t: 'Nak, nanti kalau ada surat dari lantai enam, tolong taruh di meja Ibu ya.', c: [['Iya, Bu', '~ya Makasih ya, Nak.'], ['Surat apa, Bu?', 'Undangan. Suratnya sih cuma selembar, yang tanda tangan lima orang.']] },
    { t: 'Anak Ibu yang bungsu lagi belajar nyetir. Malah Ibu yang deg-degan di sebelahnya.', c: [['Udah bisa parkir belum, Bu?', 'Bisa. Cuma ya itu, jatah parkir buat dua mobil dipakai sendiri.'], ['Semangat ya, Bu', '~ketawa Ibu pegangan pintu terus. Sampai pegal.']] },
    { t: 'Kamu itu asalnya dari mana sih, Nak? Ibu mau nanya lupa terus.', c: [['Bekasi, Bu', 'Oh, deket. Pantesan pagi-pagi mukanya udah kayak orang pulang kerja.'], ['Bandung, Bu', 'Wah. Kalau pulang, Ibu titip keripik tempe ya. Yang pedes.']] }
  ],
  nadine: [
    { t: 'Bentar ya, aku balas satu email lagi. Satu aja, serius.', c: [['Santai aja', 'Makasih ya. Dari jam sembilan aku belum berdiri dari sini.'], ['Udah makan belum?', 'Udah. Makan biskuit.']] },
    { t: 'Kamu lihat charger laptop nggak? Yang kabelnya diselotip itu lho.', c: [['Di ruang rapat kayaknya', 'Oh iya, tadi pagi! Nanti aku ambil deh, baterainya masih setengah kok.'], ['Pinjem punyaku dulu aja', 'Boleh? Makasih ya. Nanti sore aku balikin.']] },
    { t: 'Eh, cuti kamu masih delapan hari lho. Sayang kalau hangus.', c: [['Serius masih segitu?', 'Serius. Ambil gih, seminggu sebelum Lebaran biasanya rebutan.'], ['Mau aku simpan dulu', 'Simpan boleh, lupa jangan. Nanti aku ingetin lagi.']] },
    { t: 'Semalam kucingku tidur di keyboard. Pas aku buka, udah kekirim satu email. Isinya huruf J semua.', c: [['Kekirim ke siapa?', ['Ke Pak Hendra.', 'Dibalas lho. Katanya, baik, terima kasih.']], ['Rajin ya kucingnya', '~ketawa Lebih rajin dari aku. Dia lemburnya sampai pagi.']] }
  ],
  tasya: [
    { t: 'Bantuin gue milih dong. Bagusan yang ini apa yang ini?', c: [['Yang kiri', 'Nah, sama! Tapi kata bos gue yang kanan. Ya udah, yang kanan.'], ['Dua-duanya sama aja', '~ketawa Beda, ih. Yang ini jendelanya kebuka.']] },
    { t: 'Gue pengin turun beli es kopi, tapi males antre lift.', c: [['Lewat tangga aja', 'Lima lantai? Nggak deh, makasih.'], ['Nanti aku beliin deh', 'Beneran ya? Gue tagih lho.']] },
    { t: 'Eh, sepatu baru ya? Kok gue baru lihat.', c: [['Udah dari tahun lalu', 'Masa sih? Berarti gue yang jarang nunduk.'], ['Iya, lagi diskon', 'Cakep. Tokonya di mana? Kirimin ke gue dong.']] },
    { t: 'Lo tim bubur diaduk apa nggak diaduk?', c: [['Ya jelas diaduk', 'Hmm... kita masih bisa temenan kok. Pelan-pelan.'], ['Jelas nggak diaduk', '~ya Tuh kan, gue tahu lo orang baik.']] }
  ],
  ujang: [
    { t: 'Eh, {s} {n}. Udah makan belum? Nasi di magic com masih banyak lho kalau kurang.', c: [['Udah, Pak. Makasih ya', '~ya Sip. Kalau mau nambah tinggal ambil aja.'], ['Bapak sendiri udah?', 'Nanti, jam satu. Jam segini mejanya penuh, saya nggak kebagian.']] },
    { t: 'Keran yang kiri jangan diputar kenceng-kenceng ya, {s}. Karetnya baru saya ganti.', c: [['Oke siap, Pak', '~ya Cakep. Kalau yang kanan mah bebas, diputar sampai pusing juga boleh.'], ['Kok malah Bapak yang benerin?', 'Nunggu tukang lama, {s}. Cuma karet kok, tiga ribuan.']] },
    { t: '{s}, tahu nggak bedanya kopi pagi sama kopi sore?', c: [['Emang apa bedanya, Pak?', ['Kalau pagi, biar melek.', '~ketawa Kalau sore, biar ada alasan duduk.']], ['Lho, sama aja kan?', 'Ya beda dong. Yang sore biasanya ada gorengannya.']] },
    { t: 'Kemarin saya masak nasi goreng, kata istri saya keasinan. Padahal dia yang naruh garam dua kali.', c: [['Terus Bapak bilang nggak?', '~geleng Nggak berani, {s}. Saya bilang enak, terus saya habisin.'], ['Resepnya apa sih, Pak?', 'Bawang putihnya yang banyak. Udah, itu doang rahasianya.']] }
  ],
  kevin: [
    { x: 'printer', t: 'Kak, maaf, ini printernya bunyi terus. Semua tombolnya udah aku pencet.', c: [['Nanti aku bilangin ke teknisi', 'Oke, Kak. Aku tungguin aja deh, takut makin parah.']] },
    { t: 'Kak, kalau manggil Pak Hendra itu cukup Pak aja ya?', c: [['Iya, Pak aja', 'Oh... tadi aku bilangnya Bapak Kepala Divisi. Beliau diem lama banget.'], ['Pak Hendra juga boleh', '~ya Oke, Kak. Aku catat.']] },
    { t: 'Kak, kalau di chat ditulis oke, terus pakai titik, itu marah nggak sih?', c: [['Nggak kok, biasa aja', 'Huh, syukurlah. Aku kepikiran dari semalam.'], ['Tergantung siapa yang nulis', 'Pak Hendra, Kak. Oke, titik. Gitu doang.']] },
    { t: 'Aku udah hafal nama orang satu lantai lho, Kak. Kecuali yang di pojok sana.', c: [['Yang pakai kacamata?', 'Iya! Udah dua kali kenalan, dua-duanya aku lupa.'], ['Aku juga nggak tahu namanya', 'Kakak kan udah lama di sini. Aku jadi tenang.']] }
  ],
  bram: [
    { t: '{n}. Laporan yang kemarin, halaman tiga, itu grafiknya kebalik.', c: [['Siap, Pak. Saya betulin', 'Habis makan aja. Nggak buru-buru kok.'], ['Kebaliknya gimana ya, Pak?', 'Harusnya naik, itu malah turun. Kaget saya bacanya.']] },
    { t: 'Kamu lihat kacamata saya nggak?', c: [['Itu lagi Bapak pakai', ['Oh iya, bener.', 'Pantesan dari tadi kelihatan jelas.']], ['Nggak lihat tuh, Pak', 'Padahal tadi saya taruh di sini.']] },
    { t: 'Anak saya minta ditemenin main gim. Saya kalah terus sama dia.', c: [['Gim apa, Pak?', 'Itu lho, yang bangun-bangun kotak. Rumah saya dibakar terus.'], ['Ya dilatih aja, Pak', 'Udah. Diam-diam, jam sebelas malam. Tetep aja kalah.']] },
    { t: 'Udah makan siang? Jangan cuma kopi.', c: [['Udah, Pak. Bapak sendiri?', 'Udah. Dibawain istri. Sayurnya banyak banget, tolong jangan bilang-bilang ya kalau nggak habis.'], ['Baru mau ini, Pak', '~ya Ya, makan dulu. Kerjaan nggak ke mana-mana.']] }
  ],
  wulan: [
    { t: 'Eh, tumben main ke sini. Biasanya anak Divisi Business mentok di pantry.', c: [['Lagi jalan-jalan, Mbak', 'Sini, sini. Mumpung lagi pada makan, kursinya kosong semua.'], ['Di sini adem ya', '~ya Iya kan? AC di sini paling bener. Tapi jangan bilang-bilang ya.']] },
    { t: 'Kamu ulang tahunnya bulan ini kan? Aku lihat di daftar.', c: [['Bulan depan, Mbak', 'Oh... berarti kuenya kecepetan. Pura-pura nggak denger ya.'], ['Iya, Mbak', 'Nah, bener kan. Kamu suka yang cokelat apa keju? Nanya aja kok, nggak ada apa-apa.']] },
    { t: 'Tanaman di pojok itu udah tiga kali aku ganti. Mati terus.', c: [['Kebanyakan air kali', 'Iya, ternyata yang nyiram empat orang. Nggak ada yang saling bilang.'], ['Pakai yang plastik aja', '~ketawa Yang plastik juga ada. Itu yang di sebelahnya. Disiram juga sama orang.']] }
  ],
  gilang: [
    { t: 'Bro, meja lo yang di sana kan? Dapet jendela dong. Iri gue.', c: [['Sini, tukeran aja', 'Serius? Gue pindahin barang sekarang nih. Eh, bercanda, barang gue banyak.'], ['Tapi silau lho', 'Oh iya ya. Ya udah deh, gue di sini aja.']] },
    { t: 'Gue baru gabung badminton kantor. Raket beli, sepatu beli, mainnya baru sekali.', c: [['Terus seru nggak mainnya?', 'Seru sih. Besoknya nggak bisa ngangkat sendok.'], ['Aku mau ikut dong', '~ya Ayo, Selasa malam. Itu juga kalau badan gue udah balik.']] },
    { t: 'Di sini nyari colokan rebutan. Udah kayak nyari kursi di kereta.', c: [['Bawa kabel roll aja', 'Gue bawa. Terus dipinjem. Terus nggak tahu ke mana.'], ['Di pantry banyak kok', 'Nah, itu. Nanti gue pindah ke sana aja pas sepi.']] }
  ],
  joko: [
    { t: 'Siang, {s}. Kartunya ditempel agak lama ya, mesinnya lagi lemot dari pagi.', c: [['Siap, Pak Joko', '~ya Monggo.'], ['Udah makan belum, Pak?', 'Nanti gantian, {s}. Nunggu yang satu balik dulu.']] },
    { t: 'Kemarin ada yang nyangkut di pintu putar, {s}. Eh, ternyata tasnya doang yang belum masuk.', c: [['Terus gimana, Pak?', 'Ya saya tarik pelan-pelan. Orangnya di dalam, tasnya di luar.'], ['Siapa tuh orangnya, Pak?', '~geleng Rahasia. Tapi orangnya dari lantai lima.']] },
    { t: 'Saya jaga di sini dari dua ribu sebelas. Pohon yang di depan itu dulu masih setinggi saya.', c: [['Wah, lama juga ya, Pak', '~ya Lama. Anak saya aja sekarang udah kuliah.'], ['Betah banget ya, Pak', 'Betah. Tiap hari ketemu orang, ceritanya nggak pernah sama.']] }
  ],
  maya: [
    { t: 'Siang. Mau keluar ya? Panasnya lagi nyengat lho, lewat yang ada pohonnya aja.', c: [['Sebentar doang kok', 'Oke. Hati-hati ya.'], ['Ada titipan nggak buat lantai lima?', 'Belum ada. Kalau paket biasanya abangnya nunggu di depan, nggak mau masuk.']] },
    { t: 'Aduh, kakiku pegel banget. Sepatunya baru.', c: [['Ganti sandal aja, Mbak', 'Ada sih di bawah meja. Tapi kalau pas ada direksi lewat gimana?'], ['Duduk dulu aja', 'Iya, ini juga duduknya nyuri-nyuri.']] },
    { t: 'Klinik sama koperasi sekarang di sini lho, sebelah sana. Dulu kan di lantai dua.', c: [['Terus lantai duanya jadi apa?', 'Jadi tempat anak-anak ICT. Servernya aja satu ruangan sendiri.'], ['Enak dong, jadi deket', '~ya Iya. Tiap sore aku beli kacang di koperasi.']] }
  ],
  rudi: [
    { t: 'Kak, lobi utama itu yang ini kan ya? Kata pelanggan saya, lobi yang ada air mancurnya.', c: [['Iya, yang ini, Mas', 'Wah, makasih, Kak. Saya udah muter dua kali.'], ['Air mancurnya di sana', 'Oh, itu. Berarti bener, tinggal orangnya aja belum turun.']] },
    { t: 'Panas banget ya, Kak. Boleh neduh di sini kan?', c: [['Boleh kok, Mas', 'Makasih ya, Kak. Yang jaga baik juga, tadi saya dikasih minum.'], ['Hari ini udah dapat berapa orderan?', 'Baru enam. Biasanya jam segini rame, kan jam makan siang.']] }
  ],
  tamu1: [
    { t: 'Permisi. Kalau mau ke lantai delapan lewat mana ya?', c: [['Liftnya sebelah sana, Pak', 'Harus pakai kartu ya? Oh, minta ke resepsionis dulu. Makasih ya, Dik.'], ['Bapak sudah ada janji?', 'Sudah, jam satu. Saya kepagian nih, macetnya nggak separah yang saya kira.']] }
  ],
  tamu2: [
    { t: 'Kak, maaf. Kakak kerja di sini ya? Aku mau wawancara jam satu.', c: [['Semangat ya', 'Makasih, Kak. Tanganku dingin banget dari tadi.'], ['Wawancara buat posisi apa?', 'Admin. Yang wawancara namanya Kak Nadine. Orangnya galak nggak, Kak?']] },
    { t: 'Aku udah minum dua botol, sekarang jadi pengin ke toilet terus.', c: [['Toiletnya di sebelah sana', 'Oh iya. Boleh titip map aku sebentar nggak? Eh, nggak jadi deh, aku bawa aja.'], ['Tarik napas dulu, pelan-pelan', '~ya Iya, iya. Oke.']] }
  ],
  tamu3: [
    { t: 'Mesinnya lama banget mikirnya. Padahal saya cuma mau ambil lima puluh ribu.', c: [['Coba yang sebelah, Pak', 'Yang itu kosong, tadi udah saya coba.'], ['Sabar ya, Pak', '~ya Iya, ini juga saya udah pasrah.']] }
  ],
  abun: [
    { t: 'Eh, Kak, maaf. Kalau mau fotokopi di lantai berapa ya?', c: [['Lantai lima, sebelah pantry', 'Oh, pantesan. Dari tadi aku nanya di lantai dua, malah disuruh restart.'], ['Mau aku anterin?', 'Nggak usah, Kak, makasih. Aku lagi ngafalin jalan nih.']] },
    { t: 'Aku lagi belajar ngapalin nama orang, Kak. Hari ini targetnya lima.', c: [['Udah dapat berapa?', 'Baru tiga. Sisanya kembar, aku nyerah deh.'], ['Namaku udah inget belum?', ['{p}, kan?', '~ya Aman. Aku tulis di tangan soalnya.']]] },
    { t: 'Kak, katanya di belakang ada kantin ya? Sotonya enak. Bener nggak sih?', c: [['Bener. Sambelnya hati-hati', '~ya Siap. Berarti sambelnya satu sendok aja ya.'], ['Kamu belum pernah ke sana?', 'Belum, Kak. Tiap mau ke sana, ada aja yang manggil.']], bila: S => !S.clear?.demo },
    { t: 'Kunci kotak saran sekarang aku yang pegang lho, Kak. Dibukanya tiap Jumat.', c: [['Isinya apa aja?', ['Kebanyakan sih soal AC.', 'Sama ada satu orang, tiap minggu nulis, semangat ya. Nggak tahu buat siapa.']], ['Aku mau nitip saran', '~ya Masukin aja, Kak. Pasti dibaca kok.']], bila: S => S.clear?.demo },
    { t: 'Kak, kalau ke Empang, lewat pintu belakang aja. Udah dibuka terus kok.', c: [['Oke, makasih ya', '~ya Sama-sama, Kak. Salam ya buat Bu Nur.'], ['Nggak ada kertasnya lagi?', '~geleng Udah nggak ada. Aku cek tiap sore sekarang.']], bila: S => S.clear?.demo }
  ],
  salim: [
    { t: 'Assalamualaikum. Mampir, Nak? Sandalnya ditaruh di rak ya, biar nggak keinjek.', c: [['Waalaikumsalam, Pak', '~ya Monggo. Duduk-duduk dulu di serambi juga boleh. Adem.'], ['Sejuk ya di sini', 'Iya, anginnya lewat terus. Banyak yang ke sini, niatnya duduk, malah ketiduran.']] },
    { t: 'Tempat wudhunya di sebelah sana, Nak. Keran nomor tiga agak seret, pakai yang lain aja.', c: [['Makasih, Pak', '~ya Sama-sama.'], ['Huruf emasnya baru ya, Pak?', 'Baru dilap. Dua hari, tiga orang. Kinclong kan?']] }
  ],
  bagus: [
    { t: 'Halo, helpdesk. Eh, orangnya langsung datang. Tumben.', c: [['Mampir aja, Mas', 'Boleh, boleh. Tapi jangan pegang apa-apa ya. Tadi ada yang nyender, terus lampunya mati semua.'], ['Lagi rame, Mas?', 'Lumayan. Dua puluh laporan, delapan belasnya lupa kata sandi.']] },
    { t: 'Kalau komputer kamu lemot, tutup dulu tab-nya. Kemarin ada yang buka sembilan puluh.', c: [['Itu kayaknya aku deh', '~ketawa Bukan, yang itu orang lantai tiga. Kamu cuma empat puluh.'], ['Oke siap, Mas', '~ya Nah, gitu. Enak kan ngomongnya?']] }
  ],
  rani: [
    { t: 'Ssst. Aku lagi mindahin data. Jangan sampai ada yang nyenggol meja.', c: [['Masih berapa lama lagi?', 'Tulisannya sih dua menit. Dari setengah jam yang lalu.'], ['Aku mundur pelan-pelan ya', '~ya Makasih ya. Kamu pengertian banget.']] },
    { t: 'Kamu dari lantai lima ya? Kerupuknya masih ada nggak, yang di atas kulkas?', c: [['Masih banyak kok', 'Sip. Nanti sore aku pura-pura ngecek kabel di sana.'], ['Tinggal remahannya doang', 'Yah. Ya udah, aku nyusul kalau udah diisi lagi.']] }
  ],
  ratna: [{ t: 'Gedungnya adem ya. Kalau di Surabaya, jam segini saya udah meleleh.', c: [['Betah-betahin ya di sini, Bu', '~ketawa Boleh. Asal ada kerupuknya.']] }],
  intan: [{ t: 'Siang, Kak. Mau lihat-lihat? Boleh kok, nggak harus beli.' }],
  sinta: [{ t: 'Selamat siang, selamat datang di Laswon. Dilihat-lihat dulu aja, Kak.' }, { t: 'Roti cokelatnya baru datang lho, Kak. Masih empuk.' }, { t: 'Jam segini rame terus, Kak. Kakak yang ke berapa ya, aku udah nggak ngitung.' }],
  nur: [
    { t: 'Sotonya mau yang daging, babat, apa paru? Semuanya enak, wong Ibu yang masak.', c: [['Yang paling laku apa, Bu?', 'Yang paling laku kerupuknya. Sotonya cuma alasan.'], ['Bu Nur dari jam berapa di sini?', ['Dari subuh. Kuahnya sih udah dari kemarin sore.', 'Makin lama makin enak. Kayak Ibu.']]] },
    { t: 'Kalau ada yang bilang soto Ibu keasinan, itu air matanya sendiri. Kebanyakan sambel.', c: [['Itu saya, Bu, kemarin', 'Tuh, kan. Ibu udah bilang, satu sendok aja.'], ['Sambelnya sepedes apa sih, Bu?', 'Zoel itu sekali nyoba, langsung diem setengah jam. Enak, sepi.']] }
  ],
  min: [
    { t: 'Mie ayam, Kak? Baksonya baru diangkat nih. Masih muter-muter di panci.', c: [['Udah kenyang, Pak', '~ya Ya udah, duduk aja dulu. Sejam lagi juga laper.'], ['Ramean mana sama Bu Nur, Pak?', ['Ssst, jangan kenceng-kenceng.', 'Ramean dia. Tapi yang antre di dia, ngobrolnya sama saya.']]] },
    { t: 'Dulu di sini beneran empang, Kak. Lelenya segede paha. Terus dibikin kantin.', c: [['Lelenya pada ke mana, Pak?', 'Tuh, di sebelah. Pecel lele. Ya bukan yang itu juga sih.'], ['Oh, makanya namanya Empang ya', '~ya Nah, iya. Padahal di papan resminya Kantin Gedung A. Nggak ada yang nyebut begitu.']] }
  ],
  udin: [{ t: 'Pentolnya, Kak? Baru mateng nih, masih ngebul.' }, { t: 'Mau yang pedes apa yang biasa, Kak? Sambelnya bikinan istri saya lho.' }]
};
// what people mutter while you walk past (spoken, no text)
export const GUMAM = {
  ratih: ['Hmm, enak juga ini.', 'Aduh, lupa bawa sendok.', 'Iya, nanti aku kirim ya.'], dimas: ['Yah, meleset.', 'Lima menit lagi deh.', 'Eh, itu tadi offside kan?'], yoga: ['Lho, kok angkanya beda lagi.', 'Di sana mendung nggak ya?'], lestari: ['Suratnya tadi Ibu taruh di mana ya?', 'Halo, iya, dengan Lestari.'], nadine: ['Oke, terkirim.', 'Satu lagi, habis itu makan.'], tasya: ['Ih, bagus yang ini.', 'Bentar, gue balas dulu.'], ujang: ['Permisi ya, lantainya masih basah.', 'Tinggal yang ini, terus beres deh.'], kevin: ['Kok bunyi lagi sih.', 'Ini tombol buat apa ya?'], bram: ['Hmm. Ini harusnya naik.', 'Kacamata saya di mana ya?'],
  nur: ['Kuahnya jangan pelit-pelit ya.', 'Tadi mejanya nomor berapa ya?', 'Sebentar ya, bihunnya lagi direndam.'], min: ['Bakso dua, mie tiga. Eh, kebalik.', 'Awas panas, awas panas.'], wulan: ['Yang ini udah, yang ini belum.', 'Ini siapa lagi yang nyiram.'], gilang: ['Bentar, bentar, dikit lagi.', 'Colokannya di mana sih?'], joko: ['Silakan, kartunya ditempel ya.', 'Siang, Pak. Monggo.'], maya: ['Selamat siang, ada yang bisa dibantu?', 'Baik, silakan ditunggu ya.'], rudi: ['Iya, Kak, saya udah di depan.', 'Yang ada air mancurnya, Kak.'], tamu1: ['Lantai delapan ya, delapan.'], tamu2: ['Perkenalkan, nama saya Dinda.', 'Tenang, tenang.'], tamu3: ['Ini mesin lama banget.'], salim: ['Alhamdulillah, adem.', 'Sandalnya dirapiin dulu ya.'], bagus: ['Udah dicoba dimatiin dulu, Kak?', 'Oke, tiketnya saya bikinin ya.'], rani: ['Sembilan puluh sembilan persen... ayo dong.'], sinta: ['Selamat datang di Laswon.', 'Ada lagi, Kak?'], udin: ['Pentol, pentol. Masih anget.'], ratna: ['Wah, luas juga ya.']
};
// Kerupuk round on the first day
export const BAGI = {
  ratih: { t: 'Wah, kerupuk! Sini, sini.', a: 'Pas banget, sayurku kuahnya banyak. Eh, kamu tadi berangkat jam berapa?', c: [['Jam setengah enam', 'Pagi amat. Jam setengah enam aku masih ngobrol sama bantal.'], ['Jam tujuh, macet', 'Di tol ya? Aku juga kejebak, sampai hafal pelat mobil depan.']] },
  dimas: { t: 'Kok lo tahu aja gue laper.', a: 'Kerupuk gini paling enak dicelup ke kuah soto. Lo pernah coba nggak?', c: [['Pernah, enak', '~ya Nah, kita sealiran.'], ['Nanti lembek dong', 'Ya makannya cepetan. Hidup jangan dibikin susah.']] },
  yoga: { t: 'Boleh. Satu aja.', a: 'Hmm, renyah. Eh, dua deh.', c: [['Ambil aja semuanya', '~geleng Jangan, nanti gue nggak bisa berhenti.'], ['Katanya satu aja', 'Itu kan tadi. Sebelum gue tahu rasanya.']] },
  lestari: { t: 'Ya ampun, makasih ya, Nak.', a: 'Dulu kalau Ibu makan kerupuk, bunyinya sampai ketahuan bos. Sekarang bosnya ikut makan.', c: [['Pak Hendra juga suka, Bu?', 'Suka. Tiap jam tiga alasannya ambil minum.'], ['Ya kerupuk kan emang bunyi, Bu', '~ketawa Iya ya. Yang nggak bunyi malah melempem.']] },
  nadine: { t: 'Taruh situ aja ya. Makasih.', a: 'Buat nemenin yoghurt nanti. Aneh ya? Tapi enak lho, serius.', c: [['Hah, kerupuk sama yoghurt?', 'Asin, asem, renyah. Coba dulu, baru ngeledek.'], ['Aku nggak berani', '~ketawa Ya udah, semuanya buat aku.']] },
  tasya: { t: 'Yes! Gue belum makan apa-apa dari tadi.', a: 'Bentar, jangan dimakan dulu. Gue foto. Udah. Sekarang boleh.', c: [['Kerupuk doang pakai difoto?', 'Cahayanya lagi bagus nih.'], ['Jangan lupa tag aku ya', 'Siap. Tulisannya, kerupuk dari sultan.']] },
  ujang: { t: 'Lho, kok malah saya yang ditawarin.', a: 'Ini belinya deket stasiun, {s}. Yang jual orangnya lucu, tiap beli dua dikasih tiga.', c: [['Kok bisa gitu?', '~ketawa Katanya dia nggak bisa ngitung. Saya bilang, jangan belajar.'], ['Besok aku yang beli deh, Pak', '~ya Siap. Bilang aja dari Acil, nanti dikasih empat.']] },
  kevin: { t: 'Makasih, Kak. Boleh dua nggak?', a: 'Kak, bunyinya kenceng banget ya kalau ruangannya sepi.', c: [['Diemut dulu aja', 'Malah lengket di gigi, Kak.'], ['Biarin, kan jam istirahat', 'Oh iya ya. Ya udah, aku kunyah yang kenceng.']] },
  wulan: { t: 'Ih, sampai dianterin ke sini. Makasih ya.', a: 'Orang Divisi Human kalau ke pantry malu-malu. Padahal yang ngabisin kerupuk ya kita juga.', c: [['Nah, ketahuan deh', '~ketawa Jangan bilang Pak Acil ya.'], ['Ambil lagi, Mbak', 'Satu lagi ya. Buat Gilang. Eh, buat aku aja deh.']] },
  gilang: { t: 'Wih, delivery.', a: 'Bintang lima buat kurirnya. Tip-nya nanti ya, akhir bulan.', c: [['Aku tunggu lho', 'Tunggu aja. Gue orangnya pelupa kok.'], ['Gratis kok', 'Nah, ini baru temen.']] }
};
// Whispered conversations while Pak Acil walks about on his last day
export const GOSIP = {
  ratih: { t: 'Udah dikasih tahu Nadine belum? Sini, deketan.', a: ['Uangnya udah kumpul. Semua ikut, sampai Maik juga.', 'Jadi, Pak Acil mau buka warkop. Warung kopi beneran, di Citayam.', 'Katanya Sabtu ini udah mulai jualan. Istrinya yang bikin gorengan.', 'Kita kasih apa ya, yang kepakai buat warungnya?'], c: 'Pak Acil mau buka warung kopi di Citayam, mulai Sabtu ini.', far: [6.1, 2.6], near: [6.1, -2.7] },
  dimas: { t: 'Ngomongnya pelan-pelan. Gue nggak jago akting.', a: ['Gue sempat kepikiran beliin mesin kopi. Terus gue lihat harganya.', 'Nggak jadi.', 'Kursi plastik? Katanya udah punya dua lusin, bekas hajatan.', 'Coba tanya Yoga deh. Dia yang suka ngopi sore bareng beliau.'], c: 'Kursi sudah punya. Kata Zoel, coba tanya Yoga.', far: [2.4, 2.6], near: [-2.3, -.9] },
  yoga: { t: 'Soal Pak Acil ya. Iya, gue udah denger.', a: ['Kemarin gue diajak nyicipin racikan kopinya. Enak, serius.', 'Warungnya udah beliau gambar sendiri. Meja di sini, kompor di situ.', 'Tapi gue lihat ada daftar yang dicoret-coret. Kayaknya masih ada yang kurang.', 'Kertasnya tadi dibuang ke tempat sampah. Meleset lagi.'], c: 'Ada kertas daftar barang warung di dekat tempat sampah.', far: [6.1, 2.4], near: [6.15, -4.7] },
  lestari: { t: 'Sini, duduk dulu, Nak. Suaranya dikecilin ya.', a: ['Namanya Warkop Acil. Ibu lho yang ngetikin menunya, semalam.', 'Ada kopi item, kopi susu, sama es teh. Gorengannya lima macam.', 'Ibu usul ada menu sehat, eh, beliau ketawa lama banget.', 'Pokoknya Sabtu kita semua ke sana ya. Mejanya udah Ibu pesenin.'], c: 'Namanya Warkop Acil. Bu Lestari yang mengetik menunya.', far: [-1.25, 2.6], near: [-1.25, -4.2] }
};
export const GANTI = ['Iya, AC-nya dingin banget ya hari ini.', 'Eh, parkiran bawah tadi penuh nggak?', 'Warteg yang di belakang masih buka nggak sih?', 'Katanya besok hujan lagi.', 'Jadi rapatnya dipindah hari Selasa?'];
export const PERGOK = ['Lho, kok saya datang pada diem?', 'Lagi ngomongin saya ya? Yang bagus-bagus kan?', 'Hayo, rahasia apaan nih?'];
export const SAMPAH = [['Kulit pisang', 0, '<path d="M20 60c18 22 52 20 62-14 3-10-4-14-8-6C66 60 44 66 26 52c-7-5-12 2-6 8z" fill="#f2c93a"/><path d="M78 40l6-10" stroke="#6b4a1c" stroke-width="6"/>'], ['Botol air mineral', 1, '<path d="M42 12h16v10l6 12v48a6 6 0 01-6 6H42a6 6 0 01-6-6V34l6-12z" fill="#9fd3ea"/><path d="M36 48h28v18H36z" fill="#2f7fae"/><path d="M42 10h16v8H42z" fill="#d5432c"/>'], ['Kertas bekas print', 2, '<path d="M24 12h40l14 14v62H24z" fill="#f6f1e4"/><path d="M34 36h34M34 48h34M34 60h22" stroke="#8b8474" stroke-width="5"/>'], ['Bungkus kopi sachet', 1, '<path d="M28 16h44v68H28z" fill="#7a2c18"/><path d="M28 16h44v10H28zM28 74h44v10H28z" fill="#f5b733"/><ellipse cx="50" cy="50" rx="13" ry="17" fill="#f6e2b8"/><path d="M50 34c-6 12 6 20 0 32" stroke="#7a2c18" stroke-width="4" fill="none"/>'], ['Nasi sisa', 0, '<path d="M16 48h68c0 24-14 36-34 36S16 72 16 48z" fill="#d5432c"/><path d="M22 48c4-22 52-24 56 0z" fill="#fbf8ee"/>'], ['Kardus martabak', 2, '<path d="M14 36l36-14 36 14v42l-36 12-36-12z" fill="#c08a4e"/><path d="M14 36l36 12 36-12M50 48v42" stroke="#7d5427" stroke-width="4" fill="none"/>'], ['Ampas kopi', 0, '<path d="M22 40h56l-10 44H32z" fill="#f6f1e4"/><ellipse cx="50" cy="40" rx="28" ry="10" fill="#4a2a16"/>'], ['Gelas plastik es teh', 1, '<path d="M28 28h44l-7 60H35z" fill="#cfe6e4"/><path d="M31 52h38l-4 36H35z" fill="#b9682c"/><path d="M52 6l-3 60" stroke="#d5432c" stroke-width="6"/>'], ['Amplop bekas', 2, '<path d="M14 26h72v50H14z" fill="#f6f1e4"/><path d="M14 26l36 28 36-28" stroke="#24564a" stroke-width="5" fill="none"/>'], ['Tulang ayam', 0, '<path d="M30 70l40-40" stroke="#f2e6cc" stroke-width="12"/><circle cx="26" cy="68" r="9" fill="#f2e6cc"/><circle cx="34" cy="77" r="9" fill="#f2e6cc"/><circle cx="66" cy="24" r="9" fill="#f2e6cc"/><circle cx="76" cy="32" r="9" fill="#f2e6cc"/>']];
export const ACH = { dengar: ['Pendengar yang baik', 'Dengerin orang sampai selesai, nggak dipotong sekali pun'], pintu: ['Jalan pintas', 'Lewat pintu belakang ke Empang'], soto: ['Langganan Empang', 'Makan soto Bu Nur di Kantin Empang'], ikan: ['Kenal Direktur', 'Kasih makan ikan di kolam Empang'], motor: ['Pinjam motor', 'Naik motor Mas Rudi keliling kantor'], kuah: ['Kuahnya utuh', 'Antar semua pesanan tanpa banyak tumpah'], ring: ['Dari jauh, masuk', 'Dapat sepuluh poin atau lebih di lapangan basket'], bulu: ['Jago kampung', 'Menang main bulu tangkis'], makan: ['Bekal habis', 'Makan siang sampai nggak bersisa'], jujur: ['Langsung bayar', 'Isi kas kerupuk waktu ambil'], bagi: ['Bagi-bagi kerupuk', 'Kasih kerupuk ke tiga orang'], kopi: ['Kopi pas', 'Airnya pas, gulanya pas'], senyap: ['Suara pelan', 'Dengar satu cerita tanpa ketahuan'], detektif: ['Detektif pantry', 'Tebak pelaku yoghurt sekali jawab'], ingat: ['Hafal pesanan', 'Semua minuman benar tanpa tertukar'], denah: ['Meja rapi', 'Atur kursi ruang rapat sekali coba'], parkir: ['Kiri, kiri, stop', 'Pandu mobil masuk garis dengan pas'], kabel: ['Tukang kabel', 'Sambungkan semua kabel server'], sinyal: ['Pemburu sinyal', 'Temukan sumber Wi-Fi yang mati'], lomba: ['Juara antardivisi', 'Bawa Divisi Business menang di hari lomba'], nasi: ['Tangan ringan', 'Bagikan nasi kotak tanpa salah'], sandal: ['Sepasang lagi', 'Pasangkan semua sandal di masjid'], lembur: ['Bukan hantu', 'Temukan semua sumber suara malam-malam'], lempar: ['Masuk tanpa ring', 'Lima lemparan kertas masuk'], hangat: ['Warkop Acil', 'Tamatkan hari terakhir Pak Acil'], pilah: ['Hafal tiga lubang', 'Pilah semua sampah tanpa salah'], turun: ['Cari angin', 'Keluar gedung di jam istirahat'], tap: ['Sekali tempel', 'Lewat gerbang tanpa ditolak mesin'], pentol: ['Lima dari lima', 'Tusuk pentol tanpa meleset'], buku: ['Buku buat orang lain', 'Taruh satu buku di kotak hijau'], printer: ['Printer hidup lagi', 'Bantu Maik cabut kertas'], suit: ['Menang suit', 'Kalahkan Zoel'], galon: ['Galon penyok', 'Selesaikan urusan galon sama Zoel'], zombi: ['Semua kenyang', 'Tahan empat gelombang di lobi'], telang: ['Buat yang jaga malam', 'Tamatkan cerita Botol Paling Belakang'], acc: ['Semua di-ACC', 'Bereskan semua revisi sampai Si Lembur duduk'], wudhu: ['Seger', 'Wudhu sampai selesai di Masjid Nurul Iman'], kilau: ['Kilau semua', 'Lihat enam ukuran emas dari dekat'], tidur: ['Merem sebentar', 'Tidur siang di sofa'], arcade: ['Tangan cepat', 'Skor 20 di Tangkap Kerupuk'], roti: ['Roti garing', 'Panggang roti pas matang'], seni: ['Coret-coret', 'Gambar di papan tulis'], foto: ['Kenang-kenangan', 'Ambil satu foto'], emas: ['Dua belas kerupuk emas', 'Temukan semuanya di dua lantai'] };
