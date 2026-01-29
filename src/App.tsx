import React from 'react'
import { Book, GraduationCap, Layout, User } from 'lucide-react'
import { useUserStore } from './stores/userStore'

const App: React.FC = () => {
  const { user } = useUserStore()

  return (
    <div className="flex-1 flex flex-col pb-20">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-indigo-600 text-white rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">你好，{user.nickname}</h1>
            <p className="opacity-80 text-sm">今天也要加油学习哦！</p>
          </div>
          <img src={user.avatar} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" alt="avatar" />
        </div>
        
        <div className="grid grid-cols-2 gap-4 bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
          <div className="text-center">
            <p className="text-xs opacity-70">坚持天数</p>
            <p className="text-xl font-bold">{user.streakDays}</p>
          </div>
          <div className="text-center border-l border-white/20">
            <p className="text-xs opacity-70">累计词汇</p>
            <p className="text-xl font-bold">{user.totalWords}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 py-8 space-y-6">
        <section>
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Layout className="w-5 h-5 text-indigo-600" />
            快速开始
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex flex-col items-center justify-center gap-2 py-8 active:scale-95 transition-transform cursor-pointer">
              <Book className="w-8 h-8 text-indigo-600" />
              <span className="font-medium">词汇背诵</span>
            </div>
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex flex-col items-center justify-center gap-2 py-8 active:scale-95 transition-transform cursor-pointer">
              <GraduationCap className="w-8 h-8 text-emerald-600" />
              <span className="font-medium">语法专项</span>
            </div>
          </div>
        </section>

        <section className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold">今日目标</h2>
            <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">进行中</span>
          </div>
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
              <span>复习 20 个单词</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-indigo-600"></div>
              <span>完成 1 篇阅读理解</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 px-8 py-4 flex justify-between items-center shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col items-center gap-1 text-indigo-600">
          <Layout className="w-6 h-6" />
          <span className="text-[10px] font-medium">首页</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <Book className="w-6 h-6" />
          <span className="text-[10px] font-medium">学习</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <GraduationCap className="w-6 h-6" />
          <span className="text-[10px] font-medium">练习</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-gray-400">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium">我的</span>
        </div>
      </nav>
    </div>
  )
}

export default App
