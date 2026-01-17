import { useState, useEffect, useRef } from 'react'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [selectedGauge, setSelectedGauge] = useState('primary')
  const [gaugeValues, setGaugeValues] = useState({
    primary: 2.5,
    secondary: 0.98,
    tank: 0.88
  })

  const gauges = {
    primary: {
      name: '1차측',
      label: '가압용기',
      value: gaugeValues.primary,
      max: 25,
      threshold: 2.0,
      unit: 'MPa',
      description: '질소가스 가압용기의 압력',
      note: '2.0 MPa 이상 유지 필요'
    },
    secondary: {
      name: '2차측',
      label: '조정압력',
      value: gaugeValues.secondary,
      max: 2.5,
      threshold: 0.8,
      unit: 'MPa',
      description: '압력조정기 출구 압력',
      note: '0.8 MPa 이상 유지 필요'
    },
    tank: {
      name: '탱크',
      label: '약제탱크',
      value: gaugeValues.tank,
      max: 1.5,
      optimalMin: 0.8,
      optimalMax: 0.98,
      unit: 'MPa',
      description: '분말약제 탱크 내부 압력',
      note: '정상 작동 범위: 0.8-0.98 MPa'
    }
  }

  if (currentView === 'home') {
    return <HomeScreen onNavigate={setCurrentView} />
  }

  if (currentView === 'pressure') {
    return (
      <PressureScreen 
        gauges={gauges}
        selectedGauge={selectedGauge}
        setSelectedGauge={setSelectedGauge}
        gaugeValues={gaugeValues}
        setGaugeValues={setGaugeValues}
        onBack={() => setCurrentView('home')}
      />
    )
  }

  return <div>Unknown view</div>
}

function HomeScreen({ onNavigate }) {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-md mx-auto px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center text-2xl">
                🧯
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">고성능화학차</div>
                <h1 className="text-xl font-bold text-gray-800">
                  분말소화장치 <span className="text-base text-gray-600">140KG</span>
                </h1>
              </div>
            </div>
            <a href="tel:031-434-6366" className="flex flex-col items-end">
              <div className="text-xs text-gray-500">긴급연락</div>
              <div className="text-sm font-semibold text-blue-600">031-434-6366</div>
            </a>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-md mx-auto px-5 py-6">
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-500 mb-3">학습 메뉴</h2>
          
          <button
            onClick={() => onNavigate('pressure')}
            className="w-full bg-white rounded-xl shadow-sm p-5 border border-gray-200 hover:border-yellow-400 transition-colors text-left"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold text-gray-800 mb-1">압력 확인</div>
                <div className="text-sm text-gray-500">게이지 모니터링</div>
              </div>
              <div className="text-2xl">📊</div>
            </div>
          </button>
        </div>
      </div>

      {/* Audio Player */}
      <AudioPlayer />
    </div>
  )
}

function PressureScreen({ gauges, selectedGauge, setSelectedGauge, gaugeValues, setGaugeValues, onBack }) {
  const currentGauge = gauges[selectedGauge]
  const currentValue = gaugeValues[selectedGauge]
  const [displayValue, setDisplayValue] = useState(currentValue)
  const [isDragging, setIsDragging] = useState(false)
  const animationFrameRef = useRef(null)
  const gaugeRef = useRef(null)

  // Smooth animation
  useEffect(() => {
    function animate() {
      setDisplayValue(prev => {
        const diff = currentValue - prev
        if (Math.abs(diff) < 0.01) return currentValue
        const speed = isDragging ? 0.3 : 0.15
        return prev + diff * speed
      })
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animationFrameRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [currentValue, isDragging])

  const percentage = (displayValue / currentGauge.max) * 100
  const isNormal = currentGauge.optimalMin
    ? (displayValue >= currentGauge.optimalMin && displayValue <= currentGauge.optimalMax)
    : (displayValue >= currentGauge.threshold)

  const handlePointerDown = (e) => {
    setIsDragging(true)
    if (gaugeRef.current) {
      gaugeRef.current.setPointerCapture(e.pointerId)
    }
  }

  const handlePointerUp = (e) => {
    setIsDragging(false)
    if (gaugeRef.current) {
      gaugeRef.current.releasePointerCapture(e.pointerId)
    }
  }

  const handlePointerMove = (e) => {
    if (!isDragging) return
    e.preventDefault()

    const svg = gaugeRef.current
    if (!svg) return

    const rect = svg.getBoundingClientRect()
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const x = e.clientX - rect.left - centerX
    const y = e.clientY - rect.top - centerY

    let angle = Math.atan2(y, x) * (180 / Math.PI) + 90
    if (angle < 0) angle += 360

    const newPercentage = Math.min(100, Math.max(0, (angle / 360) * 100))
    const newValue = (newPercentage / 100) * currentGauge.max
    setGaugeValues(prev => ({ ...prev, [selectedGauge]: parseFloat(newValue.toFixed(2)) }))
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-md mx-auto px-5 py-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-gray-200"
            >
              ←
            </button>
            <div>
              <div className="text-xs text-gray-500">Pressure Monitoring</div>
              <h1 className="text-lg font-bold text-gray-800">압력 확인</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-5 py-6">
        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm p-2 mb-6 flex space-x-2 border border-gray-200">
          {Object.entries(gauges).map(([key, gauge]) => (
            <button
              key={key}
              onClick={() => setSelectedGauge(key)}
              className={`flex-1 py-3 px-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                selectedGauge === key
                  ? 'bg-yellow-400 text-gray-800 shadow-sm'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {gauge.name}
            </button>
          ))}
        </div>

        {/* Industrial Gauge */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg p-8 mb-4 border border-gray-700">
          <div className="text-center mb-6">
            <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">{currentGauge.label}</div>
            <h2 className="text-lg font-bold text-white">{currentGauge.name}</h2>
          </div>

          {/* Gauge */}
          <div
            ref={gaugeRef}
            className="relative w-56 h-56 mx-auto mb-6 cursor-grab active:cursor-grabbing select-none"
            style={{ touchAction: 'none' }}
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerUp}
          >
            <svg className="w-full h-full -rotate-90">
              <circle cx="112" cy="112" r="92" fill="none" stroke="#374151" strokeWidth="16" />
              <circle
                cx="112"
                cy="112"
                r="92"
                fill="none"
                stroke={isNormal ? '#22C55E' : '#EF4444'}
                strokeWidth="16"
                strokeDasharray={`${percentage * 5.78} 578`}
                strokeLinecap="round"
                style={{ transition: 'stroke 180ms ease-out' }}
              />
              <circle
                cx="112"
                cy="112"
                r="92"
                fill="none"
                stroke={isNormal ? '#22C55E' : '#EF4444'}
                strokeWidth="20"
                strokeDasharray={`${percentage * 5.78} 578`}
                strokeLinecap="round"
                opacity="0.3"
                filter="blur(4px)"
                style={{ transition: 'stroke 180ms ease-out' }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="text-6xl font-bold text-white mb-1 tabular-nums">
                {displayValue.toFixed(2)}
              </div>
              <div className="text-sm text-gray-400 font-medium">{currentGauge.unit}</div>
            </div>

            <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1">
              <div className="text-xs text-gray-300 font-mono">{percentage.toFixed(0)}%</div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors duration-150 ${
                isNormal
                  ? 'bg-green-500/20 border border-green-500/30'
                  : 'bg-red-500/20 border border-red-500/30'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${isNormal ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
              <span className={`text-sm font-semibold ${isNormal ? 'text-green-400' : 'text-red-400'}`}>
                {isNormal ? '정상 작동' : '점검 필요'}
              </span>
            </div>
          </div>

          {/* Normal Range */}
          <div className="bg-black/30 backdrop-blur-sm rounded-lg p-3 border border-gray-700">
            <div className="text-xs text-gray-400 text-center mb-1 uppercase tracking-wide">정상 범위</div>
            <div className="text-center font-bold text-white">
              {currentGauge.optimalMin
                ? `${currentGauge.optimalMin} - ${currentGauge.optimalMax} ${currentGauge.unit}`
                : `≥ ${currentGauge.threshold} ${currentGauge.unit}`}
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
              💡
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-700 leading-relaxed mb-2">{currentGauge.description}</p>
              <p className="text-xs text-gray-500">{currentGauge.note}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleDurationChange = () => setDuration(audio.duration)
    const handleEnded = () => setIsPlaying(false)

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('durationchange', handleDurationChange)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('durationchange', handleDurationChange)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    const progressBar = e.currentTarget
    const rect = progressBar.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = x / rect.width
    audio.currentTime = percentage * duration
  }

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <audio ref={audioRef} src="/audio/dry-chemical.m4a" preload="metadata" />
      <div className="max-w-md mx-auto px-5 py-3">
        <div className="flex items-center space-x-3">
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-300 flex items-center justify-center text-gray-800 shadow-sm hover:shadow-md transition-all flex-shrink-0"
          >
            {isPlaying ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            )}
          </button>
          <div className="flex-1">
            <div className="text-xs text-gray-500 mb-1">🎵 학습 음성 가이드</div>
            <div className="relative h-2 bg-gray-200 rounded-full cursor-pointer" onClick={handleSeek}>
              <div
                className="absolute h-full bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-full transition-all"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
