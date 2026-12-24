// People, conversations and missions. Everyone here is made up.
// {s} = Mas/Mbak, {n} = the player's name, {p} = short name. "@id " switches speaker, "~aksi " adds a gesture.
export const NPC = {
  ratih: { name: 'Ratih', job: 'Keuangan', sex: 'f', pitch: 1.02, seat: 27, table: 1 },
  dimas: { name: 'Dimas', job: 'Pengadaan', sex: 'm', pitch: 1.0, seat: 37, look: [-5.6, 1.4, -1.55] },
  yoga: { name: 'Yoga', job: 'Analis', sex: 'm', pitch: .9, pos: [5.3, -6.2, Math.PI], lean: 1 },
  lestari: { name: 'Bu Lestari', job: 'Sekretariat', sex: 'f', pitch: .88, seat: 7, table: 1 },
  nadine: { name: 'Nadine', job: 'SDM', sex: 'f', pitch: 1.12, seat: 21, table: 1 },
  tasya: { name: 'Tasya', job: 'Komunikasi', sex: 'f', pitch: 1.07, seat: 12, table: 1 },
  ujang: { name: 'Pak Ujang', job: 'Pramubakti', sex: 'm', pitch: .84, pos: [2.95, -5.35, 0.25] },
  kevin: { name: 'Kevin', job: 'Magang', sex: 'm', pitch: 1.12, pos: [-13.95, -2.85, Math.PI / 2] },
  joko: { lv: 1, name: 'Pak Joko', job: 'Satpam', sex: 'm', pitch: .8, pos: [-7.7, -7.35, 1.9] },
  maya: { lv: 1, name: 'Maya', job: 'Resepsionis', sex: 'f', pitch: 1.08, pos: [-7.62, -2.0, Math.PI / 2] },
  sinta: { lv: 1, name: 'Sinta', job: 'Kasir Pojok 24', sex: 'f', pitch: 1.14, pos: [16.6, 25.75, Math.PI] },
  rudi: { lv: 1, name: 'Mas Rudi', job: 'Ojek online', sex: 'm', pitch: .96, pos: [-8.9, 12.6, .9], ps: 'phone' },
  udin: { lv: 1, name: 'Mang Udin', job: 'Penjual pentol', sex: 'm', pitch: .86, pos: [11.0, 12.95, Math.PI] },
  tamu1: { lv: 1, name: 'Pak Anwar', job: 'Tamu', sex: 'm', pitch: .92, pos: [-2.6, -3.4, 2.6], walk: 1 },
  tamu2: { lv: 1, name: 'Dinda', job: 'Mau wawancara', sex: 'f', pitch: 1.1, seat: 1, ps1: 1 },
  tamu3: { lv: 1, name: 'Pak Hendra', job: 'Antre ATM', sex: 'm', pitch: .84, pos: [8.02, 1.8, Math.PI / 2] },
  bram: { name: 'Pak Bram', job: 'Kepala Divisi', sex: 'm', pitch: .74, pos: [-15, 2.6, 1.57], boss: 1 }
};
// Small talk. s: 1 before you know, 2 while everyone keeps the secret, 3 after the farewell, 0 any time. c: [what you say, what they answer].
export const CHAT = {
  ratih: [
    { s: 1, t: 'Eh, udah makan? Aku baru mulai nih, tadi antre microwave dulu.', c: [['Belum, mau ambil bekal', 'Buruan gih, bentar lagi yang dari lantai empat pada numpang ke sini.'], ['Udah, kenyang', 'Cepet amat. Kamu tuh makannya dikunyah nggak sih?']] },
    { s: 1, t: 'Reimburse bensin kamu udah aku proses ya. Paling Senin masuk.', c: [['Makasih ya, Tih', '~ya Sama-sama. Lain kali struknya difoto dulu, yang kemarin udah pudar banget.'], ['Yang bulan lalu udah juga?', ['Bulan lalu... bentar.', 'Oh, itu kurang tanda tangan atasan. Nanti aku WA formnya ya.']]] },
    { s: 1, t: 'Anakku semalam batuk terus, aku cuma tidur tiga jam.', c: [['Udah dibawa ke dokter?', 'Udah, tadi pagi sama neneknya. Katanya cuma virus, disuruh banyak minum aja.'], ['Mau aku bikinin kopi?', 'Ih, baik banget. Nanti deh, habis ini aku bikin sendiri.']] },
    { s: 2, t: 'Uangnya aku yang pegang ya. Ngomongnya jangan keras-keras, beliau suka tiba-tiba udah di belakang.', c: [['Kurang berapa?', 'Malah lebih. Pak Bram tadi nambahin, tapi aku disuruh nggak bilang-bilang. Eh.'], ['Siap', '~ya Sip.']] },
    { s: 3, t: 'Mataku masih bengkak nggak? Habis ini aku mau telepon bank.', c: [['Dikit', 'Aduh. Ya udahlah, kan cuma telepon.'], ['Nggak kok', '~ketawa Bohong banget. Tapi makasih.']] },
    { s: 3, t: 'Rini udah aku telepon barusan. Dia nangis juga di sana.', c: [['Soal uang kuliahnya?', 'Iya. Katanya nanti kalau udah lulus mau main ke sini, mau kenalan sama kita semua.'], ['Pak Ujang tahu?', 'Belum. Biar anaknya aja yang cerita di rumah.']] }
  ],
  dimas: [
    { s: 1, t: 'Duduk, {p}. Gue lagi ngadem, AC di meja gue mati.', x: 'suit', c: [['Udah lapor teknisi?', ['Udah dari Senin. Katanya nunggu spare part.', '~angkat Terus yang harus mesenin spare part-nya ternyata gue.']], ['Duluan ya', '~ya Yo.']] },
    { s: 1, t: 'Semalam nonton bola nggak? Gue ketiduran pas babak kedua.', x: 'suit', c: [['Nonton. Kalah dua kosong', 'Yah. Untung gue tidur.'], ['Nggak, lembur', 'Serius? Sampai jam berapa? Jangan sering-sering, {p}.']] },
    { s: 1, t: 'Gue lagi nyoba nggak makan gorengan. Udah tiga hari.', x: 'suit', c: [['Kuat juga', 'Tiga hari doang. Bau tempe dari pantry tuh yang berat.'], ['Kerupuk itungannya gorengan nggak?', '~ketawa Jangan gitu lah. Gue baru mau ambil.']] },
    { s: 2, t: 'Gue kebagian jagain biar beliau nggak masuk 5A dulu. Dari tadi pura-pura nonton.', x: 'suit', c: [['Kelihatan pura-puranya', 'Emang iya? TV-nya mati ya dari tadi?'], ['Aman?', '~ya Aman. Tadi beliau cuma lewat bawa pel.']] },
    { s: 3, t: 'Tulisan gue di gelas tadi beneran sejelek itu ya?', x: 'suit', c: [['Jelek, tapi kebaca', 'Ya udah. Yang penting kebaca.'], ['Paling jelek', '~ketawa Spidolnya licin, sumpah.']] },
    { s: 3, t: 'Jaketnya Pak Ujang masih di gue. Yang dipakai nyelimutin gue waktu itu.', x: 'suit', c: [['Balikin sebelum jam lima', '~ya Iya, ini udah gue lipat. Tinggal berani ngomongnya aja.'], ['Disimpan aja', 'Nggak ah. Nanti beliau pulang naik motor kedinginan.']] }
  ],
  yoga: [
    { s: 1, t: 'Nanti sore hujan nggak ya. Gue nggak bawa jas hujan.', c: [['Kayaknya hujan', 'Padahal sekarang terang gini. Ya udah, gue pulang tenggo.'], ['Pulang naik kereta aja', 'Terus motor gue nginep di sini. Nggak deh.']] },
    { s: 1, t: 'Kalau lagi mentok gue larinya ke sini. Lihatin atap orang.', c: [['Mentok di mana?', 'Angka produksinya beda di dua file. Yang salah yang mana, gue belum tahu.'], ['Enak ya, adem', 'Jam segini doang. Jam dua mataharinya udah masuk.']] },
    { s: 2, t: 'Beliau tadi lewat sini dua kali. Kayaknya ngerasa deh kita aneh.', c: [['Muka kamu biasa aja', 'Ini udah biasa banget, {p}. Emang begini dari sananya.'], ['Bentar lagi kok', '~ya Oke. Colek gue kalau udah mulai.']] },
    { s: 3, t: 'Nanti jam tiga gue ngeteh sendirian dong.', c: [['Aku temenin', ['~ya Boleh.', 'Tehnya yang kotak hijau. Jangan lama-lama nyelupnya, kata beliau nanti sepet.']], ['Pak Ujang masih sampai jam lima kan?', 'Oh iya. Berarti masih sempat sekali lagi.']] }
  ],
  lestari: [
    { s: 1, t: 'Makan yang bener ya, Nak. Kemarin Ibu lihat kamu makan mi cup doang.', c: [['Kemarin buru-buru, Bu', 'Besok bawa dari rumah. Nasinya masak malam, paginya tinggal goreng telur.'], ['Ibu bawa apa hari ini?', 'Rendang, sisa arisan. Kalau mau, di kulkas masih ada. Yang ada tulisan Ibu.']] },
    { s: 1, t: 'Kalau nanti ada surat dari lantai enam, tolong taruh di meja Ibu ya. Ditungguin dari pagi.', c: [['Iya, Bu', '~ya Makasih ya, Nak.'], ['Surat apa, Bu?', 'Undangan. Suratnya selembar, yang tanda tangan lima orang.']] },
    { s: 2, t: 'Ibu lihat beliau ngepel dari tadi, pengin Ibu suruh duduk rasanya.', c: [['Jangan dulu, Bu', '~ya Iya, iya. Ibu diem aja ini.'], ['Ibu nggak apa-apa?', 'Nggak apa-apa. Cuma ya... dua puluh tahun itu lama lho, Nak.']] },
    { s: 3, t: 'Rumah Pak Ujang itu di Citayam, dekat stasiun. Bulan depan kita main ya.', c: [['Ayo, Bu. Naik kereta', 'Nah iya, naik kereta aja. Ibu bawa rendang.'], ['Ibu yang atur ya', '~ketawa Kalian ini. Ya udah, Ibu yang atur.']] }
  ],
  nadine: [
    { s: 1, t: 'Bentar ya, aku balas satu email lagi. Satu aja.', c: [['Santai', 'Makasih. Aku belum berdiri dari sini dari jam sembilan.'], ['Udah makan belum?', 'Udah. Biskuit.']] },
    { s: 1, t: 'Kamu lihat charger laptop nggak? Yang kabelnya diselotip.', c: [['Di ruang 5A kayaknya', 'Oh iya, tadi pagi. Nanti aku ambil deh, baterainya masih setengah.'], ['Pinjam punyaku dulu', 'Boleh? Makasih ya. Nanti sore aku balikin.']] },
    { s: 2, t: 'Aku deg-degan. Beliau tadi nanya berkasnya kurang apa lagi.', c: [['Terus kamu jawab apa?', 'Aku bilang kurang fotokopi KTP. Padahal udah ada.'], ['Tenang, bentar lagi', '~ya Iya. Iya, bentar lagi.']] },
    { s: 3, t: 'Akhirnya aku bisa makan. Dari pagi perutku nggak enak mikirin ini.', c: [['Mau aku ambilin nasi?', 'Nggak usah, aku mau jalan. Pegel duduk terus.'], ['Kamu hebat hari ini', '~geleng Nggak ah. Kalian yang ribut ke sana kemari.']] }
  ],
  tasya: [
    { s: 1, t: 'Bantuin pilih dong. Fotonya bagusan yang ini atau yang ini?', c: [['Yang kiri', 'Sama! Tapi kata bos gue yang kanan. Ya udah, yang kanan.'], ['Dua-duanya sama', '~ketawa Beda, ih. Yang ini jendelanya kebuka.']] },
    { s: 1, t: 'Gue pengin turun beli es kopi, tapi males antre lift.', c: [['Lewat tangga aja', 'Lima lantai? Nggak, makasih.'], ['Nanti aku titipin deh', 'Beneran ya? Gue tagih lho.']] },
    { s: 2, t: 'Kartunya udah gue tulis tiga kali, salah mulu. Tulis nama lengkap beliau atau Pak Ujang aja?', c: [['Pak Ujang aja', '~ya Iya ya. Kalau lengkap kayak surat panggilan.'], ['Nama lengkap', 'Hmm. Gue tanya Nadine dulu deh ejaannya.']] },
    { s: 3, t: 'Fotonya bagus-bagus. Yang beliau ketawa itu gue jadiin wallpaper.', c: [['Kirim ke aku juga', 'Udah di grup. Yang nomor tiga lo merem.'], ['Beliau udah lihat?', 'Udah. Katanya kok saya gendut ya, {s}. Gemes.']] }
  ],
  ujang: [
    { s: 1, t: 'Eh, {s} {n}. Udah makan belum? Nasi di magic com masih banyak kalau kurang.', c: [['Udah, Pak. Makasih', '~ya Syukur. Jangan telat-telat, nanti maagnya kambuh lagi.'], ['Bapak sendiri udah?', 'Saya nanti aja jam satu. Jam segini mejanya penuh.']] },
    { s: 1, t: 'Keran yang kiri jangan diputar kenceng-kenceng ya, {s}. Udah saya ganti karetnya, tapi masih suka netes.', c: [['Nanti aku kasih tahu yang lain', '~ya Nah iya, tolong ya. Saya takutnya nanti nggak ada yang tahu.'], ['Kok Bapak yang benerin?', 'Nunggu orang gedung lama. Cuma karet kok, di depan stasiun tiga ribuan.']] },
    { s: 1, t: 'Gula sama teh cadangan ada di lemari bawah. Kuncinya saya gantung di samping kulkas.', c: [['Baru tahu aku', 'Makanya saya kasih tahu.'], ['Tumben dikasih tahu, Pak', ['Ya...', 'Biar ada yang tahu aja.']]] },
    { s: 2, t: 'Dari tadi orang-orang kok pada bisik-bisik ya, {s}. Ada apa sih?', c: [['AC-nya kedinginan, Pak', ['Hah? Apa hubungannya.', 'Ya udah, nanti saya kecilin.']], ['Nggak ada apa-apa kok', 'Hmm. Kalau saya ada salah, ngomong aja ya, {s}.']] },
    { s: 3, t: 'Gelasnya belum berani saya pakai. Takut tulisannya luntur.', c: [['Nggak luntur, Pak. Udah dibakar', 'Oh, gitu? Ya tetep aja sayang.'], ['Besok bangun siang dong', '~ketawa Mana bisa. Jam empat udah melek sendiri. Paling nganter cucu sekolah.']] },
    { s: 3, t: 'Kalau main ke Citayam mampir ya, {s}. Rumah saya yang depannya ada pohon mangga.', c: [['Pasti, Pak', '~ya Kabarin dulu, biar ibunya masak.'], ['Mangganya boleh diambil?', '~ketawa Ya boleh. Tapi manjat sendiri.']] }
  ],
  kevin: [
    { s: 1, x: 'printer', t: 'Kak, maaf, printernya bunyi terus. Aku udah pencet semua tombolnya.', c: [['Nanti aku bilangin teknisi', 'Oke, Kak. Aku tungguin aja deh, takut makin parah.']] },
    { s: 1, t: 'Kak, kalau manggil Pak Bram itu cukup Pak aja ya?', c: [['Iya, Pak aja', 'Oh. Tadi aku bilang Bapak Kepala Divisi. Beliau diem lama banget.'], ['Pak Bram juga boleh', '~ya Oke, Kak. Aku catat.']] },
    { s: 2, t: 'Slide-nya udah jadi, Kak. Tapi aku cuma punya satu foto beliau, itu juga lagi ngepel, dari belakang.', c: [['Pakai itu aja', ['Serius?', 'Iya sih. Bagus juga ya fotonya.']], ['Tulisan aja, nggak usah foto', '~ya Oke. Font-nya yang biasa aja ya.']] },
    { s: 3, t: 'Kak, aku baru dua bulan di sini tapi tadi kok ikut nangis ya.', c: [['Aku juga', 'Kakak mah kelihatan banget, suaranya sampai serak.'], ['Wajar, Kev', '~ya Iya ya. Beliau orang pertama yang hafal nama aku di sini.']] }
  ],
  bram: [
    { s: 1, t: '{n}. Laporan yang kemarin, halaman tiga, grafiknya kebalik.', c: [['Siap, Pak. Saya betulin', 'Habis makan aja. Nggak buru-buru.'], ['Kebalik gimana ya, Pak?', 'Harusnya naik, itu turun. Kaget saya bacanya.']] },
    { s: 1, t: 'Kamu lihat kacamata saya nggak?', c: [['Lagi Bapak pakai', ['...', 'Oh. Iya.']], ['Nggak lihat, Pak', 'Tadi saya taruh di sini padahal.']] },
    { s: 2, t: 'Jam satu kurang seperempat ya, di 5A. Biar saya yang manggil beliau.', c: [['Siap, Pak', '~ya Kamu yang ngomong nanti. Saya nggak bakat.'], ['Alasannya apa nanti, Pak?', 'Minta tolong antar minum. Beliau nggak akan nolak kalau disuruh antar minum.']] },
    { s: 3, t: 'Tadi ngomongnya enak didengar. Saya kalau begitu suka kaku.', c: [['Makasih, Pak', '~ya Hm. Sama-sama.'], ['Bapak nangis ya tadi?', ['Debu.', 'Ya, sedikit.']]] }
  ],
  joko: [
    { s: 0, t: 'Siang, Kak. Kartunya ditempel yang agak lama ya, mesinnya lagi lemot dari pagi.', c: [['Siap, Pak Joko', '~ya Monggo.'], ['Udah makan, Pak?', 'Nanti gantian, tunggu yang satu balik dulu.']] },
    { s: 0, t: 'Pak Ujang tadi turun, salaman sama saya. Tumben-tumbenan.', c: [['Beliau bilang apa?', 'Cuma nitip salam buat anak istri. Saya jadi mikir, ada apa ya.'], ['Mungkin lagi kangen', '~ketawa Lah, tiap hari ketemu di gerbang.']] },
    { s: 3, t: 'Jadi Pak Ujang beneran terakhir hari ini? Saya baru dikabarin.', c: [['Iya, Pak', 'Nanti jam lima saya tungguin di depan. Mau saya antar sampai stasiun.'], ['Bapak kenal lama ya', 'Saya masuk sini, beliau yang pertama nawarin kopi. Tahun dua ribu sebelas.']] }
  ],
  maya: [
    { s: 0, t: 'Siang. Mau keluar ya? Panasnya lagi nyengat, lewat yang ada pohonnya aja.', c: [['Sebentar doang kok', 'Oke. Hati-hati ya.'], ['Ada titipan buat lantai lima?', 'Belum ada. Kalau paket biasanya abangnya nunggu di depan, nggak mau masuk.']] },
    { s: 0, t: 'Kakiku pegel banget, sepatunya baru.', c: [['Ganti sandal aja', 'Ada di bawah meja sih. Tapi kalau pas ada direksi lewat gimana?'], ['Duduk dulu', 'Iya, ini nyuri-nyuri duduk.']] }
  ],
  rudi: [
    { s: 0, t: 'Kak, lobi utama itu yang ini kan ya? Pelanggan saya bilangnya lobi yang ada air mancurnya.', c: [['Iya, ini', 'Makasih, Kak. Udah muter dua kali saya.'], ['Air mancurnya di sana', 'Oh, itu. Bener berarti, tinggal orangnya aja belum turun.']] },
    { s: 0, t: 'Panas banget ya. Boleh neduh di sini kan?', c: [['Boleh, Mas', 'Makasih. Yang jaga baik juga, tadi saya dikasih minum.'], ['Udah dapat berapa orderan?', 'Baru enam. Biasanya jam segini rame, makan siang.']] }
  ],
  tamu1: [
    { s: 0, t: 'Permisi, kalau mau ke lantai tujuh lewat mana ya?', c: [['Lift sebelah sana, Pak', 'Harus pakai kartu ya? Oh, minta ke resepsionis dulu. Makasih, Dik.'], ['Bapak sudah ada janji?', 'Sudah, jam satu. Saya kepagian, macetnya nggak separah yang saya kira.']] }
  ],
  tamu2: [
    { s: 0, t: 'Kak, maaf. Kakak kerja di sini ya? Aku mau wawancara jam satu.', c: [['Semangat ya', 'Makasih, Kak. Tanganku dingin banget dari tadi.'], ['Posisi apa?', 'Admin. Yang wawancara namanya Kak Nadine. Orangnya galak nggak?']], y: 'nad' },
    { s: 0, t: 'Aku udah minum dua botol, sekarang pengin ke toilet terus.', c: [['Toiletnya di sebelah sana', 'Oh iya. Titip map aku sebentar boleh? Eh, nggak jadi deh, aku bawa aja.'], ['Tarik napas dulu', '~ya Iya. Iya, oke.']] }
  ],
  tamu3: [
    { s: 0, t: 'Mesinnya lama banget mikirnya. Saya cuma mau ambil lima puluh ribu.', c: [['Yang sebelah coba, Pak', 'Yang itu kosong, tadi sudah saya coba.'], ['Sabar ya, Pak', '~ya Iya, ini juga sudah pasrah.']] }
  ],
  sinta: [
    { s: 0, t: 'Selamat siang. Silakan dilihat-lihat dulu, Kak.' }, { s: 0, t: 'Roti cokelatnya baru datang, Kak. Masih empuk.' }, { s: 0, t: 'Jam segini rame terus. Kakak yang ke berapa ya, udah nggak kehitung.' }
  ],
  udin: [
    { s: 0, t: 'Pentolnya, Kak? Baru mateng nih, masih ngebul.' }, { s: 0, t: 'Mau yang pedes apa biasa? Sambelnya bikinan istri saya.' }
  ]
};
// Kerupuk round: what each person tells you about Pak Ujang.
export const BAGI = {
  ratih: { t: 'Wah, kerupuk. Sini, sini.', a: 'Kamu tahu nggak, ini Pak Ujang yang beli pakai uang sendiri? Kasnya nggak pernah cukup. Aku yang pegang catatannya.', c: [['Serius?', 'Serius. Pernah mau aku ganti, beliau nggak mau. Katanya sekalian jalan.'], ['Besok kita patungan yuk', '~ya Ayo. Ingetin aku ya, suka lupa.']] },
  dimas: { t: 'Kok tahu aja gue laper.', a: 'Gue pernah ketiduran di sofa ini sampai jam sembilan malam. Bangun-bangun udah diselimutin jaket. Pas gue tanya, Pak Ujang bilang bukan dia.', c: [['Terus jaketnya punya siapa?', '~ketawa Ada namanya di kerah. Ujang.'], ['Beliau nungguin kamu?', 'Kayaknya iya. Lampu pantry masih nyala soalnya.']] },
  yoga: { t: 'Boleh. Satu aja.', a: 'Jam tiga biasanya gue ngeteh di sini sama Pak Ujang. Nggak ngobrol banyak sih. Lihat hujan aja.', c: [['Tiap hari?', 'Hampir. Kalau gue lagi rapat, besoknya ditanyain.'], ['Kok nggak pernah ngajak', 'Ya lo jam tiga nggak pernah berdiri dari kursi.']] },
  lestari: { t: 'Aduh, makasih ya, Nak.', a: 'Dulu lift gedung ini sering mati. Ibu lagi hamil anak kedua. Pak Ujang yang nuntun Ibu turun tangga, bawa senter.', c: [['Lima lantai, Bu?', '~ya Lima lantai. Tiap lantai berhenti dulu, disuruh minum.'], ['Itu tahun berapa?', 'Dua ribu delapan. Anaknya sekarang udah lebih tinggi dari kamu.']] },
  nadine: { t: 'Taruh situ aja ya. Makasih.', a: 'Tadi pagi Pak Ujang naruh kerupuk di mejaku, terus pergi gitu aja. Kayaknya mukaku kelihatan kusut banget.', c: [['Emang lagi kenapa?', ['Hah? Nggak.', 'Banyak kerjaan aja.']], ['Beliau emang gitu', '~ya Iya. Emang gitu.']] },
  tasya: { t: 'Yes! Gue belum makan apa-apa.', a: 'Gue pernah mau ngerekam Pak Ujang buat akun kantor. Beliau nggak mau, malu, katanya belum cukur.', c: [['Terus jadi?', 'Besoknya beliau cukur. Tapi tetep nggak mau juga.'], ['Foto aja diam-diam', '~geleng Nggak ah. Nggak enak gue.']] },
  ujang: { t: 'Lho, kok malah saya yang dikasih.', a: 'Renyah kan? Belinya di Bu Haji, dekat stasiun. Nanti saya tulisin alamatnya ya, {s}.', c: [['Kan Bapak yang biasa beli', ['Iya.', 'Ya buat jaga-jaga aja.']], ['Boleh, Pak', '~ya Bilang aja dari Ujang. Suka dilebihin.']] },
  kevin: { t: 'Makasih, Kak. Boleh dua?', a: 'Tadi pagi aku bantuin Pak Ujang angkat kardus dari loker. Banyak banget isinya. Katanya beres-beres aja.', c: [['Beres-beres? Tumben', '~angkat Iya, Kak. Aku juga nggak nanya lagi.'], ['Isinya apa?', 'Sandal, sajadah, sama foto-foto gitu.']] }
};
// Whispered conversations while Pak Ujang walks about.
export const GOSIP = {
  ratih: { t: 'Udah dikasih tahu Nadine? Sini, deketan.', a: ['Uangnya udah kumpul. Semua ikut, sampai Kevin.', 'Anaknya yang kecil, Rini, baru keterima kuliah. Beliau cerita minggu lalu.', 'Jadi amplopnya buat Rini aja. Kalau buat beliau pasti ditolak.', 'Tapi masa amplop doang? Kadonya apa ya.'], c: 'Uangnya sudah kumpul, buat kuliah Rini. Kadonya belum ada.', far: [6.1, 2.6], near: [6.1, -2.7] },
  dimas: { t: 'Pelan-pelan ngomongnya. Gue dari tadi deg-degan sendiri.', a: ['Gue sempat kepikiran jam tangan. Terus gue inget, beliau nggak pernah pakai jam.', 'Sepatu? Gue nggak tahu ukurannya.', 'Baru sadar gue. Ketemu tiap hari, tapi nggak tahu dia sukanya apa.', 'Tanya Yoga deh. Dia yang suka ngeteh bareng.'], c: 'Dimas nggak tahu. Katanya Yoga yang sering ngeteh sama beliau.', far: [2.4, 2.6], near: [-2.3, -.9] },
  yoga: { t: 'Soal Pak Ujang ya. Iya, gue udah denger.', a: ['Jam tiga beliau ngeteh di sini. Gelasnya selalu yang itu.', 'Yang putih, ada tulisannya. Dari anaknya waktu masih SD.', 'Tadi pagi gelasnya nggak ada. Gue tanya, katanya jatuh pas dicuci.', 'Ngomongnya sambil ketawa sih. Tapi habis itu diem.'], c: 'Gelas teh dari anaknya jatuh tadi pagi.', far: [6.1, 2.4], near: [6.15, -4.7] },
  lestari: { t: 'Duduk sini dulu, Nak. Suaranya dikecilin.', a: ['Ibu sama Pak Ujang itu masuknya cuma beda sebulan.', 'Kalau Ibu lembur, beliau nggak pulang. Alasannya masih ngepel. Ngepel apa sampai jam sepuluh.', 'Orangnya nggak pernah minta apa-apa, dari dulu.', 'Tadi pagi Ibu lihat beliau berdiri lama dekat tempat sampah. Coba kamu tengok.'], c: 'Tadi pagi beliau berdiri lama di dekat tempat sampah.', far: [-1.25, 2.6], near: [-1.25, -4.2] }
};
export const GANTI = ['Iya, AC-nya dingin banget ya hari ini.', 'Eh, parkiran bawah penuh nggak tadi?', 'Warteg yang di belakang masih buka nggak sih?', 'Katanya besok hujan lagi.', 'Jadi rapatnya dipindah hari Selasa?'];
export const PERGOK = ['Lho, kok saya datang pada diem?', 'Tadi ada yang nyebut nama saya ya?', 'Kalau lagi rapat saya tinggal dulu, {s}.'];
export const SAMPAH = [['Kulit pisang', 0, '<path d="M20 60c18 22 52 20 62-14 3-10-4-14-8-6C66 60 44 66 26 52c-7-5-12 2-6 8z" fill="#f2c93a"/><path d="M78 40l6-10" stroke="#6b4a1c" stroke-width="6"/>'], ['Botol air mineral', 1, '<path d="M42 12h16v10l6 12v48a6 6 0 01-6 6H42a6 6 0 01-6-6V34l6-12z" fill="#9fd3ea"/><path d="M36 48h28v18H36z" fill="#2f7fae"/><path d="M42 10h16v8H42z" fill="#d5432c"/>'], ['Kertas bekas print', 2, '<path d="M24 12h40l14 14v62H24z" fill="#f6f1e4"/><path d="M34 36h34M34 48h34M34 60h22" stroke="#8b8474" stroke-width="5"/>'], ['Bungkus kopi sachet', 1, '<path d="M28 16h44v68H28z" fill="#7a2c18"/><path d="M28 16h44v10H28zM28 74h44v10H28z" fill="#f5b733"/><ellipse cx="50" cy="50" rx="13" ry="17" fill="#f6e2b8"/><path d="M50 34c-6 12 6 20 0 32" stroke="#7a2c18" stroke-width="4" fill="none"/>'], ['Nasi sisa', 0, '<path d="M16 48h68c0 24-14 36-34 36S16 72 16 48z" fill="#d5432c"/><path d="M22 48c4-22 52-24 56 0z" fill="#fbf8ee"/>'], ['Kardus martabak', 2, '<path d="M14 36l36-14 36 14v42l-36 12-36-12z" fill="#c08a4e"/><path d="M14 36l36 12 36-12M50 48v42" stroke="#7d5427" stroke-width="4" fill="none"/>'], ['Ampas kopi', 0, '<path d="M22 40h56l-10 44H32z" fill="#f6f1e4"/><ellipse cx="50" cy="40" rx="28" ry="10" fill="#4a2a16"/>'], ['Gelas plastik es teh', 1, '<path d="M28 28h44l-7 60H35z" fill="#cfe6e4"/><path d="M31 52h38l-4 36H35z" fill="#b9682c"/><path d="M52 6l-3 60" stroke="#d5432c" stroke-width="6"/>'], ['Amplop bekas', 2, '<path d="M14 26h72v50H14z" fill="#f6f1e4"/><path d="M14 26l36 28 36-28" stroke="#24564a" stroke-width="5" fill="none"/>'], ['Tulang ayam', 0, '<path d="M30 70l40-40" stroke="#f2e6cc" stroke-width="12"/><circle cx="26" cy="68" r="9" fill="#f2e6cc"/><circle cx="34" cy="77" r="9" fill="#f2e6cc"/><circle cx="66" cy="24" r="9" fill="#f2e6cc"/><circle cx="76" cy="32" r="9" fill="#f2e6cc"/>']];
export const MIS = [
  { id: 'perut', t: 'Makan siang dulu', d: 'Bekalmu masih di kulkas dari tadi pagi.', s: [['Masuk ke pantry', 'masuk', [0, 1, 3.2]], ['Ambil bekalmu di kulkas', 'bekal', [6.7, 1, -.6]], ['Hangatkan bekal di microwave', 'hangat', [6.7, 1.4, -1.4]], ['Duduk di meja panjang, lalu makan', 'makan', [4.2, .9, -.98]]] },
  { id: 'toples', t: 'Kerupuk di atas kulkas', d: 'Toplesnya penuh lagi, padahal kemarin sore tinggal remahan.', s: [['Ambil kerupuk di atas kulkas', 'kerupuk', [6.7, 1.7, -.45]], ['Bagi kerupuk ke tiga orang', 'bagi', null, 3]] },
  { id: 'kopi', t: 'Kopi buat Nadine', d: 'Dari jam sembilan dia belum berdiri dari kursinya.', s: [['Samperin Nadine', 'pesanan', 'nadine'], ['Bikin kopi, gulanya dua', 'kopi', [6.7, 1, -2.6]], ['Antar kopinya ke Nadine', 'antar', 'nadine']] },
  { id: 'kado', t: 'Jangan sampai ketahuan', d: 'Hari ini hari terakhir Pak Ujang, dan beliau nggak mau siapa-siapa tahu.', s: [['Tanya empat orang soal kado, pelan-pelan', 'gosip', null, 4], ['Lihat ke dekat tempat sampah', 'bukti', [1.6, .4, -5.5]], ['Bilang ke Nadine kadonya apa', 'sidang', 'nadine']] },
  { id: 'pilah', t: 'Temani Pak Ujang', d: 'Kadonya lagi disiapkan. Jangan sampai beliau curiga.', s: [['Samperin Pak Ujang', 'ujang', 'ujang'], ['Bantu pilah sampahnya', 'pilah', [2.1, 1.1, -5.4]]] },
  { id: 'turun', t: 'Jemput kadonya', d: 'Kurirnya sudah nunggu di depan gedung.', s: [['Samperin Tasya', 'titip', 'tasya'], ['Turun ke lantai 1 lewat lift', 'turun', [0, 1.3, 8.4]], ['Belok kanan, tempel kartu akses', 'tap', [-9.7, 1.2, -8.8], 0, 1], ['Beli es kopi susu di Pojok 24, toko biru di halaman', 'eskopi', [13.2, 1.4, 24.35], 0, 1], ['Ambil paket di Mas Rudi, di halaman', 'paket', 'rudi'], ['Balik ke lantai 5, titip es kopinya ke Tasya', 'antar2', 'tasya'], ['Kasih paketnya ke Bu Lestari', 'paket2', 'lestari']] },
  { id: 'rapat', t: 'Rapat pura-pura', d: 'Pak Ujang tahunya cuma disuruh antar minum ke ruang 5A.', s: [['Masuk ke ruang rapat 5A', 'rapat', [-8.8, 1, -.4]], ['Ngomong ke Pak Ujang', 'presentasi', [-8.8, 1, -.4]]] },
  { id: 'meja', t: 'Balik ke meja', d: 'Sebentar lagi jam satu.', s: [['Duduk di mejamu', 'email', [-18.95, 1, 1.9]]] }
];
export const ACH = { makan: ['Bekal habis', 'Makan siang sampai nggak bersisa'], jujur: ['Langsung bayar', 'Isi kas kerupuk waktu ambil'], bagi: ['Bagi-bagi kerupuk', 'Kasih kerupuk ke tiga orang'], kopi: ['Kopi pas', 'Airnya pas, gulanya pas'], senyap: ['Suara pelan', 'Dengar satu cerita tanpa ketahuan'], detektif: ['Ingat gelasnya', 'Langsung tahu kado yang tepat'], lem: ['Dilem lagi', 'Simpan gelas lama Pak Ujang'], pilah: ['Hafal tiga lubang', 'Pilah semua sampah tanpa salah'], turun: ['Cari angin', 'Keluar gedung di jam istirahat'], tap: ['Sekali tempel', 'Lewat gerbang tanpa ditolak mesin'], pentol: ['Lima dari lima', 'Tusuk pentol tanpa meleset'], buku: ['Buku buat orang lain', 'Taruh satu buku di kotak hijau'], hangat: ['Dari hati', 'Ngomong ke Pak Ujang pakai kata-kata sendiri'], printer: ['Printer hidup lagi', 'Bantu Kevin cabut kertas'], suit: ['Menang suit', 'Kalahkan Dimas'], tidur: ['Merem sebentar', 'Tidur siang di sofa'], arcade: ['Tangan cepat', 'Skor 20 di Tangkap Kerupuk'], roti: ['Roti garing', 'Panggang roti pas matang'], seni: ['Coret-coret', 'Gambar di papan tulis'], foto: ['Kenang-kenangan', 'Ambil satu foto'], emas: ['Dua belas kerupuk emas', 'Temukan semuanya di dua lantai'] };
