/**
 * Page text for /id/terbilang (Indonesian numbers in words). The tool is
 * `src/components/terbilang-tool.tsx`; the words come from `src/lib/terbilang.ts`.
 *
 * Checked on 2026-12-28:
 *  - Numbers in digits and words together in laws, deeds and receipts, with
 *    the example "Rp2.950.000,00 (dua juta sembilan ratus lima puluh ribu
 *    rupiah)": PUEBI 2015 (Permendikbud 50/2015), section I.10, on wikisource.
 *    EYD edisi V (2022) replaced PUEBI; its text was not re-read today.
 *  - "Rp" without a dot or space, dots for thousands, comma for decimals:
 *    PUEBI and several language sites. "miliar" is the KBBI standard form.
 *  - 1 rupiah = 100 sen: UU 7/2011 tentang Mata Uang, art. 3 (general knowledge).
 *  - Excel and Google Sheets have no built-in TERBILANG function.
 * Top results for "terbilang online rupiah" on 28 Dec 2026: code libraries
 * (GitHub, Packagist, npm) and a thin calculator page.
 */
import { groupThousands, parseIdNumber, terbilangAngka, terbilangRupiah } from "@/lib/terbilang";

function rp(n: string): string {
  const r = parseIdNumber(n);
  return r.ok ? terbilangRupiah(r.value) : "";
}
function num(n: string): string {
  const r = parseIdNumber(n);
  return r.ok ? terbilangAngka(r.value) : "";
}

export const ID_TERBILANG_PATH = "/id/terbilang";

export const ID_TERBILANG = {
  path: ID_TERBILANG_PATH,
  name: "Terbilang rupiah",
  metaTitle: "Terbilang Rupiah Online: Angka ke Huruf Gratis",
  metaDescription:
    "Ubah angka menjadi huruf (terbilang) dalam rupiah, angka desimal atau mata uang lain. Format kwitansi dan akta, plus banyak angka sekaligus untuk Excel.",
  keywords: [
    "terbilang",
    "terbilang rupiah",
    "terbilang online",
    "kalkulator terbilang",
    "angka ke huruf",
    "ubah angka menjadi huruf",
    "cara menulis terbilang",
    "terbilang kwitansi",
    "terbilang excel",
  ],
  h1: "Terbilang Rupiah: Ubah Angka Menjadi Huruf",
  intro: `Ketik angka, terbilangnya langsung muncul: Rp2.950.000 menjadi “${rp("2950000")}”. Untuk kwitansi, cek, kontrak, akta dan surat resmi. Bisa juga untuk angka desimal, mata uang asing, dan banyak angka sekaligus dari Excel.`,
  badges: "Gratis · Tanpa daftar · Diproses di perangkat Anda · Bisa di HP",
  checked: "Diperiksa terakhir: Desember 2026",

  rules: {
    title: "Cara menulis terbilang yang benar",
    intro: "Aturan di bawah ini mengikuti pedoman ejaan bahasa Indonesia (PUEBI, yang sejak 2022 diteruskan oleh EYD edisi V) dan KBBI.",
    items: [
      `Pada kuitansi, akta dan peraturan, jumlah ditulis dengan angka dan huruf sekaligus. Contoh dari pedoman ejaan: “Telah diterima uang sebanyak Rp2.950.000,00 (dua juta sembilan ratus lima puluh ribu rupiah) untuk pembayaran satu unit televisi.”`,
      "Di dalam kalimat, terbilang ditulis dengan huruf kecil, termasuk kata rupiah.",
      "Untuk angka satu, gunakan se- pada seratus, seribu dan sebelas. Untuk satuan yang lebih besar tulis satu juta, satu miliar dan satu triliun.",
      "Setiap kata bilangan dipisah spasi: dua belas, tiga puluh, lima ratus. Bukan duabelas atau limaratus.",
      "Bentuk baku adalah miliar, bukan milyar.",
      "Lambang rupiah ditulis Rp, tanpa titik dan tanpa spasi: Rp5.000. Titik memisahkan ribuan dan koma memisahkan desimal: Rp5.000,00.",
      "Di kolom terbilang kwitansi, banyak orang menulis Kapital Tiap Kata atau mengapit jumlahnya dengan tanda #. Itu kebiasaan, bukan aturan ejaan. Yang penting, huruf dan angkanya menyatakan jumlah yang sama.",
    ],
  },

  examples: {
    title: "Contoh terbilang rupiah",
    intro: "Nominal yang paling sering ditulis di kwitansi dan kontrak:",
    rows: [
      "1000",
      "1100",
      "11000",
      "15500",
      "100000",
      "250000",
      "1000000",
      "1500000",
      "2950000",
      "12750000",
      "100000000",
      "1000000000",
      "2500000000",
      "1000000000000",
    ].map((n) => {
      const r = parseIdNumber(n);
      return { number: r.ok ? `Rp${groupThousands(r.value.int)}` : n, words: rp(n) };
    }),
    decimalTitle: "Angka desimal (pilihan “Angka saja”)",
    decimals: ["0,5", "2,75", "3,14", "12,05"].map((n) => ({ number: n, words: num(n) })),
  },

  mistakes: {
    title: "Kesalahan yang sering terjadi",
    headers: ["Salah", "Benar"],
    rows: [
      ["satu ribu rupiah", "seribu rupiah"],
      ["satu ratus lima puluh ribu", "seratus lima puluh ribu"],
      ["duabelas juta", "dua belas juta"],
      ["lima milyar rupiah", "lima miliar rupiah"],
      ["Rp. 5.000 atau Rp 5.000", "Rp5.000"],
      ["Rp5.000.00", "Rp5.000,00"],
    ],
  },

  excel: {
    title: "Terbilang di Excel dan Google Sheets",
    paragraphs: [
      "Excel dan Google Sheets tidak punya fungsi TERBILANG bawaan. Rumus =TERBILANG() yang banyak dibagikan di internet sebenarnya makro VBA atau add-in. File seperti itu harus disimpan sebagai .xlsm, dan makro dari sumber yang tidak dikenal bisa berbahaya, jadi banyak kantor memblokirnya.",
      "Cara tanpa makro: buka bagian “Banyak angka sekaligus” di atas, salin satu kolom angka dari Excel, tempel, lalu salin hasilnya dan tempel di kolom sebelahnya. Urutan baris tetap sama, dan sel kosong tetap kosong. Angka yang tampil sebagai Rp 1.250.000 atau 1,250,000 tetap terbaca.",
    ],
  },

  uses: {
    title: "Kapan jumlah perlu ditulis dengan huruf",
    intro: "Terbilang dipakai agar jumlah uang tidak mudah diubah. Menambah satu angka nol itu gampang, mengubah kalimatnya tidak. Biasanya diminta di:",
    items: [
      "Kwitansi dan tanda terima pembayaran, di baris “Uang sejumlah” atau “Terbilang”.",
      "Cek dan bilyet giro, di kolom jumlah dalam huruf. Ikuti format dari bank Anda.",
      "Kontrak, surat perjanjian dan akta, biasanya dengan angka lalu huruf di dalam kurung.",
      "Surat resmi, proposal anggaran dan formulir setoran.",
    ],
    note: "Jika angka dan huruf pada sebuah dokumen berbeda, jangan dipakai. Buat ulang dokumennya, karena perbedaan itu bisa menimbulkan sengketa. Halaman ini berisi informasi umum, bukan nasihat hukum.",
  },

  faqTitle: "Pertanyaan yang sering diajukan",
  faqs: [
    {
      q: "Apa itu terbilang?",
      a: `Terbilang adalah jumlah yang ditulis dengan huruf. Misalnya Rp150.000 ditulis “${rp("150000")}”. Namanya berasal dari kolom “Terbilang” pada kwitansi, cek dan formulir bank.`,
    },
    {
      q: "Bagaimana terbilang Rp1.500.000?",
      a: `“${rp("1500000")}”. Untuk kontrak atau kwitansi, tulis angka dan hurufnya sekaligus: Rp1.500.000,00 (${rp("1500000")}).`,
    },
    {
      q: "Terbilang ditulis dengan huruf besar atau kecil?",
      a: "Di dalam kalimat, gunakan huruf kecil, termasuk kata rupiah, seperti contoh di pedoman ejaan. Di kolom terbilang kwitansi, Kapital Tiap Kata juga lazim dipakai. Pilih satu gaya dan pakai terus. Alat di atas bisa membuat keduanya.",
    },
    {
      q: "Bagaimana menulis angka desimal dan sen?",
      a: `Untuk angka biasa, setelah kata koma angkanya dibaca satu per satu: 3,14 menjadi “${num("3,14")}”. Untuk uang, 1 rupiah sama dengan 100 sen, jadi Rp2.500,50 menjadi “${rp("2500,50")}”. Hampir semua kwitansi sekarang ditulis dalam rupiah bulat.`,
    },
    {
      q: "Apa bedanya Rp5.000,- dan Rp5.000,00?",
      a: "Pedoman ejaan memakai bentuk Rp5.000,00. Akhiran ,- adalah kebiasaan lama untuk menutup angka agar tidak bisa ditambah, dan masih dipahami semua orang. Alat ini bisa membaca keduanya.",
    },
    {
      q: "Sampai angka berapa yang bisa diubah?",
      a: "Sampai 999 triliun (15 digit sebelum koma). Satuannya berurutan ribu, juta, miliar dan triliun.",
    },
    {
      q: "Apakah Excel punya rumus terbilang?",
      a: "Tidak ada fungsi TERBILANG bawaan di Excel maupun Google Sheets. Rumus yang beredar adalah makro VBA. Tanpa makro, gunakan bagian “Banyak angka sekaligus” di halaman ini untuk satu kolom penuh.",
    },
    {
      q: "Kwitansi atau kuitansi, mana yang benar?",
      a: "Menurut KBBI, bentuk bakunya kuitansi. Kwitansi adalah ejaan yang paling sering dipakai sehari-hari, dan keduanya berarti surat bukti penerimaan uang.",
    },
    {
      q: "Apakah angka yang saya ketik dikirim ke server?",
      a: "Tidak. Terbilang dihitung di browser Anda, tidak ada yang dikirim atau disimpan. Gratis dan tanpa daftar.",
    },
  ],

  relatedTitle: "Alat lain",
  related: [
    { href: "/id/kwitansi-online", name: "Kwitansi online", desc: "Buat kwitansi PDF dengan terbilang otomatis, tanda tangan dan pengingat meterai." },
    { href: "/id/buat-invoice", name: "Buat invoice", desc: "Invoice PDF dengan jatuh tempo, rekening bank dan total terbilang otomatis." },
    { href: "/tools/number-to-words", name: "Number to words (bahasa Inggris)", desc: "Untuk cek dan invoice dalam bahasa Inggris: dolar, euro, rupee." },
    { href: "/templates/receipt-template-excel", name: "Template kwitansi Excel (bahasa Inggris)", desc: "File Excel yang menghitung sisa pembayaran, dengan buku catatan kwitansi." },
  ],
};
