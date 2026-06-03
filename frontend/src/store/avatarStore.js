import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const initialMicroExpressions = {
  eyeDriftX: 0,
  eyeDriftY: 0,
  headSwayX: 0,
  headTilt: 0,
  breathingOffset: 0,
  eyeScaleY: 1,
}

const initialState = {
  emotion: 'idle',
  previousEmotion: 'idle',
  emotionIntensity: 0.5,
  isListening: false,
  isThinking: false,
  isSpeaking: false,
  isBlinking: false,
  isPrescriptionMode: false,
  prescriptionConfidence: null,
  visemeParams: null,
  microExpressions: initialMicroExpressions,
  interpMouthBlend: 0,
  speechRate: 1,
  speechPitch: 1,
  emotionSource: null,
  emotionTimestamp: 0,
}

export const useAvatarStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      setEmotion: (emotion, source = 'manual', intensity = 0.5) => {
        const current = get()
        if (current.emotion === emotion) return

        set({
          previousEmotion: current.emotion,
          emotion,
          emotionIntensity: intensity,
          emotionSource: source,
          emotionTimestamp: Date.now(),
        })
      },

      setListening: (isListening) => {
        const { emotion, setEmotion } = get()
        set({ isListening })

        if (isListening) {
          setEmotion('listening', 'voice')
        } else if (emotion === 'listening') {
          setEmotion('idle', 'voice')
        }
      },

      setThinking: (isThinking) => {
        const { emotion, setEmotion, isSpeaking } = get()
        set({ isThinking })

        if (isThinking && !isSpeaking) {
          setEmotion('thinking', 'ai')
        } else if (!isThinking && emotion === 'thinking') {
          setEmotion('idle', 'ai')
        }
      },

      setSpeaking: (isSpeaking, visemeParams = null) => {
        const { emotion, setEmotion } = get()
        set({ isSpeaking, visemeParams })

        if (isSpeaking) {
          if (emotion !== 'speaking') {
            setEmotion('speaking', 'ai')
          }
        } else if (emotion === 'speaking') {
          setEmotion('idle', 'ai')
        }
      },

      setBlinking: (isBlinking) => set({ isBlinking }),

      setPrescriptionMode: (active, confidence = null) => {
        const { setEmotion } = get()
        set({
          isPrescriptionMode: active,
          prescriptionConfidence: confidence,
        })

        if (active) {
          setEmotion('prescription_mode', 'prescription')
        } else if (confidence !== null && confidence < 0.7) {
          setEmotion('warning', 'prescription')
        }
      },

      setVisemeParams: (params) => set({ visemeParams: params }),

      setMicroExpressions: (expressions) =>
        set((state) => ({
          microExpressions: { ...state.microExpressions, ...expressions },
        })),

      updateMicroExpressions: () => {
        const time = Date.now() / 1000
        const breathing = Math.sin(time * 1.5) * 0.02
        const sway = Math.sin(time * 0.8) * 1.5
        const tilt = Math.sin(time * 0.5) * 1

        set((state) => ({
          microExpressions: {
            ...state.microExpressions,
            breathingOffset: breathing,
            headSwayX: sway,
            headTilt: tilt,
          },
        }))
      },

      transitionToIdle: () => {
        const { setEmotion, isListening, isThinking, isSpeaking } = get()
        if (!isListening && !isThinking && !isSpeaking) {
          setEmotion('idle', 'manual', 0)
        }
      },

      reset: () => set(initialState),
    }),
    {
      name: 'voav-avatar-storage',
      partialize: (state) => ({
        emotion: state.emotion,
        emotionIntensity: state.emotionIntensity,
      }),
    }
  )
)

export default useAvatarStore
