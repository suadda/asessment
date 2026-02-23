import { useLoaderData, useSearchParams } from 'react-router-dom';

export async function loader() {
  const res = await fetch('/data/indonesia_regions.json');
  if (!res.ok) throw new Response('Gagal memuat data wilayah', { status: 500 });
  return res.json();
}

const IconGlobe = () => (
  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="#2563eb" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const IconBuilding = () => (
  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V11l2-2 2 2v10M10 21V7l2-2 2 2v14M15 21V13l2-2 2 2v8"/>
  </svg>
);
const IconPin = () => (
  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconReset = () => (
  <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
    <path d="M3 3v5h5"/>
  </svg>
);
const IconChevron = () => (
  <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path d="M6 9l6 6 6-6"/>
  </svg>
);
const IconArrowDown = () => (
  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path d="M12 5v14M5 12l7 7 7-7"/>
  </svg>
);
const IconMap = () => (
  <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
    <path d="M9 20l-5.447-2.724A1 1 0 0 1 3 16.382V5.618a1 1 0 0 1 1.447-.894L9 7l6-3 5.447 2.724A1 1 0 0 1 21 7.618v10.764a1 1 0 0 1-1.447.894L15 17l-6 3z"/>
    <path d="M9 7v13M15 4v13"/>
  </svg>
);
const IconMapSmall = () => (
  <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 0 1 3 16.382V5.618a1 1 0 0 1 1.447-.894L9 7l6-3 5.447 2.724A1 1 0 0 1 21 7.618v10.764a1 1 0 0 1-1.447.894L15 17l-6 3z"/>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7v13M15 4v13"/>
  </svg>
);

export default function FilterPage() {
  const { provinces, regencies, districts } = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get('province') ?? '';
  const regencyId  = searchParams.get('regency')  ?? '';
  const districtId = searchParams.get('district') ?? '';

  const filteredRegencies = provinceId
    ? regencies.filter((r) => r.province_id === Number(provinceId))
    : [];

  const filteredDistricts = regencyId
    ? districts.filter((d) => d.regency_id === Number(regencyId))
    : [];

  const selectedProvince = provinces.find((p) => p.id === Number(provinceId));
  const selectedRegency  = regencies.find((r) => r.id === Number(regencyId));
  const selectedDistrict = districts.find((d) => d.id === Number(districtId));

  const handleProvinceChange = (e) => {
    const val = e.target.value;
    setSearchParams(val ? { province: val } : {});
  };

  const handleRegencyChange = (e) => {
    const val = e.target.value;
    setSearchParams(val
      ? { province: provinceId, regency: val }
      : { province: provinceId }
    );
  };

  const handleDistrictChange = (e) => {
    const val = e.target.value;
    setSearchParams(val
      ? { province: provinceId, regency: regencyId, district: val }
      : { province: provinceId, regency: regencyId }
    );
  };

  const handleReset = () => setSearchParams({});

  const breadcrumbs = [
    { label: 'Indonesia' },
    ...(selectedProvince ? [{ label: selectedProvince.name }] : []),
    ...(selectedRegency  ? [{ label: selectedRegency.name  }] : []),
    ...(selectedDistrict ? [{ label: selectedDistrict.name }] : []),
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">

      <header className="bg-white border-b border-slate-200 h-14 flex items-center px-6 gap-3 flex-shrink-0">
        <div className="flex items-center gap-2 font-bold text-sm text-slate-800">
          <IconGlobe />
          Frontend Assessment
        </div>

        <nav className="breadcrumb flex items-center gap-2 text-[13px]">
          {breadcrumbs.map((bc, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <span className="text-slate-300 text-[11px]">›</span>}
              <span className={
                i === breadcrumbs.length - 1
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-500'
              }>
                {bc.label}
              </span>
            </span>
          ))}
        </nav>
      </header>

      <div className="flex flex-1 overflow-hidden">

        <aside className="w-fit min-w-[200px] bg-white border-r border-slate-200 p-5 flex flex-col gap-5">
          <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
            Filter Wilayah
          </span>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Provinsi
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none flex">
                <IconMapSmall />
              </span>
              <select
                name="province"
                value={provinceId}
                onChange={handleProvinceChange}
                className="w-full appearance-none bg-slate-50 border-[1.5px] border-slate-200 rounded-lg py-2 pl-7 pr-6 text-[13px] font-medium text-slate-800 cursor-pointer focus:border-blue-500 focus:bg-white focus:outline-none transition-colors"
              >
                <option value="">Pilih Provinsi</option>
                {provinces.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <IconChevron />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Kota/Kabupaten
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none flex">
                <IconBuilding />
              </span>
              <select
                name="regency"
                value={regencyId}
                onChange={handleRegencyChange}
                disabled={!provinceId}
                className="w-full appearance-none bg-slate-50 border-[1.5px] border-slate-200 rounded-lg py-2 pl-7 pr-6 text-[13px] font-medium text-slate-800 cursor-pointer focus:border-blue-500 focus:bg-white focus:outline-none transition-colors disabled:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-100"
              >
                <option value="">Pilih Kota/Kab</option>
                {filteredRegencies.map((r) => (
                  <option key={r.id} value={r.id}>{r.name}</option>
                ))}
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <IconChevron />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Kecamatan
            </label>
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none flex">
                <IconPin />
              </span>
              <select
                name="district"
                value={districtId}
                onChange={handleDistrictChange}
                disabled={!regencyId}
                className="w-full appearance-none bg-slate-50 border-[1.5px] border-slate-200 rounded-lg py-2 pl-7 pr-6 text-[13px] font-medium text-slate-800 cursor-pointer focus:border-blue-500 focus:bg-white focus:outline-none transition-colors disabled:text-slate-400 disabled:cursor-not-allowed disabled:bg-slate-100"
              >
                <option value="">Pilih Kecamatan</option>
                {filteredDistricts.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <IconChevron />
              </span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-9 bg-white border-[2px] border-slate-200 rounded-lg py-2 px-3 text-[12px] font-semibold text-slate-500 tracking-wider hover:border-slate-300 hover:bg-slate-50 hover:text-slate-800 transition-all cursor-pointer"
          >
            <IconReset /> RESET
          </button>
        </aside>

        <main className="flex-1 flex items-center justify-center p-10">
          <div className="flex flex-col items-center max-w-lg w-full">

            {!selectedProvince ? (
              <div className="text-center text-slate-400">
                <div className="flex justify-center opacity-25 mb-3">
                  <IconMap />
                </div>
                <p className="text-[15px] font-medium">Pilih provinsi untuk memulai</p>
              </div>
            ) : (
              <>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-[11px] font-bold tracking-[0.15em] text-blue-500 uppercase opacity-70">
                    Provinsi
                  </span>
                  <h1 className="text-[52px] leading-none font-extrabold text-slate-900 text-center tracking-tight">
                    {selectedProvince.name}
                  </h1>
                </div>

                {selectedRegency && (
                  <>
                    <div className="flex justify-center text-slate-300 py-8">
                      <IconArrowDown />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-bold tracking-[0.15em] text-blue-500 uppercase opacity-70">
                        Kota / Kabupaten
                      </span>
                      <h2 className="text-[40px] leading-none font-extrabold text-slate-900 text-center tracking-tight">
                        {selectedRegency.name}
                      </h2>
                    </div>
                  </>
                )}

                {selectedDistrict && (
                  <>
                    <div className="flex justify-center text-slate-300 py-8">
                      <IconArrowDown />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-bold tracking-[0.15em] text-blue-500 uppercase opacity-70">
                        Kecamatan
                      </span>
                      <h3 className="text-[32px] leading-none font-extrabold text-slate-900 text-center tracking-tight">
                        {selectedDistrict.name}
                      </h3>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
{}