import React, { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const OVERLAY_MAP = {
  thinking: 'thought',
  hesitation: 'sweat',
  love: 'hearts',
  excited: 'sparkles',
  sad: 'tears',
  confused: 'question',
  happy: 'confetti',
  sleepy: 'sleeping',
  warning: 'warning',
  prescription_mode: 'prescription',
}

const ThoughtBubble = memo(() => (
  <motion.g
    initial={{ opacity: 0, scale: 0.5, x: 20, y: 20 }}
    animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
    exit={{ opacity: 0, scale: 0.5, x: -10, y: -10 }}
    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
  >
    <motion.ellipse
      cx="140"
      cy="45"
      rx="22"
      ry="12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="text-slate-400"
      opacity={0.6}
    />
    <motion.circle
      cx="126"
      cy="55"
      r="4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="text-slate-400"
      opacity={0.5}
    />
    <motion.circle
      cx="120"
      cy="60"
      r="2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      className="text-slate-400"
      opacity={0.4}
    />
    <motion.text
      x="132"
      y="49"
      fontSize="12"
      fill="currentColor"
      className="text-slate-500"
      opacity={0.7}
      fontFamily="sans-serif"
    >
      ...
    </motion.text>
  </motion.g>
))

const SweatDrop = memo(() => (
  <motion.g
    initial={{ opacity: 0, y: -10, scale: 0.8 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 5, scale: 0.8 }}
    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
  >
    <motion.path
      d="M130 70C130 70 126 80 126 83a4 4 0 008 0C134 80 130 70 130 70z"
      fill="#69B8FF"
      opacity={0.8}
      animate={{
        y: [0, 2, 0],
        opacity: [0.8, 0.6, 0.8],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    />
  </motion.g>
))

const Hearts = memo(() => (
  <>
    <motion.g
      initial={{ opacity: 0, scale: 0, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0, y: -10 }}
      transition={{ delay: 0, type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.path
        d="M50 65l-4-4c-4-4-9-2-9 3 0 5 13 11 13 11s13-6 13-11c0-5-5-7-9-3l-4 4z"
        fill="#FF6B8A"
        transform="scale(0.8) translate(10, 10)"
        animate={{
          y: [0, -3, 0],
          scale: [0.8, 0.9, 0.8],
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.g>
    <motion.g
      initial={{ opacity: 0, scale: 0, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0, y: -10 }}
      transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 20 }}
    >
      <motion.path
        d="M125 65l-4-4c-4-4-9-2-9 3 0 5 13 11 13 11s13-6 13-11c0-5-5-7-9-3l-4 4z"
        fill="#FF6B8A"
        transform="scale(0.6) translate(60, 5)"
        animate={{
          y: [0, -2, 0],
          scale: [0.6, 0.7, 0.6],
        }}
        transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
      />
    </motion.g>
  </>
))

const Sparkles = memo(() => (
  <>
    <motion.g
      initial={{ opacity: 0, scale: 0, rotate: -45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0, rotate: 45 }}
      transition={{ delay: 0, type: 'spring', stiffness: 250, damping: 15 }}
    >
      <motion.path
        d="M40 55l4-10 4 10 10 4-10 4-4 10-4-10-10-4z"
        fill="#FFD700"
        animate={{
          rotate: [0, 15, 0, -15, 0],
          scale: [1, 1.1, 1, 1.1, 1],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.g>
    <motion.g
      initial={{ opacity: 0, scale: 0, rotate: 45 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      exit={{ opacity: 0, scale: 0, rotate: -45 }}
      transition={{ delay: 0.1, type: 'spring', stiffness: 250, damping: 15 }}
    >
      <motion.path
        d="M135 55l3-8 3 8 8 3-8 3-3 8-3-8-8-3z"
        fill="#FFD700"
        animate={{
          rotate: [0, -10, 0, 10, 0],
          scale: [1, 1.15, 1, 1.15, 1],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      />
    </motion.g>
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ delay: 0.05, type: 'spring', stiffness: 250, damping: 15 }}
    >
      <motion.path
        d="M90 35l3-7 3 7 7 3-7 3-3 7-3-7-7-3z"
        fill="#FFD700"
        animate={{
          rotate: [0, 20, 0, -20, 0],
          scale: [1, 1.2, 1, 1.2, 1],
        }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
      />
    </motion.g>
  </>
))

const QuestionMark = memo(() => (
  <motion.g
    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    exit={{ opacity: 0, scale: 0.5, rotate: 20 }}
    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
  >
    <motion.text
      x="140"
      y="50"
      fontSize="24"
      fontWeight="bold"
      fill="#8B7355"
      opacity={0.8}
      fontFamily="sans-serif"
      animate={{
        y: [0, -3, 0],
        rotate: [0, 5, 0, -5, 0],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      ?
    </motion.text>
  </motion.g>
))

const Confetti = memo(() => (
  <>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <motion.g
        key={i}
        initial={{ opacity: 0, y: -20, scale: 0 }}
        animate={{
          opacity: [0, 1, 1, 0],
          y: [-20, 0, -10, -30],
          x: [0, (i - 2.5) * 15, (i - 2.5) * 20, (i - 2.5) * 25],
          scale: [0, 1, 1, 0.5],
          rotate: [0, 180, 360, 540],
        }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 2,
          delay: i * 0.1,
          repeat: Infinity,
          repeatDelay: 1,
          ease: 'easeOut',
        }}
      >
        <rect
          x="85"
          y="40"
          width="6"
          height="6"
          fill={['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCF7F', '#A78BFA', '#F093FB'][i]}
          rx="1"
        />
      </motion.g>
    ))}
  </>
))

const Tears = memo(() => (
  <>
    <motion.g
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 5 }}
    >
      <motion.ellipse
        cx="55"
        cy="110"
        rx="4"
        ry="6"
        fill="#69B8FF"
        opacity={0.8}
        animate={{
          y: [0, 5, 0],
          opacity: [0.8, 0.4, 0.8],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.g>
    <motion.g
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 5 }}
      transition={{ delay: 0.3 }}
    >
      <motion.ellipse
        cx="125"
        cy="110"
        rx="4"
        ry="6"
        fill="#69B8FF"
        opacity={0.8}
        animate={{
          y: [0, 5, 0],
          opacity: [0.8, 0.4, 0.8],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
    </motion.g>
  </>
))

const Sleeping = memo(() => (
  <motion.g
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
  >
    <motion.text
      x="135"
      y="50"
      fontSize="18"
      fill="#8B9DC3"
      fontFamily="sans-serif"
      fontWeight="bold"
      animate={{
        y: [0, -2, 0],
        opacity: [0.7, 1, 0.7],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      z
    </motion.text>
    <motion.text
      x="145"
      y="40"
      fontSize="14"
      fill="#8B9DC3"
      fontFamily="sans-serif"
      animate={{
        y: [0, -3, 0],
        opacity: [0.5, 0.9, 0.5],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
    >
      z
    </motion.text>
  </motion.g>
))

const WarningIcon = memo(() => (
  <motion.g
    initial={{ opacity: 0, scale: 0.5, y: -10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.5, y: -10 }}
    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
  >
    <motion.path
      d="M140 35L128 60h24L140 35z"
      fill="#F59E0B"
      stroke="#92400E"
      strokeWidth="2"
      animate={{
        scale: [1, 1.05, 1],
      }}
      transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.text
      x="140"
      y="54"
      fontSize="14"
      fontWeight="bold"
      fill="#92400E"
      textAnchor="middle"
      fontFamily="sans-serif"
    >
      !
    </motion.text>
  </motion.g>
))

const PrescriptionIcon = memo(() => (
  <motion.g
    initial={{ opacity: 0, scale: 0.5, x: 20 }}
    animate={{ opacity: 1, scale: 1, x: 0 }}
    exit={{ opacity: 0, scale: 0.5, x: -20 }}
    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
  >
    <motion.rect
      x="125"
      y="35"
      width="24"
      height="30"
      rx="3"
      fill="#E0E7FF"
      stroke="#6366F1"
      strokeWidth="2"
      animate={{
        rotate: [0, 3, 0, -3, 0],
      }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.path
      d="M132 42h10M132 48h10M132 54h6"
      stroke="#6366F1"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <motion.g
      animate={{
        opacity: [0.5, 1, 0.5],
        scale: [0.8, 1.2, 0.8],
      }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="150" cy="50" r="3" fill="#6366F1" opacity={0.6} />
    </motion.g>
  </motion.g>
))

const OverlayComponents = {
  thought: ThoughtBubble,
  sweat: SweatDrop,
  hearts: Hearts,
  sparkles: Sparkles,
  question: QuestionMark,
  confetti: Confetti,
  tears: Tears,
  sleeping: Sleeping,
  warning: WarningIcon,
  prescription: PrescriptionIcon,
}

const AvatarEmotionOverlay = memo(({ emotion, isActive }) => {
  const overlayType = OVERLAY_MAP[emotion]

  if (!overlayType || !isActive) return null

  const OverlayComponent = OverlayComponents[overlayType]

  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <OverlayComponent />
      )}
    </AnimatePresence>
  )
})

export default AvatarEmotionOverlay
