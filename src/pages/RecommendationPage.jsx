const hospitals = [
  {
    rank: 1,
    name: '서울중앙권역응급의료센터',
    score: 94,
    eta: '12분',
    distance: '4.2km',
    beds: 4,
    erStatus: '수용 가능',
    department: '심장내과 즉시 대응',
    resources: ['CT 가능', '중환자실 2석', '응급수술 대기'],
    reasons: [
      '심장내과 전문의 즉시 대응 가능',
      '응급실 가용 병상 4개',
      '예상 이송 시간 12분으로 가장 짧음',
      'CT 및 중환자실 동시 확보 가능',
    ],
  },
  {
    rank: 2,
    name: '마포세브란스병원',
    score: 87,
    eta: '16분',
    distance: '5.8km',
    beds: 2,
    erStatus: '제한적 가능',
    department: '응급의학과 대응',
    resources: ['CT 가능', '중환자실 1석', '신경과 호출'],
    reasons: [
      '응급실 수용은 가능하나 가용 병상 2개로 제한',
      'CT 촬영 가능',
      '심장내과 대기 시간이 8분 예상',
    ],
  },
  {
    rank: 3,
    name: '강서권 응급의료센터',
    score: 79,
    eta: '21분',
    distance: '8.6km',
    beds: 5,
    erStatus: '수용 가능',
    department: '외상센터 대응',
    resources: ['CT 가능', 'ICU 대기', '수술실 제한'],
    reasons: [
      '병상 여유는 충분하지만 이송 시간이 상대적으로 김',
      '중환자실은 대기 필요',
      '응급의학과 초기 처치 가능',
    ],
  },
]

function RecommendationPage({ onBack, onShowDashboard }) {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="border-b border-emerald-200 bg-white px-5 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black text-emerald-700">
              AI MATCHING COMPLETE
            </p>
            <p className="text-xs font-semibold text-slate-500">
              분석 완료 · 추천 병원 3곳 도출
            </p>
          </div>
          <div className="flex gap-2">
            <button
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700"
              onClick={onBack}
              type="button"
            >
              분석 화면으로
            </button>
            <button
              className="rounded-md bg-slate-950 px-3 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
              onClick={onShowDashboard}
              type="button"
            >
              병원 현황 보기
            </button>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-6">
        <header className="grid gap-4 rounded-lg border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-emerald-700">STEP 03 · 병원 추천 결과</p>
            <h1 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">
              최적 이송 병원 추천
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
              환자 중증도, 필수 진료과, 병상·장비 가용성, 예상 이송 시간을 종합해
              가장 수용 가능성이 높은 병원을 우선 추천합니다.
            </p>
          </div>
          <div className="rounded-lg border border-red-200 bg-red-50 px-5 py-4">
            <p className="text-xs font-bold text-red-600">환자 위험도</p>
            <p className="mt-1 text-2xl font-black text-red-700">KTAS 1 · 즉시 이송</p>
          </div>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.38fr]">
          <div className="space-y-4">
            {hospitals.map((hospital) => {
              const isTop = hospital.rank === 1

              return (
                <article
                  key={hospital.name}
                  className={`rounded-lg border bg-white p-5 shadow-sm ${
                    isTop
                      ? 'border-emerald-300 ring-4 ring-emerald-100'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-black ${
                            isTop
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {isTop ? '최적 추천' : `${hospital.rank}순위 후보`}
                        </span>
                        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700">
                          {hospital.erStatus}
                        </span>
                      </div>
                      <h2 className="mt-3 text-2xl font-black tracking-normal text-slate-950">
                        {hospital.name}
                      </h2>
                      <p className="mt-2 text-sm font-semibold text-slate-500">
                        {hospital.department}
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center sm:min-w-80">
                      <div className="rounded-md bg-slate-100 p-3">
                        <p className="text-xs font-bold text-slate-500">점수</p>
                        <p className="mt-1 text-2xl font-black text-emerald-700">
                          {hospital.score}
                        </p>
                      </div>
                      <div className="rounded-md bg-slate-100 p-3">
                        <p className="text-xs font-bold text-slate-500">이송</p>
                        <p className="mt-1 text-2xl font-black text-slate-950">
                          {hospital.eta}
                        </p>
                      </div>
                      <div className="rounded-md bg-slate-100 p-3">
                        <p className="text-xs font-bold text-slate-500">병상</p>
                        <p className="mt-1 text-2xl font-black text-slate-950">
                          {hospital.beds}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <span className="rounded-md border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700">
                      거리 {hospital.distance}
                    </span>
                    {hospital.resources.map((resource) => (
                      <span
                        key={resource}
                        className="rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700"
                      >
                        {resource}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 rounded-lg bg-slate-50 p-4">
                    <p className="text-xs font-black uppercase tracking-wide text-slate-500">
                      추천 사유
                    </p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      {hospital.reasons.map((reason) => (
                        <div key={reason} className="flex gap-2 text-sm text-slate-700">
                          <span className="mt-1.5 size-2 shrink-0 rounded-full bg-emerald-500"></span>
                          <p>{reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {isTop && (
                    <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm font-semibold text-slate-500">
                        이송 요청 생성 시 타임라인 로그가 자동 생성됩니다.
                      </p>
                      <button
                        className="h-12 rounded-md bg-emerald-600 px-6 text-sm font-black text-white shadow-lg shadow-emerald-100 transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
                        onClick={onShowDashboard}
                        type="button"
                      >
                        1순위 병원 이송 요청
                      </button>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          <aside className="space-y-4">
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-black text-slate-900">매칭 기준</p>
              <div className="mt-4 space-y-3">
                {[
                  ['중증도 적합성', '35%'],
                  ['필수 자원 가용성', '30%'],
                  ['예상 이송 시간', '25%'],
                  ['응급실 혼잡도', '10%'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div className="flex justify-between text-xs font-bold text-slate-500">
                      <span>{label}</span>
                      <span>{value}</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: value }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-red-200 bg-red-50 p-5">
              <p className="text-sm font-black text-red-800">주의 플래그</p>
              <div className="mt-4 space-y-3 text-sm font-semibold text-red-700">
                <p>저산소 상태로 장거리 이송 위험</p>
                <p>심장내과 즉시 대응 필요</p>
                <p>CT 및 ICU 동시 가용 병원 우선</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default RecommendationPage
