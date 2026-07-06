import { useEffect, useLayoutEffect, useRef } from "react"

export function useAttemptTimer(active: boolean, setTimeLeft: (updater: (t: number) => number) => void, onExpire: () => void) {
  const onExpireRef = useRef(onExpire)
  useLayoutEffect(() => {
    onExpireRef.current = onExpire
  })

  useEffect(() => {
    if (!active) return
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(interval)
          onExpireRef.current()
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [active, setTimeLeft])
}
