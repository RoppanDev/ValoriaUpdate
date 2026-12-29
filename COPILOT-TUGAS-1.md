# Tempel ini ke Copilot (mode Agent)

Baca `PLAN.md` dan `.github/copilot-instructions.md`. Kerjakan **hanya T0.1**.

1. Pindahkan 4 file di root ke `legacy/` dengan `git mv`, tanpa mengubah nama dan isi:
   - valoria_survivor.html
   - valoria_map_studio.html
   - valoria_character_studio.html
   - Valoria_Creature_Studio.html
2. Pastikan struktur folder sama dengan bagian 2 PLAN.md. Buat yang belum ada (beri README.md pendek).
3. Buat `.gitignore` berisi `node_modules/`, `dist/`, `legacy/backup/`.
4. Jangan pasang Vite dulu dan jangan ubah kode apa pun.
5. Buat `history-update/001-T0.1-struktur-folder.md` dari TEMPLATE.md, lalu update PLAN.md.
6. Beri tahu cara mengetes: jalankan `npx serve .` dan buka keempat file di `legacy/`.
