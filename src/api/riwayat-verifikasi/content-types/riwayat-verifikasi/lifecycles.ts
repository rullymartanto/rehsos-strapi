/**
 * Auto-generate field "ringkasan" setiap kali riwayat-verifikasi
 * dibuat atau diubah, supaya tampilan di admin panel (List View,
 * dropdown relasi, dll) informatif — bukan documentId acak.
 *
 * Format: "<Level> - <Hasil> (<tanggal>)"
 * Contoh: "RT - Setuju (18 Jan 2026)"
 */

const labelLevel: Record<string, string> = {
  rt: 'RT',
  rw: 'RW',
  kelurahan: 'Kelurahan',
  kecamatan: 'Kecamatan',
  dinas: 'Dinas',
};

const labelHasil: Record<string, string> = {
  setuju: 'Setuju',
  tolak: 'Tolak',
  revisi: 'Revisi',
};

const bulanIndonesia = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

function buatRingkasan(data: {
  level_verifikasi?: string;
  hasil?: string;
  waktu?: string | Date;
}): string {
  const level = data.level_verifikasi ? labelLevel[data.level_verifikasi] ?? data.level_verifikasi : '-';
  const hasil = data.hasil ? labelHasil[data.hasil] ?? data.hasil : '-';

  let tanggal = '';
  if (data.waktu) {
    const d = new Date(data.waktu);
    if (!isNaN(d.getTime())) {
      tanggal = ` (${d.getDate()} ${bulanIndonesia[d.getMonth()]} ${d.getFullYear()})`;
    }
  }

  return `${level} - ${hasil}${tanggal}`;
}

export default {
  beforeCreate(event: any) {
    const { data } = event.params;
    data.ringkasan = buatRingkasan(data);
  },

  beforeUpdate(event: any) {
    const { data } = event.params;
    // Hanya regenerate kalau ada field relevan yang berubah
    if (data.level_verifikasi || data.hasil || data.waktu) {
      data.ringkasan = buatRingkasan(data);
    }
  },
};
