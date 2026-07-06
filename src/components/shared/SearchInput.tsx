import { Search, X } from "lucide-react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useDebounce } from "@/hooks/useDebounce"
import { cn } from "@/lib/utils"

interface SearchInputProps {
  value?: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  debounce?: number
}

export function SearchInput({
  value: externalValue,
  onChange,
  placeholder,
  className,
  debounce = 300,
}: SearchInputProps) {
  const resolvedPlaceholder = placeholder ?? "Axtar..."
  const [internal, setInternal] = useState(externalValue ?? "")
  const debounced = useDebounce(internal, debounce)
  const onChangeRef = useRef(onChange)
  const internalRef = useRef(internal)
  // Keep refs up-to-date after each render (useLayoutEffect runs before paint,
  // avoiding the "ref mutation during render" warning from React Compiler)
  useLayoutEffect(() => {
    onChangeRef.current = onChange
    internalRef.current = internal
  })

  useEffect(() => {
    onChangeRef.current(debounced)
  }, [debounced])

  useEffect(() => {
    if (externalValue !== undefined && externalValue !== internalRef.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInternal(externalValue)
    }
  }, [externalValue])

  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
      <Input
        value={internal}
        onChange={(e) => setInternal(e.target.value)}
        placeholder={resolvedPlaceholder}
        className="pl-9 pr-9"
      />
      {internal && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
          aria-label="Axtarışı təmizlə"
          onClick={() => {
            setInternal("")
            onChangeRef.current("")
          }}
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </Button>
      )}
    </div>
  )
}
