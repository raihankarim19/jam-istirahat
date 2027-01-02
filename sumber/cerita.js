// Seven days at the office. A step is { t: what the player reads, e: event, p: where or who, f: what happens }.
export const stp = s => Array.isArray(s) ? { t: s[0], e: s[1], p: s[2], n: s[3], lv: s[4], ...(s[5] || {}) } : s;
const PI = Math.PI, H = PI / 2;
// ------------------------------------------------------------------ Monday
const senin = {
  id: 'yoghurt', hari: 'Senin', t: 'Yoghurt Nadine', d: 'Yoghurt di kulkas hilang satu. Semua orang punya cerita.', jam: [722, 785],
  mis: [
    { id: 'perut', t: 'Makan siang dulu', d: 'Bekalmu masih di kulkas dari tadi pagi.', s: [['Masuk ke pantry', 'masuk', [0, 1, 3.2]], ['Ambil bekalmu di kulkas', 'bekal', [6.7, 1, -.6]], ['Hangatkan bekal di microwave', 'hangat', [6.7, 1.4, -1.4]], ['Duduk di meja panjang, lalu makan', 'makan', [4.2, .9, -.98]]] },
    { id: 'toples', t: 'Kerupuk di atas kulkas', d: 'Kurang lengkap kalau belum ada kerupuknya.', ulang: S => { S.given = []; S.inv.kr = 0; }, s: [['Ambil kerupuk di atas kulkas', 'kerupuk', [6.7, 1.7, -.45]], ['Bagi kerupuk ke tiga orang', 'bagi', null, 3, 5, { any: ['ratih', 'dimas', 'yoga', 'lestari', 'nadine', 'tasya', 'ujang', 'kevin'], key: 'given' }]] },
    {
      id: 'hilang', t: 'Siapa yang makan?', d: 'Nadine buka kulkas, terus diam lama banget.', ulang: S => { S.tanya = []; }, s: [
        { t: 'Samperin Nadine', e: 'n1', p: 'nadine', f: async C => { await C.ask('nadine', ['Eh, {p}, {p}. Sini deh, bentar.', 'Tadi kamu buka kulkas kan? Lihat yoghurtku nggak? Yang stroberi, ada namanya kok.'], [['Kayaknya tadi masih ada deh', 'Nah, itu dia! Tadi pagi tuh ada tiga, sekarang tinggal dua.'], ['Eh, bukan aku lho ya', '~ketawa Tenang, belum ada yang nuduh kok. Baru aku curigain dikit.']]); await C.ask('nadine', 'Aku tuh nggak marah ya. Cuma penasaran aja, siapa sih?', [['Ya udah, sini aku cari tahu', '~ya Hah, serius? Asyik! Tanyain orang-orang pantry gih. Tapi nanyanya santai aja ya.'], ['Beli lagi aja kali', 'Iya sih. Tapi aku penasaran banget, nanti malah nggak bisa tidur.']]); } },
        { t: 'Cek rak kulkasnya', e: 'n2', p: [6.7, 1, -.6], a: ['Cek kulkas', 'eye', 'Cek rak yoghurt'], r: 1.35, f: async C => { await C.kulkas(async () => { await C.say('me', 'Hmm, bener. Tinggal dua. Ada bekas bulat di raknya.'); await C.say('me', 'Kertas namanya jatuh ke bawah. Berarti ngambilnya buru-buru nih.'); }); C.catat('Kulkas', 'Yoghurtnya hilang satu. Kertas namanya jatuh.'); } },
        {
          t: 'Tanya tiga orang di pantry', e: 'n3', any: ['dimas', 'kevin', 'lestari', 'ujang', 'ratih'], key: 'tanya', n: 3, fx: async (C, n) => {
            const Q = {
              dimas: async () => { await C.ask(n, 'Yoghurt? Bukan gue, sumpah. Gue makan gituan langsung ke toilet.', [['Terus kamu denger apa-apa nggak?', ['Jam sepuluhan gue lagi rebahan tuh di sofa. Terus kulkasnya kebuka.', 'Abis itu ada suara sepatu. Tok, tok, tok. Kayak sepatu kulit gitu.']], ['Yakin bukan kamu?', ['Ya yakin lah. Gue emang suka ngambil kerupuk, tapi kalau yoghurt sih nggak.', 'Eh, tapi tadi ada yang lewat lho. Suara sepatunya tuh, tok, tok, tok.']]]); C.catat('Zoel', 'Jam sepuluh kulkas kebuka, terus ada suara sepatu kulit.'); },
              kevin: async () => { await C.ask(n, 'Bukan aku, Kak. Sumpah. Aku ngambil es batu aja izin dulu.', [['Iya, iya, percaya kok', ['Makasih, Kak.', 'Oh iya, tadi aku beresin ruang 5A, Kak. Ada sendok kecil di meja, masih ada pink-pinknya.']], ['Kamu lihat yang aneh-aneh nggak?', ['Hmm... tadi abis rapat pagi, di 5A ada sendok kecil, Kak. Masih ada sisa pink-pinknya.', 'Udah aku cuci, Kak. Aduh, jangan-jangan itu barang bukti ya?']]]); C.catat('Maik', 'Ada sendok bekas warna pink di ruang 5A, habis rapat pagi.'); },
              lestari: async () => { await C.ask(n, 'Rapat pagi di 5A ya, Nak? Yang ikut itu Pak Hendra, Zoel, sama Nidi.', [['Semuanya dari awal, Bu?', ['Nggak, Zoel telat. Baru duduk lima menit, eh, rapatnya selesai.', 'Kalau Nidi malah bawa bekal sendiri, orek tempe. Wanginya seruangan.']], ['Ada yang aneh nggak, Bu?', ['Nggak ada sih. Zoel telat, ya itu mah biasa.', 'Cuma Pak Hendra keluarnya paling akhir. Katanya mau beresin gelas. Tumben.']]]); C.catat('Bu Lestari', 'Rapat pagi: Pak Hendra, Zoel, dan Nidi. Zoel datang telat.'); },
              ujang: async () => { await C.ask(n, 'Jam delapan tadi saya ngelap kulkas, {s}. Masih tiga kok, berjejer rapi.', [['Terus hilangnya jam berapa, Pak?', ['Nah, jam sebelas saya balik lagi, udah tinggal dua.', 'Kertas namanya nempel di lantai. Saya pel, eh, malah nempel di pel.']], ['Bapak curiga sama siapa?', ['~ketawa Waduh, saya mah nggak berani nuduh. Yang jelas bukan yang pakai sandal.', 'Soalnya lantainya masih basah tuh, bekasnya sepatu kulit.']]]); C.catat('Pak Acil', 'Antara jam delapan dan sebelas. Bekas sepatunya sepatu kulit.'); },
              ratih: async () => { await C.ask(n, 'Aku? Ya nggak mungkin, {p}. Minum susu dikit aja perutku langsung demo.', [['Tapi kamu ikut rapat pagi kan?', ['Ikut. Aku duduknya di sebelah Pak Hendra.', 'Beliau tuh dari awal rapat udah bilang laper terus.']], ['Oh iya ya, lupa', ['Iya, dari kecil. Es krim aja cuma bisa aku lihatin.', 'Eh, tapi tadi pagi yang bilang laper itu Pak Hendra lho. Sampai tiga kali.']]]); C.catat('Nidi', 'Nggak bisa minum susu. Katanya Pak Hendra bilang lapar terus.'); }
            }; await Q[n]();
          }
        },
        {
          t: 'Kasih tahu Nadine siapa orangnya', e: 'n4', p: 'nadine', f: async C => {
            await C.tell('nadine', 'Gimana, detektif? Udah ketemu belum?'); let k = 0; for (;;) { const r = await C.game.tebak([['bram', 'Pak Hendra'], ['dimas', 'Zoel'], ['ratih', 'Nidi'], ['kevin', 'Maik']]); if (r === 'bram') break; k++; await C.tell('nadine', { dimas: 'Zoel? Dia kan telat. Lagian kalau dia yang makan, gelasnya pasti ditinggal di meja.', ratih: 'Nidi kan nggak bisa minum susu. Pernah sekali, sorenya langsung izin pulang.', kevin: 'Maik? Dia ngambil tisu aja bilang permisi dulu. Coba deh lihat lagi catatanmu.' }[r]); } if (!k) C.ach('detektif');
            await C.ask('nadine', ['Pak Hendra?', 'Hah, serius? Sepatu kulit, keluarnya terakhir, laper dari pagi... Ya ampun, iya juga ya.'], [['Mau kamu yang nanyain?', ['~geleng Nggak ah, nggak berani. Kamu aja ya?', 'Ngomongnya sambil bercanda aja gitu. Ya? Please.']], ['Ya udah, aku aja yang ngomong', '~ketawa Wih, pahlawan! Semangat ya. Pelan-pelan aja ngomongnya.']]);
          }
        }]
    },
    {
      id: 'ganti', t: 'Pelakunya ngaku', d: 'Sepatu kulitnya bunyi tok tok tok.', s: [
        { t: 'Ngobrol sama Pak Hendra', e: 'g1', p: 'bram', f: async C => { await C.ask('bram', 'Eh, {n}. Ada apa? Mukamu kok serius amat.', [['Pak, maaf, itu, yoghurt yang di kulkas...', ['Yoghurt? Yoghurt apa?', 'Oh, yang stroberi itu? Enak ya. Kantor beli di mana sih?']], ['Bapak suka stroberi ya?', ['Suka. Tadi pagi ada tuh di kulkas, saya kira jatah rapat.', 'Emangnya kenapa?']]]); await C.ask('bram', 'Lho, kok kamu diam?', [['Itu punya orang, Pak. Ada namanya', ['Nama? Yang tulisannya Nadine itu?', 'Lho. Saya kira itu mereknya.']], ['Itu punyanya Nadine, Pak', ['Nadine yang di Divisi Human?', 'Aduh. Saya kira Nadine itu mereknya.']]]); await C.tell('bram', ['~geleng Aduh, malu saya. Pantesan enak, ternyata bukan jatah kantor.', 'Gini aja. Kamu turun ke Laswon, belikan gantinya ya. Ini uangnya. Jangan bilang siapa-siapa dulu.']); C.duit(50); C.stat('gaul', 5); } },
        ['Turun ke lantai 1 lewat lift', 'turun', [-4.8, 1.3, 7.4]], ['Lewat gerbang, tempel kartu akses', 'tap', [-9.7, 1.2, -8.8], 0, 1], ['Beli yoghurt stroberi di Laswon, toko biru di halaman', 'yoghurt', [13.2, 1.4, 24.35], 0, 1],
        { t: 'Taruh yoghurtnya di kulkas lantai 5', e: 'g5', p: [6.7, 1, -.6], a: ['Taruh', 'hand', 'Taruh yoghurt di kulkas'], r: 1.35, f: async C => { await C.kulkas(async () => { C.lepas(); await C.say('me', 'Lho? Kok isinya jadi lima?'); await C.say('me', 'Ini ada tulisannya. Maaf ya Nad, dari Zoel. Yang ini dari Maik.'); await C.say('me', 'Padahal kan bukan mereka yang makan.'); }); } },
        {
          t: 'Panggil Nadine', e: 'g6', p: 'nadine', f: async C => {
            await C.ask('nadine', 'Udah? Gimana, gimana? Beliau bilang apa?', [['Coba deh lihat kulkasmu', ['Hah, kenapa? Bentar.', 'Lho, kok enam? Ini siapa yang beli sebanyak ini?']], ['Katanya dia kira itu merek', ['~ketawa Hah, merek? Merek Nadine?', 'Ya ampun. Aku mau marah, malah jadi pengin foto.']]]);
            await C.tell('nadine', ['@dimas Gue beli satu. Bukan gue yang makan ya. Cuma nggak enak aja ditanyain mulu.', '@kevin Aku juga beli, Kak. Takut dikira aku yang makan.', '@bram Ehm. Yang makan saya. Maaf ya, Nadine.', '~ketawa Nggak apa-apa kok, Pak. Besok namanya aku tulis lebih gede.', '@bram Sekalian ditulis, ini bukan merek.']);
            await C.ask('nadine', 'Udah, ini kebanyakan. Kita makan bareng aja yuk, satu orang satu.', [['Mau pakai kerupuk nggak?', '~ya Nah! Akhirnya, ada juga yang ngerti selera aku.'], ['Boleh. Aku yang stroberi ya', 'Itu semuanya stroberi, {p}.']]); C.stat('gaul', 8); C.stat('kenyang', 8);
          }
        }]
    }],
  tamat: 'Yoghurtnya habis dalam sepuluh menit. Mulai besok, semua yang di kulkas ditulis: ini nama orang.'
};
// ------------------------------------------------------------------ Tuesday
const selasa = {
  id: 'tamu', hari: 'Selasa', t: 'Tamu Jam Satu', d: 'Bu Ratna datang dari Surabaya. Minumnya jangan sampai ketuker.', jam: [732, 790], butuh: [1],
  cast: { ratna: 0 },
  mis: [
    {
      id: 'pesan', t: 'Pesanan minum', d: 'Bu Lestari pegang daftar, daftarnya kosong.', ulang: S => { S.tanya = []; }, s: [
        { t: 'Samperin Bu Lestari', e: 't1', p: 'lestari', f: async C => { await C.ask('lestari', ['Nah, ini dia orangnya. Udah makan belum, Nak?'], [['Udah, Bu. Ada apa ya?', 'Ibu mau minta tolong nih. Sebentar aja, janji deh.'], ['Belum sih, Bu', 'Ya udah, nih, gorengan satu dulu. Sambil dengerin Ibu ya.']]); await C.tell('lestari', ['Jam satu nanti ada tamu, Bu Ratna, dari Surabaya. Yang ikut rapat empat orang.', 'Tolong tanyain ya, pada mau minum apa. Diinget-inget lho, Ibu nggak nulis.']); } },
        {
          t: 'Tanya empat orang mau minum apa', e: 't2', any: ['ratih', 'dimas', 'yoga', 'bram'], key: 'tanya', n: 4, fx: async (C, n) => {
            const Q = {
              ratih: ['Buat rapat nanti ya? Aku teh aja deh, yang tawar.', [['Tawar banget nih?', 'Tawar banget. Soalnya aku udah manis. Eh, jangan ketawa.'], ['Panas apa dingin?', 'Panas dong. Ruangannya aja udah kayak kulkas.']]],
              dimas: ['Asyik, dibikinin. Gue es kopi susu ya, bos.', [['Gulanya gimana?', 'Banyakin. Gue mau dengerin orang ngomong satu jam lho.'], ['Air putih aja ya?', '~geleng Yah, jangan gitu dong. Es kopi susu. Es, kopi, susu. Gampang kan?']]],
              yoga: ['Gue kopi item aja. Nggak usah pakai gula.', [['Pahit dong', 'Biar seimbang sama angkanya.'], ['Kopi item ya, oke', '~ya Sip. Yang kemarin lo bikin enak lho, by the way.']]],
              bram: ['Saya air putih saja. Tadi pagi sudah ngopi dua gelas.', [['Dingin apa biasa, Pak?', 'Biasa saja. Kalau dingin, saya batuk.'], ['Oke siap, Pak', 'Oh iya, Bu Ratna itu sukanya wedang jahe. Dia pernah cerita. Jangan lupa ya.']]]
            }[n]; await C.ask(n, Q[0], Q[1]); C.catat(C.nama(n), { ratih: 'Teh panas, tawar.', dimas: 'Es kopi susu, gulanya banyak.', yoga: 'Kopi item, tanpa gula.', bram: 'Air putih, tidak dingin.' }[n], 1);
          }
        },
        { t: 'Siapkan minumannya di dapur', e: 't3', p: [6.7, 1, -2.6], a: ['Siapkan', 'cup', 'Siapkan minuman rapat'], r: 1.35, f: async C => { await C.say('me', 'Oke. Lima gelas. Bu Ratna wedang jahe, sisanya... diinget-inget.'); const s = await C.game.pesanan(); if (s === 5) C.ach('ingat'); C.S.skor = s; await C.say('me', s === 5 ? 'Yes, bener semua. Tinggal dianterin.' : s > 2 ? 'Hmm, kayaknya ada yang ketuker deh. Ya udah, nanti juga mereka tukeran sendiri.' : 'Aduh, aku lupa semua. Ya udah, bismillah aja.'); C.stat('wibawa', s * 2); } }]
    },
    {
      id: 'ruang', t: 'Beresin 5A', d: 'Kursinya masih bekas rapat tadi pagi.', s: [
        { t: 'Atur tempat duduk di ruang 5A', e: 'r1', p: [-8.8, 1, -.4], a: ['Atur kursi', 'seat', 'Atur tempat duduk'], r: 1.7, f: async C => { await C.say('me', 'Kursinya enam, orangnya lima. Oh, Bu Lestari ninggalin catatan di papan.'); const k = await C.game.kursi(); if (!k) C.ach('denah'); C.stat('wibawa', k ? 4 : 8); await C.say('me', 'Nah, rapi. Pulpennya aku sejajarin sekalian deh.'); } }]
    },
    {
      id: 'jemput', t: 'Jemput Bu Ratna', d: 'Beliau nyetir sendiri, dan parkirannya lagi penuh.', s: [
        ['Turun ke lantai 1', 'turun', [-4.8, 1.3, 7.4]],
        { t: 'Ke parkiran, sebelah kanan gedung dekat masjid', e: 'j1', p: [-31.4, 1, 27.2], lv: 1, near: 3.4, f: async C => { await C.say('me', 'Kayaknya itu deh mobilnya. Kaca depannya melambai. Eh, orangnya deng yang melambai.'); const s = await C.game.parkir(0); if (s === 2) C.ach('parkir'); C.S.skor2 = s; C.muncul('ratna', -32.6, 29.0, -.4); } },
        { t: 'Sapa Bu Ratna', e: 'j2', p: 'ratna', lv: 1, f: async C => { await C.ask('ratna', C.S.skor2 ? 'Wah, pas! Makasih ya. Biasanya saya harus maju mundur tiga kali.' : 'Nggak apa-apa miring dikit. Mobilnya emang udah gitu dari Surabaya.', [['Selamat datang, Bu. Saya {n}', ['Oh, {n}! Yang di email itu ya? Ternyata ada orangnya beneran.', 'Saya Ratna. Panggil Bu aja, jangan Ibunda.']], ['Perjalanannya lancar, Bu?', ['Lancar. Cuma tadi saya salah masuk gedung sebelah dulu.', 'Udah dikasih kopi, udah ngobrol, baru sadar salah tempat.']]]); await C.tell('ratna', 'Yuk. Kamu jalan duluan, saya ngikut di belakang.'); C.ikut('ratna'); } },
        { t: 'Antar Bu Ratna ke lift', e: 'j3', p: [-13.2, 1.5, -7.6], lv: 1, near: 1.9, f: async C => { C.dekat('ratna'); await C.ask('ratna', 'Eh, dinding depan itu bagus ya. Gambarnya gunung semua. Itu tembaga beneran?', [['Kayaknya sih beneran, Bu', 'Nanti pulangnya saya mau foto di situ ah. Tolong fotoin ya.'], ['Wah, belum pernah nanya saya, Bu', '~ketawa Jujur banget. Saya suka.']]); await C.liftBareng(5); } },
        { t: 'Antar Bu Ratna ke ruang 5A', e: 'j4', p: [-8.8, 1, -.2], near: 1.8, f: async C => { C.berhenti('ratna'); } }]
    },
    {
      id: 'rapat2', t: 'Rapatnya mulai', d: 'Tinggal duduk manis. Katanya.', s: [
        {
          t: 'Masuk ruang 5A', e: 'm1', p: [-8.8, 1, -.8], near: 2.2, f: async C => {
            await C.rapat({ duduk: [['ratna', 53], ['bram', 57], ['ratih', 51], ['dimas', 52], ['yoga', 54]], aku: [-6.95, -5.2, -1.9], layar: ['Selamat datang,\nBu Ratna', 'Ruang 5A, 13.00'] }, async () => {
              await C.tell('bram', ['Selamat datang, Bu Ratna. Maaf ya, parkirannya penuh.', '@ratna Ah, nggak apa-apa, Pak. Tadi dipandu sama yang jago.']);
              const s = C.S.skor ?? 5; await C.tell('ratna', s === 5 ? ['Wah, wedang jahe! Kok tahu sih?', '@bram ~ya Nih, anak ini yang nyiapin.'] : ['Lho, ini punya saya? Kok es kopi susu?', '@dimas Itu punya saya, Bu. Wedang jahenya malah nyampe ke sini.', '~ketawa Tukeran, tukeran. Anggap aja arisan.']);
              await C.ask('ratna', 'Eh, sebelum mulai, boleh nanya nggak? Itu yang di toples, di atas kulkas... bunyinya kedengeran sampai sini lho.', [['Itu kerupuk, Bu. Mau?', 'Nah, dari tadi saya nunggu ditawarin.'], ['Itu Kerupuk Stasiun, Bu. Legendaris', 'Legendaris? Wah, ini harus dibuktikan.']]);
              await C.tell('ratna', ['@dimas Bentar, gue ambilin sama toplesnya sekalian.', '@bram Eh, rapatnya...', '@yoga Sambil makan aja, Pak. Angkanya nggak ke mana-mana kok.', '~ya Nah, setuju saya! Rapat paling enak itu yang ada bunyinya.']);
              C.S.kr2 = 1; await C.kriuk(['ratna', 'dimas', 'yoga', 'ratih']); await C.tell('bram', 'Baik. Kita mulai dari halaman satu. Zoel... ngunyahnya pelan-pelan.');
            }); C.stat('wibawa', 8); C.stat('gaul', 6);
          }
        },
        { t: 'Foto Bu Ratna di lobi, terus dadah', e: 'm2', p: [-6.2, 1.2, 1.4], lv: 1, near: 2.4, siap: C => { C.muncul('ratna', -8.0, 2.6, H, 1); }, f: async C => { await C.ask('ratna', 'Nah, di sini. Gunungnya kelihatan kan? Satu, dua...', [['Tiga! Wah, bagus, Bu', ['Coba lihat. Ih, mata saya merem.', 'Sekali lagi ya.']], ['Senyumnya kurang, Bu', ['Gini?', '~ketawa Udah, udah. Nanti kelamaan, malah nginep saya.']]]); C.jepret(); await C.ask('ratna', ['Makasih ya, {n}. Rapatnya enak. Kerupuknya apalagi.', 'Bulan depan gantian kalian yang ke Surabaya. Nanti saya siapin lontong balap.'], [['Siap, Bu. Hati-hati di jalan ya', '~dadah Daaah. Salam ya buat yang di atas kulkas.'], ['Boleh bawa Zoel nggak, Bu?', '~ketawa Boleh, boleh. Toplesnya sekalian dibawa.']]); C.hilang('ratna'); } }]
    }],
  tamat: S => S.skor === 5 ? 'Bu Ratna pulang bawa dua bungkus kerupuk. Kontraknya dikirim besok, katanya sekalian balikin toples.' : 'Minumannya sempat keliling meja dulu, tapi Bu Ratna pulang senyum-senyum sambil bawa dua bungkus kerupuk.'
};
// ------------------------------------------------------------------ Wednesday
const rabu = {
  id: 'wifi', hari: 'Rabu', t: 'Wi-Fi Mati', d: 'Satu lantai mendadak pada ngobrol. Internetnya putus.', jam: [735, 795], butuh: [2],
  cast: { kevin: { pos: [-4.2, 1.6, .4] }, tasya: { seat: 12 }, dimas: { pos: [7.1, 12.4, -2.2], lv: 5 }, wulan: { pos: [5.0, 11.9, 2.4] } },
  mis: [
    {
      id: 'muter', t: 'Muter terus', d: 'Bulatannya muter. Orangnya ikut muter-muter.', ulang: S => { S.tanya = []; }, s: [
        { t: 'Ada apa sih? Tanya Maik', e: 'w1', p: 'kevin', f: async C => { await C.ask('kevin', 'Kak, Kak! Wi-Fi-nya mati. Bukan gara-gara aku kan ya?', [['Emangnya kamu abis ngapain?', ['Aku cuma buka video dikit, Kak. Tutorial kok. Tutorial masang dasi.', 'Terus tahu-tahu muter terus.']], ['Ya bukan kamu lah', ['Huh, syukurlah. Soalnya pas banget, Kak. Aku pencet play, eh, langsung mati.', 'Aku sampai minta maaf ke laptopnya.']]]); await C.tell('kevin', 'Yang lain juga kena, Kak. Coba deh tanyain, pada panik semua.'); } },
        {
          t: 'Tanya tiga orang yang kena', e: 'w2', any: ['tasya', 'nadine', 'yoga', 'ratih', 'lestari'], key: 'tanya', n: 3, fx: async (C, n) => {
            const Q = {
              tasya: ['Video gue udah sembilan puluh delapan persen, {p}. Sembilan puluh delapan! Terus putus.', [['Yah, ngulang lagi dong', 'Jangan diomongin. Gue lagi pura-pura nggak inget nih.'], ['Pakai kuota HP aja', 'Kuota gue tinggal dua ratus mega. Itu juga buat pesen ojek.']]],
              nadine: ['Eh, mumpung nggak ada internet, akhirnya aku makan sambil lihat makanannya lho.', [['Enak kan?', '~ya Enak. Ternyata ini ada telurnya. Dari kemarin aku nggak sadar.'], ['Terus kerjaanmu gimana?', 'Aman. Sekali-sekali biar emailnya yang nungguin aku.']]],
              yoga: ['Tadi sinyalnya penuh, abis itu ilang pelan-pelan. Mulainya dari arah ruang Divisi Human.', [['Yakin dari sana?', 'Yakin. Gue kan jalan sambil bawa laptop, makin ke sana makin mati.'], ['Kok kamu bisa tahu?', 'Ya gue lagi nggak ada kerjaan. Internetnya kan mati.']]],
              ratih: ['Aku lagi absen nih, {p}. Tulisannya, Anda belum hadir. Padahal aku di sini lho.', [['Difoto aja, buat bukti', 'Udah. Fotonya juga nggak bisa dikirim.'], ['Berarti bisa pulang dong', '~ketawa Ih, jangan bikin aku mikir yang nggak-nggak.']]],
              lestari: ['Dulu nggak ada Wi-Fi juga suratnya nyampe, Nak. Orangnya yang naik tangga.', [['Berarti Ibu nggak kena dong?', 'Ya kena. Ibu lagi nonton resep, pas bagian bumbunya lagi.'], ['Kuat-kuat ya orang dulu', '~ketawa Kuat betisnya.']]]
            }[n]; await C.ask(n, Q[0], Q[1]); if (n === 'yoga') C.catat('Yoga', 'Sinyalnya hilang mulai dari arah ruang Divisi Human.', 1);
          }
        }]
    },
    {
      id: 'ict', t: 'Turun ke ICT', d: 'Lantai dua, pintu yang ada bunyi kipasnya.', s: [
        ['Naik lift ke lantai 2', 'lantai2', [-4.8, 1.3, 7.4]],
        { t: 'Lapor ke helpdesk ICT', e: 'i1', p: 'bagus', lv: 2, f: async C => { await C.ask('bagus', 'Halo. Dari lantai lima ya? Ini udah tiga belas orang lho yang telepon.', [['Wi-Fi-nya mati, Mas', ['Udah dicoba dimatikan, terus dinyalakan lagi?', 'Bercanda. Saya emang wajib nanya itu.']], ['Aku mau lapor resmi nih, Mas', ['Boleh. Nomor antreannya empat puluh tujuh.', '~ketawa Bercanda, bercanda. Cuma kamu doang yang mau turun.']]]); await C.ask('bagus', ['Jadi gini, masalahnya ada dua. Kabel di ruang server tadi pagi kesenggol, pas lagi bersih-bersih.', 'Terus ada satu pemancar di lantai lima yang nggak nyahut-nyahut.'], [['Sini aku bantuin deh, Mas', ['Serius? Wah, jarang-jarang lho ada relawan.', 'Rani! Ini ada tangan tambahan, nih!']], ['Benerinnya lama nggak?', ['Kalau berdua sih cepet. Kalau sendiri, keburu jam makan siang.', 'Rani, pinjemin senter dong!']]]); await C.tell('bagus', ['@rani Senternya ketinggalan di lantai tiga, Mas.', 'Ya udah, pakai senter HP aja. Yuk, pintu servernya saya bukain.']); C.buka('server'); } },
        { t: 'Masuk ruang server, sambungkan kabelnya', e: 'i2', p: [7.35, 1.2, 14.2], lv: 2, a: ['Kabel', 'hand', 'Sambungkan kabel'], r: 1.6, f: async C => { await C.say('me', 'Oke. Yang biru ke biru. Kayaknya sih gitu.'); const n = await C.game.kabel(); C.ach('kabel'); C.stat('wibawa', 8); await C.say('me', n < 30 ? 'Wah, nyala semua. Lampunya kayak pasar malam.' : 'Huh, akhirnya nyala juga. Tanganku debuan semua.'); } },
        { t: 'Balik ke Mas Bagus', e: 'i3', p: 'bagus', lv: 2, f: async C => { await C.ask('bagus', 'Mantap! Yang di sini udah hijau semua. Udah, kamu ngelamar ke sini aja.', [['Gajinya berapa, Mas?', '~ketawa Gajinya kopi sama stiker. Stikernya banyak kok.'], ['Terus yang satunya lagi gimana?', 'Nah, itu dia. Masih merah satu, di lantai lima.']]); await C.tell('bagus', ['Nih, saya pinjemin alat pencari sinyal. Kalau garisnya penuh, berarti udah deket.', 'Tapi kan yang kita cari yang mati, jadi kebalikannya. Cari yang garisnya paling dikit.']); C.S.inv.alat = 1; } }]
    },
    {
      id: 'cari', t: 'Cari yang mati', d: 'Garisnya makin sedikit, berarti makin dekat.', s: [
        ['Balik ke lantai 5', 'lantai5', [-4.8, 1.3, 7.4]],
        { t: 'Cari tempat yang sinyalnya paling lemah', e: 'c1', p: null, alat: [10.3, 13.5], near: 1.7, f: async C => { C.S.inv.alat = 0; await C.say('me', 'Kosong. Berarti di sini nih.'); await C.say('me', 'Lho, ini colokannya kecabut. Yang nyolok malah...'); await C.say('me', 'Panci listrik?'); C.ach('sinyal'); } },
        {
          t: 'Tanya Zoel, kok dia di sini?', e: 'c2', p: 'dimas', f: async C => {
            await C.ask('dimas', 'Eh... hai. Lo kok di sini?', [['Itu pancinya siapa?', ['Panci? Panci yang mana?', 'Oh... yang itu. Punya gue sih.']], ['Tadi kamu nyabut colokan apa?', ['Yang putih kecil itu? Kirain itu colokan lampu tidur.', 'Kan di sini nggak ada yang tidur.']]]);
            await C.tell('dimas', ['Gue lagi ngerebus telor. Enam. Mau gue bagi-bagi kok, niatnya kan baik.', '@wulan Zoel, yang kamu cabut itu Wi-Fi satu lantai.', 'Hah? Sekecil itu?', '@wulan Iya. Yang kecil-kecil gitu biasanya malah penting.']);
            await C.ask('dimas', 'Ya ampun. Terus gimana dong ini, telornya masih setengah mateng.', [['Colokin lagi yang putih, sekarang', '~ya Oke, oke. Dadah, telor.'], ['Telornya pindahin ke pantry aja', '~ya Oh, iya ya! Di sana kan ada kompor. Kok gue nggak kepikiran sih.']]); C.efek('nyala'); await C.wait(500);
            await C.tell('dimas', ['@wulan Nyala! Akhirnya!', '@gilang Yes! Eh, kok yang masuk tagihan semua sih.', '~ketawa Berarti udah normal.']); C.stat('gaul', 8);
          }
        },
        { t: 'Kabarin Maik', e: 'c3', p: 'kevin', f: async C => { await C.ask('kevin', 'Kak, nyala, Kak! Videoku langsung jalan sendiri. Kenceng banget lagi, satu pantry denger.', [['Emang tadi videonya apa?', ['Cara masang dasi, Kak.', 'Pas bagian orangnya hampir kecekik.']], ['Nontonnya nanti dulu ya', '~ya Iya, Kak. Nanti di rumah aja.']]); await C.tell('kevin', ['Oh iya, kata Mas Bagus, kata sandinya udah diganti.', 'Sekarang jadi, jangan cabut colokan. Huruf kecil semua, disambung.']); } }]
    }],
  tamat: 'Internet nyala lagi, telurnya matang, dan di semua colokan lantai lima sekarang ada stiker dari Mas Bagus: jangan dicabut, ini penting.'
};
// ------------------------------------------------------------------ Thursday
const kamis = {
  id: 'lomba', hari: 'Kamis', t: 'Divisi Business Lawan Divisi Human', d: 'Tiga lomba, satu piala dari kaleng biskuit.', jam: [720, 790],
  cast: { wulan: { pos: [0, 16.4, PI] }, gilang: { pos: [-1.6, 14.6, 1.2] }, nadine: { pos: [-1.9, 17.6, 2.2] }, tasya: { pos: [-1.5, 19.2, 2.6], ps: 'phone' }, lestari: { pos: [2.0, 18.6, -2.4] }, bram: { pos: [2.1, 16.6, -2.0] } },
  mis: [
    {
      id: 'daftar', t: 'Daftar dulu', d: 'Mbak Wulan udah bawa peluit dari rumah.', ulang: S => { S.tanya = []; S.skor = null; }, s: [
        { t: 'Ke ruang Divisi Human, cari Mbak Wulan', e: 'd1', p: 'wulan', f: async C => { await C.ask('wulan', 'Nah, ini dia wakil Divisi Business! Kok sendirian? Yang lain takut ya?', [['Lagi pada makan, Mbak', 'Alah, alasan. Divisi Human udah pemanasan dari jam sebelas lho.'], ['Aku sendiri juga cukup', '~ketawa Waduh, waduh. Gilang, denger tuh!']]); await C.tell('wulan', ['@gilang Santai. Kita lihat aja nanti di lapangan.', '@gilang Ya lapangannya ini sih. Karpet.', 'Lombanya ada tiga. Makan kerupuk, bawa kelereng, sama tarik tambang.', 'Buat tarik tambang kamu butuh dua orang lagi. Ajakin gih, mumpung belum pada ngantuk.']); } },
        {
          t: 'Ajak dua orang buat Divisi Business', e: 'd2', any: ['dimas', 'ratih', 'yoga', 'kevin'], key: 'tanya', n: 2, fx: async (C, n) => {
            const Q = {
              dimas: ['Tarik tambang? Gue? Lo udah lihat badan gue belum sih?', [['Justru itu, kan berat', ['Oh, jadi gue pemberat gitu ya.', '~ya Ya udah deh. Gue terima, soalnya emang bener.']], ['Hadiahnya martabak lho', 'Lah, kenapa nggak bilang dari tadi. Yuk.']]],
              ratih: ['Lomba ya? Eh, dulu aku atlet lho. Atlet angkat galon.', [['Beneran?', 'Beneran. Di kosan. Lantai tiga, mana nggak ada lift.'], ['Wah, pas banget. Ayo', '~ya Oke, oke. Bentar, aku ganti sepatu datar dulu.']]],
              yoga: ['Kalau dihitung-hitung, Divisi Human menang tiga kilo per orang.', [['Terus gimana dong?', 'Ya kita curi start. Eh, bukan. Atur napas maksudnya.'], ['Jadi ikut nggak nih?', '~ya Ikut lah. Gue penasaran hitungan gue bener apa nggak.']]],
              kevin: ['Aku boleh ikut nggak, Kak? Aku kan anak magang.', [['Ya boleh lah', '~tepuk Yes! Ini masuk laporan magang nggak ya, Kak?'], ['Emang kamu kuat?', 'Kuat, Kak. Tiap hari aku bawa laptop yang tebel itu lho.']]]
            }[n]; await C.ask(n, Q[0], Q[1]); C.tim(n);
          }
        },
        { t: 'Balik ke Mbak Wulan, lombanya mulai', e: 'd3', p: 'wulan', f: async C => { await C.ask('wulan', 'Udah lengkap? Oke. Aturannya cuma satu, nggak boleh ngambek.', [['Siap dong, Mbak', '~ya Bagus. Yang ngambek bersihin karpet.'], ['Kalau Divisi Human yang ngambek gimana?', 'Divisi Human nggak pernah ngambek. Kita cuma mencatat.']]); } }]
    },
    {
      id: 'l1', t: 'Lomba makan kerupuk', d: 'Tangan di belakang. Kerupuknya yang nggak bisa diam.', s: [
        { t: 'Mulai lomba makan kerupuk', e: 'k1', p: [0, 1.2, 14.6], a: ['Mulai', 'kr', 'Mulai lomba kerupuk'], r: 2.6, f: async C => { await C.tell('gilang', 'Gue sengaja nggak sarapan nih, demi momen ini.'); const m = await C.game.kerupuk(); C.nilai(m); await C.tell('wulan', m ? ['Selesai! Divisi Business duluan!', '@gilang Punya gue talinya muter terus, sumpah deh.'] : ['Selesai! Divisi Human yang menang!', '@gilang Mmf. Makasih. Mmf.']); } }]
    },
    {
      id: 'l2', t: 'Lomba kelereng', d: 'Jalannya pelan, tapi jangan pelan-pelan amat.', s: [
        { t: 'Mulai lomba kelereng', e: 'k2', p: [0, 1.2, 12.2], a: ['Mulai', 'star', 'Mulai lomba kelereng'], r: 2.6, f: async C => { await C.ask('wulan', 'Sendoknya dipegang ya, jangan digigit. Tahun lalu ada yang ketelen. Sendoknya lho, bukan kelerengnya.', [['Hah, serius?', '~ketawa Ya nggak lah. Percaya aja kamu.'], ['Oke, aku siap', 'Satu, dua...']]); const m = await C.game.kelereng(); C.nilai(m); await C.tell('wulan', m ? ['Masuk! Kelerengnya masih di sendok! Divisi Business menang!', '@nadine Yah, Divisi Human gimana sih.'] : ['Yah, jatuh! Poin buat Divisi Human!', '@nadine Yeay! Eh, maaf. Kamu tadi bagus kok.']); } }]
    },
    {
      id: 'l3', t: 'Tarik tambang', d: 'Tiga lawan tiga. Yang kalah beresin talinya.', s: [
        { t: 'Mulai tarik tambang', e: 'k3', p: [0, 1.2, 15.4], a: ['Mulai', 'star', 'Mulai tarik tambang'], r: 2.8, f: async C => { await C.tell('wulan', ['Pegang talinya ya. Jangan ada yang ngagetin.', '@bram Saya jadi wasit ya. Netral.', '@lestari Pak, itu tangannya kok megang tali Divisi Business.', '@bram Oh. Refleks.']); const m = await C.game.tambang(); C.nilai(m); await C.tell('wulan', m ? ['Divisi Business menang! Ya ampun, karpetnya sampai keangkat.', '@gilang Aduh, tangan gue panas. Tapi seru sih.'] : ['Divisi Human menang! Karpetnya aman, harga diri Divisi Business yang nggak.', '@gilang Makasih ya, udah mau kalah.']); } },
        {
          t: 'Lihat hasilnya', e: 'k4', p: 'wulan', f: async C => {
            const s = C.S.skor || [0, 0], w = s[0] > s[1]; if (w) C.ach('lomba'); await C.tell('wulan', w ? ['Oke, hasil akhir. Pialanya jatuh ke... Divisi Business!', '@bram ~tepuk Wah, saya bangga. Ini saya taruh di meja saya ya.', '@lestari Itu kaleng biskuit Ibu, Pak. Nanti dibalikin ya.'] : ['Oke, hasil akhir. Pialanya jatuh ke... Divisi Human!', '@nadine ~tepuk Yeay! Taruh di meja aku ya!', '@lestari Itu kaleng biskuit Ibu lho. Nanti dibalikin ya.']);
            await C.ask('wulan', 'Yang menang sama yang kalah, semuanya dapat martabak. Udah di pantry tuh, masih anget.', [['Lah, terus ngapain tanding?', '~ketawa Ya biar laper dong.'], ['Yang cokelat ada nggak?', 'Ada. Buruan, Zoel udah jalan duluan tuh.']]); C.stat('gaul', 12); C.stat('kenyang', 10);
          }
        }]
    }],
  tamat: S => (S.skor && S.skor[0] > S.skor[1]) ? `Divisi Business menang ${S.skor[0]} lawan ${S.skor[1]}. Pialanya dipajang sehari, terus dipinjam lagi buat naruh biskuit.` : 'Divisi Human yang bawa piala tahun ini. Divisi Business dapat martabak yang cokelatnya lebih banyak, jadi impas.'
};
// ------------------------------------------------------------------ Friday
const jumat = {
  id: 'jumat', hari: 'Jumat', t: 'Sandal Ketuker', d: 'Habis bagi nasi kotak di Masjid Nurul Iman, sandalnya tinggal sebelah.', jam: [745, 800], butuh: [1],
  cast: { bram: { pos: [-32.4, 6.3, -1.9], lv: 1 }, udin: { pos: [-32.2, -.1, -1.2] }, joko: { pos: [-31.7, 26.6, -1.7] }, rudi: { pos: [-6.4, 8.6, 2.4] }, salim: { pos: [-34.4, 2.5, H] }, ujang: { pos: [-32.5, 3.0, -2.0], lv: 1 } },
  mis: [
    {
      id: 'nasi', t: 'Nasi kotak Jumat', d: 'Empat puluh kotak, dari patungan lantai lima.', s: [
        { t: 'Samperin Nidi', e: 'f1', p: 'ratih', f: async C => { await C.ask('ratih', 'Eh, {p}. Kamu lagi senggang nggak?', [['Senggang kok, kenapa?', 'Nah, bagus. Padahal aku udah nyiapin rayuan, ternyata nggak perlu.'], ['Tergantung, buat apa dulu', '~ketawa Buat kebaikan kok. Nah, kan, nggak bisa nolak.']]); await C.tell('ratih', ['Nasi kotak patungan kita udah nyampe di bawah, sama Mas Rudi.', 'Tolong bawain ke Masjid Nurul Iman ya, yang di sebelah kanan gedung. Pak Salim udah nungguin.']); } },
        ['Turun ke lantai 1', 'turun', [-4.8, 1.3, 7.4]],
        { t: 'Ambil nasi kotaknya di Mas Rudi', e: 'f2', p: 'rudi', lv: 1, f: async C => { await C.ask('rudi', 'Kak! Ini nasi kotaknya. Wangi banget, saya udah nyium ini dari Pasar Minggu.', [['Makasih ya, Mas. Berat nggak?', 'Berat, Kak. Tapi beratnya enak.'], ['Udah makan belum, Mas?', ['Belum, Kak. Nanti aja, habis ini.', 'Hah, buat saya satu? Wah, makasih banyak ya, Kak.']]]); C.bawa('nasi'); } },
        { t: 'Bawa ke Masjid Nurul Iman, ketemu Pak Salim', e: 'f3', p: 'salim', lv: 1, f: async C => { await C.ask('salim', 'Assalamualaikum. Wah, ini yang dari lantai lima ya?', [['Waalaikumsalam. Iya, Pak', ['Alhamdulillah. Taruh di meja sini aja, Nak. Pas banget, ini orang-orang baru pada keluar.', 'Sekalian bantu bagiin mau nggak?']], ['Betul, Pak. Ini ditaruh di mana ya?', ['Di meja sini aja. Makasih banyak ya, titip salam buat semuanya.', 'Kalau nggak buru-buru, sekalian bantu bagiin ya.']]]); C.taruh('nasi'); } },
        { t: 'Bagi nasi kotaknya', e: 'f4', p: [-34.8, 1, 1.1], lv: 1, a: ['Bagi', 'food', 'Bagi nasi kotak'], r: 2.4, f: async C => { const s = await C.game.nasi(); if (s.salah === 0) C.ach('nasi'); C.stat('gaul', 10); await C.ask('salim', s.salah > 2 ? 'Tadi ada yang dapat ayam, mintanya ikan. Nggak apa-apa, udah tukeran sendiri di tangga.' : 'Wah, cepet juga ya kamu. Udah biasa ya?', [['Kebiasaan bagi-bagi kerupuk, Pak', '~ketawa Nah, itu latihan yang bagus.'], ['Alhamdulillah, habis semua', '~ya Alhamdulillah. Yang nerima senang, yang ngasih juga kebagian.']]); } }]
    },
    {
      id: 'sandal', t: 'Sandalnya siapa?', d: 'Semua sandal hitam kelihatan sama kalau lagi buru-buru.', s: [
        { t: 'Mang Udin kok bingung? Samperin', e: 's1', p: 'udin', lv: 1, f: async C => { await C.ask('udin', 'Kak, lihat sandal saya nggak? Sandal jepit, warnanya hijau.', [['Tadi ditaruhnya di mana, Mang?', ['Di rak. Yang bawah, sebelah kiri. Eh, apa kanan ya?', 'Pokoknya tadi ada, sumpah.']], ['Itu yang dipakai Mamang apa dong?', ['Lho, iya. Ini kirinya hijau, kanannya hitam.', 'Yang hitam ini punya siapa ya? Empuk banget euy.']]]); await C.tell('udin', ['@ujang Punya saya juga ketuker, {s}. Ini dua-duanya sebelah kiri.', '@salim Tiap Jumat begini terus. Ayo, kita pasangin satu-satu.']); } },
        { t: 'Pasangkan sandal di rak', e: 's2', p: [-39.9, .8, 6.1], lv: 1, a: ['Pasangkan', 'hand', 'Pasangkan sandal'], r: 1.9, f: async C => { await C.game.sandal(); C.ach('sandal'); C.stat('wibawa', 6); await C.say('me', 'Oke, udah ketemu semua pasangannya. Kecuali satu.'); await C.say('me', 'Yang hijau sebelah kanan, hilang. Yang hitam empuk sebelah kiri, hilang juga.'); } },
        { t: 'Siapa yang pakai sandal hijau sebelah?', e: 's3', p: 'bram', lv: 1, f: async C => { await C.ask('bram', 'Eh, {n}. Kaki saya hari ini kok rasanya aneh ya. Yang kiri empuk, yang kanan tipis.', [['Coba Bapak lihat ke bawah deh', ['...', 'Lho. Ini hijau.']], ['Itu Bapak pakai punya Mang Udin', ['Mang Udin yang jual pentol?', 'Pantesan ada baunya. Saya kira saya yang laper.']]]); await C.tell('bram', ['@udin Pak, maaf, itu punya saya.', 'Lho, harusnya saya yang minta maaf. Dari tadi saya jalan sambil mikir, kok miring.', '@udin ~ketawa Punya Bapak empuk bener. Saya tadi sempat mau pura-pura nggak tahu.']); } }]
    },
    {
      id: 'parkirb', t: 'Bantu Pak Joko', d: 'Habis Jumatan, semua mobil mau keluar bareng.', s: [
        { t: 'Ke parkiran, bantu Pak Joko', e: 'p1', p: 'joko', lv: 1, f: async C => { await C.ask('joko', 'Nah, {s} {n}. Pas banget. Suara saya udah habis buat teriak kiri, kiri.', [['Sini gantian, Pak', '~ya Monggo, monggo. Peluitnya jangan kenceng-kenceng ya niupnya, nanti pada nengok semua.'], ['Mobil siapa yang mau masuk, Pak?', 'Itu tuh, yang hitam. Orangnya baru bisa nyetir. Tolong yang sabar ya.']]); const s = await C.game.parkir(1); if (s === 2) C.ach('parkir'); C.S.skor2 = s; await C.tell('joko', s === 2 ? 'Mantap! Lurus kayak penggaris. Besok mau gantiin saya?' : s ? 'Nah, masuk juga. Miring dikit nggak apa-apa, yang penting nggak nyium.' : 'Ya ampun. Untung cuma kena kerucut.'); } },
        { t: 'Mang Udin manggil, samperin', e: 'p2', p: 'udin', lv: 1, f: async C => { await C.ask('udin', 'Kak! Sini, sini. Buat yang nemuin sandal, pentolnya gratis hari ini.', [['Beneran, Mang?', ['Beneran. Satu tusuk ya. Bukan segerobak.', '@bram Saya dua tusuk. Saya bayar kok.']], ['Sambelnya yang banyak ya, Mang', ['Siap. Ini sambel bikinan istri saya, tanggung sendiri ya.', '@bram Saya juga mau dong. Yang nggak pedes. Nggak pedes sama sekali.']]]); await C.tell('udin', '@ujang Saya ikutan ah. Sekalian jagain sandal, siapa tahu jalan sendiri lagi.'); C.stat('kenyang', 12); C.stat('gaul', 8); } }]
    }],
  tamat: 'Semua sandal pulang sama pasangannya. Minggu depan Pak Hendra mau tulis nama di sandalnya. Dia sudah belajar dari yoghurt.'
};
// ------------------------------------------------------------------ late at night
const malam = {
  id: 'malam', hari: 'Selasa malam', t: 'Lembur', d: 'Lantai lima sepi. Tapi kok ada suaranya.', tod: 'malam', jam: [1215, 1275], butuh: [1], awal: [-16.4, 2.6, -H],
  cast: { ratih: 0, yoga: 0, lestari: 0, nadine: 0, tasya: 0, ujang: 0, bram: 0, wulan: 0, gilang: 0, dimas: { seat: 36, nap: 1 }, kevin: { pos: [-17.6, 2.35, 2.6] }, joko: { pos: [6.2, -2.5, H], lv: 5 }, tamu1: 0, tamu2: 0, tamu3: 0, salim: 0, maya: 0 },
  mis: [
    {
      id: 'suara', t: 'Denger nggak?', d: 'Katanya tinggal berdua di lantai ini.', s: [
        { t: 'Ngobrol sama Maik', e: 'l1', p: 'kevin', f: async C => { await C.ask('kevin', 'Kak... Kakak denger nggak?', [['Denger apaan?', ['Itu. Krek, krek, gitu.', 'Tuh. Tuh! Denger kan, Kak?']], ['Suara AC kali', ['AC mah bunyinya nggak kayak orang ngunyah, Kak.', 'Tuh, ada lagi, ada lagi!']]]); await C.ask('kevin', 'Kakak aja deh yang ngecek. Aku jagain laptop kita di sini. Laptop kan mahal.', [['Kamu takut ya?', '~geleng Nggak kok. Aku cuma nggak suka gelap, sama nggak suka suaranya, sama nggak suka sepi.'], ['Ya udah, aku aja yang lihat', 'Kalau ada apa-apa teriak ya, Kak. Nanti aku ikut teriak dari sini.']]); } },
        { t: 'Cari suara pertama', e: 'l2', p: null, bunyi: ['print', -13.3, -2.85], near: 1.9, f: async C => { await C.say('me', 'Lho, printernya nyala sendiri.'); await C.say('me', 'Oh. Ini laporannya si Maik, tiga puluh halaman. Diprint dari tadi siang, keluarnya baru sekarang.'); await C.say('me', 'Oke, satu ketemu. Tapi kreknya masih ada.'); } },
        { t: 'Ikuti suara krek krek', e: 'l3', p: null, bunyi: ['crunch', 6.4, -2.4], near: 2.1, f: async C => { C.g.talkShot(C.npcs.joko); await C.tell('joko', ['Waduh! Bikin kaget aja, {s}.', 'Maaf, maaf. Saya lagi patroli. Terus, ya... patrolinya lewat depan toples.']); await C.ask('joko', 'Jangan bilang siapa-siapa ya. Nanti dikira yang jaga malah yang ngabisin.', [['Aman, Pak. Bagi satu dong', '~ketawa Nah, sekarang kita sama-sama pelaku.'], ['Bapak lihat orang lain nggak?', ['Nggak ada sih. Tapi dari tadi ada yang ngorok.', 'Saya kira {s} yang ketiduran.']]]); await C.tell('joko', 'Coba deh cek dekat TV, {s}. Suaranya dari sana. Saya nggak berani, soalnya selimutnya gerak-gerak.'); } },
        {
          t: 'Cari yang ngorok', e: 'l4', p: null, bunyi: ['snore', -5.6, -3.3], near: 2.0, f: async C => {
            await C.say('me', 'Lho, itu Zoel bukan?'); await C.ask('dimas', 'Hmm... lima menit lagi, Ma.', [['Ini aku, bukan mama kamu', ['Hah? Jam berapa ini?', 'Jam delapan malam? Gue kan cuma mau merem bentar habis makan siang!']], ['Zoel, bangun, udah malam', ['Hmm... kok gelap.', 'Lho. Gue ketiduran dari jam satu? Serius?']]]); C.bangun('dimas'); C.ach('lembur');
            await C.ask('dimas', 'Pantesan mimpi gue lama banget. Mana gue mimpinya kerja lagi. Rugi.', [['Terus kerjaanmu udah beres?', 'Di mimpi sih udah.'], ['Laper nggak?', 'Laper banget. Gue kelewatan jam makan sore.']]);
          }
        }]
    },
    {
      id: 'kertas', t: 'Lempar kertas', d: 'Yang kalah traktir mi rebus.', s: [
        { t: 'Balik ke Maik', e: 'o1', p: 'kevin', siap: C => C.susul('dimas', -16.6, 1.6), f: async C => { await C.ask('kevin', 'Kak! Itu siapa di belakang Kakak?', [['Tenang, itu Zoel', ['Huh, Kak Zoel. Aku udah mau baca doa lho.', '@dimas Doa apa? Doa mau makan?']], ['Ini nih yang ngorok', ['@dimas Hai, Maik. Gue bukan hantu, gue cuma lupa pulang.', 'Itu muka Kakak ada bekas bantalnya.']]]); await C.tell('kevin', ['@dimas Eh, ini kalian ngeprint segini banyak, salah semua?', 'Salah margin, Kak.', '@dimas Sini, sini. Yang kalah lempar, traktir mi rebus di depan.']); } },
        { t: 'Lempar kertas ke tempat sampah', e: 'o2', p: [-14.9, 1, 1.2], a: ['Lempar', 'trash', 'Main lempar kertas'], r: 2.4, f: async C => { const s = await C.game.lempar(8); if (s >= 5) C.ach('lempar'); C.S.skor = s; await C.tell('dimas', s >= 5 ? ['Gila, masuk terus. Lo latihan di rumah ya?', '@kevin Berarti Kak Zoel yang traktir. Asyik!'] : ['Yah, cuma segitu? Gue tadi enam lho.', '@kevin Kak Zoel tadi cuma tiga, aku hitungin.', 'Maik, tolong. Jangan jujur-jujur amat.']); C.stat('energi', 6); } },
        { t: 'Pulang bareng, turun ke lantai 1', e: 'o3', p: [-4.8, 1.3, 7.4], a: ['Pulang', 'door', 'Turun bareng'], r: 2.0, f: async C => { await C.tell('dimas', 'Udah ah, yuk. Lampunya matiin, Maik.'); await C.pulang(['dimas', 'kevin']); await C.ask('dimas', 'Mi rebus depan masih buka kan ya? Jam segini?', [['Masih, sampai tengah malam kok', '~ya Cakep. Telurnya dua ya.'], ['Kalau tutup, ya makan kerupuk lagi', ['@kevin Kan udah dihabisin Pak Joko, Kak.', '~ketawa Ya udah, berarti harus buka.']]]); await C.tell('dimas', '@kevin Kak, makasih ya. Ternyata kantor kalau malam nggak serem-serem amat.'); C.stat('gaul', 10); } }]
    }],
  tamat: S => (S.skor || 0) >= 5 ? 'Mi rebusnya empat mangkuk, Zoel yang bayar. Maik nambah telur tanpa bilang.' : 'Kamu yang traktir mi rebus. Zoel pesan telur dua, Maik pesan telur tiga.'
};
// ------------------------------------------------------------------ the last day
const acil = {
  id: 'acil', hari: 'Rabu terakhir', t: 'Warkop Acil', d: 'Hari terakhir Pak Acil. Besok beliau jadi bos warung sendiri.', jam: [722, 785], butuh: [1],
  mis: [
    {
      id: 'kopi', t: 'Kopi buat Nadine', d: 'Dari jam sembilan dia belum berdiri dari kursinya.', s: [
        { t: 'Samperin Nadine', e: 'pesanan', p: 'nadine', f: async C => { await C.ask('nadine', 'Eh, {p}. Mau ke dapur ya? Boleh titip kopi nggak? Aku belum bisa ninggalin ini nih.', [['Boleh. Gulanya berapa?', 'Dua aja. Jangan kepenuhan ya, laptopku pernah kesiram soalnya.'], ['Kok senyum-senyum sendiri?', ['Hah? Nggak kok, nggak.', 'Nanti deh aku ceritain. Kopi dulu. Gulanya dua, jangan kepenuhan ya.']]]); } },
        ['Bikin kopi, gulanya dua', 'kopi', [6.7, 1, -2.6]],
        {
          t: 'Antar kopinya ke Nadine', e: 'antar', p: 'nadine', f: async C => {
            const k = C.S.inv.kopi; if (!k) { await C.tell('nadine', 'Kopinya belum ya? Santai aja, aku tungguin kok.'); return false; } C.kopiTaruh();
            await C.tell('nadine', k.okL && k.okS ? '~ya Wah, makasih ya. Pas banget ini, kamu inget gulanya.' : k.lv > .87 ? 'Aduh, penuh banget. Bentar, aku seruput dulu dari sini.' : k.lv < .74 ? 'Lho, dikit amat. Kamu minum di jalan ya? Bercanda. Makasih ya.' : k.su > 2 ? 'Hmm, manis banget. Kayak yang bikin. Makasih ya.' : 'Hmm, agak pahit ya. Nggak apa-apa, biar melek. Makasih ya.'); C.stat('gaul', k.okL && k.okS ? 10 : 6);
            await C.ask('nadine', 'Sini deh, deketan. Kamu bisa jaga rahasia nggak?', [['Bisa kok', 'Beneran ya. Awas lho kalau bocor.'], ['Tergantung, seru apa nggak', '~ketawa Seru. Seru banget.']]);
            await C.ask('nadine', ['Pak Acil mau berhenti. Hari ini terakhir.', 'Beliau mau buka warkop sendiri! Di Citayam. Sabtu ini udah buka lho.'], [['Hah, serius? Keren banget!', '~ya Iya kan? Dari dulu katanya udah pengin. Akhirnya jadi juga.'], ['Terus kerupuk kita gimana?', '~ketawa Nah, itu juga yang duluan ditanyain Zoel.']]);
            await C.ask('nadine', 'Beliau penginnya diem-diem aja, nanti sore baru pamit. Tapi masa kita nggak ngapa-ngapain?', [['Kasih kejutan yuk', '~ya Nah, itu maksudku!'], ['Patungan beli kado?', 'Udah jalan kok, Nidi yang pegang uangnya.']]);
            await C.tell('nadine', ['Masalahnya, kita belum tahu mau kasih apa. Kamu tanya-tanya ya, siapa tahu ada yang ngerti warungnya masih kurang apa.', 'Ngomongnya pelan-pelan aja. Telinganya Pak Acil tajam lho.']);
          }
        }]
    },
    {
      id: 'kado', t: 'Jangan sampai ketahuan', d: 'Kejutannya tinggal kadonya aja yang belum ada.', ulang: S => { S.gos = []; }, s: [
        ['Tanya empat orang soal kado, pelan-pelan', 'gosip', null, 4, 5, { any: ['ratih', 'dimas', 'yoga', 'lestari'], key: 'gos' }],
        { t: 'Cari kertas di dekat tempat sampah', e: 'bukti', p: [1.6, .4, -5.5], a: ['Lihat', 'eye', 'Lihat kertas di lantai'], r: 1.4, f: async C => { await C.kertas(async () => { await C.say('me', 'Daftar barang. Kompor, udah dicentang. Termos, udah. Kursi, udah.'); await C.say('me', 'Gelas, dua lusin. Belum. Dicoret, terus ditulis lagi... nanti kalau ada uang.'); await C.say('me', 'Nah, ini dia nih.'); }); C.catat('Kertas', 'Yang belum ada cuma gelas.'); } },
        {
          t: 'Bilang ke Nadine kadonya apa', e: 'sidang', p: 'nadine', f: async C => {
            let first = 1, t = 'Gimana, gimana? Dapat bocoran nggak?'; for (;;) { const r = await C.ask('nadine', t, [['Jam dinding', null], ['Kursi plastik', null], ['Gelas buat warungnya', null]]); if (r === 2) break; first = 0; await C.tell('nadine', r === 0 ? '~pikir Jam? Hmm, nanti pelanggannya malah buru-buru pulang.' : 'Kursi kan udah punya, bekas hajatan. Kata Zoel sih gitu.'); t = 'Yang lain apa dong? Tadi kamu nemu apa di lantai?'; } if (first) C.stat('wibawa', 5);
            await C.tell('nadine', ['Gelas! Oh, iya ya, warkop kan pasti butuh gelas.', 'Dua lusin. Terus ada satu yang spesial, ditulisin nama kita semua.']); await C.ask('nadine', 'Mahis punya kenalan yang bisa cetak kilat. Sejam juga jadi.', [['Nanti aku yang ambil', '~ya Asyik. Mahis yang pesen, nanti dia yang ngabarin kamu.'], ['Tapi tulisanku jelek lho', 'Tenang, ada Zoel. Pasti lebih jelek.']]); await C.tell('nadine', 'Nah, sambil nunggu, kamu temenin Pak Acil dulu ya. Alihin perhatiannya.'); C.stat('gaul', 8);
          }
        }]
    },
    {
      id: 'pilah', t: 'Temani Pak Acil', d: 'Tugasmu cuma satu: jangan sampai beliau ke meja Nadine.', s: [
        { t: 'Samperin Pak Acil', e: 'ujang', p: 'ujang', f: async C => { await C.ask('ujang', 'Eh, {s}. Dari tadi kok mondar-mandir. Cari apa sih?', [['Nyari Bapak. Mau bantuin', ['Bantuin? Wah, mimpi apa saya semalam.', 'Ya udah, ayo. Ini sampahnya kecampur lagi, nasi masuk ke kertas.']], ['Olahraga, Pak', ['~ketawa Olahraga kok di pantry. Sini, olahraga tangan aja.', 'Bantuin saya milah ini, {s}. Berdua kan cepet.']]]); } },
        ['Bantu pilah sampahnya', 'pilah', [2.1, 1.1, -5.4]]]
    },
    {
      id: 'turun', t: 'Jemput gelasnya', d: 'Kurirnya sudah nunggu di depan gedung.', s: [
        { t: 'Samperin Mahis', e: 'titip', p: 'tasya', f: async C => { await C.ask('tasya', '{n}! Gelasnya udah jadi! Abangnya udah di depan. Lo yang turun ya, gue lagi nahan Pak Acil biar nggak lewat sini.', [['Nahannya pakai apa?', 'Gue tanyain resep nasi goreng. Udah dua puluh menit, belum nyampe ke nasinya juga.'], ['Siap, aku turun', '~ya Pesennya atas nama Bu Lestari ya. Soalnya ongkirnya gratis di akun beliau.']]); await C.ask('tasya', 'Sekalian es kopi susu satu di Laswon. Buat Pak Acil.', [['Lho, kok es kopi?', 'Riset pasar. Kan calon saingan.'], ['Satu aja nih?', 'Satu. Kalau lo mau juga, ya beli dua.']]); } },
        ['Turun ke lantai 1 lewat lift', 'turun', [-4.8, 1.3, 7.4]], ['Lewat gerbang, tempel kartu akses', 'tap', [-9.7, 1.2, -8.8], 0, 1], ['Beli es kopi susu di Laswon, toko biru di halaman', 'eskopi', [13.2, 1.4, 24.35], 0, 1],
        { t: 'Ambil paket di Mas Rudi, di halaman', e: 'paket', p: 'rudi', lv: 1, f: async C => { await C.ask('rudi', 'Atas nama Bu Lestari ya? Kakak yang dari lantai lima?', [['Iya, Mas', 'Ini, Kak. Hati-hati, tulisannya pecah belah. Saya bawanya aja kayak bawa telur.'], ['Cepet banget, Mas', 'Yang mesen nelepon terus. Katanya ada yang mau buka warkop.']]); C.bawa('paket'); await C.tell('rudi', '~ya Warkopnya di mana, Kak? Saya juga mau ke sana.'); C.stat('gaul', 4); } },
        { t: 'Balik ke lantai 5, titip es kopinya ke Mahis', e: 'antar2', p: 'tasya', f: async C => { if (!C.S.inv.es) { await C.tell('tasya', 'Es kopinya mana? Lo minum ya?'); return false; } C.esTaruh(); await C.ask('tasya', 'Yes, masih dingin. Tadi lo ketemu beliau nggak di jalan?', [['Enggak ketemu kok, aman', '~ya Bagus. Resepnya baru nyampe bawang putih nih.'], ['Hampir aja', 'Ih, serius? Untung nggak ditanya lagi bawa apaan.']]); await C.tell('tasya', 'Paketnya kasih ke Bu Lestari ya. Beliau yang bungkus.'); C.stat('gaul', 7); } },
        { t: 'Kasih paketnya ke Bu Lestari', e: 'paket2', p: 'lestari', f: async C => { if (!C.S.inv.pkt) { await C.tell('lestari', 'Paketnya mana, Nak?'); return false; } await C.paketTaruh(); await C.ask('lestari', ['Sini, sini, Nak. Kertas kadonya udah Ibu siapin.', 'Bagus ya gelasnya. Ini tulisannya siapa? Zoel? Ya ampun, kayak ceker ayam.'], [['Justru itu yang paling niat, Bu', '~ketawa Niat sih niat. Bacanya itu yang nggak bisa.'], ['Punyaku yang mana, Bu?', 'Yang ini. Rapi. Pasti anaknya nurut.']]); await C.tell('lestari', 'Udah, kamu ke 5A duluan. Pak Hendra udah nungguin, dari tadi latihan senyum.'); C.stat('wibawa', 6); } }]
    },
    {
      id: 'rapat', t: 'Rapat pura-pura', d: 'Pak Acil tahunya cuma disuruh antar minum ke ruang 5A.', s: [
        {
          t: 'Masuk ke ruang rapat 5A', e: 'presentasi', p: [-8.8, 1, -.4], near: 2.4, f: async C => {
            await C.kejutan(async X => {
              await C.tell('bram', ['Udah semua? Maik, pintunya jangan dikunci.', 'Tadi saya bilang ke beliau, tolong antar minum ke sini. Gitu aja.']); await C.ask('bram', 'Yang ngomong kamu ya, {n}. Saya kalau yang beginian suka kaku.', [['Oke siap, Pak', '~ya Bagus. Saya bagian tepuk tangan aja.'], ['Bapak aja deh', '~geleng Jangan, jangan. Terakhir saya pidato, orang kira saya marah.']]); await C.tell('bram', '@dimas Ssst. Itu suara sandalnya.');
              await X.masuk(); await C.tell('ujang', ['Permisi, Pak. Ini airnya.', 'Lho, kok rame. Ada yang ulang tahun?']);
              await X.pilih([['Bukan, Pak. Ada yang mau jadi bos nih', ['Bos? Siapa?', '@ratih ~ketawa Ya Bapak!', 'Waduh. Bocor ya? Siapa nih yang bocorin?', '@nadine Bukan aku lho. Aku cuma cerita ke satu lantai.']], ['Ini rapat soal gorengan, Pak', ['Oh, kalau itu saya ahlinya.', '@yoga Makanya Bapak diundang.', '~ketawa Hehe, bisa aja. Udah pada tahu ya, soal warkop?']]]);
              await C.tell('ujang', ['@bram Pak Acil, duduk. Hari ini Bapak yang dilayani.', 'Aduh, jangan, Pak. Saya geli kalau duduk di sini. Biasanya kan saya di balik pintu.', '@lestari Udah, duduk aja. Kursinya empuk, latihan jadi bos.']);
              await X.pilih([['Nanti kerupuknya siapa yang ngisi, Pak?', ['~ketawa Kok itu aja yang dipikirin.', 'Udah saya siapin kok. Yang jual di stasiun mau nganter tiap Senin. Tinggal bayar.', '@dimas Pak... saya mau nangis. Nangis seneng.']], ['Warungnya buka jam berapa, Pak?', ['Jam enam pagi, sampai habis.', 'Tapi kalau yang beli cuma kalian, jam tujuh juga udah tutup.', '@kevin Aku datang jam enam, Pak! Naik kereta pertama.']]]);
              await X.kado(); await C.tell('ujang', ['Gelas! Lho, ini dua lusin?', 'Kok pada tahu saya kurangnya ini? Padahal kertasnya udah saya buang lho.', '@yoga Buangnya meleset, Pak.', 'Terus yang ini ada tulisannya. Nidi, Yoga, Maik... ini siapa? Nggak kebaca.', '@dimas Itu saya, Pak.', '~ketawa Nah, yang ini saya pajang di depan. Biar pelanggan pada nanya.']);
              await X.pilih([['Dipakai ya, Pak, jangan dipajang doang', ['Ya dipakai lah! Nah, siapa nih yang pertama minum pakai ini?', '@bram Saya. Saya sudah pesan dari sekarang.']], ['Gratis kopi ya, buat yang tanda tangan', ['Waduh, baru buka udah rugi.', '~ketawa Boleh, boleh. Tapi cuci gelas sendiri.']]]);
              await X.selebaran(); await C.tell('ujang', ['Nah, sebenernya saya juga bawa sesuatu. Ini.', 'Kupon. Satu orang satu, kopi gratis, berlakunya Sabtu ini.', '@tasya Ih, ada gambarnya! Siapa yang gambar?', 'Anak saya. Saya mintanya digambar ganteng, jadinya malah begitu.']);
              await C.ask('ujang', 'Pokoknya Sabtu pada datang ya. Dari Stasiun Citayam jalan kaki lima menit. Yang ada pohon mangganya.', [['Pasti datang, Pak', '~ya Saya tungguin. Gorengannya baru diangkat jam delapan.'], ['Mangganya boleh diambil nggak?', '~ketawa Boleh. Tapi manjat sendiri, terus dibagi dua.']]);
              await X.tepuk(); await C.tell('bram', ['Baik. Karena ini rapat resmi, saya bacakan hasilnya.', 'Satu, Sabtu kita ke Citayam. Dua, Zoel nggak boleh tanda tangan apa-apa lagi. Rapat selesai.', '@dimas Yah, Pak!']);
            }); C.ach('hangat'); C.stat('gaul', 14); C.stat('wibawa', 8);
          }
        }]
    },
    {
      id: 'meja', t: 'Balik ke meja', d: 'Sebentar lagi jam satu.', s: [
        {
          t: 'Duduk di mejamu', e: 'email', p: [-18.95, 1, 1.9], a: ['Mejaku', 'mail', 'Duduk di mejamu'], r: 1.7, f: async C => {
            await C.meja(async X => {
              await C.say('me', 'Lho, ini toples siapa?'); await C.say('me', 'Ada kertasnya. Buat yang bagian ngisi kerupuk hari Senin. Dari Acil.'); await X.ambil();
              await X.pesan('bram', 'Sabtu saya bawa mobil, muat enam orang. Kamu ikut?', [['Ikut dong, Pak', 'Jam tujuh di depan stasiun. Jangan telat, nanti gorengannya habis.'], ['Zoel ikut nggak, Pak?', 'Ikut. Sudah saya suruh duduk di belakang.']]); await X.pesan('nadine', 'Fotonya udah aku kirim ke grup ya. Yang nomor tiga kamu merem.', [['Yah, hapus dong', 'Telat. Pak Acil malah minta dicetak buat di warung.'], ['Biarin, simpan aja', 'Bagus. Soalnya udah jadi stiker.']]);
              await X.pesan('ujang', '{s}, ini Acil. Saya baru belajar kirim pesan suara nih. Besok toplesnya jangan lupa diisi ya.', [['Siap, bos', 'Bos. Hehe. Enak juga ya dipanggil gitu.'], ['Sabtu kopi item satu ya, Pak', 'Siap. Meja nomor satu, dekat pohon mangga.']]);
            });
          }
        }]
    }],
  tamat: 'Sabtu pagi meja nomor satu penuh duluan. Gorengannya habis jam sembilan, Zoel disuruh cuci gelas, dan Pak Acil dipanggil bos seharian.'
};
// ------------------------------------------------------------------ the Monday after: nobody changed the water jug
const galon = {
  id: 'galon', hari: 'Senin berikutnya', t: 'Adu Galon', d: 'Galon pantry kosong. Nisa sama Zoel ributnya sampai satu lantai nonton.', jam: [726, 778], pemain: 'nisa',
  cast: { dimas: { pos: [3.0, 2.7, -1.7] }, ujang: 0, kevin: { pos: [-3.3, 2.3, .4] }, yoga: { pos: [4.6, 3.6, -2.4] }, tasya: { seat: 12 } },
  mis: [
    {
      id: 'haus', t: 'Haus', d: 'Dari pagi rapat terus. Baru sempat ambil minum.', s: [
        { t: 'Ambil minum di dispenser', e: 'g1', p: [-5.55, 1.05, 4.1], a: ['Dispenser', 'air', 'Ambil minum'], r: 1.5, f: async C => { await C.say('me', 'Huh, akhirnya minum juga.'); await C.game.minum(); await C.say('me', 'Lho? Kok nggak keluar?'); await C.say('me', 'Yah, galonnya kosong. Kering banget, setetes pun nggak ada.'); } },
        { t: 'Tanya Maik siapa yang terakhir minum', e: 'g2', p: 'kevin', f: async C => { await C.ask('kevin', 'Mau minum ya, Kak? Abis. Aku tadi cuma kebagian dua tetes.', [['Siapa yang terakhir minum?', ['Mas Zoel, Kak. Dia ngisi botolnya yang dua liter itu.', 'Terus ngisi lagi. Katanya buat stok sampai sore.']], ['Yang harusnya ganti siapa sih?', ['Dulu kan Pak Acil terus. Sekarang beliau udah buka warkop.', 'Jadi gantian, Kak. Katanya sih gantian.']]]); await C.tell('kevin', 'Orangnya masih di situ kok, deket meja panjang. Lagi minum. Kelihatannya seger banget lagi.'); } },
        {
          t: 'Samperin Zoel', e: 'g3', p: 'dimas', f: async C => {
            await C.ask('dimas', 'Eh, Nisa. Mukanya kok gitu? Haus ya?', [['Kamu yang ngabisin air, tapi nggak ganti galon!', ['Lah, kok gue? Gue kan cuma minum.', 'Emang buat diminum kan?']], ['Zoel, gantiin galonnya dong', ['Kemarin gue udah ganti kok.', 'Eh, kemarin apa minggu lalu ya? Ya pokoknya udah.']]]);
            await C.tell('me', 'Yang ganti minggu lalu itu Yoga!'); await C.tell('dimas', 'Ya berarti sekarang giliran kamu.'); await C.tell('me', 'Kok jadi aku? Aku minum aja belum!'); await C.tell('dimas', 'Nah, makanya. Kalau haus kan ngangkatnya jadi semangat.');
            await C.tell('me', 'Gila kamu!'); await C.tell('dimas', 'Kamu yang gila!'); const w = await C.game.galon({ sunyi: 1 }); C.ach('galon'); C.stat('energi', -8);
            await C.tell(w ? 'dimas' : 'me', w ? 'Udah, udah. Gue nyerah. Capek banget.' : 'Udah, udah. Aku nyerah. Capek banget.'); await C.tell('ratih', 'Udah selesai belum? Itu galonnya sampai penyok lho.'); await C.tell('me', 'Haus.'); await C.tell('dimas', 'Sama.'); await C.tell('me', 'Ya airnya kan abis.'); await C.tell('dimas', '~ketawa Oh, iya ya. Kan gara-gara itu kita ribut.');
            await C.tell('me', 'Ya udah, ganti bareng yuk. Berat kalau sendirian.'); await C.tell('dimas', '~ya Yuk. Gue pegang bawahnya, kamu atasnya.');
          }
        }]
    },
    {
      id: 'baikan', t: 'Angkat bareng', d: 'Galon yang penuh beratnya hampir dua puluh kilo.', s: [
        { t: 'Angkat galon baru bareng Zoel', e: 'g4', p: [-5.55, 1.05, 4.1], a: ['Galon baru', 'galon', 'Angkat bareng'], r: 1.7, f: async C => { await C.game.pasang(); await C.tell('me', 'Yes, masuk! Nggak ada yang tumpah.'); await C.tell('dimas', 'Bunyinya enak banget ya. Glek, glek, gitu.'); C.muncul('ujang', .2, 3.7, 3.14, 5); C.stat('energi', 14); } },
        {
          t: 'Lho, Pak Acil datang', e: 'g5', p: 'ujang', f: async C => {
            await C.tell('ujang', ['Siang, siang. Saya cuma mau ambil termos yang ketinggalan.', 'Lho. Itu galon kok penyok begitu?']); C.dekat('dimas'); await C.tell('me', 'Dia duluan, Pak!'); await C.tell('dimas', 'Dia duluan, Pak!'); await C.tell('ujang', '~ketawa Ya ampun, baru juga seminggu saya tinggal.');
            await C.ask('ujang', 'Dulu saya gantinya tiap Senin sama Kamis. Bikin jadwal aja, tempel di situ. Siapa yang Senin?', [['Senin Zoel, Kamis aku', ['@dimas Lah, kok gue duluan?', 'Nah, udah pas. Jangan digetok-getok lagi ya.']], ['Senin aku, Kamis Zoel', ['@dimas Eh, beneran? Ya udah, makasih ya.', 'Nah, gitu kan enak.']]]);
            await C.tell('ujang', 'Ini saya bawain pisang goreng dari warkop. Masih anget nih.'); await C.tell('me', 'Wah, makasih banyak, Pak! Sering-sering mampir ya.'); await C.tell('me', 'Zoel, maaf ya. Kepalamu nggak apa-apa?'); await C.tell('dimas', 'Aman. Untung galonnya kosong. Maaf juga ya, Nis.'); C.stat('gaul', 14); C.stat('kenyang', 8);
          }
        }]
    }],
  tamat: 'Galonnya penyok sedikit, tapi airnya penuh lagi. Di samping dispenser sekarang ada kertas jadwal, dan belum ada yang berani melewatkan gilirannya.'
};
// ------------------------------------------------------------------ lunch by scooter
const empang = {
  id: 'empang', hari: 'Selasa berikutnya', t: 'Titip Empang', d: 'Niatnya beli soto satu. Sampai lift udah jadi lima.', jam: [700, 772], butuh: [1],
  cast: { ujang: 0, dimas: { pos: [3.0, 2.7, -1.7] }, rudi: { pos: [-10.6, 13.6, 2.2] }, joko: { pos: [-3.25, 42.6, -H], lv: 1 }, salim: { pos: [-33.2, 2.2, H] } },
  mis: [
    {
      id: 'titip', t: 'Titip dong', d: 'Kamu cuma bilang mau ke Empang. Itu kesalahan pertama.', s: [
        { t: 'Ngobrol sama Nidi', e: 't1', p: 'ratih', f: async C => { await C.ask('ratih', 'Kamu mau ke Empang ya? Kelihatan dari mukanya.', [['Iya, pengin soto Bu Nur', ['Nah, sama.', 'Titip satu dong. Soto daging, nggak pakai kol ya.']], ['Lho, kok kamu tahu sih?', ['Dari tadi kamu lihat jam terus.', 'Eh, sekalian titip ya. Soto daging, nggak pakai kol.']]]); await C.tell('dimas', ['Siapa yang ke Empang? Gue titip!', 'Babat satu. Kuahnya banyakin. Kuahnya lho ya, bukan babatnya.']); await C.ask('ratih', 'Uangnya nanti ya.', [['Nantinya itu kapan?', ['Habis makan. Janji deh.', '@dimas Kalau gue habis gajian.']], ['Santai aja', ['Ih, baik banget.', '@dimas Kalau gitu gue tambah kerupuk.']]]); C.catat('Nidi', 'Soto daging, nggak pakai kol.'); C.catat('Zoel', 'Soto babat, kuahnya banyak.'); } },
        { t: 'Pamit ke Bu Lestari', e: 't2', p: 'lestari', f: async C => { await C.ask('lestari', 'Mau ke bawah, Nak? Ke Empang?', [['Iya, Bu. Ibu mau titip juga?', ['Ibu udah bawa bekal kok. Tapi titip buat Pak Joko ya.', 'Dia jaga pos dari pagi, belum sempat ke mana-mana.']], ['Lho, kok semua orang tahu ya?', ['~ketawa Ya kedengeran sampai sini, Nak.', 'Ibu titip buat Pak Joko ya. Kasihan, dari pagi di pos terus.']]]); await C.tell('lestari', ['Sama satu lagi, buat Pak Salim. Kemarin Ibu dikasih pisang satu sisir.', 'Nih uangnya, sekalian buat semuanya. Kembaliannya jajanin kerupuk aja.']); C.duit(120); C.catat('Bu Lestari', 'Pak Joko soto daging, Pak Salim soto babat. Sudah dibayarin semua.'); await C.say('me', 'Jadi empat. Sama aku, lima.'); } }]
    },
    {
      id: 'pinjam', t: 'Pinjam motor', d: 'Lima bungkus soto, jalan kaki muter gedung. Atau ada cara lain.', s: [
        ['Turun ke lantai 1 lewat lift', 'turun', [-4.8, 1.3, 7.4]], ['Lewat gerbang, tempel kartu akses', 'tap', [-9.7, 1.2, -8.8], 0, 1],
        { t: 'Mas Rudi lagi duduk-duduk dekat motornya', e: 'm1', p: 'rudi', lv: 1, f: async C => { await C.ask('rudi', 'Mau ke mana, Kak? Buru-buru amat.', [['Ke Empang, ngambil soto lima', ['Lima?', 'Itu mah bukan titipan, Kak. Itu katering.']], ['Nyari soto, Mas', ['Ke belakang ya? Jalan kaki?', 'Perginya sih enak. Pulangnya itu, bawa kuah panas.']]]); await C.ask('rudi', 'Udah, pakai motor saya aja. Saya lagi istirahat, kaki saya kesemutan.', [['Serius nih, Mas?', ['Serius. Asal balik ya.', 'Remnya pakem kok. Klaksonnya aja yang agak malu-malu.']], ['Terus kalau ada orderan masuk gimana?', ['Aplikasinya udah saya matiin. Laper soalnya.', 'Eh, titip satu ya, Kak. Babat. Jadi enam deh.']]]); await C.tell('rudi', ['Helmnya dipakai ya. Kotak makanannya ada di Bu Nur, kemarin ketinggalan.', 'Polisi tidurnya banyak, Kak. Jangan sampai dibangunin.']); } },
        ['Naik motor Mas Rudi', 'naik', [-11.7, 1.1, 14.75], 0, 1],
        { t: 'Muter ke Kantin Empang, di belakang gedung', e: 'm3', p: [15.2, 1, -29.4], near: 3.4, lv: 1, f: async C => { if (C.g.motor.on) await C.g.motor.turun(); C.g.motor.kunci = 1; await C.say('me', 'Nah, sampai. Enak juga ya, nggak pakai macet.'); } }]
    },
    {
      id: 'soto', t: 'Soto Bu Nur', d: 'Katanya yang antre lewat jam dua belas tinggal kebagian kuah.', s: [
        { t: 'Pesan soto ke Bu Nur', e: 's1', p: 'nur', lv: 1, r: 2.3, f: async C => { await C.ask('nur', 'Eh, anak lantai lima! Tumben turun sendiri. Biasanya kan nitip.', [['Sekarang malah saya yang dititipin, Bu', ['~ketawa Nah, kan. Kena juga akhirnya.', 'Mau berapa bungkus?']], ['Kangen sotonya, Bu', ['Halah, kangen kerupuknya kali.', 'Mau berapa bungkus?']]]); await C.ask('nur', 'Hayo, masih inget nggak pesanannya?', [['Daging tiga, babat tiga', ['Pinter.', 'Yang satu nggak pakai kol ya? Itu pasti Nidi.']], ['Ya pokoknya enam deh, Bu', ['Pokoknya, pokoknya.', 'Udah, Ibu hafal. Nidi nggak pakai kol, Zoel kuahnya sebaskom.']]]); await C.tell('nur', ['Kuahnya Ibu pisah ya. Kalau dicampur dari sini, sampai sana bihunnya udah jadi bubur.', 'Sambil nunggu, kasih makan ikan gih. Kerupuk remuknya ada di ember.']); } },
        { t: 'Kasih makan ikan dari jembatan kolam', e: 's2', p: [33.8, .9, -47.5], lv: 1, a: ['Kasih makan', 'food', 'Kasih makan ikan'], r: 2.4, siap: C => { C.muncul('min', 31.9, -46.5, 1.9, 1); }, f: async C => { await C.game.ikan(); await C.tell('me', 'Wih, yang putih itu gede banget.'); await C.ask('min', 'Itu yang paling tua, Kak. Udah ada dari sebelum lift-nya bisa ngomong.', [['Namanya siapa, Pak?', ['Direktur.', 'Soalnya kalau dia lewat, yang lain pada minggir.']], ['Boleh dipancing nggak, Pak?', ['Boleh.', 'Tapi besoknya Kakak yang gantiin dia, muter-muter di situ.']]]); await C.tell('min', 'Kapan-kapan mie ayam saya dilirik juga dong, Kak. Soto terus.'); } },
        { t: 'Ambil pesanannya di Bu Nur', e: 's3', p: 'nur', lv: 1, r: 2.3, siap: C => { C.muncul('min', 12.85, -49.0, H, 1); }, f: async C => { await C.ask('nur', 'Nih, enam. Karetnya udah dobel. Tapi tetep, jangan ngebut.', [['Siap, Bu. Pelan-pelan kok', ['Semua orang juga bilang gitu.', 'Kemarin Zoel bilangnya juga gitu. Sampai atas tinggal bihun.']], ['Kalau tumpah gimana, Bu?', 'Ya namanya jadi bihun goreng.']]); await C.tell('nur', ['Salam ya buat Pak Joko sama Pak Salim. Kerupuknya Ibu tambahin dua.', 'Udah sana, keburu dingin.']); C.duit(-105); C.stat('kenyang', 2); } }]
    },
    {
      id: 'antar', t: 'Kuahnya jangan tumpah', d: 'Tikungan pelan, polisi tidur lebih pelan lagi.', s: [
        {
          t: 'Naik motor, antar semuanya', e: 'a1', p: [14.2, 1.1, -29.0], lv: 1, a: ['Naik', 'motor', 'Naik motor, antar soto'], r: 3.2, siap: C => { C.g.motor.kunci = 1; C.muncul('ratih', -2.4, 9.2, .5, 1); C.muncul('dimas', -.9, 9.7, -.3, 1); C.muncul('rudi', -3.9, 9.9, 1.2, 1); }, f: async C => {
            const an = await C.antar(), M = C.g.motor, K = an.kuah; if (M.dekat() > 6) M.taruh(14.2, -28.6, -H); await M.naik(); M.kunci = 1; K.mulai('Soto Pak Joko: pos satpam', '1 dari 3'); C.g.busy(false);
            const henti = async (x, z, k, f) => { await an.sampai(x, z); K.sela(true); C.g.face(C.npcs[k], C.g.me.pos, 1); await f(K.isi() > 55); C.U.dlgClose(); C.g.endShot(); C.A.play('ok', { v: .5 }); K.sela(false); C.g.busy(false); };
            await henti(-5.3, 42.6, 'joko', async p => { await C.ask('joko', p ? 'Lho, soto? Buat saya? Wah, kuahnya penuh lagi.' : 'Lho, soto? Buat saya? Ini kuahnya pada ke mana?', [['Dari Bu Lestari, Pak', ['Ya ampun, baik bener beliau. Titip salam ya.', 'Saya makannya sambil jaga aja. Yang lewat pada ngiler, biarin.']], ['Kuahnya dibagi sama jalanan, Pak', '~ketawa Nggak apa-apa. Pantesan dari tadi jalannya wangi.']].slice(0, p ? 1 : 2).concat(p ? [['Ada salam juga dari Bu Nur', ['Waduh. Kalau Bu Nur udah salam, biasanya saya masih punya utang.', 'Bilangin ya, habis gajian.']]] : [])); }); K.teks('Soto Pak Salim: Masjid Nurul Iman', '2 dari 3');
            await henti(-30.3, 2.2, 'salim', async p => { await C.ask('salim', p ? 'Alhamdulillah. Baru aja saya mau jalan nyari makan.' : 'Alhamdulillah. Wah, ini sotonya udah setengah jadi mi rebus.', [['Dari Bu Lestari, Pak', ['Oh, yang kemarin saya kasih pisang itu.', 'Wah, jadi enak saya. Besok saya kasih pisang lagi deh, siapa tahu jadi rendang.']], ['Masih anget, Pak', ['~ya Pas. Makasih ya, Nak.', 'Bawa motornya pelan-pelan aja. Yang nunggu pasti sabar.']]]); }); K.teks('Sisanya: teras lobi', '3 dari 3'); C.g.tujuan = null;
            await an.sampai(-1.9, 14.3); const k = Math.round(K.selesai()); C.S.skor = k; await M.turun(); if (k >= 70) C.ach('kuah'); C.stat('gaul', 10);
            await C.tell('dimas', ['Lama amat sih. Gue udah makan angin dua piring nih.', '@ratih Dia naik motor lho. Gaya banget.']); await C.ask('dimas', k >= 70 ? 'Bentar, bentar. Ini kuahnya masih utuh? Kok bisa?' : k >= 35 ? 'Kuah gue tinggal separuh. Yang separuh lagi jalan-jalan ke mana?' : 'Ini soto apa bihun goreng?', [[k >= 70 ? 'Rahasia dapur' : 'Ada polisi tidur yang bangun', [k >= 70 ? 'Rahasia dapur apaan. Kemarin gue tumpah semua.' : '~ketawa Harusnya dia yang ketumpahan, bukan jalanannya.', '@ratih Udah, makan dulu. Keburu dingin.']], ['Uangnya mana?', ['Nanti.', '@ratih Zoel, itu udah dibayarin Bu Lestari. Bilang makasih kek.']]]);
            await C.ask('rudi', 'Motor saya aman kan, Kak?', [['Aman. Cuma nyium polisi tidur dikit', 'Nggak apa-apa. Yang penting polisinya nggak kebangun.'], ['Klaksonnya beneran malu-malu ya', ['Tuh, kan. Saya udah bilang.', 'Saya aja kalau di jalan mending teriak.']]]);
          }
        },
        { t: 'Makan soto bareng di teras', e: 'a2', p: [-2.2, 1, 9.0], lv: 1, a: ['Makan', 'food', 'Makan soto bareng'], r: 5, f: async C => { await C.game.sotoan(); C.stat('kenyang', 40); C.stat('energi', 12); await C.tell('ratih', ['Tuh kan, nggak pakai kol. Bu Nur mah hafal.', '@dimas Babat gue ada enam. Biasanya empat. Bu Nur lagi seneng kayaknya.', '@rudi Lho, punya saya cuma tiga.']); await C.ask('dimas', 'Besok siapa nih yang jalan?', [['Ya kamu', ['Gue sih bisa. Tapi motornya pinjem ya.', '@rudi Boleh. Tapi saya yang bawa. Saya denger yang kemarin tumpah semua.']], ['Gantian lah', ['@ratih Aku nggak bisa naik motor.', 'Alah, alasan. Kemarin katanya nggak bisa naik tangga.']]]); C.stat('gaul', 8); } }]
    }],
  tamat: S => (S.skor || 0) >= 70 ? 'Enam soto sampai semua, kuahnya utuh. Zoel masih bilang uangnya nanti, padahal udah dibayarin.' : 'Enam soto sampai semua. Sebagian kuahnya tinggal di jalan belakang, wanginya awet sampai sore.'
};
// ------------------------------------------------------------------ after hours on the courts
const tanding = {
  id: 'tanding', hari: 'Jumat sore', t: 'Tanding Sore', d: 'Yang kalah traktir di Empang. Pak Hendra ikut, katanya cuma nonton.', tod: 'sore', jam: [1010, 1075], butuh: [1],
  cast: { ujang: 0, lestari: 0, nadine: 0, tasya: 0, wulan: 0, gilang: 0, dimas: { pos: [-15.6, .4, 1.2] }, ratih: { pos: [-13.9, 1.9, -2.2] }, bram: { pos: [-15.2, 3.3, 2.7] }, tamu1: 0, tamu2: 0, tamu3: 0 },
  mis: [
    {
      id: 'taruhan', t: 'Yang kalah traktir', d: 'Jam lima kurang sepuluh. Zoel udah pakai sepatu olahraga dari siang.', s: [
        { t: 'Zoel manggil dari mejanya', e: 'j1', p: 'dimas', f: async C => { await C.ask('dimas', 'Woi. Basket, yuk. Lima titik, yang kalah traktir di Empang. Berani nggak?', [['Siapa takut', ['Nah, gitu dong.', 'Jangan bilang sepatunya ketinggalan ya. Itu alasan minggu lalu.']], ['Aku baru makan, Zoel', ['Lo makan jam dua belas. Ini udah mau jam lima.', 'Coba alasan yang lain.']]]); await C.tell('bram', ['Main apa nih? Basket?', '@dimas Eh, Pak. Iya, Pak. Bapak mau ikut?', 'Nggak, nggak. Saya nonton aja. Saya dulu bulu tangkis.', '@ratih Juara tingkat RT ya, Pak?', '~ketawa Lho, kok tahu?', '@ratih Bapak kan cerita tiap Jumat.']); } },
        ['Turun ke lantai 1 lewat lift', 'turun', [-4.8, 1.3, 7.4]], ['Lewat gerbang, tempel kartu akses', 'tap', [-9.7, 1.2, -8.8], 0, 1],
        { t: 'Ke lapangan basket, di belakang gedung', e: 'j4', p: [-9.6, 1.2, -53.4], near: 4.6, lv: 1, siap: C => { C.muncul('dimas', -8.6, -54.6, -2.6, 1); C.muncul('ratih', -11.4, -48.3, PI, 1); C.muncul('kevin', -13.6, -48.4, PI, 1); C.muncul('bram', -16.4, -48.4, PI, 1); }, f: async C => { await C.tell('kevin', ['Kak! Aku yang ngitung skornya ya.', '@dimas Lo ngitungnya yang bener ya, Maik. Kemarin gue masuk tiga, masa ditulis satu.', 'Ya emang satu, Kak.']); } }]
    },
    {
      id: 'basketan', t: 'Lima titik', d: 'Tahan, lepas di hijau. Bola terakhir poinnya lebih banyak.', s: [
        { t: 'Lawan Zoel', e: 'b1', p: 'dimas', lv: 1, siap: C => { if (C.npcs.dimas.lvl === 1 && C.npcs.dimas.visible) return; C.muncul('dimas', -8.6, -54.6, -2.6, 1); C.muncul('ratih', -11.4, -48.3, PI, 1); C.muncul('kevin', -13.6, -48.4, PI, 1); C.muncul('bram', -16.4, -48.4, PI, 1); }, f: async C => { await C.ask('dimas', 'Lo duluan. Biar gue lihat dulu seberapa parah.', [['Awas ya, nanti nyesel', '~ketawa Udah nyesel dari kemarin. Ayo.'], ['Nggak pemanasan dulu?', ['Pemanasan itu cuma buat yang takut kalah.', '@kevin Kak Zoel tadi pemanasan setengah jam lho, Kak.']]]); const r = await C.game.basket({ lawan: 'dimas', sakti: .5, imbang: 1 }); C.S.skor = r.menang ? 1 : 0; C.stat('energi', -6); C.stat('gaul', 6); await C.tell('dimas', r.menang ? ['Itu tadi angin. Angin.', '@kevin Nggak ada angin, Kak. Benderanya aja diem.', 'Maik... lo di tim siapa sih?'] : ['Yes! Traktir ya. Pecel lele, dua.', '@kevin Skornya tipis kok, Kak. Udah aku catat.', 'Tipis juga tetep menang, Maik.']); } }]
    },
    {
      id: 'nonton', t: 'Cuma nonton, katanya', d: 'Pak Hendra dari tadi megang raket. Punya siapa, nggak jelas.', s: [
        { t: 'Samperin Pak Hendra di lapangan bulu tangkis', e: 'r1', p: 'bram', lv: 1, siap: C => { C.muncul('bram', -13.6, -43.9, -2.2, 1); C.muncul('ratih', -17.6, -45.6, 2.9, 1); C.muncul('kevin', -19.2, -45.6, 2.7, 1); C.muncul('dimas', -20.8, -45.5, 2.5, 1); }, f: async C => { await C.ask('bram', 'Ini raketnya siapa? Enak ya pegangannya.', [['Bapak mau main?', ['Nggak, nggak, saya nonton aja.', 'Ya... satu pukulan deh. Cuma mau tahu beratnya.']], ['Cobain aja, Pak', ['Saya pakai batik lho ini.', 'Ya udah, satu pukulan. Habis itu saya duduk.']]]); const r = await C.game.bulu({ lawan: 'bram', sampai: 5, kuat: .55 }); C.S.skor2 = r.menang ? 1 : 0; C.stat('energi', -6); C.stat('wibawa', 5); await C.tell('bram', r.menang ? ['Aduh. Bukan saya yang kalah. Pinggang saya.', '@ratih Satu pukulan ya, Pak. Itu tadi kayaknya empat puluh deh.'] : ['Nah! Juara RT.', '@dimas Pak, itu RT-nya di mana sih? Kok serem.']); await C.tell('bram', 'Udah, udah, laper saya. Ke Empang yuk.'); } }]
    },
    {
      id: 'bayar', t: 'Siapa yang bayar', d: 'Lelenya udah digoreng. Dompetnya belum ketemu.', s: [
        { t: 'Ke Kantin Empang, udah ditungguin di meja', e: 'k1', p: [21.0, 1, -39.6], near: 3.4, lv: 1, siap: C => { C.dudukEmpang(['dimas', 'ratih', 'kevin', 'bram']); }, f: async C => { await C.game.sotoan({ empang: 1 }); C.stat('kenyang', 45); await C.tell('nur', ['Lele tiga, soto dua, es teh lima. Siapa nih yang bayar?']); await C.tell('dimas', C.S.skor && C.S.skor2 ? ['Gue, Bu. Gue yang kalah. Bentar.', 'Yah, dompet gue di atas.'] : ['Yang bayar dia, Bu.', '@me Eh, dompetku juga di laci.']); await C.tell('kevin', ['Aku cuma bawa kartu akses, Kak.', '@ratih Aku ada sih, lima ribu.', '@nur Kartu akses nggak laku di sini, Nak.']); await C.ask('nur', 'Ya udah, Ibu catat aja. Atas nama siapa?', [['Pak Hendra, Bu', ['@bram Lho, kok saya?', '@dimas Kan Bapak kepala divisi.']], ['Lantai lima, Bu', ['Lantai lima itu enam puluh orang, Nak.', '@ratih Pak Hendra aja, Bu.', '@bram Lho?']]]); await C.tell('bram', ['Ya sudah, catat aja. Tapi tulis yang lengkap ya, Bu.', '@nur Pak Hendra, kepala divisi?', 'Bukan. Pak Hendra, juara RT.']); C.stat('gaul', 14); C.stat('energi', 10); } }]
    }],
  tamat: S => S.skor && S.skor2 ? 'Kamu menang dua-duanya. Di buku utang Bu Nur ada nama baru: Pak Hendra, juara RT.' : S.skor || S.skor2 ? 'Menang satu, kalah satu. Di buku utang Bu Nur ada nama baru: Pak Hendra, juara RT.' : 'Kamu kalah dua-duanya, tapi yang ditulis di buku utang Bu Nur malah Pak Hendra, juara RT.'
};
// ------------------------------------------------------------------ the evening the building went dark
// Pram drinks from the bottle at the very back. The fight itself lives in telang.js; the words are here and there.
const TG = o => C => C.telang.siapkan(o), LPJ = [4.75, 1.45, 42.0];
const jamu = {
  id: 'jamu', hari: 'Kamis sore', t: 'Botol Paling Belakang', d: 'Kopi habis, jadi Pram beli jamu di depan kantor. Ada satu botol yang jangan diminum.', tod: 'sore', jam: [1030, 1150], butuh: [1], pemain: 'raka', muat: C => C.telang.muat(),
  cast: { lestari: 0, nadine: 0, tasya: 0, wulan: 0, gilang: 0, yoga: 0, bram: 0, tamu2: 0, tamu3: 0, salim: 0, kevin: { pos: [-17.6, 2.35, 2.6] }, dimas: { seat: 36 }, joko: { pos: [3.25, 42.35, .75], lv: 1 } },
  mis: [
    {
      id: 'ngantuk', t: 'Kopi habis', d: 'Jam lima lewat. Revisinya belum kelar, matanya udah duluan.', s: [
        { t: 'Minta kopi ke Pak Acil di pantry', e: 'y1', p: 'ujang', f: async C => {
          await C.ask('ujang', 'Kopi, {s}? Habis. Dari jam tiga saya udah ngerok dasar toplesnya.', [['Setetes juga nggak ada, Pak?', ['Ada sih. Tapi itu air cucian gelasnya, {s}.', '~geleng Saya nggak tega.']], ['Revisi saya belum kelar, Pak', ['Yang dari kemarin itu? Revisi lima?', '@me Udah tujuh, Pak.', 'Waduh. Itu mah bukan revisi lagi. Itu cicilan.']]]);
          await C.tell('ratih', ['{p}, matamu udah tinggal segaris tuh.', 'Di depan ada mbok jamu lho, sebelah pos Pak Joko. Sepedanya hijau.', 'Minum yang anget gih, daripada ketiduran di keyboard.']); } },
        { t: 'Cek revisi sebentar, Maik manggil dari mejamu', e: 'y2', p: 'kevin', f: async C => {
          await C.tell('kevin', ['Kak, ini aneh deh.', 'Tadi di folder ada tujuh file revisi, Kak. Aku tinggal ke toilet, eh, balik-balik jadi delapan.']);
          await C.ask('kevin', 'Yang baru namanya revisi 8 final banget. Yang bikin namanya Lembur. Kakak kenal?', [['Salah ketik kali', ['Fotonya kosong, Kak. Jabatannya juga kosong.', 'Yang ada cuma tahun masuknya. Dua ribu sembilan.']], ['Itu orang lantai berapa?', ['Nggak ditulis, Kak.', 'Tapi cutinya masih utuh semua. Dari dua ribu sembilan.']]]);
          C.U.dlgClose(); C.telang.kedip(1.6); await C.wait(1500);
          await C.tell('kevin', ['Tuh kan. Lampunya juga kedip-kedip dari tadi.', 'Kakak beli jamu aja dulu, aku tungguin di sini. Tapi jangan lama-lama ya, Kak.']); } }]
    },
    {
      id: 'mbok', t: 'Mbok jamu depan kantor', d: 'Sebelah pos Pak Joko. Sepedanya hijau, botolnya banyak.', s: [
        { t: 'Turun ke lantai 1 lewat lift', e: 'turun', p: [-4.8, 1.3, 7.4], siap: TG({ lapak: true, malam: 0, hero: 0, joko: 1 }) }, ['Lewat gerbang, tempel kartu akses', 'tap', [-9.7, 1.2, -8.8], 0, 1],
        { t: 'Ada tamu di lobi, dari tadi muter-muter', e: 'y5', p: 'tamu1', lv: 1, f: async C => { await C.ask('tamu1', 'Permisi, Dik. Kalau mau ke lantai delapan lewat mana ya?', [['Liftnya sebelah sana, Pak', ['Oh, iya. Tadi siang juga dibilanginnya begitu.', 'Tapi kalau saya pencet, lampunya nggak nyala.']], ['Dari siang Bapak belum ketemu?', ['Belum. Nggak apa-apa, saya udah biasa nunggu.', 'Dulu malah lebih lama.']]]); } },
        { t: 'Samperin mbok jamu di depan, sebelah pos', e: 'y6', p: LPJ, near: 2.0, lv: 1, siap: TG({ lapak: true, joko: 1 }), f: async C => {
          await C.kit.spot(4.75, 42.0, -.12, .4); await C.tell('darmi', ['Monggo, Le.', 'Walah, matanya tinggal separuh.']);
          await C.ask('darmi', 'Mau yang manis, apa yang bikin melek?', [['Yang bikin melek, Mbok', ['~ya Nah, itu baru jamu.', 'Yang manis itu buat orang yang kerjaannya udah selesai.']], ['Yang nggak pahit ada nggak, Mbok?', ['Ada. Namanya es teh.', 'Tapi Mbok ndak jual.']]]);
          await C.tell('joko', ['Mbok, saya pegal linu satu ya. Dari pagi berdiri terus nih.', '@darmi Sek yo, Pak Joko dulu. Kasihan, dengkulnya bunyi.', '@darmi Kamu ambil sendiri ndak apa-apa, Le. Botolnya bebas, mau yang mana aja.', '@darmi Pokoknya inget ya, pesen Mbok.']);
          C.U.dlgClose(); await C.telang.klakson(); await C.tell('darmi', '...yang paling belakang itu.'); await C.say('me', 'Yang paling belakang. Siap, Mbok.'); } },
        { t: 'Ambil botol yang paling belakang', e: 'y7', p: [5.1, 1.25, 43.0], a: ['Ambil', 'hand', 'Ambil botol'], r: 2.2, lv: 1, siap: TG({ lapak: true, joko: 1 }), f: async C => { await C.telang.ambil(); C.stat('energi', 30); } }]
    },
    {
      id: 'jaga', t: 'Buat yang jaga malam', d: 'Mbok Darmi ngelihatin botolnya. Terus ngelihatin kamu.', s: [
        { t: 'Jawab Mbok Darmi', e: 'y8', p: LPJ, a: ['Jawab', 'chat', 'Jawab Mbok Darmi'], r: 2.4, lv: 1, siap: TG({ lapak: true, malam: 0, hero: 0, joko: 1 }), f: async C => { if (!await C.telang.malam()) return false; C.stat('wibawa', 10); C.stat('kenyang', -20); } }]
    },
    {
      id: 'suapin', t: 'Belum makan dari 2009', d: 'Yang begini nggak bisa dipukul, kata Mbok. Bisanya disuapin.', s: [
        { t: 'Cari makanan di gerobak Mang Udin', e: 'y9', p: [11.0, 1.2, 11.7], near: 2.0, lv: 1, siap: TG({ lapak: true, malam: 1, hero: 1, bos: true, joko: 1 }), f: async C => {
          const u = C.npcs.udin; C.g.talkShot(u); C.sapa('udin'); await C.tell('udin', ['Waduh. Mau pentas di mana, {s}?', '@me Pentol, Mang. Yang banyak. Buat orang yang belum makan dari dua ribu sembilan.', 'Dua ribu sembilan?', 'Itu mah sekalian pancinya aja atuh.']);
          await C.ask('udin', 'Sambelnya gimana?', [['Dipisah ya, Mang', ['~ya Siap. Kecapnya saya banyakin, biar ada manis-manisnya.']], ['Campur aja, Mang', ['~ketawa Wih, berani. Kalau nanti dia nangis, bilang aja karena pedes.']]]); C.U.dlgClose(); await C.telang.bawaPanci(true); C.duit(-20); } },
        { t: 'Bawa pancinya ke Si Lembur', e: 'y10', p: [8.4, 1.5, 40.8], near: 2.0, lv: 1, siap: async C => { await C.telang.siapkan({ lapak: true, malam: 1, hero: 1, bos: true, joko: 1 }); await C.telang.bawaPanci(true); }, f: async C => { await C.telang.suapin(); C.stat('gaul', 20); } },
        { t: 'Balik ke Mbok Darmi', e: 'y11', p: LPJ, near: 1.7, lv: 1, siap: TG({ lapak: true, malam: 1, hero: 1, joko: 1 }), f: async C => { await C.telang.balik(); C.stat('kenyang', -25); } }]
    },
    {
      id: 'siapa', t: 'Mbok yang mana?', d: 'Lampunya nyala lagi. Sepeda hijaunya udah nggak ada.', s: [
        { t: 'Tanya Pak Joko', e: 'y12', p: 'joko', lv: 1, siap: TG({ lapak: false, malam: 2, hero: 0, joko: 1 }), f: async C => {
          await C.ask('joko', 'Mbok jamu, {s}? Mbok jamu yang mana ya?', [['Yang tadi Bapak pesen pegal linu itu lho', ['Lho?', 'Iya ya. Kok dengkul saya enakan ya?', 'Tapi saya nggak inget minum apa.']], ['Yang sepedanya hijau, Pak', ['Saya jaga di sini dari dua ribu sebelas, {s}. Belum pernah ada sepeda hijau.', 'Adanya sepeda Maik. Itu juga merah, bannya kempes.']]]);
          await C.tell('joko', ['Tapi... satpam yang lama pernah cerita sih.', 'Katanya, kalau ada yang lemburnya kelewatan, suka ada mbok jamu mampir di depan.', 'Saya kira itu cuma biar orang cepet pada pulang.']); } },
        ['Balik ke lantai 5, beresin tas', 'lantai5', [-13.2, 1.3, -7.2], 0, 1],
        { t: 'Zoel sama Maik nungguin di mejamu', e: 'y14', p: 'kevin', siap: C => { C.telang.siapkan({ lapak: false, malam: 2, hero: 0 }); C.muncul('dimas', -16.3, 1.6, -1.2, 5); }, f: async C => {
          await C.tell('dimas', ['Eh, lo dari mana aja? Ketinggalan lo.', 'Tadi mati lampu. Terus di depan ada orang berantem sama kertas. Tangannya nyala, biru gitu.', 'Gue bilang ke Maik, itu Pram bukan sih?', '@kevin Di kartu aksesnya sih tulisannya Pram, Kak.', 'Ah, Pram mana bisa nonjok. Buka tutup saus aja dia minta tolong.']);
          await C.ask('dimas', 'Bukan lo kan?', [['Ya bukan lah', ['~ya Nah. Gue bilang juga apa.', '@kevin Kak... lidah Kakak biru.']], ['Kalau itu aku gimana?', ['~ketawa Iya, iya. Gue juga pahlawan, cuma lagi cuti.', '@kevin Kak... lidah Kakak biru.']]]);
          await C.tell('dimas', ['Hah? Mana?', '@me Eh... habis makan permen.', '@kevin Permen jahe kan nggak biru, Kak.']); } },
        { t: 'Lihat ke mejamu', e: 'y15', p: [-19.0, 1.1, 1.5], a: ['Lihat', 'eye', 'Lihat meja'], r: 1.9, f: async C => { await C.telang.sisa(); C.stat('energi', 20); } }]
    }],
  tamat: S => (S.inv?.acc ? 'Revisi Pak Anwar akhirnya di-ACC, telat belasan tahun.' : 'Pak Anwar akhirnya pulang, revisinya dilihat besok.') + ' Besok siangnya dia di lobi lagi, tapi sekarang bawa bekal. ' + (S.inv?.laci ? 'Botolnya kamu simpan di laci paling belakang.' : 'Botolnya kamu simpan di tas. Buat jaga-jaga.')
};
// ------------------------------------------------------------------ the day people stood in front of the office
// You are Abun, three weeks in. He is sent down to listen, and what he hears leads back to a sheet of paper. Staging lives in demo.js.
const DM = o => C => C.demo.siapkan(o), PTB = [-13.5, 1.45, -10.85];
const ajak = async (C, n, t, L) => { let p = t; for (;;) { const r = await C.ask(n, p, L.map(q => [q[0], q[1]])); if (L[r][2]) return; p = { dimas: 'Nggak mempan. Ada alasan lain nggak?', ratih: 'Hmm, aku masih deg-degan nih.', lestari: 'Nggak ada cara lain, Nak?' }[n]; } };
const didemo = {
  id: 'demo', hari: 'Senin siang', t: 'Siapa yang Mau Turun?', d: 'Kantor didemo. Semua orang mendadak sibuk, jadi yang turun anak baru: Abun.', jam: [655, 775], butuh: [1], pemain: 'abun', muat: C => C.demo.muat(),
  cast: { nadine: 0, wulan: 0, gilang: 0, tamu1: 0, tamu2: 0, rudi: 0, udin: 0, nur: 0, min: 0, salim: 0, ratih: { pos: [2.5, -6.15, PI - .2] }, dimas: { pos: [3.5, -6.2, PI + .15] }, tasya: { pos: [4.45, -6.15, PI - .1] }, yoga: { pos: [5.5, -6.2, PI] }, kevin: { pos: [1.55, -4.55, PI + .5] }, lestari: { seat: 7 }, ujang: { pos: [5.7, -3.4, -2.4] }, bram: { pos: [-15, 2.6, 1.57] } },
  mis: [
    {
      id: 'ribut', t: 'Ada yang teriak', d: 'Baru jam sebelas kurang, di bawah udah ada yang pakai toa.', s: [
        { t: 'Pada ngumpul di jendela pantry. Lihat ada apa', e: 'd1', p: [3.0, 1.4, -5.6], near: 1.9, siap: DM({ massa: 0, paksa: 1, copot: 0 }), f: async C => {
          await C.kit.spot(3.0, -5.15, PI, .4); await C.demo.jendela(); await C.tell('ratih', ['Eh, {p}, {p}. Sini deh, sini.', 'Itu... kantor kita didemo ya?', '@dimas Iya, didemo. Gue dari tadi ngitungin. Dua puluhan orang ada kali.', '@dimas Bawa spanduk, bawa toa, terus... itu yang satu malah bawa panci.', '@me Hah? Panci buat apa, Bang?', '@dimas Nah, itu dia. Gue juga nggak ngerti.']); C.sutradara = null;
          await C.ask('tasya', 'Itu tulisannya apa sih? Gue cuma kebaca, kembalikan. Kembalikan apaan coba?', [['Uang kali, Kak', ['@dimas Jangan-jangan duit gue. Eh, bukan. Utang gue.', '@dimas Gue kan masih ngutang pentol dua ribu sama Mang Udin. Aduh.', '@ratih Ya ampun, dua ribu doang. Masa iya sampai bawa toa.', '@dimas Ya kan ada bunganya, Nid.']], ['Salah gedung kali, Kak', ['@yoga Nggak. Tadi mereka nyebut lantai lima kok. Pakai toa lagi.', '@dimas Tuh kan! Fix, ini soal utang pentol gue.', '@ratih Ya ampun, dua ribu doang. Masa iya sampai bawa toa.']]]);
          await C.tell('kevin', ['Kak, Kak. Tasku udah aku beresin ya. Laptop, charger, kerupuk.', '@me Kok ada kerupuknya?', 'Ya siapa tahu kita dikepung sampai malam, Kak. Kan laper.']); } },
        { t: 'Pak Hendra nyariin orang', e: 'd2', p: 'bram', siap: C => { C.muncul('bram', 1.35, -2.55, PI - .5, 5); }, f: async C => {
          await C.tell('bram', ['Ini ada apa sih? Demo apa itu?', '@yoga Belum tahu, Pak. Belum ada yang turun juga.', 'Oh. Ya sudah, kalau gitu...', 'Siapa yang mau turun?']); await C.demo.sibuk();
          await C.tell('dimas', ['Halo? Oh, iya, Pak. Iya. Wah, penting banget ya, Pak?', '@bram Zoel. Itu HP kamu kebalik.']); await C.tell('tasya', ['Aduh, saya lagi nyiram tanaman nih, Pak. Tanggung.', '@ratih Mahis, itu kan tanaman plastik.']); await C.tell('ratih', ['Aku... eh, saya lagi nunggu email, Pak.', '@bram Email dari siapa?', 'Ya... belum tahu, Pak. Namanya juga lagi nunggu.']);
          await C.tell('ujang', ['Ehm. Mas Abun aja, Pak.', 'Orangnya enak. Kalau ada yang ngomong, didengerin. Nggak pernah motong.']); await C.tell('bram', ['Abun. Kamu di sini baru berapa lama?', '@me Baru tiga minggu, Pak.', 'Nah, bagus. Berarti belum punya musuh.']);
          await C.ask('bram', 'Begini. Kamu nggak usah jawab apa-apa, nggak usah janji apa-apa. Pokoknya dengerin aja, terus dicatat. Bisa ya?', [['Iya, bisa, Pak', ['~ya Nah, gitu.', 'Nanti kalau ada yang nanya direkturnya mana, bilang aja lagi di toilet.']], ['Kalau saya dilempar tomat gimana, Pak?', ['Nggak mungkin. Tomat lagi mahal.', 'Paling juga tauge.']]]);
          await C.tell('ujang', ['Ini, {s}, dibawa. Halaman depannya bekas daftar belanja saya, dilewatin aja ya.']); C.U.dlgClose(); await C.demo.siapkan({ buku: 1 }); await C.demo.beres();
          await C.tell('ratih', ['Semangat ya, {p}. Masih mending ini, daripada hari pertama kamu. Inget nggak? Seharian disuruh nempelin pengumuman.', '@me Aduh, iya. Tiga puluh dua lembar, Kak. Jempolku sampai lengket.']); await C.tell('bram', 'Oh iya, lewat pintu belakang dulu aja. Biar nggak kaget.'); } }]
    },
    {
      id: 'sendirian', t: 'Turun sendirian', d: 'Pesannya cuma satu: dengerin aja.', s: [
        { t: 'Turun ke lantai 1 lewat lift', e: 'turun', p: [-4.8, 1.3, 7.4], siap: DM({ massa: 1, copot: 0, joko: 1, buku: 1 }) },
        { t: 'Coba lewat pintu belakang, di seberang lift', e: 'd4', p: PTB, a: ['Buka', 'door', 'Buka pintu belakang'], r: 1.7, lv: 1, siap: DM({ massa: 1, copot: 0, joko: 1, buku: 1 }), f: async C => { await C.demo.coba(); } },
        { t: 'Lewat gerbang, tempel kartu akses', e: 'tap', p: [-9.7, 1.2, -8.8], lv: 1 },
        { t: 'Tanya Pak Joko dulu, dia di pintu depan', e: 'd6', p: 'joko', lv: 1, f: async C => {
          await C.ask('joko', 'Mau nemuin yang demo, {s}? Hati-hati lho. Pisang gorengnya masih panas.', [['Lho, ada pisang goreng, Pak?', ['Iya, mereka yang bawa. Satpamnya malah dikasih duluan.', 'Saya kan jadi nggak enak mau galak.']], ['Kok mereka dikasih masuk, Pak?', ['Ya kasihan, tadi panas-panasan di pinggir jalan. Saya suruh neduh di sini aja.', 'Demo kan nggak harus kepanasan ya.']]]);
          await C.tell('joko', ['Eh, kakinya gimana, {s}? Minggu lalu kan keseleo.', '@me Udah mendingan, Pak. Cuma masih bunyi kalau naik tangga.', 'Ya syukur deh.', 'Itu spanduknya rapi ya. Kayaknya saya pernah lihat tulisan kayak gitu. Di mana ya...']); } },
        { t: 'Temui yang pegang toa', e: 'd7', p: [0, 1.7, 11.2], near: 3.6, lv: 1, f: async C => { await C.demo.temu(); } }]
    },
    {
      id: 'kuping', t: 'Dengerin dulu', d: 'Yang dicatat bukan yang paling kencang. Yang paling sering diulang.', ulang: S => { S.tanya = []; S.inv.potong = 0; }, s: [
        { t: 'Dengerin empat orang yang jualan', e: 'd8', any: ['nur', 'udin', 'rudi', 'min'], key: 'tanya', n: 4, lv: 1, siap: DM({ massa: 1, copot: 0, joko: 1, buku: 1 }), fx: async (C, n) => { await C.demo.satu(n); } },
        { t: 'Balik ke Pak RT', e: 'd9', p: 'rt', lv: 1, f: async C => {
          await C.tell('rt', ['Gimana? Udah dicatat semua?', '@me Udah, Pak. Dua halaman.', 'Mantap. Jadi tuntutan kita itu ada tiga.', 'Satu. Buka lagi pintu belakang.', 'Dua. Cari orang yang nutup.', 'Tiga... eh, tiga apa ya?', '@eko Minum, Pak RT. Haus.', 'Iya. Yang ketiga, minum.']);
          await C.tell('nur', ['Eh, yang nomor dua itu penting lho.', 'Tiap habis magrib saya doain tuh. Siapa pun yang nutup pintu itu, semoga keseleo.', '@me Ke... keseleo, Bu?', 'Yang ringan aja kok. Saya kan nggak jahat.']);
          await C.ask('rt', ['Kita juga udah kirim surat lho. Tiga kali.', 'Dimasukin ke kotak saran, di lobi situ. Nggak ada yang bales.'], [['Bentar, saya cek dulu, Pak', ['~ya Nah, gitu dong. Kita tungguin di sini.', '@min Ya emang mau ke mana lagi, Pak RT. Kan kita lagi demo.']], ['Hah? Emang ada kotak saran, Pak?', ['Ada. Itu, di ujung meja resepsionis.', '@wati Lho, masa orang dalam malah nggak tahu.']]]); } }]
    },
    {
      id: 'kotak', t: 'Kotak yang nggak pernah dibuka', d: 'Tiga surat dari luar. Ternyata bukan cuma itu isinya.', s: [
        { t: 'Tanya Maya soal kotak saran', e: 'd10', p: 'maya', lv: 1, siap: DM({ massa: 1, copot: 0, joko: 1, buku: 1 }), f: async C => {
          await C.ask('maya', ['Kotak saran? Yang di ujung meja ini?', 'Ya ampun, aku kira itu pajangan.'], [['Kuncinya siapa yang pegang, Mbak?', ['Pak Heru.', '@me Pak Heru yang mana ya?', 'Yang udah pensiun tahun lalu.']], ['Emang nggak pernah dibuka, Mbak?', ['Hmm... selama aku di sini sih belum.', 'Dan aku di sini udah dua tahun.']]]); await C.tell('maya', 'Tapi tutupnya cuma diselotip kok. Congkel aja dikit.'); } },
        { t: 'Buka kotak saran di ujung meja', e: 'd11', p: [-6.2, 1.25, .62], a: ['Buka', 'mail', 'Buka kotak saran'], r: 1.7, lv: 1, f: async C => { await C.demo.kotak(); } },
        { t: 'Lihat lagi kertas di pintu belakang', e: 'd12', p: PTB, a: ['Baca', 'eye', 'Baca kertasnya'], r: 1.7, lv: 1, f: async C => { await C.demo.terungkap(); } }]
    },
    {
      id: 'ngajak', t: 'Ngajak yang di atas', d: 'Turun sendirian udah. Sekarang giliran yang lain.', ulang: S => { S.tanya = []; }, s: [
        { t: 'Balik ke lantai 5', e: 'lantai5', p: [-13.2, 1.3, -7.2], lv: 1, siap: DM({ massa: 1, copot: 0, joko: 1 }) },
        { t: 'Ajak tiga orang turun', e: 'd14', any: ['dimas', 'ratih', 'lestari'], key: 'tanya', n: 3, siap: C => { C.muncul('dimas', 3.5, -6.0, PI + .4, 5); C.muncul('ratih', -2.0, 1.55, 2.2, 5); C.muncul('bram', -15, 2.6, 1.57, 5); }, fx: async (C, n) => {
          if (n === 'dimas') { await C.tell(n, ['Eh, gimana? Udah pada bubar?', '@me Belum, Bang. Ikut turun yuk.', 'Hah, gue? Nggak, nggak. Nanti malah gue yang didemo.']); await ajak(C, n, 'Gue kan masih ngutang pentol, {p}. Dua ribu!', [['Ah, Mang Udin paling udah lupa, Bang', 'Justru itu. Dia lupa, gue yang inget. Kan kepikiran.'], ['Bang, di kotak saran ada surat anonim. Namanya Zoel', ['Hah? Itu kan anonim.', '@me Iya, Bang. Tulisannya gitu. Dari Zoel, anonim.', 'Ya ampun.', 'Ya udah, ya udah, gue ikut. Sekalian bayar dua ribu.'], 1], ['Nanti dikasih kerupuk, Bang', 'Di sini juga ada kerupuk kali.']]); }
          if (n === 'ratih') { await C.tell(n, 'Aku mau sih nemenin. Tapi aku tuh nggak bisa ngomong di depan orang banyak, {p}.'); await ajak(C, n, 'Di grup aja, udah ngetik panjang-panjang, aku hapus lagi.', [['Nanti aku tulisin teksnya, Kak', 'Yang ada tanganku gemeteran, teksnya ikutan goyang.'], ['Kakak berdirinya di belakang aja', 'Justru yang di belakang itu biasanya ditunjuk duluan.'], ['Nggak usah ngomong, Kak. Dengerin aja', ['Dengerin doang? Beneran?', '@me Iya, tadi aku juga gitu doang. Lumayan capek sih.', 'Oh... kalau dengerin doang sih aku bisa. Ya udah, yuk.'], 1]]); }
          if (n === 'lestari') { await C.tell(n, 'Ibu sih mau banget, Nak. Udah lama nggak ke Empang.'); await ajak(C, n, 'Tapi muternya itu lho. Dengkul Ibu udah nggak kuat.', [['Saya gandeng deh, Bu', 'Aduh, nanti malah jatuhnya berdua.'], ['Bu, pintu belakangnya ternyata nggak dikunci', ['Hah? Nggak dikunci?', '@me Nggak, Bu. Dari kemarin-kemarin juga nggak.', 'Ya ampun. Ibu tiap hari lewat situ lho. Ibu baca kertasnya, ya Ibu muter.', 'Ayo, ayo. Ibu udah kangen sambelnya Bu Nur.'], 1], ['Naik motor Mas Rudi aja, Bu', 'Ibu pakai rok gini, Nak. Masa iya.']]); }
          C.stat('gaul', 5); C.catat(C.nama(n), 'Ikut turun.', 1); } },
        { t: 'Bilang ke Pak Hendra', e: 'd15', p: 'bram', f: async C => {
          await C.tell('bram', ['Gimana? Mereka maunya apa?', '@me Pintu belakangnya dibuka lagi, Pak. Sama... mau tahu siapa yang nutup.', 'Lho, emang siapa yang nutup?', '@me Saya, Pak.']); C.U.dlgClose(); await C.wait(1300);
          await C.say('me', 'Saya yang nempel kertasnya, Pak, waktu hari pertama. Harusnya sorenya saya copot lagi. Tapi saya lupa.'); await C.tell('bram', ['Yang nyuruh kamu siapa?', '@me Mbak Wulan, Pak.', 'Hmm. Yang nyuruh Wulan itu saya.', 'Ya berarti yang nutup kita bertiga.']);
          await C.ask('bram', 'Terus, kamu maunya gimana?', [['Saya mau ngaku ke mereka, Pak', ['~ya Nah, bagus.', 'Saya temenin. Kamu yang ngomong, saya berdiri di sebelah kamu.']], ['Bapak aja deh yang ngomong', ['Kalau saya yang ngomong, nanti jadinya pengumuman.', 'Kamu aja. Tenang, saya berdiri di sebelah kamu.']]]);
          await C.tell('bram', ['@me Oh iya, Pak. Tadi di kotak saran ada yang nulis, lagi diet tapi tetap pengin lewat pintu itu. Inisialnya H.', 'Ya... yang namanya H kan banyak.', 'Pak Heru kan juga H.', '@me Pak Heru kan udah pensiun, Pak.', 'Ya sudah, ya sudah. Ayo turun.']); } },
        { t: 'Turun bareng, semuanya nunggu di depan lift', e: 'd16', p: [-4.4, 1.3, 7.4], a: ['Turun', 'door', 'Turun bareng'], r: 1.8, siap: C => { C.muncul('bram', -3.2, 8.5, -2.2, 5); C.muncul('dimas', -2.4, 7.6, -1.6, 5); C.muncul('ratih', -2.9, 6.5, -1.0, 5); C.muncul('lestari', -1.7, 8.5, -1.9, 5); }, f: async C => { await C.demo.turunBareng(); } }]
    },
    {
      id: 'toa', t: 'Siapa orangnya?', d: 'Semua nunggu jawabannya. Yang megang jawabannya cuma satu orang.', s: [
        { t: 'Ke depan, pinjam toanya Pak RT', e: 'd17', p: [0, 1.7, 11.2], near: 3.6, lv: 1, siap: DM({ massa: 1, copot: 0, joko: 1, rombongan: 1 }), f: async C => { await C.demo.ngaku(); C.stat('wibawa', 15); } },
        { t: 'Copot kertasnya. Semuanya udah nunggu di pintu belakang', e: 'd18', p: PTB, a: ['Copot', 'hand', 'Copot kertasnya'], r: 1.7, lv: 1, siap: DM({ massa: 0, belakang: 1, copot: 0 }), f: async C => { await C.demo.copot(); } }]
    },
    {
      id: 'tulisan', t: 'Tulisan siapa', d: 'Masih ada satu yang belum kejawab. Bukunya juga belum dibalikin.', s: [
        { t: 'Balik ke lantai 5', e: 'lantai5', p: [-13.2, 1.3, -7.2], lv: 1, siap: DM({ massa: 0, copot: 1, buku: 1 }) },
        { t: 'Balikin bukunya ke Pak Acil di pantry', e: 'd20', p: 'ujang', siap: C => { C.muncul('ujang', 4.7, -.55, -.6, 5); }, f: async C => { await C.demo.acil(); } }]
    }],
  tamat: 'Pintu belakang kebuka lagi. Kunci kotak saran sekarang dipegang Abun, dan dibukanya tiap Jumat. Surat pertama yang masuk isinya satu baris: sotonya jangan keasinan. Dari H.'
};
export const CH = [senin, selasa, rabu, kamis, jumat, malam, acil, galon, empang, tanding, jamu, didemo];
