const timeline = [
  {
    time: '14:02:11',
    title: '환자 접수',
    description: '구급대 현장 입력 완료 · KTAS 1, 저산소, 흉통, 의식 저하',
    actor: '119 구급대',
    status: '완료',
  },
  {
    time: '14:02:18',
    title: 'AI 분석 시작',
    description: '중증도, 필수 진료과, 이송 가능 병원 후보 12곳 분석 시작',
    actor: 'AI Triage',
    status: '완료',
  },
  {
    time: '14:02:31',
    title: '병원 후보 조회',
    description: '응급실 병상, CT, ICU, 심장내과 전문의 상태 동시 비교',
    actor: 'Capacity API',
    status: '완료',
  },
  {
    time: '14:02:44',
    title: '최적 병원 추천',
    description: '서울중앙권역응급의료센터 추천 · 점수 94 · 예상 이송 12분',
    actor: 'AI Matching',
    status: '완료',
  },
  {
    time: '14:03:02',
    title: '이송 요청 전송',
    description: '환자 요약, 활력징후, 필요 자원 정보 병원 관제 화면으로 전송',
    actor: 'Dispatch',
    status: '완료',
  },
  {
    time: '14:03:27',
    title: '병원 수락',
    description: '응급실 병상 1개 예약 · 심장내과 전문의 대기 요청 완료',
    actor: '서울중앙권역응급의료센터',
    status: '완료',
  },
  {
    time: '14:04:10',
    title: '이송 시작',
    description: '구급차 출발 · 예상 도착 14:16 · 실시간 경로 공유 중',
    actor: '119 구급대',
    status: '진행 중',
  },
  {
    time: '14:16:05',
    title: '도착 예정',
    description: '응급실 도착 후 인계 대기 · 병상 예약 유지',
    actor: 'System',
    status: '대기',
  },
]

const auditLogs = [
  ['14:02:20', 'patient.risk_score.updated', 'risk=critical, ktas=1'],
  ['14:02:36', 'hospital.capacity.filtered', 'available=3, excluded=9'],
  ['14:02:45', 'recommendation.generated', 'top=서울중앙권역응급의료센터'],
  ['14:03:04', 'transfer.request.sent', 'channel=ER_CONTROL_ROOM'],
  ['14:03:28', 'hospital.accepted', 'bed_reserved=true'],
]

function statusStyle(status) {
  if (status === '완료') {
    return 'bg-emerald-100 text-emerald-700 border-emerald-200'
  }

  if (status === '진행 중') {
    return 'bg-cyan-100 text-cyan-700 border-cyan-200'
  }

  return 'bg-slate-100 text-slate-600 border-slate-200'
}

function TransferLogPage({ onBack }) {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-950">
      <div className="border-b border-slate-200 bg-white px-5 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div>
            <p className="text-sm font-black text-cyan-700">TRANSFER LOG TIMELINE</p>
            <p className="text-xs font-semibold text-slate-500">
              이송 요청 ID · TR-20260515-0142
            </p>
          </div>
          <button
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-cyan-500 hover:text-cyan-700"
            onClick={onBack}
            type="button"
          >
            대시보드로
          </button>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-6">
        <header className="grid gap-5 rounded-lg border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1fr_0.48fr] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-cyan-700">STEP 05 · 이송 로그 타임라인</p>
            <h1 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">
              환자 이송 진행 로그
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
              접수, AI 분석, 병원 추천, 이송 요청, 병원 수락, 출발까지 모든
              이벤트를 시간순으로 기록해 의사결정 과정을 추적합니다.
            </p>
          </div>
          <div className="rounded-lg border border-cyan-200 bg-cyan-50 p-4">
            <p className="text-xs font-bold text-cyan-700">현재 이송 상태</p>
            <p className="mt-1 text-2xl font-black text-cyan-800">이송 중</p>
            <p className="mt-2 text-sm font-semibold text-cyan-700">
              예상 도착 14:16 · 남은 시간 12분
            </p>
          </div>
        </header>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.42fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-black text-slate-900">실시간 타임라인</p>
                <p className="mt-1 text-sm text-slate-500">
                  병원 수락 이후 구급차 이송 상태를 계속 갱신합니다.
                </p>
              </div>
              <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-700">
                LIVE
              </span>
            </div>

            <div className="mt-6 space-y-0">
              {timeline.map((event, index) => {
                const isActive = event.status === '진행 중'

                return (
                  <div key={`${event.time}-${event.title}`} className="grid grid-cols-[82px_28px_1fr] gap-3">
                    <div className="pt-1 text-right">
                      <p className="text-sm font-black text-slate-900">{event.time}</p>
                    </div>
                    <div className="flex flex-col items-center">
                      <span
                        className={`mt-1 size-4 rounded-full border-4 ${
                          isActive
                            ? 'animate-pulse border-cyan-200 bg-cyan-500'
                            : event.status === '완료'
                              ? 'border-emerald-200 bg-emerald-500'
                              : 'border-slate-200 bg-slate-400'
                        }`}
                      ></span>
                      {index < timeline.length - 1 && (
                        <span className="h-24 w-px bg-slate-200"></span>
                      )}
                    </div>
                    <article className="pb-6">
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="text-base font-black text-slate-950">{event.title}</h2>
                          <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${statusStyle(event.status)}`}>
                            {event.status}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {event.description}
                        </p>
                        <p className="mt-3 text-xs font-bold uppercase tracking-wide text-slate-400">
                          {event.actor}
                        </p>
                      </div>
                    </article>
                  </div>
                )
              })}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-black text-slate-900">이송 요약</p>
              <div className="mt-4 space-y-3">
                {[
                  ['목적지', '서울중앙권역응급의료센터'],
                  ['추천 점수', '94점'],
                  ['예약 병상', '응급실 1석'],
                  ['필수 자원', 'CT · ICU · 심장내과'],
                  ['이송 거리', '4.2km'],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-md bg-slate-50 px-4 py-3">
                    <p className="text-xs font-bold text-slate-500">{label}</p>
                    <p className="mt-1 text-sm font-black text-slate-950">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-slate-800 bg-slate-950 p-5 text-white shadow-sm">
              <p className="text-sm font-black text-cyan-200">시스템 이벤트</p>
              <div className="mt-4 space-y-3">
                {auditLogs.map(([time, event, detail]) => (
                  <div key={`${time}-${event}`} className="border-l-2 border-cyan-400/40 pl-3">
                    <p className="text-xs font-bold text-slate-500">{time}</p>
                    <p className="mt-1 text-sm font-black text-white">{event}</p>
                    <p className="mt-1 text-xs text-slate-400">{detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5">
              <p className="text-sm font-black text-emerald-800">데모 포인트</p>
              <p className="mt-3 text-sm leading-6 text-emerald-700">
                이 로그는 추천 결과가 단순 표시로 끝나지 않고, 이송 요청과 병원
                수락까지 추적된다는 점을 보여줍니다.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  )
}

export default TransferLogPage
