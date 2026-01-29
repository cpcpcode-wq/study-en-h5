import React, { useState } from 'react'
import { Book, GraduationCap, Layout, User } from 'lucide-react'
import { useUserStore } from './stores/userStore'
import { VocabularyPage } from './features/vocabulary/VocabularyPage'

const App: React.FC = () => {
  const { user } = useUserStore()
  const [currentPage, setCurrentPage] = useState<'home' | 'vocabulary'>('home')

  if (currentPage === 'vocabulary') {
    return <VocabularyPage onBack={() => setCurrentPage('home')} />
  }

  return (
    <div className="flex-1 flex flex-col pb-20 bg-gray-50/30">
      {/* Header */}
      <header className="px-6 pt-12 pb-8 bg-indigo-600 text-white rounded-b-[2.5rem] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
        <div className="relative">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">你好，{user.nickname}</h1>
              <p className="opacity-80 text-sm mt-1">今天也要加油学习哦！</p>
            </div>
            <div className="relative">
              <img src={user.avatar} className="w-14 h-14 rounded-2xl border-2 border-white/50 shadow-md bg-white/20 backdrop-blur-sm" alt="avatar" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 border-2 border-indigo-600 rounded-full" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 bg-white/10 p-5 rounded-3xl backdrop-blur-md border border-white/10">
            <div className="text-center">
              <p className="text-xs font-medium opacity-70 mb-1">学习天数</p>
              <div className="flex items-center justify-center gap-1">
                <span className="text-2xl font-black">{user.streakDays}</span>
                <span className="text-[10px] bg-orange-400 px-1.5 py-0.5 rounded-lg">🔥</span>
              </div>
            </div>
            <div className="text-center border-l border-white/10 pl-4">
              <p className="text-xs font-medium opacity-70 mb-1">掌握单词</p>
              <div className="flex items-center justify-center gap-1">
                <span className="text-2xl font-black">{user.totalWords}</span>
                <span className="text-[10px] bg-blue-400 px-1.5 py-0.5 rounded-lg">📚</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-10 space-y-10">
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-black text-gray-800 tracking-tight">核心练习</h2>
            <span className="text-xs text-indigo-600 font-bold">查看全部</span>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div 
              onClick={() => setCurrentPage('vocabulary')}
              className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 py-10 active:scale-95 transition-all cursor-pointer group hover:border-indigo-200 hover:shadow-indigo-50/50"
            >
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                <Book className="w-7 h-7 text-indigo-600 group-hover:text-white transition-colors" />
              </div>
              <span className="font-bold text-gray-700">词汇背诵</span>
            </div>
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col items-center justify-center gap-3 py-10 active:scale-95 transition-all cursor-pointer group opacity-50">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-emerald-600" />
              </div>
              <span className="font-bold text-gray-700">语法专项</span>
            </div>
          </div>
        </section>

        <section className="bg-white p-7 rounded-[2.5rem] shadow-sm border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
             <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center text-yellow-500 font-bold text-xs rotate-12">Goal</div>
          </div>
          <h2 className="text-lg font-black text-gray-800 mb-5 tracking-tight">今日进度</h2>
          <div className="space-y-5 text-sm font-medium">
            <div className="flex items-center gap-4 group">
              <div className="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                <div className="w-2 h-2 rounded-full bg-indigo-600 group-hover:bg-white" />
              </div>
              <span className="text-gray-600">完成 20 个单词复习</span>
            </div>
            <div className="flex items-center gap-4 group">
              <div className="w-6 h-6 rounded-lg bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                <div className="w-2 h-2 rounded-full bg-indigo-600 group-hover:bg-white" />
              </div>
              <span className="text-gray-600">练习 1 篇阅读理解</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/80 backdrop-blur-xl border-t border-gray-100 px-8 py-5 flex justify-between items-center shadow-2xl z-50 rounded-t-[2rem]">
        <div className="flex flex-col items-center gap-1.5 text-indigo-600 scale-110 transition-transform">
          <Layout className="w-6 h-6 stroke-[2.5px]" />
          <span className="text-[10px] font-black uppercase tracking-tighter">Home</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-gray-300 hover:text-indigo-400 transition-colors">
          <Book className="w-6 h-6 stroke-[2px]" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Learn</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-gray-300 hover:text-indigo-400 transition-colors">
          <GraduationCap className="w-6 h-6 stroke-[2px]" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Exam</span>
        </div>
        <div className="flex flex-col items-center gap-1.5 text-gray-300 hover:text-indigo-400 transition-colors">
          <User className="w-6 h-6 stroke-[2px]" />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Me</span>
        </div>
      </nav>
    </div>
  )
}

export default App
