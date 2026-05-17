const symptoms = ['흉통', '호흡곤란', '의식저하', '중증 외상', '고열', '마비 증상']
const resources = ['응급의학과', '심장내과', '신경과', '외상센터', 'CT', '중환자실']

function Field({ label, children }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </span>
      {children}
    </label>
  )
}

function PatientIntakePage({ onStartAnalysis }) {
  return (
    <main className="min-h-screen bg-[#0b1120] text-white">
      <div className="border-b border-red-500/30 bg-red-950/50 px-5 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex size-3 rounded-full bg-red-500"></span>
            </span>
            <p className="text-sm font-bold tracking-wide text-red-100">
              OpenER
            </p>
          </div>
          <p className="hidden text-sm text-red-100/80 sm:block">
            AI 병원 매칭 대기 중 · 119 구급 이송 접수
          </p>
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-6 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="space-y-6">
          <header className="rounded-lg border border-slate-700 bg-slate-900 p-6 shadow-2xl shadow-red-950/30">
            <p className="text-sm font-semibold text-red-300">STEP 01 · 환자 정보 입력</p>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-3xl font-black tracking-normal sm:text-5xl">
                  응급 환자 접수
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                  현장 정보를 입력하면 AI가 중증도, 필요 진료과, 병상·장비 상태를
                  기준으로 수용 가능한 병원을 추천합니다.
                </p>
              </div>
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-right">
                <p className="text-xs font-bold text-red-200">현재 상태</p>
                <p className="text-2xl font-black text-red-100">긴급 접수</p>
              </div>
            </div>
          </header>

          <form className="rounded-lg border border-slate-700 bg-white p-5 text-slate-950 shadow-2xl shadow-slate-950/30">
            <div className="grid gap-5 lg:grid-cols-3">
              <Field label="환자명">
                <input
                  className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                  placeholder="홍길동"
                />
              </Field>
              <Field label="나이">
                <input
                  className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                  placeholder="68"
                  type="number"
                />
              </Field>
              <Field label="성별">
                <select className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100">
                  <option>남성</option>
                  <option>여성</option>
                  <option>미상</option>
                </select>
              </Field>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-4">
              <Field label="수축기 혈압">
                <input className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100" placeholder="90 mmHg" />
              </Field>
              <Field label="맥박">
                <input className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100" placeholder="128 bpm" />
              </Field>
              <Field label="산소포화도">
                <input className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100" placeholder="88%" />
              </Field>
              <Field label="체온">
                <input className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100" placeholder="38.4°C" />
              </Field>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  주요 증상
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {symptoms.map((symptom, index) => (
                    <label
                      key={symptom}
                      className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-300 hover:bg-red-50"
                    >
                      <input
                        className="size-4 accent-red-600"
                        defaultChecked={index < 3}
                        type="checkbox"
                      />
                      {symptom}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  필요 진료·자원
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {resources.map((resource, index) => (
                    <label
                      key={resource}
                      className="flex cursor-pointer items-center gap-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-300 hover:bg-red-50"
                    >
                      <input
                        className="size-4 accent-red-600"
                        defaultChecked={index < 4}
                        type="checkbox"
                      />
                      {resource}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr_1.2fr]">
              <Field label="발생 위치">
                <input
                  className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                  placeholder="서울시 마포구 합정동"
                />
              </Field>
              <Field label="중증도">
                <select className="h-12 rounded-md border border-red-300 bg-red-50 px-4 text-sm font-bold text-red-700 outline-none transition focus:border-red-500 focus:ring-4 focus:ring-red-100">
                  <option>KTAS 1 · 즉시 처치 필요</option>
                  <option>KTAS 2 · 매우 긴급</option>
                  <option>KTAS 3 · 긴급</option>
                </select>
              </Field>
              <Field label="현장 메모">
                <input
                  className="h-12 rounded-md border border-slate-300 bg-slate-50 px-4 text-sm outline-none transition focus:border-red-500 focus:bg-white focus:ring-4 focus:ring-red-100"
                  placeholder="의식 혼미, 보호자 동승 예정"
                />
              </Field>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm font-medium text-slate-500">
                입력값은 데모용 더미 데이터로만 처리됩니다.
              </p>
              <button
                className="h-12 rounded-md bg-red-600 px-6 text-sm font-black text-white shadow-lg shadow-red-200 transition hover:bg-red-700 focus:outline-none focus:ring-4 focus:ring-red-200"
                onClick={onStartAnalysis}
                type="button"
              >
                AI 병원 매칭 시작
              </button>
            </div>
          </form>
        </div>

        <aside className="space-y-6">
          <div className="rounded-lg border border-red-500/30 bg-red-950/40 p-5 shadow-2xl shadow-red-950/30">
            <p className="text-sm font-bold text-red-200">실시간 위험 신호</p>
            <div className="mt-4 space-y-3">
              {[
                ['SpO2', '88%', '저산소 위험'],
                ['BP', '90/60', '쇼크 가능성'],
                ['HR', '128', '빈맥'],
              ].map(([label, value, status]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-md border border-red-400/20 bg-red-500/10 px-4 py-3"
                >
                  <div>
                    <p className="text-xs font-bold text-red-200">{label}</p>
                    <p className="text-2xl font-black text-white">{value}</p>
                  </div>
                  <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900 p-5">
            <p className="text-sm font-bold text-slate-200">AI 분석 예정 항목</p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              {[
                '환자 중증도 및 이송 우선순위 계산',
                '응급실 가용 병상·전문의 여부 조회',
                'CT·중환자실 등 필수 자원 매칭',
                '예상 이송 시간 기반 추천 점수 산정',
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-md bg-slate-800 px-3 py-3">
                  <span className="mt-1 size-2 rounded-full bg-cyan-400"></span>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}

export default PatientIntakePage
