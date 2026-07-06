import { forwardRef, useImperativeHandle, useRef } from "react"
import { cn } from "@/lib/utils"
import {
  AZ_LOCAL_DIGITS,
  AZ_PHONE_PREFIX,
  extractAzLocalDigits,
  formatAzLocalDigits,
  normalizeAzPhone,
} from "@/lib/phone"

interface PhoneInputProps {
  value?: string
  onChange?: (value: string) => void
  onBlur?: React.FocusEventHandler<HTMLInputElement>
  name?: string
  id?: string
  placeholder?: string
  className?: string
  disabled?: boolean
  /** Forwarded to the inner input — used by `aria-invalid` styling from form libs. */
  "aria-invalid"?: boolean
  "aria-describedby"?: string
  autoFocus?: boolean
}

/**
 * Input for Azerbaijan mobile numbers.
 *
 * - Renders a fixed `+994` prefix on the left.
 * - User types only the 9-digit local portion (operator code + subscriber).
 * - Accepts any pasted format (`+994501234567`, `0501234567`, `050 123 45 67`, …)
 *   and normalizes it into the displayed shape.
 * - Emits the canonical `+994XXXXXXXXX` to the parent via `onChange`,
 *   or `""` when the field is empty / incomplete.
 */
export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(function PhoneInput(
  {
    value,
    onChange,
    onBlur,
    name,
    id,
    placeholder = "50 123 45 67",
    className,
    disabled,
    autoFocus,
    "aria-invalid": ariaInvalid,
    "aria-describedby": ariaDescribedBy,
  },
  ref
) {
  const innerRef = useRef<HTMLInputElement>(null)
  useImperativeHandle(ref, () => innerRef.current as HTMLInputElement)

  const localDigits = extractAzLocalDigits(value ?? "")
  const displayValue = formatAzLocalDigits(localDigits)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const next = extractAzLocalDigits(e.target.value)
    if (!next) {
      onChange?.("")
      return
    }
    onChange?.(
      next.length === AZ_LOCAL_DIGITS ? normalizeAzPhone(next) : `${AZ_PHONE_PREFIX}${next}`
    )
  }

  return (
    <div
      className={cn(
        "flex items-center rounded-md border border-input bg-transparent text-sm transition-colors",
        "focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
        ariaInvalid && "border-destructive focus-within:ring-destructive/20 focus-within:border-destructive",
        disabled && "cursor-not-allowed opacity-50",
        "h-9",
        className
      )}
      onClick={() => innerRef.current?.focus()}
    >
      <span className="select-none px-3 text-muted-foreground border-r border-input">
        {AZ_PHONE_PREFIX}
      </span>
      <input
        ref={innerRef}
        id={id}
        name={name}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        autoFocus={autoFocus}
        disabled={disabled}
        placeholder={placeholder}
        value={displayValue}
        onChange={handleChange}
        onBlur={onBlur}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        className={cn(
          "flex-1 bg-transparent px-3 outline-none placeholder:text-muted-foreground",
          "disabled:cursor-not-allowed"
        )}
      />
    </div>
  )
})
