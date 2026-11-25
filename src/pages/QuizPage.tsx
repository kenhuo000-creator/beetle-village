import { useEffect, useState } from 'react'
import {
  BookOpen,
  CheckCircle2,
  Pencil,
  Plus,
  RotateCcw,
  Settings2,
  Trash2,
  X,
  XCircle,
} from 'lucide-react'
import { DEFAULT_QUIZ_QUESTIONS, QuizQuestion } from '../data/quizData'

const QUIZ_STORAGE_KEY = 'beetle_village_quiz_questions_v1'

function loadQuestions(): QuizQuestion[] {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY)
    if (!raw) return DEFAULT_QUIZ_QUESTIONS
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
    return DEFAULT_QUIZ_QUESTIONS
  } catch {
    return DEFAULT_QUIZ_QUESTIONS
  }
}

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

interface QuestionFormState {
  category: string
  question: string
  options: [string, string, string, string]
  correctIndex: number
  explanation: string
}

const emptyQuestionForm = (): QuestionFormState => ({
  category: '血統',
  question: '',
  options: ['', '', '', ''],
  correctIndex: 0,
  explanation: '',
})

export default function QuizPage() {
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => loadQuestions())
  const [mode, setMode] = useState<'play' | 'manage'>('play')

  // Quiz play state
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [finished, setFinished] = useState(false)

  // Quiz bank CRUD state
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [qForm, setQForm] = useState<QuestionFormState>(emptyQuestionForm)
  const [formError, setFormError] = useState('')
  const [statusMsg, setStatusMsg] = useState<string | null>(null)

  useEffect(() => {
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(questions))
  }, [questions])

  const notify = (msg: string) => {
    setStatusMsg(msg)
    window.setTimeout(() => {
      setStatusMsg((prev) => (prev === msg ? null : prev))
    }, 2800)
  }

  const handleResetQuiz = () => {
    setCurrentIdx(0)
    setSelected(null)
    setAnswers([])
    setFinished(false)
  }

  const switchMode = (next: 'play' | 'manage') => {
    setMode(next)
    if (next === 'play') {
      handleResetQuiz()
    }
  }

  const currentQ = questions[currentIdx] ?? questions[0]
  const isAnswered = selected !== null
  const isCorrect = isAnswered && selected === currentQ?.correctIndex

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

  const openNewQuestion = () => {
    setEditingId(null)
    setQForm(emptyQuestionForm())
    setFormError('')
    setFormOpen(true)
  }

  const openEditQuestion = (q: QuizQuestion) => {
    setEditingId(q.id)
    setQForm({
      category: q.category,
      question: q.question,
      options: [
        q.options[0] ?? '',
        q.options[1] ?? '',
        q.options[2] ?? '',
        q.options[3] ?? '',
      ],
      correctIndex: q.correctIndex,
      explanation: q.explanation,
    })
    setFormError('')
    setFormOpen(true)
  }

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault()
    if (!qForm.question.trim() || qForm.options.some((o) => !o.trim())) {
      setFormError('請填寫題目與全部四個選項。')
      return
    }
    const payload: QuizQuestion = {
      id: editingId ?? `q-${Date.now()}`,
      category: qForm.category.trim() || '綜合',
      question: qForm.question.trim(),
      options: qForm.options.map((o) => o.trim()),
      correctIndex: qForm.correctIndex,
      explanation: qForm.explanation.trim() || '暫無補充解析。',
    }
    if (editingId) {
      setQuestions((prev) => prev.map((item) => (item.id === editingId ? payload : item)))
      notify('已更新測驗題目，切換回測驗立即生效')
    } else {
      setQuestions((prev) => [...prev, payload])
      notify('已新增測驗題目，切換回測驗立即生效')
    }
    setFormOpen(false)
    setEditingId(null)
  }

  const handleDeleteQuestion = (id: string) => {
    if (questions.length <= 1) {
      notify('題庫至少須保留 1 題，無法全部刪除')
      return
    }
    setQuestions((prev) => prev.filter((item) => item.id !== id))
    notify('已刪除該筆題目')
  }

  const handleResetDefaultBank = () => {
    setQuestions(DEFAULT_QUIZ_QUESTIONS)
    handleResetQuiz()
    notify('已還原內建 8 題標準題庫')
  }

  const score = answers.reduce(
    (acc, ans, idx) => (ans === questions[idx]?.correctIndex ? acc + 1 : acc),
    0
  )

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            QUIZ &amp; QUESTION BANK
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            你分得出野血、累代和換血嗎？
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            每題作答後會顯示解說，答錯也能順便學起來。也可切換至「題庫管理」新增或編修自訂題目。
          </p>
        </div>

        <div className="inline-flex self-start rounded-xl border border-border bg-card p-1">
          <button
            type="button"
            onClick={() => switchMode('play')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              mode === 'play'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            開始測驗
          </button>
          <button
            type="button"
            onClick={() => switchMode('manage')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
              mode === 'manage'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Settings2 className="h-3.5 w-3.5" />
            題庫管理（{questions.length}）
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-primary/25 bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
        >
          {statusMsg}
        </div>
      )}

      {mode === 'play' ? (
        !finished && currentQ ? (
          <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>
                第 {currentIdx + 1} 題 / 共 {questions.length} 題 · {currentQ.category}
              </span>
              <span>
                {Math.round(((currentIdx + (isAnswered ? 1 : 0)) / questions.length) * 100)}%
              </span>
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
          <div className="mt-8 space-y-8">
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
                onClick={handleResetQuiz}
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
        )
      ) : (
        <div className="mt-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-secondary/45 p-4">
            <p className="text-sm text-muted-foreground">
              目前題庫共 <strong className="text-foreground">{questions.length} 題</strong>，修改後切回「開始測驗」會立即套用。
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={openNewQuestion}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground transition hover:bg-primary/90"
              >
                <Plus className="h-3.5 w-3.5" />
                新增題目
              </button>
              <button
                type="button"
                onClick={handleResetDefaultBank}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-medium text-muted-foreground transition hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                還原預設 8 題
              </button>
            </div>
          </div>

          {formOpen && (
            <form
              onSubmit={handleSaveQuestion}
              className="rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-lg font-bold">
                  {editingId ? '編輯題目' : '新增測驗題目'}
                </h2>
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="rounded-lg p-1 text-muted-foreground hover:bg-secondary"
                  aria-label="關閉題目表單"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {formError && (
                <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-destructive">
                  {formError}
                </p>
              )}

              <div className="mt-4 space-y-4">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-muted-foreground">
                      分類標籤
                    </label>
                    <input
                      type="text"
                      value={qForm.category}
                      onChange={(e) =>
                        setQForm({ ...qForm, category: e.target.value })
                      }
                      placeholder="血統／累代／物種／飼養"
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-muted-foreground">
                      題目內容 *
                    </label>
                    <input
                      type="text"
                      value={qForm.question}
                      onChange={(e) =>
                        setQForm({ ...qForm, question: e.target.value })
                      }
                      placeholder="例如：同血統連續近親繁殖容易遇到什麼問題？"
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {qForm.options.map((opt, idx) => (
                    <div key={idx}>
                      <label className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                        <span>選項 {idx + 1} *</span>
                        <label className="inline-flex cursor-pointer items-center gap-1 text-primary">
                          <input
                            type="radio"
                            name="correctIndex"
                            checked={qForm.correctIndex === idx}
                            onChange={() =>
                              setQForm({ ...qForm, correctIndex: idx })
                            }
                            className="accent-primary"
                          />
                          設為正解
                        </label>
                      </label>
                      <input
                        type="text"
                        value={opt}
                        onChange={(e) => {
                          const next: [string, string, string, string] = [...qForm.options] as [
                            string,
                            string,
                            string,
                            string,
                          ]
                          next[idx] = e.target.value
                          setQForm({ ...qForm, options: next })
                        }}
                        className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                        required
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-medium text-muted-foreground">
                    答題解析
                  </label>
                  <textarea
                    rows={2}
                    value={qForm.explanation}
                    onChange={(e) =>
                      setQForm({ ...qForm, explanation: e.target.value })
                    }
                    placeholder="說明為什麼這個選項正確..."
                    className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFormOpen(false)}
                  className="rounded-lg border border-border px-4 py-2 text-xs font-medium text-muted-foreground"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-primary px-4 py-2 text-xs font-medium text-primary-foreground"
                >
                  {editingId ? '儲存題目' : '加入題庫'}
                </button>
              </div>
            </form>
          )}

          <div className="space-y-3">
            {questions.map((q, idx) => (
              <div
                key={q.id}
                className="rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                      #{idx + 1} · {q.category}
                    </span>
                    <h3 className="mt-2 font-serif text-base font-bold">
                      {q.question}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium text-primary">
                      正解：{q.options[q.correctIndex]}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditQuestion(q)}
                      className="rounded-lg border border-border p-2 text-muted-foreground transition hover:border-primary hover:text-primary"
                      aria-label={`編輯第 ${idx + 1} 題`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteQuestion(q.id)}
                      className="rounded-lg border border-border p-2 text-muted-foreground transition hover:border-destructive hover:text-destructive"
                      aria-label={`刪除第 ${idx + 1} 題`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
