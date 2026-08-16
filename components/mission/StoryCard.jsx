'use client'
import { PriyaDialogue } from '@/components/visualizer/PriyaDialogue'

export function StoryCard({ eyebrow, lines, action, compact }) {
  return <PriyaDialogue title={eyebrow} lines={lines} action={action} compact={compact} />
}
