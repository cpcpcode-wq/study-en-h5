import React, { useState } from 'react'
import { ChevronLeft, Volume2, CheckCircle, XCircle } from 'lucide-react'
import { useLearningStore, Word } from '../../stores/learningStore'

const MOCK_WORDS: Word[] = [
  {
    id: '1',
    word: 'accomplish',
    phonetic: '/əˈkɒmplɪʃ/',
    definitions: [{ pos: 'v.', meaning: '完成，实现' }],
    examples: [{ en: 'We accomplished all our goals.', zh: '我们完成了所有目标。' }]
  },
  {
    id: '2',
    word: 'beneficial',
    phonetic: '/ˌbenɪˈfɪʃl/',
    definitions: [{ pos: 'adj.', meaning: '有利的，有益的' }],
    examples: [{ en: 'A good diet is beneficial to health.', zh: '良好的饮食有益于健康。' }]
  }
]

export const VocabularyPage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const { words, currentIndex, isFinished, nextWord, markAsMastered, setWords } = useLearningStore()
  const [showDetail, setShowDetail] = useState(false)

  // Initialize mock data if empty
  if (words.length === 0) {
    setWords(MOCK_WORDS)
    return null
  }

  const currentWord = words[currentIndex]

  if (isFinished) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">学习完成！</h2>
        <p className="text-gray-500 text-sm">你今天表现得太棒了，继续保持！</p>
        <button onClick={onBack} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg">
          返回首页
        </button>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <header className="px-4 py-4 flex items-center gap-2">
        <button onClick={onBack}><ChevronLeft className="w-6 h-6 text-gray-400" /></button>
        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden mx-4">
          <div 
            className="h-full bg-indigo-600 transition-all duration-300" 
            style={{ width: `${((currentIndex) / words.length) * 100}%` }}
          />
        </div>
        <span className="text-xs text-gray-400">{currentIndex + 1}/{words.length}</span>
      </header>

      {/* Word Card */}
      <main className="flex-1 px-6 flex flex-col justify-center py-12">
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">{currentWord.word}</h1>
            <div className="flex items-center gap-2 text-indigo-600">
              <span className="text-lg font-serif italic">{currentWord.phonetic}</span>
              <Volume2 className="w-5 h-5 cursor-pointer active:scale-90" />
            </div>
          </div>

          {showDetail ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">中文释义</p>
                {currentWord.definitions.map((def, idx) => (
                  <p key={idx} className="text-lg text-gray-700">
                    <span className="font-medium mr-2">{def.pos}</span>
                    {def.meaning}
                  </p>
                ))}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">例句</p>
                {currentWord.examples.map((ex, idx) => (
                  <div key={idx} className="space-y-1">
                    <p className="text-gray-800 leading-relaxed">{ex.en}</p>
                    <p className="text-gray-500 text-sm">{ex.zh}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-40 flex items-center justify-center">
              <button 
                onClick={() => setShowDetail(true)}
                className="text-indigo-600 bg-indigo-50 px-6 py-3 rounded-full text-sm font-medium active:scale-95 transition-transform"
              >
                点击查看释义
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer Actions */}
      <footer className="p-6 grid grid-cols-2 gap-4 border-t border-gray-50">
        <button 
          onClick={() => { nextWord(); setShowDetail(false); }}
          className="flex items-center justify-center gap-2 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold active:scale-95 transition-transform"
        >
          <XCircle className="w-5 h-5" />
          不认识
        </button>
        <button 
          onClick={() => { markAsMastered(); nextWord(); setShowDetail(false); }}
          className="flex items-center justify-center gap-2 py-4 bg-indigo-600 text-white rounded-2xl font-bold active:scale-95 transition-transform shadow-lg shadow-indigo-100"
        >
          <CheckCircle className="w-5 h-5" />
          认识了
        </button>
      </footer>
    </div>
  )
}
