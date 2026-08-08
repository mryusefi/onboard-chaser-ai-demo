import { useCallback, useRef, useState } from 'react'
import { UploadCloud, CheckCircle2, FileText } from 'lucide-react'

const ACCEPTED_EXT = ['.pdf', '.jpg', '.jpeg', '.png']

export default function FileUpload({ onUploadComplete, accept = '.pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png' }) {
  const [state, setState] = useState('idle') // idle | uploading | success
  const [progress, setProgress] = useState(0)
  const [fileName, setFileName] = useState('')
  const [isDragOver, setIsDragOver] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const runUpload = useCallback(
    (file) => {
      if (!file) return
      const ext = '.' + file.name.split('.').pop().toLowerCase()
      if (!ACCEPTED_EXT.includes(ext)) {
        setError('Please upload a PDF, JPG or PNG file.')
        return
      }
      if (file.size > 10 * 1024 * 1024) {
        setError('File is larger than 10 MB.')
        return
      }
      setError('')
      setFileName(file.name)
      setState('uploading')
      setProgress(0)

      let pct = 0
      const interval = setInterval(() => {
        pct = Math.min(100, pct + Math.random() * 28 + 12)
        setProgress(pct)
        if (pct >= 100) {
          clearInterval(interval)
          setState('success')
          window.setTimeout(() => {
            onUploadComplete?.(file)
          }, 700)
        }
      }, 220)
    },
    [onUploadComplete]
  )

  function handleInputChange(e) {
    const file = e.target.files?.[0]
    runUpload(file)
    e.target.value = ''
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragOver(false)
    if (state === 'uploading') return
    const file = e.dataTransfer.files?.[0]
    runUpload(file)
  }

  if (state === 'uploading') {
    return (
      <div className="rounded-xl border border-border-soft bg-surface-sunken/60 px-4 py-3.5">
        <div className="flex items-center gap-2.5 text-[13px] font-medium text-ink">
          <FileText className="h-4 w-4 text-ink-faint" />
          <span className="flex-1 truncate">{fileName}</span>
          <span className="tabular font-mono text-xs text-ink-soft">{Math.round(progress)}%</span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-border-soft">
          <div
            className="h-full rounded-full bg-brand transition-[width] duration-200 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-ink-faint">Uploading…</p>
      </div>
    )
  }

  if (state === 'success') {
    return (
      <div className="flex items-center gap-2.5 rounded-xl border border-success/25 bg-success-soft px-4 py-3.5">
        <CheckCircle2 className="h-5 w-5 shrink-0 text-success" />
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-medium text-success">Upload complete</p>
          <p className="truncate text-xs text-success/80">{fileName}</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <label
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragOver(true)
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
          isDragOver ? 'border-brand bg-brand-soft' : 'border-border hover:border-ink-faint hover:bg-surface-sunken/60'
        }`}
      >
        <UploadCloud className={`h-5 w-5 ${isDragOver ? 'text-brand' : 'text-ink-faint'}`} />
        <span className="text-[13px] font-medium text-ink">
          <span className="text-brand">Upload a document</span> or drag and drop
        </span>
        <span className="text-xs text-ink-faint">PDF, JPG or PNG · Maximum 10 MB</span>
        <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={handleInputChange} />
      </label>
      {error ? <p className="mt-1.5 text-xs text-danger">{error}</p> : null}
    </div>
  )
}
