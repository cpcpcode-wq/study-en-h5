import { create } from 'zustand'

export interface Word {
  id: string
  word: string
  phonetic: string
  definitions: { pos: string; meaning: string }[]
  examples: { en: string; zh: string }[]
}

interface LearningState {
  words: Word[]
  currentIndex: number
  masteredCount: number
  isFinished: boolean
  setWords: (words: Word[]) => void
  nextWord: () => void
  markAsMastered: () => void
  reset: () => void
}

export const useLearningStore = create<LearningState>((set) => ({
  words: [],
  currentIndex: 0,
  masteredCount: 0,
  isFinished: false,
  setWords: (words) => set({ words, currentIndex: 0, masteredCount: 0, isFinished: false }),
  nextWord: () => set((state) => {
    if (state.currentIndex >= state.words.length - 1) {
      return { isFinished: true }
    }
    return { currentIndex: state.currentIndex + 1 }
  }),
  markAsMastered: () => set((state) => ({ masteredCount: state.masteredCount + 1 })),
  reset: () => set({ currentIndex: 0, masteredCount: 0, isFinished: false })
}))
