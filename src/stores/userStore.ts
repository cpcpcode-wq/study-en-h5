import { create } from 'zustand'

interface UserState {
  user: {
    nickname: string
    grade: string
    avatar: string
    totalWords: number
    streakDays: number
  }
}

export const useUserStore = create<UserState>((set) => ({
  user: {
    nickname: '学习达人',
    grade: '高三',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    totalWords: 1250,
    streakDays: 15
  }
}))
