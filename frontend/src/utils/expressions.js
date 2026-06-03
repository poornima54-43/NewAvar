export const EXPRESSIONS = {
  neutral: {
    mouth: 'M72 126 Q90 134 108 126',
    browL: 'M55 70 Q67 64 75 68',
    browR: 'M105 68 Q113 64 125 70',
    cheekOpacity: 0,
    tearOpacity: 0,
  },
  happy: {
    mouth: 'M68 120 Q90 142 112 120',
    browL: 'M55 68 Q67 62 75 66',
    browR: 'M105 66 Q113 62 125 68',
    cheekOpacity: 0.45,
    tearOpacity: 0,
  },
  sad: {
    mouth: 'M72 132 Q90 124 108 132',
    browL: 'M55 68 Q67 72 75 70',
    browR: 'M105 70 Q113 72 125 68',
    cheekOpacity: 0,
    tearOpacity: 0.75,
  },
  surprised: {
    mouth: 'M78 122 Q90 140 102 122',
    browL: 'M52 64 Q64 56 74 60',
    browR: 'M106 60 Q116 56 128 64',
    cheekOpacity: 0,
    tearOpacity: 0,
  },
  thinking: {
    mouth: 'M72 128 Q90 130 108 126',
    browL: 'M55 68 Q67 64 75 70',
    browR: 'M105 66 Q113 68 125 68',
    cheekOpacity: 0,
    tearOpacity: 0,
  },
  love: {
    mouth: 'M70 122 Q90 140 110 122',
    browL: 'M55 66 Q67 60 75 64',
    browR: 'M105 64 Q113 60 125 66',
    cheekOpacity: 0.6,
    tearOpacity: 0,
  },
  excited: {
    mouth: 'M72 118 Q90 144 108 118',
    browL: 'M52 62 Q64 54 74 58',
    browR: 'M106 58 Q116 54 128 62',
    cheekOpacity: 0.5,
    tearOpacity: 0,
  },
  angry: {
    mouth: 'M74 134 Q90 126 106 134',
    browL: 'M58 72 Q67 62 76 68',
    browR: 'M104 68 Q113 62 122 72',
    cheekOpacity: 0,
    tearOpacity: 0,
  },
  hesitation: {
    mouth: 'M76 130 Q90 132 104 130',
    browL: 'M55 66 Q67 60 75 64',
    browR: 'M105 68 Q113 68 125 70',
    cheekOpacity: 0,
    tearOpacity: 0,
  },
  confused: {
    mouth: 'M76 132 Q90 128 104 132',
    browL: 'M55 64 Q67 68 75 72',
    browR: 'M105 64 Q113 60 125 66',
    cheekOpacity: 0,
    tearOpacity: 0,
  },
}

export function getExpression(name) {
  return EXPRESSIONS[name] ?? EXPRESSIONS.neutral
}

export const OVERLAY_MAP = {
  thinking: 'thought',
  love: 'hearts',
  excited: 'sparkles',
  sad: 'tears',
  confused: 'question',
  hesitation: 'sweat',
  shy: 'sweat',
  happy: 'confetti',
}

export function getOverlayType(emotion) {
  return OVERLAY_MAP[emotion] || null
}
