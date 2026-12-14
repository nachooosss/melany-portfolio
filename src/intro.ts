import { useSyncExternalStore } from 'react'

/**
 * Señal global "la intro puede empezar": se activa cuando el preloader
 * comienza a retirarse, para que las animaciones de entrada (portada,
 * cabecera de proyecto) no ocurran ocultas detrás de la pantalla de carga.
 */
let ready = false
const listeners = new Set<() => void>()

export function setIntroReady() {
  if (ready) return
  ready = true
  listeners.forEach((l) => l())
}

export function useIntroReady() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => ready,
  )
}
