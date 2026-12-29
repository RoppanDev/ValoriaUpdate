# VALORIA — Rencana Induk

File ini adalah **satu-satunya sumber kebenaran** soal apa yang akan, sedang, dan sudah dikerjakan.
Dibuat: 29 Desember 2026.

---

## 0. Aturan Update (WAJIB, untuk manusia dan AI)

1. Baca file ini sampai habis sebelum mengubah apa pun.
2. Kerjakan **satu tugas** per kali, urut sesuai ID, kecuali diminta lain.
3. Sebelum ngoding: tulis file/fungsi apa saja yang terdampak.
4. Kode harus utuh. Dilarang memotong dengan "… sisanya sama".
5. Setelah selesai, **wajib** tiga hal ini dalam commit yang sama:
   - Buat file `history-update/NNN-ID-nama-singkat.md` (salin dari `history-update/TEMPLATE.md`).
   - Ubah status tugas di file ini.
   - Isi baris baru di **Papan Status** (bagian 3).
6. Tugas hanya boleh ditandai `[x]` kalau semua poin "Selesai kalau" sudah dicek. Belum dites = `[~]`.
7. Angka performa harus hasil ukur, bukan perkiraan.
8. Folder `legacy/` **tidak boleh diedit**. Itu acuan.
9. Ide atau bug baru dicatat di bagian 8 (Backlog), jangan langsung dikerjakan.

Arti status: `[ ]` belum · `[~]` sedang / belum dites · `[x]` selesai · `[?]` perlu dicek di kode lama

Contoh setelah tugas selesai:

    ### [x] T0.1 Rapikan struktur folder
    Sudah dikerjakan. Detail: history-update/001-T0.1-struktur-folder.md

---

## 1. Tujuan

- Game jalan lancar walau map-nya ramai.
- Grafik lebih bagus setelah performa aman.
- Edit di studio langsung dipakai game, tanpa tempel kode manual.
- Kode terpecah jadi modul, bukan satu file raksasa.

**Target performa (usulan awal, ubah setelah ada hasil ukur):**

| Ukuran | Target |
|---|---|
| Draw call | di bawah 300 |
| Segitiga terlihat | di bawah 300.000 |
| FPS di PC | 60 |
| FPS di HP | minimal 30 |

## 2. Struktur Folder

    /
    ├── PLAN.md                 rencana induk (file ini)
    ├── README.md
    ├── COPILOT-TUGAS-1.md      perintah pertama untuk Copilot
    ├── .github/copilot-instructions.md
    ├── history-update/         catatan detail tiap update
    ├── legacy/                 4 file lama, hanya dibaca
    ├── game/                   game baru
    ├── studio-map/             editor map baru
    ├── studio-karakter/        editor karakter + animasi baru
    ├── studio-monster/         editor monster, hewan, tunggangan baru
    └── shared/                 dipakai game DAN studio
        ├── assets/             definisi rumah, pohon, props
        ├── map/                format map, baca/tulis
        ├── rig/                tulang dan animasi
        ├── render/             instancing, batching, chunk, LOD
        └── storage/            simpan/muat data

Aturan arah impor: `game/` dan `studio-*/` boleh mengimpor dari `shared/`.
`shared/` tidak boleh mengimpor dari game atau studio. Studio tidak mengimpor dari game.

## 3. Papan Status

| No | Tanggal | ID | Ringkasan | Detail |
|---|---|---|---|---|
| 000 | 2026-12-29 | A0 | Analisa kode lama dan penyusunan rencana | history-update/000-analisa-awal.md |
| 001 | 2026-12-29 | T0.1 | Keempat file dibuka di HP; console belum dicek | history-update/001-T0.1-struktur-folder.md |
| 002 | 2026-12-29 | T1.1 | Build sukses; 8 halaman merespons HTTP 200 lewat dev server port 3000 | history-update/002-T1.1-pasang-vite.md |

---

## 4. Kondisi Sekarang (file lama)

| File | Isi | Ukuran |
|---|---|---|
| valoria_survivor.html | Game | ±17.900 baris |
| valoria_map_studio.html | Editor map | ±6.900 baris |
| valoria_character_studio.html | Editor karakter | ±6.500 baris |
| Valoria_Creature_Studio.html | Editor monster/creature | ±3.500 baris |

Semua memakai Three.js r128 lewat CDN.

**Masalah performa (dari baca kode, belum diukur dengan map asli):**
- Objek beranimasi (contoh rumah berpintu) dibangun ulang di game tanpa digabung. Satu rumah ±11 mesh, ±22 draw call dengan bayangan.
- Objek statis digabung per material untuk seluruh map, sehingga yang di luar kamera tetap digambar.
- Vegetasi memakai `frustumCulled = false`.

**Jalur data antar file lama (jangan sampai hilang):**

| Jalur | Dari → ke |
|---|---|
| IndexedDB `valoria_kirim` | Studio map → game |
| IndexedDB `valoria_map_studio_db` | proyek studio map |
| localStorage `valoria_map_studio_v3`, `valoria_map_studio_custom_v3`, `valoria_brush_shape_code` | studio map |
| localStorage `valoria_char_studio_lite_chmp01`, `valoria_char_proj_name` | studio karakter |
| localStorage `valoria_creature_studio_v1` | studio monster |
| localStorage `valoria_progress_v1`, `valoria_tas_v1`, `valoria_hotbar_v1`, `valoria_farm_v1`, `valoria_decor_v1`, `valoria_import_v2`, `valoria_project_char`, `valoria_map_terrain_v1`, `valoria_map_hp` | game |
| File .json karakter (`valoria: 1`) | studio karakter → game, studio monster |
| File .json aset (`valoriaAsset: 1`) | studio aset → game |
| File .json creature (`valoriaCreature: 1`) | studio monster (ekspor) |

## 5. Yang Wajib Dipertahankan Saat Pindah

- Model dan animasi hero serta monster.
- Sistem combat.
- Inventory dan hotbar.
- Transaksi toko Bram (pandai besi) dan Lyra (alkemis).
- Sistem pertanian.
- Auto-save dan progres pemain.
- `window.__VB` dan ID DOM inti, selama masih dipakai.

---

## 6. Tahapan Kerja

### Tahap 0 — Amankan dan rapikan

#### [ ] T0.0 Backup data (dikerjakan manual oleh pemilik)
- Kenapa: data di browser terikat ke alamat web. Ganti alamat atau port = data tidak terbaca.
- Langkah: buka studio lama di alamat yang biasa dipakai, export proyek map, karakter, dan creature ke file.
- Untuk map, simpan export proyek (.json/.vmap.json). Catat bahwa game butuh hasil "Kirim ke Game", bukan export proyek biasa.
- Simpan di `legacy/backup/`.
- Selesai kalau: file backup bisa diimpor lagi dan isinya sama.

#### [x] T0.1 Rapikan struktur folder
- Langkah: pindahkan 4 file HTML dari root ke `legacy/` dengan `git mv`. Nama dan isi tidak diubah.
- Keempat file sudah dibuka di HP. Console belum dicek. Detail: history-update/001-T0.1-struktur-folder.md
- Selesai kalau: keempatnya terbuka lewat server lokal tanpa error baru di console.

#### [ ] T0.2 Catat angka awal
- Ditunda: pengguna hanya memakai HP; pengukuran perlu perangkat dan alat ukur yang sesuai.
- Langkah: muat map yang paling berat. Catat FPS, `renderer.info.render.calls`, `renderer.info.render.triangles`, perangkat, dan posisi kamera.
- Selesai kalau: angka PC dan HP tertulis di history-update.

### Tahap 1 — Fondasi

#### [x] T1.1 Pasang Vite
- Langkah: `package.json` di root; Vite dengan 4 halaman (game, studio-map, studio-karakter, studio-monster) di satu server, supaya datanya bisa dibagi.
- `npm run build` sukses. Semua halaman baru dan file lama merespons HTTP 200 lewat `npm run dev` pada port 3000. Detail: history-update/002-T1.1-pasang-vite.md
- Selesai kalau: `npm run dev` membuka keempat halaman kosong, `npm run build` sukses.

#### [ ] T1.2 Pasang Three.js terbaru
- Langkah: `npm i three` (r188 per 29 Des 2026), kunci versinya. Pakai impor ES module (`three/addons/...`), bukan `examples/js`.
- Perhatian: warna dan cahaya akan beda dari r128.
- Selesai kalau: satu scene uji tampil di keempat halaman.

#### [ ] T1.3 Alat ukur
- Langkah: panel kecil di `shared/render/` berisi FPS, draw call, segitiga, memori geometri/tekstur. Tambah `stats-gl`. Pakai Spector.js untuk bedah frame.
- Selesai kalau: panel bisa dinyalakan/dimatikan di game dan studio map.

### Tahap 2 — Data map dan renderer (inti perbaikan performa)

#### [ ] T2.1 Format map JSON
- Isi: versi format, ukuran dunia, tinggi dan warna terrain, lubang, air, jalan, daftar entitas (jenis aset, posisi, rotasi, skala, warna, status pintu), vegetasi, spawn, NPC, collider.
- Dilarang menyimpan mesh hasil bake (`toJSON` scene) di file map.
- Selesai kalau: simpan lalu muat menghasilkan map yang sama.

#### [ ] T2.2 Pustaka aset bersama
- Langkah: pindahkan pembuat aset ke `shared/assets/`, satu file per aset. Tiap aset memisahkan bagian **statis** dan bagian **bergerak**. Geometri dan material dibuat sekali lalu dipakai ulang.
- Mulai dari: rumah berpintu, pohon, batu.
- Selesai kalau: studio dan game memakai file aset yang sama.

#### [ ] T2.3 Batching per petak
- Langkah: bagi dunia per 32 m. Bagian statis digabung atau pakai `BatchedMesh` per petak. Aset berulang pakai `InstancedMesh`. Bagian bergerak saja yang berdiri sendiri, dan animasinya berhenti kalau jauh.
- Bayangan: benda kecil dan jauh tidak membuat bayangan.
- Selesai kalau: petak di belakang kamera tidak digambar.

#### [ ] T2.4 Vegetasi
- Langkah: `@three.ez/instanced-mesh` untuk rumput, bunga, semak, pohon; culling per instance, LOD, batas jarak pandang.
- Selesai kalau: menambah rumput tidak menambah draw call secara berarti.

#### [ ] T2.5 Uji beban
- Isi uji: 100 rumah berpintu + 5.000 rumput + 500 pohon.
- Selesai kalau: target bagian 1 tercapai dan angkanya dicatat. **Jangan lanjut ke Tahap 3 kalau belum.**

#### [ ] T2.6 Konverter map lama
- Langkah: baca export proyek map lama, ubah ke format T2.1. Aset custom berbasis kode didaftar terpisah untuk ditinjau.
- Selesai kalau: map utama terbuka dengan posisi objek sama.

### Tahap 3 — Studio Map baru

#### [ ] T3.1 Dasar editor
Kamera, pilih satu/banyak (Ctrl), geser, putar, skala, duplikat, hapus, undo/redo. Panel aset di kiri, inspector di kanan, bisa ditutup, tidak mengambang.
Selesai kalau: semua aksi bisa di-undo.

#### [ ] T3.2 Terrain
Naik, turun, ratakan, haluskan, cat warna, lubang/terowongan.
Selesai kalau: bentuk di studio sama persis dengan di game.

#### [ ] T3.3 Air
Sungai spline, isi cekungan (flood fill), kedalaman, riak, berenang. Ikut export dan undo.

#### [ ] T3.4 Jalan
Jalan berbasis titik spline yang menempel ke terrain.

#### [ ] T3.5 Scatter dan biome
Kuas sebar tanaman, preset biome, shader angin.

#### [ ] T3.6 Bentuk dasar, CSG, editor kode
Kotak, silinder, bola; lubang pintu/jendela (`three-bvh-csg`); aset custom. CSG dihitung saat edit, bukan tiap frame.

#### [ ] T3.7 Collider, NPC, spawn, validasi
Editor collider, penempatan NPC/spawn, cek validasi peta.

#### [ ] T3.8 Minimap dan tombol "Main di Game"
Minimap 1:1; game memuat map yang sedang diedit tanpa export manual. Tetap ada export file.

### Tahap 4 — Pindahkan Game

Cara: pindahkan dari `legacy/valoria_survivor.html` per bagian, jangan ditulis ulang dari ingatan.

#### [ ] T4.1 Loop, state, input (keyboard + joystick)
#### [ ] T4.2 Muat map dan dunia (pakai shared/)
#### [ ] T4.3 Player: gerak, lompat, renang, tabrakan, kamera
#### [ ] T4.4 Hero: model, armor modular, animasi, impor karakter
#### [ ] T4.5 Monster: model, AI, spawner, sleep saat jauh
#### [ ] T4.6 Combat dan efek
#### [ ] T4.7 Inventory, hotbar, loot
#### [ ] T4.8 Toko dan NPC (Bram, Lyra, Kael / Toko Tani)
#### [ ] T4.9 Pertanian, lapar/haus
#### [ ] T4.10 HUD, minimap, pengaturan, audio
#### [ ] T4.11 Auto-save dan migrasi save lama

Selesai kalau (semua T4): perilakunya sama dengan game lama, tanpa error console.

### Tahap 5 — Studio Karakter

#### [ ] T5.1 Pindahkan editor dasar dan preset
#### [ ] T5.2 Tab Rig, Model & Animasi (tulang, badan, timeline)
#### [ ] T5.3 Kain dan armor berengsel: jubah, pauldron, tasset/tabard
#### [ ] T5.4 Pengaturan SFX/VFX per animasi
#### [ ] T5.5 Simpan ke shared/, langsung terbaca game

Selesai kalau: karakter yang diubah di studio tampil sama di game tanpa tempel kode.

### Tahap 6 — Studio Monster

#### [ ] T6.1 Pindahkan editor dasar (ganti nama studio; nama belum ditentukan)
#### [ ] T6.2 Jenis: monster, hewan, tunggangan
#### [ ] T6.3 Pemilih berupa thumbnail 3D
#### [ ] T6.4 Animasi lengkap + SFX/VFX
#### [ ] T6.5 Panel kiri/kanan dengan tombol ikon
#### [ ] T6.6 Simpan ke shared/, langsung terbaca game

### Tahap 7 — Grafik (setelah target performa tercapai)

#### [ ] T7.1 Cahaya, warna, tone mapping
#### [ ] T7.2 Bayangan (cascaded shadow untuk area luas)
#### [ ] T7.3 Air lebih realistis
#### [ ] T7.4 Bloom dan ambient occlusion (`postprocessing`, `n8ao`), bisa dimatikan di HP
#### [ ] T7.5 Preset kualitas Rendah / Sedang / Tinggi

Tiap tugas T7: catat angka sebelum dan sesudah.

### Tahap 8 — Optimasi akhir dan rilis

#### [ ] T8.1 Kompres model/tekstur (`glTF-Transform`, `meshoptimizer`) kalau sudah pakai file GLB
#### [ ] T8.2 Raycast/tabrakan cepat (`three-mesh-bvh`) kalau profil menunjukkan lambat
#### [ ] T8.3 Build dan publikasi (misal GitHub Pages)

---

## 7. Repo yang Dipakai

Pasang lewat npm, jangan di-fork atau disalin manual. Cek versi dan lisensi saat memasang.

| Repo | Untuk | Dipasang di |
|---|---|---|
| mrdoob/three.js | mesin 3D | T1.2 |
| vitejs/vite | server dan build | T1.1 |
| RenaudRohlinger/stats-gl | ukur FPS | T1.3 |
| BabylonJS/Spector.js | bedah draw call (ekstensi browser) | T1.3 |
| agargaro/instanced-mesh | vegetasi | T2.4 |
| gkjohnson/three-bvh-csg | potong lubang | T3.6 |
| gkjohnson/three-mesh-bvh | raycast/tabrakan | T8.2 |
| pmndrs/postprocessing, N8python/n8ao | efek grafik | T7.4 |
| donmccurdy/glTF-Transform, zeux/meshoptimizer | kompres model | T8.1 |

## 8. Backlog

Status di file lama perlu dicek dulu sebelum dikerjakan ulang.

- [?] Desa oktagonal, kastil di utara, air mancur, jembatan fisik, pohon dalam/luar tembok, Toko Tani + NPC Kael, minimap sinkron (sebagian sudah ada di konfigurasi game lama)
- [?] Sisa roadmap studio map lama: jalan spline, upgrade kuas, undo/redo, biome, angin, minimap, export standalone (masuk T3.x)
