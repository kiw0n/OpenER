const hospitalStatus = [
  {
    name: '서울중앙권역응급의료센터',
    area: '중구',
    status: '수용 가능',
    congestion: 42,
    beds: '4 / 18',
    icu: '2',
    specialist: '심장내과 대기',
    equipment: ['CT', 'ICU', '수술실'],
    updated: '방금 전',
  },
  {
    name: '마포세브란스병원',
    area: '마포구',
    status: '제한적 가능',
    congestion: 71,
    beds: '2 / 14',
    icu: '1',
    specialist: '신경과 호출',
    equipment: ['CT', 'ICU'],
    updated: '2분 전',
  },
  {
    name: '강서권 응급의료센터',
    area: '강서구',
    status: '수용 가능',
    congestion: 58,
    beds: '5 / 20',
    icu: '대기',
    specialist: '외상센터 가능',
    equipment: ['CT', '외상'],
    updated: '3분 전',
  },
  {
    name: '서부응급의료센터',
    area: '은평구',
    status: '수용 불가',
    congestion: 96,
    beds: '0 / 12',
    icu: '0',
    specialist: '전문의 부재',
    equipment: ['CT 점검'],
    updated: '5분 전',
  },
]

const summary = [
  ['수용 가능 병원', '2곳', 'bg-emerald-50 text-emerald-700 border-emerald-200'],
  ['제한적 가능', '1곳', 'bg-amber-50 text-amber-700 border-amber-200'],
  ['수용 불가', '1곳', 'bg-red-50 text-red-700 border-red-200'],
  ['평균 이송 시간', '16분', 'bg-cyan-50 text-cyan-700 border-cyan-200'],
]

function statusClasses(status) {
  if (status === '수용 가능') {
    return 'bg-emerald-100 text-emerald-700 border-emerald-200'
  }

  if (status === '제한적 가능') {
    return 'bg-amber-100 text-amber-700 border-amber-200'
  }

  return 'bg-red-100 text-red-700 border-red-200'
}

function DashboardPage({ onBack, onShowLogs }) {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="border-b border-slate-800 bg-slate-950 px-5 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex size-3 rounded-full bg-emerald-400"></span>
            </span>
            <div>
              <p className="text-sm font-black text-emerald-300">HOSPITAL CAPACITY DASHBOARD</p>
              <p className="text-xs font-semibold text-slate-500">실시간 병원 수용 현황 · 더미 데이터</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              className="rounded-md border border-slate-700 px-3 py-2 text-xs font-bold text-slate-300 transition hover:border-emerald-400 hover:text-emerald-200"
              onClick={onBack}
              type="button"
            >
              추천 결과로
            </button>
            <button
              className="rounded-md bg-emerald-400 px-3 py-2 text-xs font-bold text-emerald-950 transition hover:bg-emerald-300"
              onClick={onShowLogs}
              type="button"
            >
              이송 로그 보기
            </button>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-6">
        <header className="grid gap-5 rounded-lg border border-slate-800 bg-slate-900 p-6 shadow-2xl shadow-slate-950/50 lg:grid-cols-[1fr_0.55fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-emerald-300">STEP 04 · 병원 현황 대시보드</p>
            <h1 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">
              응급실 수용 현황 관제
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-400">
              병상, 혼잡도, 전문의, CT·ICU 등 핵심 자원을 한 화면에서 비교해
              이송 가능성을 빠르게 판단합니다.
            </p>
          </div>
          <div className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-4">
            <p className="text-xs font-bold text-emerald-200">추천 이송 대상</p>
            <p className="mt-1 text-xl font-black text-white">서울중앙권역응급의료센터</p>
            <p className="mt-2 text-sm font-semibold text-emerald-200">예상 이송 12분 · 병상 4개</p>
          </div>
        </header>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {summary.map(([label, value, tone]) => (
            <div key={label} className={`rounded-lg border p-5 ${tone}`}>
              <p className="text-xs font-black uppercase tracking-wide opacity-75">{label}</p>
              <p className="mt-2 text-3xl font-black tracking-normal">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.35fr]">
          <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-black text-slate-200">병원별 수용 상태</p>
                <p className="mt-1 text-sm text-slate-500">혼잡도가 낮고 필수 자원이 있는 병원을 우선 확인합니다.</p>
              </div>
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-300">
                자동 갱신 30초
              </span>
            </div>

            <div className="mt-5 grid gap-4">
              {hospitalStatus.map((hospital) => (
                <article
                  key={hospital.name}
                  className="rounded-lg border border-slate-800 bg-slate-950 p-4"
                >
                  <div className="grid gap-4 xl:grid-cols-[1.1fr_0.7fr_0.7fr] xl:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full border px-3 py-1 text-xs font-black ${statusClasses(hospital.status)}`}>
                          {hospital.status}
                        </span>
                        <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-bold text-slate-400">
                          {hospital.area}
                        </span>
                      </div>
                      <h2 className="mt-3 text-xl font-black text-white">{hospital.name}</h2>
                      <p className="mt-1 text-sm font-semibold text-slate-400">
                        {hospital.specialist} · 업데이트 {hospital.updated}
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>응급실 혼잡도</span>
                        <span>{hospital.congestion}%</span>
                      </div>
                      <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className={`h-full rounded-full ${
                            hospital.congestion > 85
                              ? 'bg-red-500'
                              : hospital.congestion > 65
                                ? 'bg-amber-400'
                                : 'bg-emerald-400'
                          }`}
                          style={{ width: `${hospital.congestion}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-md bg-slate-900 p-3">
                        <p className="text-xs font-bold text-slate-500">가용 병상</p>
                        <p className="mt-1 text-lg font-black text-white">{hospital.beds}</p>
                      </div>
                      <div className="rounded-md bg-slate-900 p-3">
                        <p className="text-xs font-bold text-slate-500">ICU</p>
                        <p className="mt-1 text-lg font-black text-white">{hospital.icu}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {hospital.equipment.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-xs font-bold text-cyan-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm font-black text-slate-200">권역 관제 요약</p>
              <div className="mt-4 space-y-3">
                {[
                  ['중증 환자 수용 가능', '2곳'],
                  ['CT 즉시 가능', '3곳'],
                  ['ICU 잔여', '3석'],
                  ['전문의 대기', '2명'],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-md bg-slate-950 px-4 py-3">
                    <p className="text-sm font-semibold text-slate-400">{label}</p>
                    <p className="text-lg font-black text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-red-400/30 bg-red-950/30 p-5">
              <p className="text-sm font-black text-red-200">포화 알림</p>
              <p className="mt-3 text-sm leading-6 text-red-100/80">
                서부응급의료센터는 병상 0개, 혼잡도 96%로 신규 이송 후보에서
                제외되었습니다.
              </p>
            </div>

            <button
              className="h-12 w-full rounded-md bg-cyan-400 text-sm font-black text-cyan-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-4 focus:ring-cyan-300/30"
              onClick={onShowLogs}
              type="button"
            >
              이송 로그 타임라인 열기
            </button>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default DashboardPage
