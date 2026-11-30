# Topremit

Prototype transfer uang internasional. Alurnya sederhana:
Calculator → Recipient → Review → Success. Halaman History bisa dibuka kapan
saja.

Negara dan kurs diambil dari API publik. Bank, voucher, dan transaksi masih
memakai data dummy. Tidak perlu API key.

## Menjalankan

Salin `.env.example` ke `.env`, lalu:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Pemeriksaan:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```

## Teknologi

Next.js App Router, React 19, TypeScript, Chakra UI v3, React Hook Form + Yup,
TanStack Query, dan Zustand.

## Struktur singkat

```text
app/          halaman dan API lokal
components/   tampilan
hooks/        logika form, fetch, dan guard
lib/          fetch, biaya, format, data dummy
store/        draf dan riwayat
types/        tipe data
```

## Cara kerjanya

- Data dari server disimpan TanStack Query.
- Data yang diketik user disimpan Zustand, jadi tetap ada saat pindah halaman
  atau refresh.
- Di Calculator, kolom yang diketik jadi acuan. Kolom lain dihitung dari situ,
  tanpa request tiap ketikan.
- Aturan biaya ada di satu file supaya angkanya konsisten.
- Bahasa bisa diganti di header (ID/EN). Pilihannya tersimpan di browser.

## Alur

1. Calculator — pilih negara, isi jumlah, lihat biaya dan total.
2. Recipient — isi data penerima.
3. Review — cek ringkasan, pakai voucher, lalu konfirmasi.
4. Success — lihat hasil dan beri rating.
5. History — lihat transaksi yang sudah dibuat.

## Catatan

- Transaksi masih disimpan di memori server.
- Belum ada tes otomatis.
