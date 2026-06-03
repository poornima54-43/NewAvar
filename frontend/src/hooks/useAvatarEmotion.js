import { useState, useEffect, useRef, useCallback } from 'react'
import detectSentiment from '../utils/sentiment'

export default function useAvatarEmotion(latestResponse, isSpeaking) {
  const [currentEmotion, setCurrentEmotion] = useState(null)
  const [dominantEmotion, setDominantEmotion] = useState(null)
  const holdTimerRef = useRef(null)
  const prevSpeakingRef = useRef(false)

  useEffect(() => {
    if (latestResponse) {
      const emotion = detectSentiment(latestResponse)
      setDominantEmotion(emotion)
      setCurrentEmotion(emotion)
    }
  }, [latestResponse])

  useEffect(() => {
    const wasSpeaking = prevSpeakingRef.current
    prevSpeakingRef.current = !!isSpeaking

    if (wasSpeaking && !isSpeaking && dominantEmotion) {
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current)
      holdTimerRef.current = setTimeout(() => {
        setCurrentEmotion(null)
      }, 2500)
    }

    return () => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current)
      }
    }
  }, [isSpeaking, dominantEmotion])

  const clearEmotion = useCallback(() => {
    setCurrentEmotion(null)
    setDominantEmotion(null)
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current)
    }
  }, [])

  return { currentEmotion, dominantEmotion, clearEmotion }
}
