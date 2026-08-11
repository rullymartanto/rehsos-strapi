/**
 * Seed script — isi 10 data dummy ke tiap content-type, urut sesuai
 * relasi: wilayah -> program-bantuan -> penerima -> pengajuan
 * -> riwayat-verifikasi -> audit-log.
 *
 * Cara pakai:
 *   1. Copy file ini ke scripts/seed.ts di root project Strapi kamu.
 *   2. Pastikan folder "scripts" sudah di-exclude dari tsconfig.json.
 *   3. npm install -D ts-node (kalau belum ada)
 *   4. npx ts-node scripts/seed.ts
 *
 * Aman dijalankan berkali-kali untuk wilayah/program-bantuan/penerima
 * (dicek dulu sebelum create). pengajuan/riwayat-verifikasi/audit-log
 * akan selalu menambah 10 baru setiap run.
 */

import { compileStrapi, createStrapi } from '@strapi/strapi';

async function seed() {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();

  try {
    // ---------------------------------------------------------------
    // 1. WILAYAH
    // ---------------------------------------------------------------
    type LevelWilayah = 'provinsi' | 'kabupaten_kota' | 'kecamatan' | 'kelurahan_desa';
    const dataWilayah: { nama: string; level: LevelWilayah; kode_wilayah: string }[] = [
      { nama: 'Jawa Barat', level: 'provinsi', kode_wilayah: 'PROV-32' },
      { nama: 'Kabupaten Bandung', level: 'kabupaten_kota', kode_wilayah: 'KAB-3204' },
      { nama: 'Kecamatan Baleendah', level: 'kecamatan', kode_wilayah: 'KEC-320406' },
      { nama: 'Kelurahan Andir', level: 'kelurahan_desa', kode_wilayah: 'KEL-3204062001' },
      { nama: 'Kelurahan Baleendah', level: 'kelurahan_desa', kode_wilayah: 'KEL-3204062002' },
      { nama: 'Kecamatan Dayeuhkolot', level: 'kecamatan', kode_wilayah: 'KEC-320407' },
      { nama: 'Kelurahan Cangkuang Kulon', level: 'kelurahan_desa', kode_wilayah: 'KEL-3204072001' },
      { nama: 'Kelurahan Sukapura', level: 'kelurahan_desa', kode_wilayah: 'KEL-3204072002' },
      { nama: 'Kabupaten Bandung Barat', level: 'kabupaten_kota', kode_wilayah: 'KAB-3217' },
      { nama: 'Kecamatan Lembang', level: 'kecamatan', kode_wilayah: 'KEC-321701' },
    ];

    const wilayah: Record<string, string> = {};
    for (const w of dataWilayah) {
      const existing = await app.documents('api::wilayah.wilayah').findFirst({
        filters: { kode_wilayah: w.kode_wilayah },
      });
      const doc = existing ?? (await app.documents('api::wilayah.wilayah').create({ data: w }));
      wilayah[w.kode_wilayah] = doc.documentId;
    }
    console.log(`Wilayah diisi: ${dataWilayah.length}`);

    // ---------------------------------------------------------------
    // 2. PROGRAM BANTUAN
    // ---------------------------------------------------------------
    type JenisProgram = 'tunai' | 'sembako' | 'pendidikan' | 'kesehatan' | 'lainnya';
    const dataProgram: {
      nama_program: string;
      jenis: JenisProgram;
      nominal: number;
      bentuk_bantuan: string;
      periode_mulai: string;
      periode_selesai: string;
      kuota: number;
    }[] = [
      { nama_program: 'Bantuan Langsung Tunai 2026', jenis: 'tunai', nominal: 600000, bentuk_bantuan: 'Transfer bank', periode_mulai: '2026-01-01', periode_selesai: '2026-12-31', kuota: 500 },
      { nama_program: 'Program Sembako Murah', jenis: 'sembako', nominal: 200000, bentuk_bantuan: 'Paket sembako', periode_mulai: '2026-01-01', periode_selesai: '2026-06-30', kuota: 300 },
      { nama_program: 'Bantuan Pendidikan Anak', jenis: 'pendidikan', nominal: 1000000, bentuk_bantuan: 'Transfer bank', periode_mulai: '2026-01-01', periode_selesai: '2026-12-31', kuota: 150 },
      { nama_program: 'Jaminan Kesehatan Warga', jenis: 'kesehatan', nominal: 0, bentuk_bantuan: 'Kartu jaminan kesehatan', periode_mulai: '2026-01-01', periode_selesai: '2026-12-31', kuota: 400 },
      { nama_program: 'Bantuan Renovasi Rumah', jenis: 'lainnya', nominal: 5000000, bentuk_bantuan: 'Transfer bank', periode_mulai: '2026-02-01', periode_selesai: '2026-11-30', kuota: 50 },
      { nama_program: 'Subsidi Bahan Bakar Nelayan', jenis: 'lainnya', nominal: 300000, bentuk_bantuan: 'Voucher BBM', periode_mulai: '2026-01-01', periode_selesai: '2026-12-31', kuota: 100 },
      { nama_program: 'Bantuan Balita Stunting', jenis: 'kesehatan', nominal: 150000, bentuk_bantuan: 'Paket gizi', periode_mulai: '2026-01-01', periode_selesai: '2026-12-31', kuota: 200 },
      { nama_program: 'Beasiswa Yatim Piatu', jenis: 'pendidikan', nominal: 1200000, bentuk_bantuan: 'Transfer bank', periode_mulai: '2026-01-01', periode_selesai: '2026-12-31', kuota: 80 },
      { nama_program: 'Bantuan Lansia Terlantar', jenis: 'tunai', nominal: 400000, bentuk_bantuan: 'Transfer bank', periode_mulai: '2026-01-01', periode_selesai: '2026-12-31', kuota: 120 },
      { nama_program: 'Program Padat Karya', jenis: 'tunai', nominal: 800000, bentuk_bantuan: 'Upah harian', periode_mulai: '2026-03-01', periode_selesai: '2026-08-31', kuota: 250 },
    ];

    const programBantuan: string[] = [];
    for (const p of dataProgram) {
      const existing = await app.documents('api::program-bantuan.program-bantuan').findFirst({
        filters: { nama_program: p.nama_program },
      });
      const doc = existing ?? (await app.documents('api::program-bantuan.program-bantuan').create({ data: p }));
      programBantuan.push(doc.documentId);
    }
    console.log(`Program bantuan diisi: ${dataProgram.length}`);

    // ---------------------------------------------------------------
    // 3. PENERIMA
    // ---------------------------------------------------------------
    type JenisKelamin = 'laki_laki' | 'perempuan';
    type StatusEkonomi = 'miskin' | 'hampir_miskin' | 'rentan_miskin' | 'lainnya';
    type StatusVerifikasi =
      | 'draf'
      | 'diajukan'
      | 'diverifikasi_rt_rw'
      | 'diverifikasi_kelurahan'
      | 'disetujui'
      | 'ditolak';

    const kodeKelurahan = Object.keys(wilayah).filter((k) => k.startsWith('KEL-'));
    const dataPenerima: {
      nama_lengkap: string;
      nik: string;
      no_kk: string;
      tanggal_lahir: string;
      jenis_kelamin: JenisKelamin;
      alamat: string;
      status_ekonomi: StatusEkonomi;
      status_verifikasi: StatusVerifikasi;
    }[] = [
      { nama_lengkap: 'Siti Nurhaliza', nik: '3204060101900001', no_kk: '3204060101900101', tanggal_lahir: '1990-01-01', jenis_kelamin: 'perempuan', alamat: 'Jl. Andir No. 12', status_ekonomi: 'miskin', status_verifikasi: 'disetujui' },
      { nama_lengkap: 'Ahmad Fauzi', nik: '3204060202880002', no_kk: '3204060202880102', tanggal_lahir: '1988-02-02', jenis_kelamin: 'laki_laki', alamat: 'Jl. Baleendah Raya No. 5', status_ekonomi: 'hampir_miskin', status_verifikasi: 'diajukan' },
      { nama_lengkap: 'Dewi Kartika', nik: '3204070303920003', no_kk: '3204070303920103', tanggal_lahir: '1992-03-03', jenis_kelamin: 'perempuan', alamat: 'Jl. Cangkuang Kulon No. 8', status_ekonomi: 'miskin', status_verifikasi: 'diverifikasi_kelurahan' },
      { nama_lengkap: 'Budi Santoso', nik: '3204070404850004', no_kk: '3204070404850104', tanggal_lahir: '1985-04-04', jenis_kelamin: 'laki_laki', alamat: 'Jl. Sukapura No. 21', status_ekonomi: 'rentan_miskin', status_verifikasi: 'draf' },
      { nama_lengkap: 'Rina Marlina', nik: '3204060505950005', no_kk: '3204060505950105', tanggal_lahir: '1995-05-05', jenis_kelamin: 'perempuan', alamat: 'Jl. Andir No. 33', status_ekonomi: 'miskin', status_verifikasi: 'disetujui' },
      { nama_lengkap: 'Agus Setiawan', nik: '3217010606870006', no_kk: '3217010606870106', tanggal_lahir: '1987-06-06', jenis_kelamin: 'laki_laki', alamat: 'Jl. Lembang Raya No. 15', status_ekonomi: 'hampir_miskin', status_verifikasi: 'diverifikasi_rt_rw' },
      { nama_lengkap: 'Wati Suryani', nik: '3204060707910007', no_kk: '3204060707910107', tanggal_lahir: '1991-07-07', jenis_kelamin: 'perempuan', alamat: 'Jl. Baleendah No. 40', status_ekonomi: 'miskin', status_verifikasi: 'ditolak' },
      { nama_lengkap: 'Hendra Gunawan', nik: '3204070808890008', no_kk: '3204070808890108', tanggal_lahir: '1989-08-08', jenis_kelamin: 'laki_laki', alamat: 'Jl. Cangkuang Kulon No. 2', status_ekonomi: 'rentan_miskin', status_verifikasi: 'diajukan' },
      { nama_lengkap: 'Yuli Astuti', nik: '3204070909930009', no_kk: '3204070909930109', tanggal_lahir: '1993-09-09', jenis_kelamin: 'perempuan', alamat: 'Jl. Sukapura No. 9', status_ekonomi: 'miskin', status_verifikasi: 'disetujui' },
      { nama_lengkap: 'Dedi Kurniawan', nik: '3217011010860010', no_kk: '3217011010860110', tanggal_lahir: '1986-10-10', jenis_kelamin: 'laki_laki', alamat: 'Jl. Lembang No. 27', status_ekonomi: 'hampir_miskin', status_verifikasi: 'draf' },
    ];

    const penerima: string[] = [];
    for (let i = 0; i < dataPenerima.length; i++) {
      const p = dataPenerima[i];
      const kode = kodeKelurahan[i % kodeKelurahan.length];
      const existing = await app.documents('api::penerima.penerima').findFirst({
        filters: { nik: p.nik },
      });
      const doc =
        existing ??
        (await app.documents('api::penerima.penerima').create({
          data: { ...p, wilayah: wilayah[kode] },
        }));
      penerima.push(doc.documentId);
    }
    console.log(`Penerima diisi: ${dataPenerima.length}`);

    // ---------------------------------------------------------------
    // 4. PENGAJUAN
    // ---------------------------------------------------------------
    type StatusPengajuan = 'diajukan' | 'ditinjau' | 'disetujui' | 'ditolak' | 'disalurkan';
    const statusList: StatusPengajuan[] = ['diajukan', 'ditinjau', 'disetujui', 'ditolak', 'disalurkan'];

    const pengajuan: string[] = [];
    for (let i = 0; i < 10; i++) {
      const idPenerima = penerima[i % penerima.length];
      const idProgram = programBantuan[i % programBantuan.length];
      const status = statusList[i % statusList.length];
      const nomorReferensi = `PENG-2026-${String(i + 1).padStart(5, '0')}`;

      const doc = await app.documents('api::pengajuan.pengajuan').create({
        data: {
          nomor_referensi: nomorReferensi,
          penerima: idPenerima,
          program_bantuan: idProgram,
          status_pengajuan: status,
          tanggal_pengajuan: `2026-0${(i % 6) + 1}-15`,
          tanggal_disetujui: status === 'disetujui' || status === 'disalurkan' ? `2026-0${(i % 6) + 1}-20` : undefined,
          tanggal_disalurkan: status === 'disalurkan' ? `2026-0${(i % 6) + 1}-25` : undefined,
          catatan_verifikator: `Catatan tinjauan untuk pengajuan #${i + 1}`,
        },
      });
      pengajuan.push(doc.documentId);
    }
    console.log(`Pengajuan diisi: ${pengajuan.length}`);

    // ---------------------------------------------------------------
    // 5. RIWAYAT VERIFIKASI
    // ---------------------------------------------------------------
    type LevelVerifikasi = 'rt' | 'rw' | 'kelurahan' | 'kecamatan' | 'dinas';
    type HasilVerifikasi = 'setuju' | 'tolak' | 'revisi';
    const levelList: LevelVerifikasi[] = ['rt', 'rw', 'kelurahan', 'kecamatan', 'dinas'];
    const hasilList: HasilVerifikasi[] = ['setuju', 'tolak', 'revisi'];

    // verifikator required — cari user pertama yang ada
    let idVerifikator: number | string | null = null;
    const anyUser = await app.query('plugin::users-permissions.user').findOne({});
    if (anyUser) {
      idVerifikator = anyUser.id;
    } else {
      console.warn(
        'Tidak ada user ditemukan di plugin::users-permissions.user — field verifikator ' +
          'wajib diisi. Buat minimal satu user dulu (lewat admin panel atau ' +
          '/api/auth/local/register) sebelum menjalankan bagian riwayat-verifikasi dan ' +
          'audit-log dari seed ini.'
      );
    }

    let jumlahRiwayat = 0;
    if (idVerifikator) {
      for (let i = 0; i < 10; i++) {
        const idPengajuan = pengajuan[i % pengajuan.length];
        await app.documents('api::riwayat-verifikasi.riwayat-verifikasi').create({
          data: {
            pengajuan: idPengajuan,
            level_verifikasi: levelList[i % levelList.length],
            verifikator: idVerifikator,
            hasil: hasilList[i % hasilList.length],
            catatan: `Verifikasi tingkat ${levelList[i % levelList.length]} untuk pengajuan #${i + 1}`,
            waktu: `2026-0${(i % 6) + 1}-18T09:00:00.000Z`,
          },
        });
        jumlahRiwayat++;
      }
    }
    console.log(`Riwayat verifikasi diisi: ${jumlahRiwayat}`);

    // ---------------------------------------------------------------
    // 6. AUDIT LOG
    // ---------------------------------------------------------------
    type AksiAudit = 'buat' | 'ubah' | 'hapus' | 'lihat_data_sensitif';
    const aksiList: AksiAudit[] = ['buat', 'ubah', 'hapus', 'lihat_data_sensitif'];

    let jumlahAudit = 0;
    if (idVerifikator) {
      for (let i = 0; i < 10; i++) {
        await app.documents('api::audit-log.audit-log').create({
          data: {
            pengguna: idVerifikator,
            aksi: aksiList[i % aksiList.length],
            entitas: 'api::penerima.penerima',
            id_entitas: penerima[i % penerima.length],
            data_lama: i % 2 === 0 ? { status_verifikasi: 'draf' } : undefined,
            data_baru: { status_verifikasi: 'diajukan' },
            alamat_ip: `10.0.0.${i + 1}`,
          },
        });
        jumlahAudit++;
      }
    }
    console.log(`Audit log diisi: ${jumlahAudit}`);

    console.log('\nSeeding selesai.');
  } catch (err) {
    console.error('Seeding gagal:', err);
  } finally {
    await app.destroy();
    process.exit(0);
  }
}

seed();
