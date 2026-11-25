import { useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { DEFAULT_QUIZ_QUESTIONS } from '../data/quizData'

function getScoreSummary(score: number, total: number) {
  const ratio = total > 0 ? score / total : 0
  if (ratio >= 0.875) {
    return {
      title: '血統觀念很穩了',
      desc: 'WD、累代、換血與實務判斷都抓得很準，買第一隻蟲比較不容易踩坑。',
    }
  }
  if (ratio >= 0.5) {
    return {
      title: '有概念了',
      desc: '大方向對，細節再複習一下就不容易買錯。',
    }
  }
  return {
    title: '建議再看一次血統指南',
    desc: '剛接觸名詞容易混淆很正常，回指南把代號對照表看熟再來挑戰一次。',
  }
}

export default function QuizPage() {
  const questions = DEFAULT_QUIZ_QUESTIONS
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [finished, setFinished] = useState(false)

  const currentQ = questions[currentIdx]
  const isAnswered = selected !== null
  const isCorrect = isAnswered && selected === currentQ.correctIndex

  const handleSelect = (optionIdx: number) => {
    if (isAnswered) return
    setSelected(optionIdx)
  }

  const handleNext = () => {
    if (selected === null) return
    const nextAnswers = [...answers, selected]
    setAnswers(nextAnswers)
    setSelected(null)
    if (currentIdx + 1 >= questions.length) {
      setFinished(true)
    } else {
      setCurrentIdx((prev) => prev + 1)
    }
  }

  const handleReset = () => {
    setCurrentIdx(0)
    setSelected(null)
    setAnswers([])
    setFinished(false)
  }

  const score = answers.reduce(
    (acc, ans, idx) => (ans === questions[idx]?.correctIndex ? acc + 1 : acc),
    0
  )

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        QUIZ
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
        你分得出野血、累代和換血嗎？
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        每題作答後會顯示解說，答錯也能順便學起來。全部答完再給總分。
      </p>

      {!finished ? (
        <div className="mt-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            <span>
              第 {currentIdx + 1} 題 / 共 {questions.length} 題 · {currentQ.category}
            </span>
            <span>{Math.round(((currentIdx + (isAnswered ? 1 : 0)) / questions.length) * 100)}%</span>
          </div>

          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{
                width: `${((currentIdx + (isAnswered ? 1 : 0)) / questions.length) * 100}%`,
              }}
            />
          </div>

          <h2 className="mt-6 font-serif text-2xl font-bold text-foreground">
            {currentQ.question}
          </h2>

          <div className="mt-6 space-y-3">
            {currentQ.options.map((opt, idx) => {
              let btnStyle =
                'border-border bg-background hover:border-primary/60 hover:bg-secondary/40'
              if (isAnswered) {
                if (idx === currentQ.correctIndex) {
                  btnStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950'
                } else if (idx === selected) {
                  btnStyle = 'border-destructive bg-red-50 text-red-950'
                } else {
                  btnStyle = 'border-border/60 bg-background/50 text-muted-foreground'
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  disabled={isAnswered}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition ${btnStyle}`}
                >
                  <span>{opt}</span>
                  {isAnswered && idx === currentQ.correctIndex && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                  )}
                  {isAnswered && idx === selected && idx !== currentQ.correctIndex && (
                    <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                  )}
                </button>
              )
            })}
          </div>

          {isAnswered && (
            <div className="mt-6 rounded-xl border border-border bg-secondary/50 p-5">
              <p
                className={`text-sm font-semibold ${
                  isCorrect ? 'text-emerald-700' : 'text-destructive'
                }`}
              >
                {isCorrect ? '答對了' : '再看一次這個觀念'}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {currentQ.explanation}
              </p>
              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
                >
                  {currentIdx + 1 >= questions.length ? '看結果' : '下一題'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10 space-y-8">
          <div className="rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              YOUR SCORE
            </p>
            <p className="mt-3 font-serif text-5xl font-bold text-primary">
              {score} / {questions.length}
            </p>
            <h2 className="mt-3 font-serif text-2xl font-bold">
              {getScoreSummary(score, questions.length).title}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {getScoreSummary(score, questions.length).desc}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              <RotateCcw className="h-4 w-4" />
              再測一次
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold">逐題解析</h3>
            {questions.map((q, idx) => {
              const userAns = answers[idx]
              const ok = userAns === q.correctIndex
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-serif text-base font-bold">
                      {idx + 1}. {q.question}
                    </p>
                    {ok ? (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="h-5 w-5 shrink-0 text-destructive" />
                    )}
                  </div>
                  <p className="mt-2 text-xs font-medium text-primary">
                    正解：{q.options[q.correctIndex]}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {q.explanation}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
