/**
 * Indonesian invoice generator: /id/buat-invoice.
 *
 * An invoice here is a commercial billing document. It is not the faktur
 * pajak (the PPN document a PKP issues through Coretax); the page says so.
 * The PPN field is shown but starts at 0: only a PKP may charge PPN.
 *
 * Facts checked on 2026-12-30:
 *  - PPN: statutory rate 12% (UU HPP), but for goods and services that are not
 *    luxury goods PMK 131/2024 sets the base at "DPP nilai lain" 11/12 of the
 *    price, so the PPN equals 11% of the price. Unchanged in 2026 (DDTCNews
 *    quoting the Ministry of Finance; online-pajak.com, alatpajak.id, tax.co.id).
 *  - Invoices that only bill are not a stamp-duty object under UU 10/2020
 *    art. 3; a document stating money received above Rp5.000.000 is
 *    (hukumonline klinik "Fungsi Meterai dan Objek Bea Meterai"; pajak.go.id
 *    "Bea Meterai").
 *  - PPh 23 (2% of the gross for certain services and rent of assets other than
 *    land and buildings) is withheld when the provider is a company or other
 *    resident taxpayer that is not an individual; individuals get PPh 21
 *    instead. Bukti potong through e-Bupot in Coretax (online-pajak.com).
 *    Certified construction services: final PPh art. 4(2), not PPh 23.
 * Kept general on purpose: PPh 21 amounts, export of services, PPh final UMKM.
 */
import type { DocUi } from "@/lib/doc-ui";
import type { LocalizedDocPage } from "@/lib/es-docs";
import { ID_UI } from "@/lib/id-docs";

export const ID_INVOICE_UI: DocUi = {
  ...ID_UI,
  items: "Rincian tagihan",
  moneyLegend: "Mata uang, PPN dan pembayaran",
  taxName: "Nama pajak",
  taxRate: "Tarif PPN %",
  amountPaid: "Sudah dibayar",
  amountAlreadyPaid: "Sudah dibayar (DP)",
  terms: "Cara pembayaran",
  termsField: "Cara pembayaran dan syarat",
  termsPlaceholder: "Contoh: BCA 123 456 7890 a.n. Rina Lestari",
  amountInWords: "Terbilang",
  amountInWordsToggle: "Tulis jumlah total terbilang di invoice",
  credit: "Dibuat dengan ToolMint.tools – invoice PDF gratis",
  conversions: {
    invoice: [{ slug: "id/kwitansi-online", href: "/id/kwitansi-online", label: "Buat kwitansi" }],
  },
  variantQuestion: "Invoice untuk apa?",
  variants: [
    {
      id: "jasa",
      label: "Jasa / freelance",
      docTitle: "INVOICE",
      note: "Untuk desainer, penulis, fotografer, programmer, konsultan dan jasa lain. Tulis harga penuh. Jika klien perusahaan memotong PPh, potongannya dilakukan saat membayar, bukan di invoice.",
      lines: [""],
      placeholder: "Contoh: desain logo dan kartu nama",
    },
    {
      id: "barang",
      label: "Penjualan barang",
      docTitle: "INVOICE",
      note: "Satu baris untuk setiap barang, dengan jumlah dan harga satuan. Ongkos kirim diisi di “Biaya lain”.",
      lines: [""],
      placeholder: "Contoh: kaos sablon, ukuran L",
    },
    {
      id: "dp",
      label: "DP / termin",
      docTitle: "INVOICE UANG MUKA",
      note: "Untuk menagih uang muka atau termin proyek. Tulis persentase dan nilai kontraknya di keterangan. Untuk pelunasan, pilih jenis lain dan isi DP yang sudah dibayar di “Sudah dibayar (DP)”.",
      lines: ["Uang muka 50% dari nilai proyek"],
      placeholder: "Contoh: termin 2 dari 3, pemasangan kanopi",
    },
    {
      id: "bulanan",
      label: "Tagihan bulanan",
      docTitle: "INVOICE",
      note: "Untuk tagihan yang berulang setiap bulan, seperti les, sewa alat, kelola media sosial atau pemeliharaan. Periksa bulan di baris pertama.",
      lines: ["Biaya layanan bulan {month}"],
      placeholder: "Contoh: kelola Instagram, 12 konten",
    },
    {
      id: "luar-negeri",
      label: "Klien luar negeri",
      docTitle: "INVOICE",
      note: "Ganti mata uang ke dolar, euro atau dolar Singapura. Jika klien tidak membaca bahasa Indonesia, pakai versi bahasa Inggris halaman ini (tautan English di bagian atas).",
      lines: [""],
      placeholder: "Contoh: website design, 5 pages",
    },
  ],
};

export const ID_INVOICE: LocalizedDocPage = {
  path: "/id/buat-invoice",
  checked: "Diperiksa terakhir: Desember 2026",
  config: {
    slug: "id/buat-invoice",
    kind: "invoice",
    name: "Buat invoice",
    shortDesc: "Buat invoice dengan jatuh tempo, rekening bank dan terbilang, lalu unduh PDF.",
    docTitle: "INVOICE",
    numberLabel: "No. Invoice",
    numberPrefix: "INV-",
    dateLabel: "Tanggal",
    dueLabel: "Jatuh tempo",
    dueDays: 14,
    fromLabel: "Dari",
    toLabel: "Kepada",
    showPrices: true,
    showPayment: true,
    paidStamp: false,
    taxIdProminent: false,
    defaultTaxLabel: "PPN",
    defaultTaxRate: 0,
    defaultCurrency: "IDR",
    defaultPaymentMethod: "Transfer bank",
    defaultNotes: "Terima kasih atas kepercayaan Anda.",
    defaultTerms:
      "Mohon dibayar paling lambat pada tanggal jatuh tempo.\n\nTransfer ke:\nBank: ______________\nNo. rekening: ______________________\nAtas nama: ______________________\n\nTulis nomor invoice di berita transfer.",
    metaTitle: "Buat invoice online gratis, PDF dengan terbilang",
    metaDescription:
      "Buat invoice online gratis tanpa daftar: jatuh tempo, rekening bank, PPN opsional dan terbilang otomatis. Unduh PDF, kirim lewat WhatsApp atau email.",
    h1: "Buat invoice online gratis",
    intro:
      "Isi data Anda dan klien, tulis apa yang ditagih, tentukan jatuh tempo dan rekening tujuan, lalu unduh invoice PDF untuk dikirim lewat WhatsApp atau email. Jumlah totalnya ditulis terbilang otomatis. Setelah klien membayar, data yang sama bisa dijadikan kwitansi dengan satu klik.",
    keywords: [
      "buat invoice",
      "invoice online",
      "contoh invoice",
      "format invoice",
      "cara membuat invoice",
      "invoice generator",
      "invoice freelance",
      "invoice tagihan",
    ],
    mustInclude: [
      "Judul “INVOICE”, nomor invoice dan tanggal. Pakai nomor urut yang tidak pernah dipakai dua kali.",
      "Tanggal jatuh tempo, agar klien tahu kapan harus membayar.",
      "Nama, alamat dan kontak Anda (WhatsApp atau email), serta NPWP jika ada. Data yang sama untuk klien.",
      "Rincian tagihan: keterangan, jumlah dan harga satuan setiap baris. “Desain logo, 3 alternatif, 2 kali revisi” lebih jelas daripada hanya “jasa desain”.",
      "Subtotal, diskon, PPN (hanya jika Anda PKP) dan total. Terbilang membuat total sulit disalahbaca.",
      "Cara pembayaran: nama bank, nomor rekening dan atas nama, atau QRIS.",
      "Nomor PO, kontrak atau penawaran dari klien, jika ada. Isi di “Referensi”.",
    ],
    faqs: [
      {
        q: "Apa bedanya invoice dan kwitansi?",
        a: "Invoice dikirim sebelum klien membayar, untuk menagih: isinya rincian, total, jatuh tempo dan rekening tujuan. Kwitansi dibuat setelah uang diterima, sebagai bukti bahwa uang sudah dibayar. Urutannya: invoice dulu, lalu kwitansi. Di halaman ini, tombol “Buat kwitansi” menyalin data invoice ke generator kwitansi.",
      },
      {
        q: "Apakah invoice sama dengan faktur pajak?",
        a: "Tidak. Dalam bahasa sehari-hari, invoice sering disebut faktur, tetapi faktur pajak adalah dokumen PPN yang hanya dibuat oleh Pengusaha Kena Pajak (PKP) lewat Coretax Direktorat Jenderal Pajak. Invoice dari generator ini adalah dokumen tagihan biasa. Jika Anda PKP, Anda tetap wajib membuat faktur pajak untuk penyerahan yang dikenai PPN.",
      },
      {
        q: "Bolehkah saya menambahkan PPN di invoice?",
        a: "Hanya jika Anda sudah dikukuhkan sebagai PKP. Usaha yang belum PKP tidak boleh memungut PPN, jadi biarkan tarif PPN di 0. Untuk PKP: sejak 2025 tarif PPN 12%, tetapi untuk barang dan jasa yang bukan barang mewah dikenakan atas DPP nilai lain sebesar 11/12 dari harga (PMK 131/2024), sehingga PPN-nya sama dengan 11% dari harga. Ketentuan ini masih berlaku pada 2026. Isi 11 di “Tarif PPN %”, lalu buat faktur pajaknya di Coretax.",
      },
      {
        q: "Klien memotong PPh dari pembayaran saya. Apa yang ditulis di invoice?",
        a: "Tulis harga penuh (bruto). Klien yang menjadi pemotong pajak memotong PPh saat membayar dan memberi Anda bukti potong. Jika Anda orang pribadi, yang dipotong biasanya PPh 21. Jika usaha Anda berbentuk badan, seperti CV atau PT, untuk jasa tertentu dan sewa alat dipotong PPh 23 sebesar 2% dari jumlah bruto. Simpan bukti potongnya, karena bisa dikreditkan di SPT Tahunan. Kwitansinya ditulis untuk jumlah yang benar-benar Anda terima.",
      },
      {
        q: "Apakah invoice perlu meterai?",
        a: "Invoice yang hanya menagih bukan objek bea meterai, karena tidak menyebutkan penerimaan uang. Bea meterai Rp10.000 terutang pada dokumen yang menyebutkan penerimaan uang lebih dari Rp5.000.000, seperti kwitansi, atau invoice yang ditulis lunas dan dipakai sebagai bukti bayar. Jadi meterai biasanya dibubuhkan pada kwitansinya, bukan pada invoice.",
      },
      {
        q: "Berapa lama jatuh tempo invoice yang wajar?",
        a: "Tidak ada aturan umum. Yang biasa dipakai adalah 7, 14 atau 30 hari setelah tanggal invoice, atau sesuai kontrak. Perusahaan besar sering membayar 30 hari setelah invoice diterima lengkap, kadang dengan syarat nomor PO. Tanyakan prosesnya sebelum mengirim invoice, dan tulis denda keterlambatan hanya jika sudah disepakati sebelumnya.",
      },
      {
        q: "Bagaimana menagih DP atau pembayaran bertahap?",
        a: "Pilih “DP / termin”. Judulnya menjadi “INVOICE UANG MUKA”. Tulis persentase dan nilai proyek di keterangan, misalnya “Uang muka 50% dari nilai proyek Rp20.000.000”, dengan harga Rp10.000.000. Untuk invoice pelunasan, tulis seluruh pekerjaan di rincian dan isi DP yang sudah dibayar di “Sudah dibayar (DP)”. Invoice akan menampilkan sisa tagihan.",
      },
      {
        q: "Bisakah membuat invoice dalam bahasa Inggris atau dolar?",
        a: "Bisa. Ganti mata uang ke USD, SGD, EUR atau yang lain. Untuk klien yang tidak membaca bahasa Indonesia, pakai versi bahasa Inggris halaman ini lewat tautan English di bagian atas. Terbilang ditulis dalam bahasa Indonesia, jadi matikan centang terbilang jika invoice untuk klien luar negeri.",
      },
      {
        q: "Gratis? Apakah invoice saya disimpan?",
        a: "Gratis, tanpa daftar dan tanpa watermark. PDF dibuat di perangkat Anda dan isinya tidak dikirim ke server mana pun. Jika Anda mencentang “Ingat data saya”, browser menyimpan data usaha Anda dan nomor invoice berikutnya, tetapi tidak menyimpan invoicenya. Karena itu, simpan salinan setiap PDF.",
      },
    ],
    related: [],
  },
  badges: "Gratis · Tanpa daftar · Tanpa watermark · Terbilang otomatis · Bisa di HP",
  breadcrumbHome: "Beranda",
  howTo: {
    name: "Cara membuat invoice online",
    steps: [
      { name: "Pilih jenis invoice", text: "Jasa, penjualan barang, DP atau termin, tagihan bulanan, atau klien luar negeri. Judul dan baris yang disarankan ikut berubah." },
      { name: "Isi data Anda dan klien", text: "Data Anda di “Dari”, data klien di “Kepada”. Jika mau, unggah logo dan pilih warna." },
      { name: "Tulis rincian tagihan", text: "Satu baris untuk setiap jasa atau barang, dengan jumlah dan harga satuan. Diskon dan ongkos kirim punya kolom sendiri." },
      { name: "Periksa jatuh tempo dan rekening", text: "Jatuh tempo terisi 14 hari dari hari ini dan bisa diubah. Lengkapi bank, nomor rekening dan atas nama di “Cara pembayaran dan syarat”." },
      { name: "Unduh dan kirim PDF", text: "Periksa pratinjau dan terbilangnya, unduh PDF, lalu kirim lewat WhatsApp atau email. Setelah dibayar, buat kwitansinya dengan satu klik." },
    ],
  },
  mustIncludeTitle: "Isi invoice yang lengkap",
  mustIncludeIntro:
    "Tidak ada format resmi untuk invoice biasa, jadi setiap usaha boleh memakai desainnya sendiri. Agar klien membayar tanpa banyak bertanya, invoice yang baik memuat:",
  example: {
    title: "Contoh invoice freelance yang sudah diisi",
    intro: "Rina, desainer grafis lepas di Yogyakarta, menagih sebuah perusahaan untuk pekerjaan bulan Januari:",
    rows: [
      { label: "Desain logo, 3 alternatif, 2 kali revisi", value: "Rp3.500.000" },
      { label: "Desain kemasan (2 × Rp1.250.000)", value: "Rp2.500.000" },
      { label: "Total", value: "Rp6.000.000", strong: true },
    ],
    after: [
      "Di bawahnya tertulis “Terbilang: enam juta rupiah”, jatuh tempo 14 hari, dan rekening BCA atas nama Rina. Rina belum PKP, jadi invoicenya tanpa PPN.",
      "Karena Rina orang pribadi, perusahaan itu memotong PPh 21 saat membayar dan memberinya bukti potong. Invoicenya tetap ditulis Rp6.000.000. Invoice ini tidak perlu meterai. Kwitansinya nanti di atas Rp5.000.000, jadi kwitansi itulah yang terutang bea meterai Rp10.000.",
    ],
  },
  countries: {
    title: "PPN dan potongan pajak di invoice: ringkasan",
    intro: "Yang ditulis di invoice tergantung status pajak Anda dan siapa kliennya. Ini situasi yang paling sering:",
    headers: ["Situasi", "PPN di invoice", "Pajak yang dipotong klien", "Dokumen lain"],
    rows: [
      ["Freelancer orang pribadi, bukan PKP, klien perusahaan", "Tidak ada", "PPh 21, saat membayar", "Bukti potong dari klien, lalu kwitansi"],
      ["Usaha berbentuk CV atau PT, bukan PKP, jasa ke perusahaan", "Tidak ada", "PPh 23, 2% dari bruto (jasa tertentu dan sewa alat)", "Bukti potong PPh 23"],
      ["PKP, barang atau jasa biasa", "12% × DPP nilai lain 11/12, sama dengan 11% dari harga", "Tergantung jenis transaksi dan klien", "Faktur pajak dari Coretax"],
      ["Penjualan ke konsumen perorangan, bukan PKP", "Tidak ada", "Tidak dipotong", "Kwitansi atau nota setelah dibayar"],
      ["Klien di luar negeri", "Ada aturan khusus ekspor jasa bagi PKP; tanyakan konsultan pajak", "Bukan pajak Indonesia, tetapi negara klien bisa punya aturan sendiri", "Invoice berbahasa Inggris dan mata uang asing, jika diminta"],
    ],
    note: "Ringkasan umum. Kewajiban sebenarnya tergantung status Anda dan klien. Jasa konstruksi oleh pengusaha bersertifikat dikenai PPh final Pasal 4 ayat (2), bukan PPh 23.",
  },
  legal: {
    title: "Invoice, PPN dan bea meterai",
    paragraphs: [
      "Undang-undang tidak menetapkan format invoice komersial. Invoice adalah bukti tagihan yang disepakati kedua pihak, jadi yang penting isinya jelas dan cocok dengan penawaran, PO atau kontrak.",
      "PPN hanya boleh dipungut oleh Pengusaha Kena Pajak. PKP wajib membuat faktur pajak elektronik lewat Coretax untuk penyerahan yang dikenai PPN. Sejak 1 Januari 2025 tarif PPN 12%, dan untuk barang dan jasa yang bukan barang mewah dihitung dari DPP nilai lain sebesar 11/12 dari harga (PMK 131/2024). Hasilnya sama dengan 11% dari harga.",
      "Menurut UU Nomor 10 Tahun 2020, bea meterai Rp10.000 dikenakan pada dokumen yang menyebutkan penerimaan uang atau pelunasan utang dengan nilai lebih dari Rp5.000.000. Invoice yang hanya menagih tidak termasuk, tetapi kwitansi pembayarannya bisa termasuk. Halaman ini berisi informasi umum, bukan nasihat pajak atau hukum. Jika ragu, tanyakan konsultan pajak atau kantor pajak.",
    ],
  },
  faqTitle: "Pertanyaan yang sering diajukan",
  relatedTitle: "Dokumen lain",
  related: [
    { href: "/id/kwitansi-online", name: "Kwitansi online", desc: "Setelah invoice dibayar, buat kwitansinya dengan terbilang dan pengingat meterai." },
    { href: "/id/terbilang", name: "Terbilang rupiah", desc: "Ubah angka menjadi huruf untuk cek, kontrak atau akta, juga banyak angka sekaligus dari Excel." },
    { href: "/templates/invoice-template-excel", name: "Template invoice Excel (bahasa Inggris)", desc: "File Excel yang menghitung total, dengan buku catatan invoice dan status pembayaran." },
    { href: "/tools/quotation-generator", name: "Penawaran harga (bahasa Inggris)", desc: "Kirim harga dan masa berlaku penawaran sebelum mulai bekerja." },
  ],
};
