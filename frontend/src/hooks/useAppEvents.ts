import { useEffect, useRef } from 'react'

export const useAppEvents = (appId: string | undefined, onSyncComplete: () => void) => {
  const callbackRef = useRef(onSyncComplete)

  useEffect(() => {
    callbackRef.current = onSyncComplete
  })

  useEffect(() => {
    if (!appId) return

    const source = new EventSource(`/api/v1/apps/${appId}/events`)
    source.addEventListener('sync:complete', () => callbackRef.current())

    return () => source.close()
  }, [appId])
}
