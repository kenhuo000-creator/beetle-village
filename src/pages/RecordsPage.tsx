import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from 'lucide-react'
import {
  BeetleRecord,
  BloodlineCode,
  DEFAULT_BEETLE_RECORDS,
  LifeStage,
  loadBeetleRecords,
  saveBeetleRecords,
} from '../data/recordsData'

const BLOODLINE_CODES: BloodlineCode[] = [
  'WD',
  'CB',
  'CBF1',
  'CBF2',
  'CBF3+',
  '日血/台血',
]

const LIFE_STAGES: LifeStage[] = ['幼蟲 L1-L2', '幼蟲 L3', '前蛹/蛹', '成蟲']

type FormState = Omit<BeetleRecord, 'id'>

const emptyForm = (): FormState => ({
  species: '',
  bloodlineName: '',
  code: 'CBF1',
  parentsInfo: '',
  stage: '幼蟲 L3',
  sizeMm: '',
  acquiredDate: new Date().toISOString().slice(0, 10),
  needsOutcross: false,
  notes: '',
})

export default function RecordsPage() {
  const [records, setRecords] = useState<BeetleRecord[]>(() => loadBeetleRecords())
  const [search, setSearch] = useState('')
  const [filterCode, setFilterCode] = useState<'ALL' | BloodlineCode>('ALL')
  const [onlyOutcross, setOnlyOutcross] = useState(false)

  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [formError, setFormError] = useState('')
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    saveBeetleRecords(records)
  }, [records])

  const showToast = (msg: string) => {
    setToast(msg)
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev))
    }, 2800)
  }

  const stats = useMemo(() => {
    const total = records.length
    const freshBlood = records.filter((r) => r.code === 'WD' || r.code === 'CBF1').length
    const needsOutcross = records.filter((r) => r.needsOutcross).length
    const adults = records.filter((r) => r.stage === '成蟲').length
    return { total, freshBlood, needsOutcross, adults }
  }, [records])

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase()
    return records.filter((r) => {
      if (filterCode !== 'ALL' && r.code !== filterCode) return false
      if (onlyOutcross && !r.needsOutcross) return false
      if (!q) return true
      return (
        r.species.toLowerCase().includes(q) ||
        r.bloodlineName.toLowerCase().includes(q) ||
        r.parentsInfo.toLowerCase().includes(q) ||
        r.notes.toLowerCase().includes(q)
      )
    })
  }, [records, search, filterCode, onlyOutcross])

  const openCreateForm = () => {
    setEditingId(null)
    setForm(emptyForm())
    setFormError('')
    setFormOpen(true)
  }

  const openEditForm = (record: BeetleRecord) => {
    setEditingId(record.id)
    setForm({
      species: record.species,
      bloodlineName: record.bloodlineName,
      code: record.code,
      parentsInfo: record.parentsInfo,
      stage: record.stage,
      sizeMm: record.sizeMm ?? '',
      acquiredDate: record.acquiredDate,
      needsOutcross: record.needsOutcross,
      notes: record.notes,
    })
    setFormError('')
    setFormOpen(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.species.trim() || !form.bloodlineName.trim()) {
      setFormError('請至少填寫「品種名稱」與「血統／品系名稱」。')
      return
    }

    if (editingId) {
      setRecords((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...form,
                id: editingId,
                species: form.species.trim(),
                bloodlineName: form.bloodlineName.trim(),
                parentsInfo: form.parentsInfo.trim() || '未填寫親代紀錄',
                sizeMm: form.sizeMm?.trim() || '',
                notes: form.notes.trim(),
              }
            : item
        )
      )
      showToast(`已更新「${form.species.trim()}」的血統紀錄`)
    } else {
      const newRecord: BeetleRecord = {
        ...form,
        id: `rec-${Date.now()}`,
        species: form.species.trim(),
        bloodlineName: form.bloodlineName.trim(),
        parentsInfo: form.parentsInfo.trim() || '未填寫親代紀錄',
        sizeMm: form.sizeMm?.trim() || '',
        notes: form.notes.trim(),
      }
      setRecords((prev) => [newRecord, ...prev])
      showToast(`已新增「${newRecord.species}」到飼育紀錄本`)
    }

    setFormOpen(false)
    setEditingId(null)
    setFormError('')
  }

  const handleDelete = (id: string) => {
    const target = records.find((r) => r.id === id)
    setRecords((prev) => prev.filter((r) => r.id !== id))
    setConfirmDeleteId(null)
    if (target) showToast(`已刪除「${target.species}」的紀錄`)
  }

  const handleResetDemo = () => {
    setRecords(DEFAULT_BEETLE_RECORDS)
    setSearch('')
    setFilterCode('ALL')
    setOnlyOutcross(false)
    showToast('已重置為內建 4 筆示範飼育紀錄')
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(records, null, 2)], {
      type: 'application/json',
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `beetle-records-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('已匯出 JSON 紀錄檔')
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            BREEDING LOG · CRUD
          </p>
          <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            飼育血統紀錄管理
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            沒有紀錄的蟲就無法判斷近親與血統來源。這裡可以新增、編輯、篩選與刪除你的甲蟲飼育檔案，變更會自動儲存在瀏覽器中。
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" />
            新增飼育紀錄
          </button>
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary hover:text-primary"
          >
            <Download className="h-4 w-4" />
            匯出 JSON
          </button>
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-muted-foreground transition hover:border-foreground/40 hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            重置示範
          </button>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-primary/25 bg-primary/10 px-4 py-3 text-sm font-medium text-primary"
        >
          {toast}
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">總飼育紀錄</p>
          <p className="mt-2 font-serif text-3xl font-bold text-foreground">
            {stats.total}
            <span className="ml-1 text-sm font-normal text-muted-foreground">筆</span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">WD / CBF1 活力血源</p>
          <p className="mt-2 font-serif text-3xl font-bold text-primary">
            {stats.freshBlood}
            <span className="ml-1 text-sm font-normal text-muted-foreground">筆</span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">成蟲個體</p>
          <p className="mt-2 font-serif text-3xl font-bold text-foreground">
            {stats.adults}
            <span className="ml-1 text-sm font-normal text-muted-foreground">筆</span>
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">建議安排換血</p>
          <p className="mt-2 font-serif text-3xl font-bold text-accent">
            {stats.needsOutcross}
            <span className="ml-1 text-sm font-normal text-muted-foreground">筆</span>
          </p>
        </div>
      </div>

      {/* Create / Edit Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-8 rounded-2xl border-2 border-primary/30 bg-card p-6 shadow-sm sm:p-8"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-bold">
              {editingId ? '編輯飼育血統紀錄' : '新增飼育血統紀錄'}
            </h2>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              aria-label="關閉表單"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {formError && (
            <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-sm text-destructive">
              {formError}
            </p>
          )}

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-muted-foreground">
                品種名稱 *
              </label>
              <input
                type="text"
                value={form.species}
                onChange={(e) => setForm({ ...form, species: e.target.value })}
                placeholder="例如：日本大鍬形蟲、彩虹鍬形蟲"
                className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground">
                血統／品系名稱 *
              </label>
              <input
                type="text"
                value={form.bloodlineName}
                onChange={(e) => setForm({ ...form, bloodlineName: e.target.value })}
                placeholder="例如：能勢 YG、藍紫特殊色系、極太線"
                className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground">
                血統／累代代號
              </label>
              <select
                value={form.code}
                onChange={(e) =>
                  setForm({ ...form, code: e.target.value as BloodlineCode })
                }
                className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
              >
                {BLOODLINE_CODES.map((code) => (
                  <option key={code} value={code}>
                    {code}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground">
                目前階段
              </label>
              <select
                value={form.stage}
                onChange={(e) =>
                  setForm({ ...form, stage: e.target.value as LifeStage })
                }
                className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
              >
                {LIFE_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground">
                親代紀錄
              </label>
              <input
                type="text"
                value={form.parentsInfo}
                onChange={(e) => setForm({ ...form, parentsInfo: e.target.value })}
                placeholder="例如：♂ 84mm × ♀ 52mm（不同來源換血）"
                className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-muted-foreground">
                  尺寸／體重
                </label>
                <input
                  type="text"
                  value={form.sizeMm}
                  onChange={(e) => setForm({ ...form, sizeMm: e.target.value })}
                  placeholder="例如：♂ 78mm"
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground">
                  取得／建檔日期
                </label>
                <input
                  type="date"
                  value={form.acquiredDate}
                  onChange={(e) =>
                    setForm({ ...form, acquiredDate: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-muted-foreground">
                飼育備註（溫濕度、食材、換血計畫）
              </label>
              <textarea
                rows={2}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="例如：目前 22°C 菌瓶飼育，預計下個月換瓶..."
                className="mt-1.5 w-full rounded-lg border border-input bg-background px-3.5 py-2 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-foreground">
                <input
                  type="checkbox"
                  checked={form.needsOutcross}
                  onChange={(e) =>
                    setForm({ ...form, needsOutcross: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-input accent-accent"
                />
                標記為「下一代建議換血」（高累代或同胎近親）
              </label>
            </div>
          </div>

          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              取消
            </button>
            <button
              type="submit"
              className="rounded-lg bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              {editingId ? '儲存變更' : '新增紀錄'}
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter */}
      <div className="mt-8 flex flex-col gap-4 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="搜尋品種、血統名、親代或備註..."
            className="w-full rounded-lg border border-input bg-background py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilterCode('ALL')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              filterCode === 'ALL'
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            全部
          </button>
          {BLOODLINE_CODES.map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setFilterCode(code)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                filterCode === code
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {code}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setOnlyOutcross((v) => !v)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              onlyOutcross
                ? 'bg-accent text-accent-foreground'
                : 'border border-accent/40 text-accent hover:bg-accent/10'
            }`}
          >
            僅看需換血
          </button>
        </div>
      </div>

      {/* Record Cards */}
      {filteredRecords.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
          <p className="font-serif text-lg font-bold text-foreground">
            目前沒有符合條件的飼育紀錄
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            你可以放寬篩選條件，或點擊上方「新增飼育紀錄」建立第一筆檔案。
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {filteredRecords.map((rec) => (
            <article
              key={rec.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">
                      {rec.code}
                    </span>
                    <span className="rounded-md bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                      {rec.stage}
                    </span>
                    {rec.needsOutcross && (
                      <span className="inline-flex items-center gap-1 rounded-md bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                        <AlertCircle className="h-3.5 w-3.5" />
                        建議換血
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {rec.acquiredDate}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-bold text-foreground">
                  {rec.species}
                </h3>
                <p className="text-sm font-medium text-primary">{rec.bloodlineName}</p>

                <dl className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex gap-2">
                    <dt className="shrink-0 font-semibold text-foreground">親代：</dt>
                    <dd>{rec.parentsInfo}</dd>
                  </div>
                  {rec.sizeMm && (
                    <div className="flex gap-2">
                      <dt className="shrink-0 font-semibold text-foreground">規格：</dt>
                      <dd>{rec.sizeMm}</dd>
                    </div>
                  )}
                </dl>

                {rec.notes && (
                  <p className="mt-3 rounded-lg bg-secondary/45 p-3 text-xs leading-relaxed text-muted-foreground">
                    {rec.notes}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={() => openEditForm(rec)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary hover:text-primary"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  編輯
                </button>

                {confirmDeleteId === rec.id ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleDelete(rec.id)}
                      className="rounded-lg bg-destructive px-3 py-1.5 text-xs font-medium text-destructive-foreground"
                    >
                      確認刪除
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted-foreground"
                    >
                      取消
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(rec.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition hover:border-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    刪除
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
