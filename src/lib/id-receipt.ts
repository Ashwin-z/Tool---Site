/**
 * Indonesian receipt generator ("kwitansi"): /id/kwitansi-online.
 *
 * Facts checked on 2026-12-26:
 *  - Bea meterai: UU 10/2020 (in force 1 Jan 2021). Art. 3(2)g: documents that
 *    state a receipt of money, or that a debt was paid in full or in part, above
 *    Rp5.000.000. Art. 5: fixed Rp10.000. Art. 9(1): one-sided documents are owed
 *    by the party that receives the document, unless agreed otherwise.
 *    Art. 17: pemeteraian kemudian. 100 percent administrative sanction on unpaid
 *    duty (pajak.go.id "Bea Meterai" page). e-Meterai through official channels
 *    (Peruri, DDTC, Kompas).
 *  - No stamp does not make a document invalid (Peruri via DDTCNews, hukumonline).
 *  - Electronic documents as legal evidence: UU ITE art. 5 (hukumonline).
 *  - "Kuitansi" is the KBBI standard spelling; "kwitansi" is the common one.
 * Tax wording (PPN, PPh, faktur pajak) is kept general on purpose.
 */
import type { DocUi } from "@/lib/doc-ui";
import type { LocalizedDocPage } from "@/lib/es-docs";
import { ID_UI } from "@/lib/id-docs";

export const ID_RECEIPT_UI: DocUi = {
  ...ID_UI,
  // A kwitansi confirms money received; PPN belongs on the faktur pajak, not on top of a receipt.
  hideTax: true,
  terms: "Tempat, tanggal dan tanda tangan",
  termsField: "Tempat, tanggal dan tanda tangan (isi di sini atau tulis tangan)",
  termsPlaceholder: "Contoh: Bandung, 10 Januari 2027",
  amountInWords: "Keterangan",
  amountInWordsToggle: "Tulis “Telah terima dari… Uang sejumlah…” dengan jumlah terbilang",
  statement: {
    singular: "Telah terima dari: {payer}\nUang sejumlah: {words}{items}",
    plural: "Telah terima dari: {payer}\nUang sejumlah: {words}{items}",
    items: "\nUntuk pembayaran: {items}",
    noPayer: "____________________",
  },
  stampDuty: {
    currency: "IDR",
    above: 5_000_000,
    text: "Kwitansi di atas Rp5.000.000 terutang bea meterai Rp10.000. Tempel meterai di tempat tanda tangan, atau bubuhkan e-meterai pada PDF lewat distributor resmi. Tanpa meterai kwitansi tetap sah, tetapi bea meterainya masih terutang.",
  },
  variantQuestion: "Kwitansi untuk apa?",
  variants: [
    {
      id: "umum",
      label: "Umum",
      docTitle: "KWITANSI",
      note: "Untuk pembayaran apa saja. Tulis dengan jelas untuk apa uang itu dibayar.",
      lines: [""],
      placeholder: "Contoh: cicilan ke-3 dari 10, pinjaman Juni 2026",
    },
    {
      id: "sewa",
      label: "Sewa / kos",
      docTitle: "KWITANSI SEWA",
      note: "Untuk sewa kamar kos, rumah, ruko atau kendaraan. Periksa bulannya dan hapus baris yang tidak dipakai.",
      lines: ["Sewa kamar kos bulan {month}", "Listrik", "Air"],
      placeholder: "Contoh: sewa rumah 1 tahun, Jl. Melati No. 12",
    },
    {
      id: "jasa",
      label: "Jasa",
      docTitle: "KWITANSI PEMBAYARAN JASA",
      note: "Untuk tukang, desainer, guru les, fotografer dan jasa lain. Jika klien perusahaan memotong pajak penghasilan (PPh), tulis jumlah yang benar-benar Anda terima dan minta bukti potongnya.",
      lines: [""],
      placeholder: "Contoh: pengecatan ruang tamu dan teras",
    },
    {
      id: "jual-beli",
      label: "Jual beli",
      docTitle: "KWITANSI JUAL BELI",
      note: "Untuk menjual barang bekas antarperorangan. Tulis merek, tipe dan nomor seri atau nomor rangka. Untuk kendaraan, kwitansi tidak menggantikan proses balik nama.",
      lines: [""],
      placeholder: "Contoh: sepeda motor bekas, merek, tipe, tahun, nomor rangka",
    },
    {
      id: "dp",
      label: "DP / uang muka",
      docTitle: "KWITANSI UANG MUKA",
      note: "Tulis harga total pada baris, lalu isi uang yang diterima sekarang di “Jumlah diterima”. Sisa pembayaran tampil di kwitansi.",
      lines: [""],
      placeholder: "Contoh: katering pernikahan 12 April 2027, harga total",
    },
  ],
};

export const ID_RECEIPT: LocalizedDocPage = {
  path: "/id/kwitansi-online",
  checked: "Diperiksa terakhir: Desember 2026",
  config: {
    slug: "id/kwitansi-online",
    kind: "receipt",
    name: "Kwitansi online",
    shortDesc: "Buat kwitansi bernomor dengan jumlah terbilang otomatis, lalu unduh PDF.",
    docTitle: "KWITANSI",
    numberLabel: "No.",
    numberPrefix: "KW-",
    dateLabel: "Tanggal",
    dueLabel: null,
    dueDays: 0,
    fromLabel: "Penerima",
    toLabel: "Pembayar",
    showPrices: true,
    showPayment: true,
    paidStamp: true,
    taxIdProminent: false,
    defaultTaxLabel: "PPN",
    defaultTaxRate: 0,
    defaultCurrency: "IDR",
    defaultPaymentMethod: "Tunai",
    defaultNotes: "",
    defaultTerms: "______________________, ____________________\nYang menerima,\n\n\n\n(______________________________)",
    metaTitle: "Kwitansi online gratis, PDF dengan terbilang otomatis",
    metaDescription:
      "Buat kwitansi online gratis tanpa daftar: terbilang otomatis, kwitansi sewa kos, jasa, jual beli atau DP. Unduh PDF, cetak dan tanda tangani.",
    h1: "Buat kwitansi online gratis",
    intro:
      "Pilih jenis kwitansi, isi siapa yang membayar, siapa yang menerima dan untuk apa, lalu unduh PDF yang siap ditandatangani. Baris “Telah terima dari… Uang sejumlah… Untuk pembayaran…” ditulis otomatis, lengkap dengan jumlah terbilang. Bisa untuk sewa kos, jasa, jual beli, uang muka dan pembayaran lainnya.",
    keywords: [
      "kwitansi online",
      "buat kwitansi",
      "contoh kwitansi",
      "kwitansi pembayaran",
      "format kwitansi",
      "kuitansi",
      "kwitansi terbilang",
      "kwitansi sewa kos",
    ],
    mustInclude: [
      "Nomor kwitansi, agar mudah dicari dan tidak tertukar.",
      "Nama pembayar (“Telah terima dari”). Nama lengkap lebih aman daripada nama panggilan.",
      "Jumlah uang dalam angka dan terbilang (“Uang sejumlah”). Terbilang membuat angka sulit diubah.",
      "Untuk pembayaran apa. “Sewa kamar kos No. 4 bulan Januari 2027” jauh lebih jelas daripada hanya “pembayaran”.",
      "Tempat, tanggal, tanda tangan dan nama jelas penerima uang. Di atas Rp5.000.000, tambahkan meterai Rp10.000.",
    ],
    faqs: [
      {
        q: "Apa bedanya kwitansi, nota dan invoice?",
        a: "Invoice dikirim sebelum dibayar, untuk menagih: isinya rincian, jumlah dan jatuh tempo. Kwitansi dibuat setelah uang diterima, sebagai bukti bahwa uang sudah diterima. Nota biasanya dibuat toko saat jual beli dan berisi daftar barang, harga dan total. Faktur pajak berbeda lagi: dokumen PPN yang dibuat oleh Pengusaha Kena Pajak melalui sistem Direktorat Jenderal Pajak.",
      },
      {
        q: "Kwitansi atau kuitansi, mana yang benar?",
        a: "Menurut KBBI, bentuk bakunya adalah “kuitansi”. Dalam percakapan dan pencarian, “kwitansi” jauh lebih sering dipakai. Keduanya berarti dokumen yang sama, jadi Anda boleh memakai judul mana pun.",
      },
      {
        q: "Kapan kwitansi harus diberi meterai?",
        a: "Menurut UU Nomor 10 Tahun 2020, dokumen yang menyebutkan penerimaan uang dengan nilai lebih dari Rp5.000.000 terutang bea meterai Rp10.000. Kwitansi senilai Rp5.000.000 atau kurang tidak perlu meterai. Karena kwitansi dibuat sepihak, bea meterai terutang oleh pihak yang menerima kwitansi, yaitu pembayar, kecuali disepakati lain. Generator ini menampilkan pengingat saat jumlah yang diterima melewati batas itu.",
      },
      {
        q: "Apakah kwitansi tanpa meterai tidak sah?",
        a: "Tetap sah. Meterai adalah pajak atas dokumen, bukan syarat sahnya kwitansi. Namun, jika bea meterai yang terutang belum dibayar dan kwitansi itu perlu dipakai sebagai bukti di pengadilan, bea meterainya harus dilunasi dulu lewat pemeteraian kemudian, dan dapat dikenai sanksi administrasi.",
      },
      {
        q: "Bagaimana cara menulis terbilang yang benar?",
        a: "Tulis jumlahnya dengan huruf. Contoh: Rp1.250.000 menjadi “satu juta dua ratus lima puluh ribu rupiah”. Ingat bentuk seribu, seratus dan sebelas (bukan satu ribu atau satu ratus), tetapi tetap satu juta. Generator ini menulis terbilang otomatis, jadi Anda cukup memeriksanya di pratinjau.",
      },
      {
        q: "Apakah kwitansi PDF bisa menjadi bukti pembayaran?",
        a: "Bisa. Kwitansi yang ditandatangani adalah bukti tertulis bahwa uang sudah diterima, dan menurut UU ITE dokumen elektronik juga dapat menjadi alat bukti yang sah. Simpan file PDF aslinya, jangan hanya tangkapan layar. Jika lebih nyaman dengan kertas, cetak dua lembar dan tanda tangani keduanya.",
      },
      {
        q: "Apakah kwitansi bisa menggantikan faktur pajak?",
        a: "Tidak. Pengusaha Kena Pajak tetap wajib membuat faktur pajak elektronik untuk penyerahan yang dikenai PPN. Kwitansi hanya membuktikan bahwa uang sudah dibayar. Karena itu generator ini tidak menghitung PPN atau PPh. Jika ragu, tanyakan kepada konsultan pajak atau kantor pajak.",
      },
      {
        q: "Gratis? Apakah kwitansi saya disimpan?",
        a: "Gratis, tanpa daftar dan tanpa watermark. PDF dibuat di perangkat Anda dan isinya tidak dikirim ke server mana pun. Jika Anda mencentang “Ingat data saya”, browser menyimpan data penerima, tetapi tidak menyimpan kwitansinya. Karena itu, simpan salinan setiap PDF.",
      },
    ],
    related: [],
  },
  badges: "Gratis · Tanpa daftar · Terbilang otomatis · Bisa di HP",
  breadcrumbHome: "Beranda",
  howTo: {
    name: "Cara membuat kwitansi online",
    steps: [
      { name: "Pilih jenis kwitansi", text: "Judulnya berubah, dan untuk sewa, baris yang paling umum langsung muncul." },
      { name: "Isi penerima dan pembayar", text: "Penerima adalah orang yang menerima uang dan menandatangani kwitansi. Nama pembayar dicetak di baris “Telah terima dari”." },
      { name: "Tulis untuk pembayaran apa dan berapa", text: "Gunakan satu baris untuk setiap hal yang dibayar." },
      { name: "Konfirmasi uang yang diterima", text: "Tekan “Diterima penuh” agar kwitansi bercap LUNAS, atau ketik jumlahnya jika baru dibayar sebagian." },
      { name: "Unduh, tanda tangani dan kirim", text: "Periksa terbilang di pratinjau, lalu unduh PDF. Tanda tangani, beri meterai jika di atas Rp5.000.000, lalu kirim lewat WhatsApp atau email." },
    ],
  },
  mustIncludeTitle: "Isi kwitansi yang lengkap",
  mustIncludeIntro: "Tidak ada format resmi dari pemerintah untuk kwitansi biasa, tetapi kwitansi yang baik memuat:",
  example: {
    title: "Contoh kwitansi sewa kos yang sudah diisi",
    intro: "Bu Sari, pemilik kos, menerima pembayaran bulan Januari dari penghuninya, Andi Pratama:",
    rows: [
      { label: "Sewa kamar kos No. 4, Januari 2027", value: "Rp1.500.000" },
      { label: "Listrik", value: "Rp150.000" },
      { label: "Laundry", value: "Rp100.000" },
      { label: "Jumlah diterima", value: "Rp1.750.000", strong: true },
    ],
    after: [
      "Kwitansinya memuat: “Telah terima dari: Andi Pratama. Uang sejumlah: satu juta tujuh ratus lima puluh ribu rupiah. Untuk pembayaran: Sewa kamar kos No. 4, Januari 2027; Listrik; Laundry.”",
      "Jumlah ini di bawah Rp5.000.000, jadi tidak perlu meterai. Jika Andi membayar sewa enam bulan sekaligus sebesar Rp9.000.000, kwitansinya terutang bea meterai Rp10.000.",
    ],
  },
  countries: {
    title: "Kwitansi, nota, invoice atau faktur pajak: kapan dipakai",
    intro: "Kwitansi hanya salah satu dokumen dalam jual beli. Ini perbedaannya:",
    headers: ["Dokumen", "Kapan dibuat", "Siapa yang membuat", "Fungsinya"],
    rows: [
      ["Invoice (tagihan)", "Sebelum dibayar", "Penjual atau penyedia jasa", "Menagih: rincian, jumlah dan jatuh tempo"],
      ["Kwitansi", "Setelah uang diterima", "Penerima uang", "Bukti bahwa uang sudah diterima"],
      ["Nota", "Saat jual beli di toko", "Penjual", "Daftar barang, harga dan total, sering sekaligus bukti bayar"],
      ["Faktur pajak", "Saat penyerahan yang dikenai PPN", "Pengusaha Kena Pajak (PKP)", "Dokumen PPN, dibuat lewat sistem Direktorat Jenderal Pajak"],
      ["Bukti potong PPh", "Saat klien memotong pajak penghasilan", "Klien yang memotong", "Bukti pajak yang sudah dipotong dari pembayaran"],
    ],
    note: "Generator ini membuat kwitansi. Generator ini tidak menghitung PPN atau PPh dan tidak menggantikan faktur pajak atau bukti potong.",
  },
  legal: {
    title: "Kwitansi dan bea meterai",
    paragraphs: [
      "Sejak 1 Januari 2021 berlaku UU Nomor 10 Tahun 2020 tentang Bea Meterai. Dokumen yang menyebutkan penerimaan uang, atau yang menyatakan bahwa utang sudah dibayar seluruhnya atau sebagian, dengan nilai lebih dari Rp5.000.000, terutang bea meterai dengan tarif tetap Rp10.000. Kwitansi senilai Rp5.000.000 atau kurang tidak terutang bea meterai.",
      "Kwitansi adalah dokumen sepihak, jadi bea meterai terutang oleh pihak yang menerima kwitansi, yaitu pembayar, kecuali para pihak sepakat lain. Dalam praktik, penerima uang sering menempelkan meterainya sendiri. Untuk kwitansi PDF, gunakan meterai elektronik (e-meterai) dari distributor resmi. Foto atau pindaian meterai tempel tidak sama dengan e-meterai.",
      "Meterai tidak menentukan sah atau tidaknya kwitansi. Bea meterai yang belum dibayar dapat dilunasi kemudian (pemeteraian kemudian), dan kekurangannya dapat dikenai sanksi administrasi. Halaman ini berisi informasi umum, bukan nasihat hukum atau pajak.",
    ],
  },
  faqTitle: "Pertanyaan yang sering diajukan",
  relatedTitle: "Dokumen lain",
  related: [
    { href: "/id/terbilang", name: "Terbilang rupiah", desc: "Ubah angka menjadi huruf untuk cek, kontrak atau akta, juga banyak angka sekaligus dari Excel." },
    { href: "/templates/receipt-template-excel", name: "Template kwitansi Excel (bahasa Inggris)", desc: "File Excel yang menghitung sisa pembayaran, dengan buku catatan kwitansi." },
    { href: "/id/buat-invoice", name: "Buat invoice", desc: "Tagih klien sebelum dibayar: jatuh tempo, rekening bank dan terbilang, lalu jadikan kwitansi." },
  ],
};
