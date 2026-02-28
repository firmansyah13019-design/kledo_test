import { useState } from 'react';

// Types
type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};

// Dummy Data
const provinces: Province[] = [
  { id: 1, name: "Kepulauan Riau" },
  { id: 2, name: "DKI Jakarta" },
  { id: 3, name: "Bali" }
];

const regencies: Regency[] = [
  { id: 1, name: "Kota Batam", province_id: 1 },
  { id: 2, name: "Kota Tanjung Pinang", province_id: 1 },
  { id: 3, name: "Jakarta Selatan", province_id: 2 },
  { id: 4, name: "Jakarta Barat", province_id: 2 },
  { id: 5, name: "Kota Denpasar", province_id: 3 },
  { id: 6, name: "Badung", province_id: 3 }
];

const districts: District[] = [
  { id: 1, name: "Batam Kota", regency_id: 1 },
  { id: 2, name: "Batu Ampar", regency_id: 1 },
  { id: 3, name: "Belakang Padang", regency_id: 1 },
  { id: 4, name: "Bukit Bestari", regency_id: 2 },
  { id: 5, name: "Tanjung Pinang Barat", regency_id: 2 },
  { id: 6, name: "Tanjung Pinang Kota", regency_id: 2 }
];

// Komponen ini merangkum seluruh kebutuhan dalam satu halaman.
export default function FilterPage() {
  const [selectedProvinceId, setSelectedProvinceId] = useState<number>(0);
  const [selectedRegencyId, setSelectedRegencyId] = useState<number>(0);
  const [selectedDistrictId, setSelectedDistrictId] = useState<number>(0);

  const filteredRegencies = selectedProvinceId
    ? regencies.filter((r: Regency) => r.province_id === selectedProvinceId)
    : [];

  const filteredDistricts = selectedRegencyId
    ? districts.filter((d: District) => d.regency_id === selectedRegencyId)
    : [];

  const selectedProvince = provinces.find(p => p.id === selectedProvinceId);
  const selectedRegency = regencies.find(r => r.id === selectedRegencyId);
  const selectedDistrict = districts.find(d => d.id === selectedDistrictId);

  const handleProvinceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedProvinceId(value);
    setSelectedRegencyId(0);
    setSelectedDistrictId(0);
  };

  const handleRegencyChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedRegencyId(value);
    setSelectedDistrictId(0);
  };

  const handleDistrictChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(e.target.value);
    setSelectedDistrictId(value);
  };

  const handleReset = () => {
    setSelectedProvinceId(0);
    setSelectedRegencyId(0);
    setSelectedDistrictId(0);
  };

  return (
    <div className="flex min-h-screen min-w-screen bg-gray-50">
      <aside className="w-80 p-6 bg-white shadow">
        <h2 className="text-lg font-semibold mb-6">Frontend Assessment</h2>

        <h5 className="text-xs text-gray-500 font-semibold mb-6">Filter Wilayah</h5>

        <span className="text-sm uppercase text-black">Provinsi</span>
        <select
          name="province"
          value={selectedProvinceId || ""}
          onChange={handleProvinceChange}
          className="w-full border rounded px-3 py-2 mb-4"
        >
          <option value="">Pilih Provinsi</option>
          {provinces.map((p: Province) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <span className="text-sm uppercase text-black">Kota/Kabupaten</span>
        <select
          name="regency"
          value={selectedRegencyId || ""}
          onChange={handleRegencyChange}
          disabled={!selectedProvince}
          className="w-full border rounded px-3 py-2 mb-4"
        >
          <option value="">Pilih Kota/Kabupaten</option>
          {filteredRegencies.map((r: Regency) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>

        <span className="text-sm uppercase text-black">Kecamatan</span>
        <select
          name="district"
          value={selectedDistrictId || ""}
          onChange={handleDistrictChange}
          disabled={!selectedRegency}
          className="w-full border rounded px-3 py-2 mb-6"
        >
          <option value="">Pilih Kecamatan</option>
          {filteredDistricts.map((d: District) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleReset}
          className="w-full flex items-center justify-center gap-2
             border border-blue-500 text-blue-600
             rounded py-2 uppercase text-sm font-medium
             hover:bg-blue-50 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5h18l-7 8v5l-4 2v-7L3 5z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3l18 18"
            />
          </svg>

          Reset
        </button>
      </aside>

      <div className="flex-1">
        <div className="breadcrumb text-sm text-gray-500 mb-10 shadow flex items-center gap-2 p-4">
          Indonesia {'>'} &nbsp;
          {selectedProvince?.name}
          {selectedRegency && (
            <>
              {' > '}
              <span>{selectedRegency.name}</span>
            </>
          )}
          {selectedDistrict && (
            <>
              {' > '}
              <span className="text-blue-500">{selectedDistrict.name}</span>
            </>
          )}
        </div>

        <main className="text-center">
          <span className="text-sm uppercase text-blue-400">Provinsi</span><br></br>
          {selectedProvince && (
            <h1 className="text-4xl font-bold mb-10">{selectedProvince.name}</h1>
          )}
          <span className="text-sm uppercase text-blue-400">Kota / Kabupaten</span><br></br>
          {selectedRegency && (
            <h2 className="text-3xl font-semibold mb-10">{selectedRegency.name}</h2>
          )}
          <span className="text-sm uppercase text-blue-400">Kecamatan</span>
          {selectedDistrict && (
            <h3 className="text-2xl font-medium">{selectedDistrict.name}</h3>
          )}
        </main>
      </div>
    </div>
  );
}