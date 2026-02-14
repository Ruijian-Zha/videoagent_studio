interface ScriptTabProps {
  script: string
  notes?: string
}

export function ScriptTab({ script, notes }: ScriptTabProps) {
  const lines = script.split("\n")

  return (
    <div className="max-w-2xl space-y-6">
      <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-6">
        <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-neutral-300">
          {lines.map((line, i) => {
            const trimmed = line.trim()

            if (/^(EXT\.|INT\.|CUT TO:)/.test(trimmed)) {
              return (
                <span key={i} className="block font-bold text-neutral-100">
                  {line}
                  {"\n"}
                </span>
              )
            }

            if (
              /^[A-Z][A-Z\s'()]+$/.test(trimmed) &&
              trimmed.length > 1 &&
              !trimmed.startsWith("EXT") &&
              !trimmed.startsWith("INT")
            ) {
              return (
                <span key={i} className="block font-semibold text-amber-400/80">
                  {line}
                  {"\n"}
                </span>
              )
            }

            if (/^\(.*\)$/.test(trimmed)) {
              return (
                <span key={i} className="block italic text-neutral-500">
                  {line}
                  {"\n"}
                </span>
              )
            }

            if (trimmed === "") {
              return (
                <span key={i} className="block">
                  {"\n"}
                </span>
              )
            }

            return (
              <span key={i} className="block">
                {line}
                {"\n"}
              </span>
            )
          })}
        </pre>
      </div>

      {notes && (
        <div className="rounded-lg border border-neutral-800 bg-neutral-900/50 p-5">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-neutral-500">
            Scene Notes
          </p>
          <p className="text-sm leading-relaxed text-neutral-400">{notes}</p>
        </div>
      )}
    </div>
  )
}
