"use client";
import AnimateIn, { AnimateStagger, AnimateItem } from "@/components/AnimateIn";

const pengalaman = [
  {
    tahun: "2019 – 2024",
    jabatan: "Anggota DPRD Provinsi Jawa Timur",
    tempat: "Fraksi PDI Perjuangan, Surabaya",
    deskripsi: ["Advokasi Dampak Corona Virus", "Advokasi Pupuk Petani", "Advokasi Harga Sembako"],
  },
  {
    tahun: "2014 – 2019",
    jabatan: "Anggota DPRD Provinsi Jawa Timur",
    tempat: "Fraksi PDI Perjuangan, Surabaya",
    deskripsi: ["Advokasi Perda HIV AIDS dan Perda Perlindungan Tenaga Kerja", "Advokasi Bidang Pendidikan, Kesehatan dan Tenaga Kerja"],
  },
];

const pendidikan = [
  { tahun: "2020 – 2024", gelar: "Magister Hukum Pembangunan", institusi: "Universitas Airlangga" },
  { tahun: "1992 – 1998", gelar: "Sarjana Teknik Lingkungan", institusi: "ITS Surabaya" },
  { tahun: "1989 – 1992", gelar: "Lulus", institusi: "SMAN 5 Surabaya" },
  { tahun: "1986 – 1989", gelar: "Lulus", institusi: "SMPN 1 Surabaya" },
  { tahun: "1980 – 1986", gelar: "Lulus", institusi: "SDN Ketabang 5 Surabaya" },
  { tahun: "1978 – 1980", gelar: "Lulus", institusi: "TK Kristus Raja Surabaya" },
];

const organisasiPartai = [
  { tahun: "2025 – 2030", jabatan: "Bendahara DPC PDI Perjuangan Kota Surabaya", deskripsi: "Bertanggung jawab terkait pengelolaan keuangan partai secara menyeluruh (penerimaan, pengeluaran, penyimpanan), pelaporan keuangan, menjaga integritas dan transparansi sesuai AD/ART dan amanah partai, mulai dari tingkat kota hingga ranting." },
  { tahun: "2019 – 2025", jabatan: "Buruh Petani dan Nelayan DPC PDI Perjuangan Kota Surabaya", deskripsi: "Mengkonsolidasi kantong suara basis buruh, petani dan nelayan di Surabaya. Advokasi Kebijakan isu buruh, Petani dan Nelayan." },
  { tahun: "2015 – 2019", jabatan: "Wakil Bendahara DPC PDI Perjuangan Kota Surabaya", deskripsi: "Membantu tugas bendahara DPC." },
  { tahun: "2016 – 2019", jabatan: "Sekretaris Komite Kesehatan, Perempuan & Anak — DPP PDI Perjuangan", deskripsi: "Membantu tugas Ketua DPP Kesehatan Perempuan dan Anak DPP PDI Perjuangan." },
  { tahun: "2013 – 2019", jabatan: "Bendahara Taruna Merah Putih Jawa Timur", deskripsi: "Organisasi Sayap Partai." },
  { tahun: "2010 – 2015", jabatan: "Ketua Departemen Kesehatan DPD PDI Perjuangan Jawa Timur", deskripsi: "Membantu tugas Ketua Bidang Kesehatan Perempuan dan Anak." },
  { tahun: "2008 – 2013", jabatan: "Ketua Bidang Lingkungan Hidup Taruna Merah Putih Jawa Timur", deskripsi: "Organisasi Sayap Partai, menangani isu Lingkungan Hidup dan anak muda." },
  { tahun: "2005 – 2010", jabatan: "Anggota Departemen Pemberdayaan Perempuan DPD PDI Perjuangan Jawa Timur", deskripsi: "Membantu tugas Ketua Bidang Pemberdayaan Perempuan." },
  { tahun: "2004 – Sekarang", jabatan: "Anggota PDI Perjuangan" },
];

const organisasiKemasyarakatan = [
  { tahun: "2021 – 2027", jabatan: "Pembina Pemuda Katolik Komda Jatim", deskripsi: "Ormas kepemudaan berbasis agama katolik untuk anak muda usia 17 th ke atas. Diakui oleh Negara dan otoritas Gereja. Wilayah kerja se-Jawa Timur dengan 20 cabang kota/kab." },
  { tahun: "2015 – 2021", jabatan: "Ketua Pemuda Katolik Komda Jatim", deskripsi: "Ormas kepemudaan berbasis agama katolik untuk anak muda usia 17 th ke atas. Wilayah kerja se-Jawa Timur dengan 20 cabang kota/kab." },
  { tahun: "2017 – 2024", jabatan: "Ketua LP3KD Jawa Timur", deskripsi: "Lembaga Pembinaan dan Pengembangan Pesta Paduan Suara Gerejani (PESPARANI) Katolik Daerah Jawa Timur. Capaian: Meraih Gold di Pesparani I di Ambon." },
  { tahun: "2019 – 2021", jabatan: "Ketua Bidang Koperasi dan Ekonomi Kreatif — Pengurus Pusat Pemuda Katolik", deskripsi: "Wilayah kerja seluruh Indonesia. Membidangi koperasi dan ekonomi kreatif termasuk yang berbasis revolusi industri 4.0." },
  { tahun: "2015 – Sekarang", jabatan: "Anggota Roemah Bhinneka", deskripsi: "Komunitas lintas agama dan kepercayaan wilayah Jawa Timur." },
  { tahun: "2015 – Sekarang", jabatan: "Penasihat BPJS Watch Jawa Timur", deskripsi: "Relawan pemantau kinerja BPJS dan para pemberi layanan mulai faskes 1 sampai faskes lanjutan. Wilayah kerja se-Jawa Timur dengan 5 cabang kota/kab." },
  { tahun: "2017 – Sekarang", jabatan: "Bidang Media dan Informasi IKA TL ITS Pusat", deskripsi: "Ikatan Alumni Teknik Lingkungan ITS Pusat." },
];

const organisasiKampus = [
  { tahun: "1995 – 1996", jabatan: "Ketua 2 PSM ITS", deskripsi: "Unit Kegiatan Mahasiswa: Paduan Suara Mahasiswa ITS, Surabaya." },
  { tahun: "1994 – 1995", jabatan: "Senat Fakultas Teknik Sipil dan Perencanaan ITS" },
  { tahun: "1993 – 1994", jabatan: "Himpunan Mahasiswa Teknik Lingkungan ITS" },
  { tahun: "1990 – 1992", jabatan: "Ketua Bidang Organisasi PASSAKAS", deskripsi: "Persatuan Siswa Siswi Katolik SMA Se-Surabaya." },
  { tahun: "1989 – 1992", jabatan: "Ketua Bidang Organisasi GP Christ", deskripsi: "Gabungan Pelajar Katolik se Paroki Kristus Raja." },
  { tahun: "1988 – 1993", jabatan: "Sekretaris Legio Maria", deskripsi: "Kelompok Kerasulan Awam yang melayani Gereja Katolik secara sukarela." },
];

function TimelineItem({ tahun, jabatan, tempat, deskripsi }: { tahun: string; jabatan: string; tempat?: string; deskripsi?: string | string[] }) {
  return (
    <div className="relative pl-8 pb-8 border-l-2 border-brand-red/20 last:pb-0">
      <div className="absolute left-0 top-0 -translate-x-1/2 w-3 h-3 rounded-full bg-brand-red" />
      <span className="inline-block text-brand-red font-heading font-bold text-xs tracking-widest uppercase mb-1">{tahun}</span>
      <h3 className="font-heading text-lg font-bold text-brand-charcoal">{jabatan}</h3>
      {tempat && <p className="text-brand-charcoal/50 text-sm mt-0.5">{tempat}</p>}
      {deskripsi && (
        Array.isArray(deskripsi)
          ? <ul className="mt-2 space-y-1">{deskripsi.map((d, i) => <li key={i} className="text-brand-charcoal/60 text-sm flex gap-2"><span className="text-brand-red/60">•</span>{d}</li>)}</ul>
          : <p className="mt-2 text-brand-charcoal/60 text-sm leading-relaxed">{deskripsi}</p>
      )}
    </div>
  );
}

export default function Tentang() {
  return (<>
    <section className="relative h-[50vh] min-h-[400px] hero-gradient flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-brand-navy/30" />
      <div className="relative z-10 text-center px-4">
        <h1 className="font-heading text-[clamp(2.25rem,5vw,5rem)] leading-[1.1] font-extrabold text-white mb-4">Tentang Agatha</h1>
        <p className="text-white/70 text-lg">Bendahara DPC PDI Perjuangan Kota Surabaya</p>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="container-site mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimateIn variant="fadeLeft">
            <h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal mb-6">Perjalanan & Pengabdian</h2>
            <div className="text-brand-charcoal/80 leading-relaxed space-y-4 text-lg">
              <p>Lahir di Surabaya, 16 Oktober 1973. Agatha Retnosari, S.T. adalah politisi PDI Perjuangan yang mendedikasikan dirinya untuk melayani masyarakat Surabaya dan Jawa Timur.</p>
              <p>Alumnus Teknik Lingkungan ITS dan Magister Hukum Pembangunan UNAIR. Sebagai mantan Anggota Komisi B DPRD Provinsi Jawa Timur, Agatha fokus pada isu UMKM, koperasi, pariwisata, dan ekonomi kerakyatan. Kini, ia menjabat sebagai <strong>Bendahara DPC PDI Perjuangan Kota Surabaya</strong>.</p>
              <p>Dikenal sebagai sosok yang energik dan dekat dengan rakyat, Agatha rutin turun ke lapangan untuk menyerap aspirasi, menggelar pelatihan UMKM, dan memperjuangkan hak-hak perempuan serta penyandang disabilitas.</p>
            </div>
          </AnimateIn>
          <AnimateIn variant="fadeRight">
            <div className="relative overflow-hidden">
              <div className="rounded-2xl overflow-hidden shadow-2xl"><img src="/images/profile-about.jpeg" alt="Agatha Retnosari" className="w-full h-auto object-cover" /></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-red/10 rounded-2xl -z-10" />
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>

    <section className="section-padding bg-brand-cream">
      <div className="container-site mx-auto">
        <AnimateIn><h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Visi & Misi</h2><p className="text-brand-charcoal/60 text-center mb-16 max-w-xl mx-auto">Prinsip dan komitmen dalam mengabdi untuk masyarakat.</p></AnimateIn>
        <AnimateIn delay={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card p-8 cursor-default"><h3 className="font-heading text-xl font-bold text-brand-charcoal mb-3">Visi</h3><p className="text-brand-charcoal/70 leading-relaxed">Mewujudkan masyarakat Surabaya dan Jawa Timur yang sejahtera, mandiri secara ekonomi, dan berkeadilan melalui kebijakan yang berpihak pada rakyat kecil.</p></div>
            <div className="card p-8 cursor-default"><h3 className="font-heading text-xl font-bold text-brand-charcoal mb-3">Misi</h3><ul className="text-brand-charcoal/70 space-y-3"><li className="flex gap-3"><span className="text-brand-red">•</span> Mendorong pemberdayaan UMKM dan ekonomi kerakyatan</li><li className="flex gap-3"><span className="text-brand-red">•</span> Memperjuangkan akses kesehatan merata untuk semua</li><li className="flex gap-3"><span className="text-brand-red">•</span> Mengadvokasi pendidikan inklusif dan berkualitas</li><li className="flex gap-3"><span className="text-brand-red">•</span> Membela hak-hak perempuan dan penyandang disabilitas</li></ul></div>
          </div>
        </AnimateIn>
      </div>
    </section>

    {/* Riwayat Pekerjaan */}
    <section className="section-padding bg-white">
      <div className="container-site mx-auto max-w-3xl">
        <AnimateIn>
          <h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Riwayat Pekerjaan</h2>
          <p className="text-brand-charcoal/60 text-center mb-16">Pengabdian di DPRD Provinsi Jawa Timur.</p>
        </AnimateIn>
        <AnimateStagger className="space-y-0" delay={0.12}>
          {pengalaman.map((item, i) => (
            <AnimateItem key={i}>
              <TimelineItem {...item} />
            </AnimateItem>
          ))}
        </AnimateStagger>
      </div>
    </section>

    {/* Riwayat Pendidikan */}
    <section className="section-padding bg-brand-cream">
      <div className="container-site mx-auto max-w-3xl">
        <AnimateIn>
          <h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Riwayat Pendidikan</h2>
          <p className="text-brand-charcoal/60 text-center mb-16">Jenjang pendidikan formal.</p>
        </AnimateIn>
        <AnimateStagger className="space-y-0" delay={0.1}>
          {pendidikan.map((item, i) => (
            <AnimateItem key={i}>
              <TimelineItem tahun={item.tahun} jabatan={`${item.gelar} — ${item.institusi}`} />
            </AnimateItem>
          ))}
        </AnimateStagger>
      </div>
    </section>

    {/* Riwayat Organisasi */}
    <section className="section-padding bg-white">
      <div className="container-site mx-auto max-w-3xl">
        <AnimateIn>
          <h2 className="font-heading text-[clamp(1.75rem,3vw,3rem)] leading-tight font-bold text-brand-charcoal text-center mb-4">Riwayat Organisasi</h2>
          <p className="text-brand-charcoal/60 text-center mb-16">Kiprah di partai, organisasi kemasyarakatan, dan keagamaan.</p>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <h3 className="font-heading text-xl font-bold text-brand-red mb-8 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-brand-red/30 flex-shrink-0" />Partai
          </h3>
        </AnimateIn>
        <AnimateStagger className="space-y-0 mb-16" delay={0.08}>
          {organisasiPartai.map((item, i) => (
            <AnimateItem key={i}>
              <TimelineItem {...item} />
            </AnimateItem>
          ))}
        </AnimateStagger>

        <AnimateIn delay={0.1}>
          <h3 className="font-heading text-xl font-bold text-brand-red mb-8 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-brand-red/30 flex-shrink-0" />Kemasyarakatan & Keagamaan
          </h3>
        </AnimateIn>
        <AnimateStagger className="space-y-0 mb-16" delay={0.08}>
          {organisasiKemasyarakatan.map((item, i) => (
            <AnimateItem key={i}>
              <TimelineItem {...item} />
            </AnimateItem>
          ))}
        </AnimateStagger>

        <AnimateIn delay={0.1}>
          <h3 className="font-heading text-xl font-bold text-brand-red mb-8 flex items-center gap-3">
            <span className="w-8 h-0.5 bg-brand-red/30 flex-shrink-0" />Kampus & Sekolah
          </h3>
        </AnimateIn>
        <AnimateStagger className="space-y-0" delay={0.08}>
          {organisasiKampus.map((item, i) => (
            <AnimateItem key={i}>
              <TimelineItem {...item} />
            </AnimateItem>
          ))}
        </AnimateStagger>
      </div>
    </section>
  </>);
}
