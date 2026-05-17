const analysisSteps = [
  {
    title: '환자 중증도 분석',
    description: 'KTAS 1, 저산소, 빈맥, 의식 저하 신호를 우선 평가합니다.',
    status: '완료',
  },
  {
    title: '필수 진료과 매칭',
    description: '응급의학과, 심장내과, 신경과, 외상센터 대응 가능 여부를 확인합니다.',
    status: '진행 중',
  },
  {
    title: '병상·장비 상태 조회',
    description: '응급실 병상, CT, 중환자실, 수술실 가용 상태를 비교합니다.',
    status: '대기',
  },
  {
    title: '이송 시간 예측',
    description: '현재 위치 기준 예상 도착 시간과 수용 가능성을 점수화합니다.',
    status: '대기',
  },
]

const signals = [
  ['SpO2', '88%', 'critical'],
  ['KTAS', '1', 'immediate'],
  ['필요 자원', 'CT · ICU', 'matching'],
  ['후보 병원', '12곳', 'scanning'],
]

function AnalysisPage({ onBack, onShowRecommendations }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070b16] text-white">
      <div className="border-b border-cyan-400/20 bg-slate-950/80 px-5 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75"></span>
              <span className="relative inline-flex size-3 rounded-full bg-cyan-300"></span>
            </span>
            <p className="text-sm font-bold tracking-wide text-cyan-100">
              AI TRIAGE ANALYSIS RUNNING
            </p>
          </div>
          <button
            className="rounded-md border border-slate-600 px-3 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-100"
            onClick={onBack}
            type="button"
          >
            입력 화면으로
          </button>
        </div>
      </div>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative min-h-[540px] rounded-lg border border-cyan-400/20 bg-slate-950 p-6 shadow-2xl shadow-cyan-950/30">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:32px_32px] opacity-40"></div>
          <div className="relative flex h-full flex-col items-center justify-center gap-8">
            <div className="relative flex size-72 items-center justify-center sm:size-96">
              <div className="absolute inset-0 animate-spin rounded-full border border-cyan-300/20 border-t-cyan-300"></div>
              <div className="absolute inset-8 animate-[spin_5s_linear_infinite_reverse] rounded-full border border-red-400/20 border-b-red-400"></div>
              <div className="absolute inset-16 animate-pulse rounded-full border border-emerald-300/25 bg-cyan-300/5"></div>
              <div className="z-10 text-center">
                <p className="text-sm font-bold text-cyan-200">MATCHING SCORE</p>
                <p className="mt-2 text-7xl font-black tracking-normal text-white">87</p>
                <p className="mt-2 text-sm font-semibold text-slate-300">
                  최적 병원 후보 계산 중
                </p>
              </div>
            </div>

            <div className="w-full max-w-xl">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>AI 분석 진행률</span>
                <span>68%</span>
              </div>
              <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full w-[68%] animate-pulse rounded-full bg-gradient-to-r from-cyan-300 via-emerald-300 to-red-400"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <header className="rounded-lg border border-slate-700 bg-slate-900 p-6">
            <p className="text-sm font-semibold text-cyan-300">STEP 02 · AI 분석 애니메이션</p>
            <h1 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">
              수용 가능 병원 분석 중
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
              더미 데이터를 기반으로 환자 위험도, 필수 진료 자원, 병상 여유,
              예상 이송 시간을 비교해 추천 후보를 생성합니다.
            </p>
          </header>

          <div className="grid gap-3 sm:grid-cols-2">
            {signals.map(([label, value, tone]) => (
              <div
                key={label}
                className="rounded-lg border border-slate-700 bg-slate-900 p-4"
              >
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  {label}
                </p>
                <div className="mt-2 flex items-end justify-between gap-3">
                  <p className="text-2xl font-black text-white">{value}</p>
                  <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-200">
                    {tone}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-slate-700 bg-slate-900 p-5">
            <p className="text-sm font-bold text-slate-200">분석 파이프라인</p>
            <div className="mt-5 space-y-4">
              {analysisSteps.map((step, index) => {
                const isActive = step.status === '진행 중'
                const isDone = step.status === '완료'

                return (
                  <div key={step.title} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span
                        className={`flex size-8 items-center justify-center rounded-full text-xs font-black ${
                          isDone
                            ? 'bg-emerald-400 text-emerald-950'
                            : isActive
                              ? 'bg-cyan-300 text-cyan-950 shadow-lg shadow-cyan-400/30'
                              : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {index + 1}
                      </span>
                      {index < analysisSteps.length - 1 && (
                        <span className="mt-2 h-12 w-px bg-slate-700"></span>
                      )}
                    </div>
                    <div className="min-w-0 pb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-black text-white">{step.title}</h2>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                            isDone
                              ? 'bg-emerald-400/10 text-emerald-200'
                              : isActive
                                ? 'bg-cyan-400/10 text-cyan-200'
                                : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {step.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-black text-emerald-200">분석 결과 준비 완료</p>
              <p className="mt-1 text-sm text-slate-300">
                데모에서는 버튼을 눌러 추천 결과 화면으로 이동합니다.
              </p>
            </div>
            <button
              className="h-12 rounded-md bg-emerald-400 px-5 text-sm font-black text-emerald-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-4 focus:ring-emerald-300/30"
              onClick={onShowRecommendations}
              type="button"
            >
              추천 결과 보기
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AnalysisPage
