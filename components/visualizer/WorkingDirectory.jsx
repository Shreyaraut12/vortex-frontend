'use client'
import { AnimatePresence } from 'framer-motion'
import { AnimatedFile } from './AnimatedFile'

export function WorkingDirectory({ files, bare = false }) {
  const content = (
    <>
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-semibold text-gray-200 flex items-center gap-2">
          <span aria-hidden>📁</span> Working Directory
        </h3>
        <span className="text-xs text-gray-500 font-mono">{files.length} file{files.length === 1 ? '' : 's'}</span>
      </div>

      <div className="flex flex-col gap-2 min-h-[3.5rem]">
        <AnimatePresence>
          {files.map((filename) => (
            <AnimatedFile key={filename} filename={filename} tone="default" />
          ))}
        </AnimatePresence>

        {files.length === 0 && (
          <div className="rounded-lg border border-dashed border-white/10 px-4 py-5 text-center">
            <p className="text-xs text-gray-500">Nothing left — everything is staged.</p>
          </div>
        )}
      </div>
    </>
  )

  if (bare) {
    return <div className="flex flex-col gap-3">{content}</div>
  }

  return <div className="rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col gap-3">{content}</div>
}
