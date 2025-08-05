"use client"

import { useEffect, useRef, useState } from "react"
import "./SpaceShooterGame.css"
import Header from "../common/Header"
import NavigationBack from "../common/NavigationBack"
import { useNavigate } from 'react-router-dom';


const MASTER_WORD_LIST = [
  "SAVE",
  "GOAL",
  "TIME",
  "SAFE",
  "FAST",
  "GROW",
  "DEAL",
  "COMPLEX",
  "PASSWORD",
  "FRAUD",
  "SLOW",
  "MANUAL",
  "UNCLEAR",
  "INEFFICIENT",
  "DISJOINTED",
  "VCN",
  "INVOICE",
  "LOAN",
  "CASHFLOW",
  "INVENTORY",
  "PAYABLE",
  "ORDER",
  "RECEIVABLE",
  "CROSSBORDER",
  "DASHBOARD",
  "BOOKING",
  "SALES",
  "CAMPAIGN",
  "BUYER",
  "SUPPLIER",
  "DATA",
  "INSIGHT",
  "MODEL",
  "RISK",
  "SCORE",
  "ANALYTICS",
  "MONITOR",
  "DETECT",
  "TRENDS",
  "BEHAVIOR",
  "ALGORITHM",
  "IDENTITY",
  "LOYALTY",
  "PREDICT",
  "TARGET",
  "ALERT",
  "RECOMMEND",
  "REPORT",
  "BENCHMARK",
  "PATTERN",
]

// Game constants
const TARGET_SCORE = 10
const GUN_WIDTH = 40
const GUN_HEIGHT = 60
const GUN_SPEED = 5
const BULLET_SPEED = 8
const BULLET_COOLDOWN = 150
const DIRECTION_CHANGE_INTERVAL = 1500
const MAX_HORIZONTAL_SPEED = 2
const TIMER_UPDATE_INTERVAL = 10
const GAME_TIME_LIMIT = 60000
const WARNING_TIME = 10000

const SpaceShooterGame = ({onGameCompleted}) => {
  const canvasRef = useRef(null)
  const gameContainerRef = useRef(null)
  const wordsListRef = useRef(null)
  const noWordsMessageRef = useRef(null)
  const statusRef = useRef(null)
  const scoreElementRef = useRef(null)
  const wordsScoreElementRef = useRef(null)
  const timerElementRef = useRef(null)
  const countdownElementRef = useRef(null)
  const finalTimeElementRef = useRef(null)
  const timeoutScoreElementRef = useRef(null)
  const timeRemainingElementRef = useRef(null)

  const [gameStarted, setGameStarted] = useState(false)
  const [gameCompleted, setGameCompleted] = useState(false)
  const [gameTimedOut, setGameTimedOut] = useState(false)
  const [showStartScreen, setShowStartScreen] = useState(true)
  const [showVictoryScreen, setShowVictoryScreen] = useState(false)
  const [showTimeoutScreen, setShowTimeoutScreen] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  // Game state refs (to avoid re-renders)
  const gameStateRef = useRef({
    score: 0,
    gunPosition: 0,
    bullets: [],
    wordAsteroids: [],
    destroyedWords: [],
    lastBulletTime: 0,
    shooting: false,
    movingLeft: false,
    movingRight: false,
    animationFrameId: null,
    lastAsteroidTime: 0,
    startTime: 0,
    elapsedTime: 0,
    timerInterval: null,
    countdownInterval: null,
    touchStartX: 0,
    isTouching: false,
    gameWordList: [],
    usedWords: new Set(),
    ctx: null,
    gameStarted: false,
    gameCompleted: false,
    gameTimedOut: false,
  })

  const navigate = useNavigate();

  // Initialize the game
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    gameStateRef.current.ctx = ctx

    // Detect if on mobile
    const detectMobile = () => {
      return (
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        (window.matchMedia && window.matchMedia("(max-width: 768px)").matches) ||
        "ontouchstart" in window
      )
    }

    setIsMobile(detectMobile())

    // Set up event listeners
    setupEventListeners()

    // Hide time remaining initially
    if (timeRemainingElementRef.current) {
      timeRemainingElementRef.current.style.display = "none"
    }

    updateStatus("Game initialized. Click Start Game to begin.")

    // Cleanup event listeners on unmount
    return () => {
      cleanupEventListeners()
    }
  }, [])

  const setupEventListeners = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Touch events for mobile
    canvas.addEventListener("touchstart", handleTouchStart, { passive: false })
    canvas.addEventListener("touchmove", handleTouchMove, { passive: false })
    canvas.addEventListener("touchend", handleTouchEnd, { passive: false })

    // Keyboard events for desktop
    window.addEventListener("keydown", handleKeyDownEvent)
    window.addEventListener("keyup", handleKeyUpEvent)

    // Prevent context menu on long press
    canvas.addEventListener("contextmenu", (e) => e.preventDefault())

    // Fix for mobile Safari - ensure touch events work properly
    document.addEventListener(
      "touchmove",
      (e) => {
        if (e.target === canvas) {
          e.preventDefault()
        }
      },
      { passive: false },
    )
  }

  const cleanupEventListeners = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    canvas.removeEventListener("touchstart", handleTouchStart)
    canvas.removeEventListener("touchmove", handleTouchMove)
    canvas.removeEventListener("touchend", handleTouchEnd)
    canvas.removeEventListener("contextmenu", (e) => e.preventDefault())

    window.removeEventListener("keydown", handleKeyDownEvent)
    window.removeEventListener("keyup", handleKeyUpEvent)

    // Clear intervals
    if (gameStateRef.current.timerInterval) {
      clearInterval(gameStateRef.current.timerInterval)
    }
    if (gameStateRef.current.countdownInterval) {
      clearInterval(gameStateRef.current.countdownInterval)
    }

    // Cancel animation frame
    if (gameStateRef.current.animationFrameId) {
      cancelAnimationFrame(gameStateRef.current.animationFrameId)
    }
  }

  // Keyboard event handlers
  const handleKeyDownEvent = (e) => {
    if (!gameStateRef.current.gameStarted) return

    if (e.key === "ArrowLeft") {
      gameStateRef.current.movingLeft = true
    } else if (e.key === "ArrowRight") {
      gameStateRef.current.movingRight = true
    } else if (e.code === "Space" || e.key === " ") {
      gameStateRef.current.shooting = true
      e.preventDefault()
    }
  }

  const handleKeyUpEvent = (e) => {
    if (!gameStateRef.current.gameStarted) return

    if (e.key === "ArrowLeft") {
      gameStateRef.current.movingLeft = false
    } else if (e.key === "ArrowRight") {
      gameStateRef.current.movingRight = false
    } else if (e.code === "Space" || e.key === " ") {
      gameStateRef.current.shooting = false
    }
  }

  // Touch handlers
  const handleTouchStart = (e) => {
    if (!gameStateRef.current.gameStarted) return
    e.preventDefault()

    const touch = e.touches[0]
    const rect = canvasRef.current.getBoundingClientRect()
    gameStateRef.current.touchStartX = touch.clientX - rect.left
    gameStateRef.current.isTouching = true
    gameStateRef.current.shooting = true

    updateStatus("Touch start: " + gameStateRef.current.touchStartX)
  }

  const handleTouchMove = (e) => {
    if (!gameStateRef.current.gameStarted || !gameStateRef.current.isTouching) return
    e.preventDefault()

    const touch = e.touches[0]
    const rect = canvasRef.current.getBoundingClientRect()
    const currentX = touch.clientX - rect.left
    const deltaX = currentX - gameStateRef.current.touchStartX

    // Scale movement based on canvas size
    const scaleFactor = canvasRef.current.width / rect.width
    gameStateRef.current.gunPosition += deltaX * scaleFactor * 0.1

    // Constrain to canvas boundaries
    const maxPosition = canvasRef.current.width / 2 - GUN_WIDTH / 2
    gameStateRef.current.gunPosition = Math.max(-maxPosition, Math.min(gameStateRef.current.gunPosition, maxPosition))

    gameStateRef.current.touchStartX = currentX
    updateStatus("Touch move: " + deltaX)
  }

  const handleTouchEnd = (e) => {
    e.preventDefault()
    gameStateRef.current.isTouching = false
    gameStateRef.current.shooting = false
    updateStatus("Touch end")
  }

  // Timer functions
  const startTimer = () => {
    gameStateRef.current.startTime = Date.now()
    gameStateRef.current.timerInterval = setInterval(updateTimer, TIMER_UPDATE_INTERVAL)
    gameStateRef.current.countdownInterval = setInterval(updateCountdown, 100)
  }

  const updateTimer = () => {
    if (!gameStateRef.current.gameCompleted && !gameStateRef.current.gameTimedOut) {
      gameStateRef.current.elapsedTime = Date.now() - gameStateRef.current.startTime
      if (timerElementRef.current) {
        timerElementRef.current.textContent = formatTime(gameStateRef.current.elapsedTime)
      }

      // Check for timeout
      if (gameStateRef.current.elapsedTime >= GAME_TIME_LIMIT && !gameStateRef.current.gameCompleted) {
        handleTimeout()
      }
    }
  }

  const updateCountdown = () => {
    if (!gameStateRef.current.gameCompleted && !gameStateRef.current.gameTimedOut) {
      const timeLeft = Math.max(0, Math.ceil((GAME_TIME_LIMIT - gameStateRef.current.elapsedTime) / 1000))
      if (countdownElementRef.current) {
        countdownElementRef.current.textContent = timeLeft.toString()
      }

      // Add warning class when time is running low
      if (timeRemainingElementRef.current) {
        if (GAME_TIME_LIMIT - gameStateRef.current.elapsedTime <= WARNING_TIME) {
          timeRemainingElementRef.current.classList.add("time-warning")
        } else {
          timeRemainingElementRef.current.classList.remove("time-warning")
        }
      }
    }
  }

  const stopTimer = () => {
    if (gameStateRef.current.timerInterval) {
      clearInterval(gameStateRef.current.timerInterval)
    }
    if (gameStateRef.current.countdownInterval) {
      clearInterval(gameStateRef.current.countdownInterval)
    }
    if (finalTimeElementRef.current) {
      finalTimeElementRef.current.textContent = formatTime(gameStateRef.current.elapsedTime)
    }
  }

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    const ms = milliseconds % 1000

    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}.${ms.toString().padStart(3, "0")}`
  }

  const handleTimeout = () => {
    gameStateRef.current.gameTimedOut = true
    gameStateRef.current.gameStarted = false
    setGameTimedOut(true)
    setGameStarted(false)
    stopTimer()

    // Update timeout screen with score
    if (timeoutScoreElementRef.current) {
      timeoutScoreElementRef.current.textContent = gameStateRef.current.score.toString()
    }

    // Show timeout screen
    setShowTimeoutScreen(true)

    // Stop game loop
    if (gameStateRef.current.animationFrameId) {
      cancelAnimationFrame(gameStateRef.current.animationFrameId)
      gameStateRef.current.animationFrameId = null
    }

    updateStatus("Game timed out! Score: " + gameStateRef.current.score)
  }

  // Word selection functions
  const selectGameWords = () => {
    // Reset game word list
    gameStateRef.current.gameWordList = []

    // If we've used all words, reset the used words tracking
    if (gameStateRef.current.usedWords.size >= MASTER_WORD_LIST.length - TARGET_SCORE) {
      gameStateRef.current.usedWords.clear()
      updateStatus("All words have been used. Resetting word pool.")
    }

    // Create a list of available words (words not yet used)
    const availableWords = MASTER_WORD_LIST.filter((word) => !gameStateRef.current.usedWords.has(word))

    // Shuffle available words
    const shuffledWords = [...availableWords].sort(() => Math.random() - 0.5)

    // Select words for this game (we need at least TARGET_SCORE words)
    gameStateRef.current.gameWordList = shuffledWords.slice(0, Math.max(TARGET_SCORE, 15))

    // Add these words to the used words set
    gameStateRef.current.gameWordList.forEach((word) => gameStateRef.current.usedWords.add(word))

    updateStatus(
      `Selected ${gameStateRef.current.gameWordList.length} words for this game. Total used: ${gameStateRef.current.usedWords.size}/${MASTER_WORD_LIST.length}`,
    )
  }

  // Game functions
  const startGame = () => {
    updateStatus("Starting game...")
    gameStateRef.current.gameStarted = true
    gameStateRef.current.gameCompleted = false
    gameStateRef.current.gameTimedOut = false
    gameStateRef.current.score = 0
    gameStateRef.current.gunPosition = 0
    gameStateRef.current.bullets = []
    gameStateRef.current.wordAsteroids = []
    gameStateRef.current.destroyedWords = []
    gameStateRef.current.lastBulletTime = 0
    gameStateRef.current.lastAsteroidTime = 0

    setGameStarted(true)
    setGameCompleted(false)
    setGameTimedOut(false)

    // Select words for this game
    selectGameWords()

    if (scoreElementRef.current) {
      scoreElementRef.current.textContent = "0"
    }
    if (wordsScoreElementRef.current) {
      wordsScoreElementRef.current.textContent = "0"
    }

    // Reset words list
    if (noWordsMessageRef.current) {
      noWordsMessageRef.current.style.display = "block"
    }
    if (wordsListRef.current) {
      wordsListRef.current.innerHTML = ""
      if (noWordsMessageRef.current) {
        wordsListRef.current.appendChild(noWordsMessageRef.current)
      }
    }

    // Hide all screens
    setShowStartScreen(false)
    setShowVictoryScreen(false)
    setShowTimeoutScreen(false)

    // Show time remaining
    if (timeRemainingElementRef.current) {
      timeRemainingElementRef.current.classList.remove("time-warning")
      timeRemainingElementRef.current.style.display = "block"
    }

    startTimer()
    spawnWordAsteroid()

    if (gameStateRef.current.animationFrameId) {
      cancelAnimationFrame(gameStateRef.current.animationFrameId)
    }

    updateStatus("Game started with words: " + gameStateRef.current.gameWordList.slice(0, 3).join(", ") + "...")
    gameLoop()
  }

  const navigateNext = () => {
    const timeLeft = Math.max(0, Math.ceil((GAME_TIME_LIMIT - gameStateRef.current.elapsedTime) / 1000))
    onGameCompleted(gameStateRef.current.score,  timeLeft)
  }

  const resetGame = () => {
    updateStatus("Resetting game")
    gameStateRef.current.gameStarted = false
    gameStateRef.current.gameCompleted = false
    gameStateRef.current.gameTimedOut = false

    setGameStarted(false)
    setGameCompleted(false)
    setGameTimedOut(false)

    if (gameStateRef.current.timerInterval) {
      clearInterval(gameStateRef.current.timerInterval)
    }
    if (gameStateRef.current.countdownInterval) {
      clearInterval(gameStateRef.current.countdownInterval)
    }

    if (gameStateRef.current.animationFrameId) {
      cancelAnimationFrame(gameStateRef.current.animationFrameId)
      gameStateRef.current.animationFrameId = null
    }

    // Show start screen
    setShowStartScreen(true)
    setShowVictoryScreen(false)
    setShowTimeoutScreen(false)

    // Hide time remaining
    if (timeRemainingElementRef.current) {
      timeRemainingElementRef.current.style.display = "none"
    }

    updateStatus("Game reset")
  }

  const getRandomWord = () => {
    if (gameStateRef.current.gameWordList.length === 0) {
      // This shouldn't happen, but just in case
      selectGameWords()
    }

    // Get a random word from the game word list
    const randomIndex = Math.floor(Math.random() * gameStateRef.current.gameWordList.length)
    const word = gameStateRef.current.gameWordList[randomIndex]

    // Remove the word from the game word list to prevent repeats
    gameStateRef.current.gameWordList.splice(randomIndex, 1)

    return word
  }

  const createWordAsteroid = () => {
    const word = getRandomWord()
    const size = 30 + word.length * 2 // Slightly smaller asteroids for smaller canvas

    return {
      x: Math.random() * (canvasRef.current.width - size * 2) + size,
      y: -50,
      size: size,
      verticalSpeed: 0.8 + Math.random() * 0.8, // Slightly slower vertical speed
      horizontalSpeed: (Math.random() - 0.5) * MAX_HORIZONTAL_SPEED, // Initial horizontal speed
      rotation: (Math.random() - 0.5) * 0.2,
      rotationSpeed: (Math.random() - 0.5) * 0.01,
      word: word,
      lastDirectionChange: 0, // Track when the asteroid last changed direction
      directionChangeInterval: DIRECTION_CHANGE_INTERVAL + Math.random() * 1000, // Random interval for direction changes
    }
  }

  const spawnWordAsteroid = () => {
    gameStateRef.current.wordAsteroids.push(createWordAsteroid())
    updateStatus(
      "Spawned asteroid: " + gameStateRef.current.wordAsteroids[gameStateRef.current.wordAsteroids.length - 1].word,
    )
  }

  const gameLoop = (timestamp) => {
    if (!gameStateRef.current.gameStarted) return

    if (!timestamp) timestamp = 0

    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    // Clear canvas
    ctx.fillStyle = "black"
    ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height)

    // Draw stars
    drawStars()

    // Update gun position
    if (
      gameStateRef.current.movingLeft &&
      gameStateRef.current.gunPosition > -canvasRef.current.width / 2 + GUN_WIDTH / 2
    ) {
      gameStateRef.current.gunPosition -= GUN_SPEED
    }
    if (
      gameStateRef.current.movingRight &&
      gameStateRef.current.gunPosition < canvasRef.current.width / 2 - GUN_WIDTH / 2
    ) {
      gameStateRef.current.gunPosition += GUN_SPEED
    }

    // Draw gun
    drawGun()

    // Handle shooting
    const now = Date.now()
    if (gameStateRef.current.shooting && now - gameStateRef.current.lastBulletTime > BULLET_COOLDOWN) {
      const newBullet = {
        x: gameStateRef.current.gunPosition,
        y: canvasRef.current.height - GUN_HEIGHT - 10,
        speed: BULLET_SPEED,
        trail: [],
      }
      gameStateRef.current.bullets.push(newBullet)
      gameStateRef.current.lastBulletTime = now
      updateStatus("Bullet fired")
    }

    // Update and draw bullets
    updateBullets()

    // Spawn new asteroid if needed
    if (
      gameStateRef.current.wordAsteroids.length === 0 &&
      gameStateRef.current.score < TARGET_SCORE &&
      now - gameStateRef.current.lastAsteroidTime > 1000
    ) {
      spawnWordAsteroid()
      gameStateRef.current.lastAsteroidTime = now
    }

    // Update and draw asteroids
    updateAsteroids(timestamp)

    // Check for collisions
    checkCollisions()

    // Check for game completion
    if (
      gameStateRef.current.score >= TARGET_SCORE &&
      !gameStateRef.current.gameCompleted &&
      !gameStateRef.current.gameTimedOut
    ) {
      gameStateRef.current.gameCompleted = true
      gameStateRef.current.gameStarted = false
      setGameCompleted(true)
      setGameStarted(false)
      stopTimer()
      setShowVictoryScreen(true)
      updateStatus("Game completed!")
    }

    gameStateRef.current.animationFrameId = requestAnimationFrame(gameLoop)
  }

  const updateBullets = () => {
    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    for (let i = gameStateRef.current.bullets.length - 1; i >= 0; i--) {
      const bullet = gameStateRef.current.bullets[i]

      // Update position
      bullet.y -= bullet.speed

      // Update trail
      if (!bullet.trail) bullet.trail = []
      if (bullet.trail.length > 10) {
        bullet.trail.shift()
      }
      bullet.trail.push({ x: canvasRef.current.width / 2 + bullet.x, y: bullet.y })

      // Draw bullet and trail
      drawBulletTrail(bullet)
      drawBullet(bullet)

      // Remove if off screen
      if (bullet.y < 0) {
        gameStateRef.current.bullets.splice(i, 1)
      }
    }
  }

  const updateAsteroids = (timestamp) => {
    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    for (let i = gameStateRef.current.wordAsteroids.length - 1; i >= 0; i--) {
      const asteroid = gameStateRef.current.wordAsteroids[i]

      // Check if it's time to change direction
      if (timestamp - asteroid.lastDirectionChange > asteroid.directionChangeInterval) {
        // Change horizontal speed
        asteroid.horizontalSpeed = (Math.random() - 0.5) * MAX_HORIZONTAL_SPEED * 2

        // Slightly vary vertical speed
        asteroid.verticalSpeed = Math.max(0.5, asteroid.verticalSpeed + (Math.random() - 0.5) * 0.3)

        // Update last direction change time
        asteroid.lastDirectionChange = timestamp

        // Set new interval for next direction change
        asteroid.directionChangeInterval = DIRECTION_CHANGE_INTERVAL + Math.random() * 1000
      }

      // Update position
      asteroid.y += asteroid.verticalSpeed
      asteroid.x += asteroid.horizontalSpeed

      // Bounce off walls
      if (asteroid.x < asteroid.size) {
        asteroid.x = asteroid.size
        asteroid.horizontalSpeed = Math.abs(asteroid.horizontalSpeed)
      } else if (asteroid.x > canvasRef.current.width - asteroid.size) {
        asteroid.x = canvasRef.current.width - asteroid.size
        asteroid.horizontalSpeed = -Math.abs(asteroid.horizontalSpeed)
      }

      // Update rotation
      asteroid.rotation += asteroid.rotationSpeed

      // Draw asteroid
      drawWordAsteroid(asteroid)

      // Remove if off screen
      if (asteroid.y > canvasRef.current.height + 100) {
        gameStateRef.current.wordAsteroids.splice(i, 1)
      }
    }
  }

  const drawStars = () => {
    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    ctx.fillStyle = "white"
    for (let i = 0; i < 70; i++) {
      // Fewer stars for smaller canvas
      const x = Math.random() * canvasRef.current.width
      const y = Math.random() * canvasRef.current.height
      const radius = Math.random() * 1.2

      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const drawGun = () => {
    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    const centerX = canvasRef.current.width / 2 + gameStateRef.current.gunPosition
    const bottomY = canvasRef.current.height

    // Gun base
    ctx.fillStyle = "#444"
    ctx.fillRect(centerX - GUN_WIDTH / 2, bottomY - GUN_HEIGHT / 2, GUN_WIDTH, GUN_HEIGHT / 2)

    // Gun barrel
    ctx.fillStyle = "#666"
    ctx.fillRect(centerX - GUN_WIDTH / 4, bottomY - GUN_HEIGHT, GUN_WIDTH / 2, GUN_HEIGHT / 2)

    // Gun details
    ctx.fillStyle = "#888"
    ctx.fillRect(centerX - GUN_WIDTH / 3, bottomY - GUN_HEIGHT + 10, GUN_WIDTH / 1.5, 5)

    // Gun tip
    ctx.fillStyle = "#aaa"
    ctx.beginPath()
    ctx.moveTo(centerX - GUN_WIDTH / 4, bottomY - GUN_HEIGHT)
    ctx.lineTo(centerX + GUN_WIDTH / 4, bottomY - GUN_HEIGHT)
    ctx.lineTo(centerX, bottomY - GUN_HEIGHT - 10)
    ctx.closePath()
    ctx.fill()
  }

  const drawBullet = (bullet) => {
    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    const centerX = canvasRef.current.width / 2 + bullet.x

    // Bullet glow
    const gradient = ctx.createRadialGradient(centerX, bullet.y, 0, centerX, bullet.y, 7)
    gradient.addColorStop(0, "rgba(255, 255, 100, 1)")
    gradient.addColorStop(1, "rgba(255, 100, 0, 0)")

    ctx.beginPath()
    ctx.arc(centerX, bullet.y, 7, 0, Math.PI * 2)
    ctx.fillStyle = gradient
    ctx.fill()

    // Bullet core
    ctx.beginPath()
    ctx.arc(centerX, bullet.y, 2.5, 0, Math.PI * 2)
    ctx.fillStyle = "#fff"
    ctx.fill()
  }

  const drawBulletTrail = (bullet) => {
    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    if (!bullet.trail || bullet.trail.length < 2) return

    ctx.beginPath()
    ctx.moveTo(bullet.trail[0].x, bullet.trail[0].y)

    for (let i = 1; i < bullet.trail.length; i++) {
      ctx.lineTo(bullet.trail[i].x, bullet.trail[i].y)
    }

    const gradient = ctx.createLinearGradient(
      bullet.trail[0].x,
      bullet.trail[0].y,
      bullet.trail[bullet.trail.length - 1].x,
      bullet.trail[bullet.trail.length - 1].y,
    )
    gradient.addColorStop(0, "rgba(255, 100, 0, 0)")
    gradient.addColorStop(1, "rgba(255, 255, 100, 0.7)")

    ctx.strokeStyle = gradient
    ctx.lineWidth = 2
    ctx.stroke()
  }

  const drawWordAsteroid = (asteroid) => {
    const ctx = gameStateRef.current.ctx
    if (!ctx || !canvasRef.current) return

    ctx.save()
    ctx.translate(asteroid.x, asteroid.y)
    ctx.rotate(asteroid.rotation)

    // Draw asteroid background
    ctx.beginPath()
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2
      const radius = asteroid.size * (0.9 + Math.sin(i * 7) * 0.1)
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius

      if (i === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    }
    ctx.closePath()

    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, asteroid.size)
    gradient.addColorStop(0, "#555")
    gradient.addColorStop(0.8, "#333")
    gradient.addColorStop(1, "#222")

    ctx.fillStyle = gradient
    ctx.fill()

    // Draw word
    ctx.fillStyle = "#fff"
    // Adjust font size based on word length and asteroid size
    const fontSize = Math.min(18, 12 + asteroid.size / 12)
    ctx.font = `bold ${fontSize}px Arial`
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(asteroid.word, 0, 0)

    ctx.restore()
  }

  const checkCollisions = () => {
    if (!canvasRef.current) return

    for (let i = gameStateRef.current.wordAsteroids.length - 1; i >= 0; i--) {
      const asteroid = gameStateRef.current.wordAsteroids[i]

      for (let j = gameStateRef.current.bullets.length - 1; j >= 0; j--) {
        const bullet = gameStateRef.current.bullets[j]
        const dx = canvasRef.current.width / 2 + bullet.x - asteroid.x
        const dy = bullet.y - asteroid.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < asteroid.size + 5) {
          gameStateRef.current.bullets.splice(j, 1)
          gameStateRef.current.wordAsteroids.splice(i, 1)

          gameStateRef.current.score++
          if (scoreElementRef.current) {
            scoreElementRef.current.textContent = gameStateRef.current.score.toString()
          }
          if (wordsScoreElementRef.current) {
            wordsScoreElementRef.current.textContent = gameStateRef.current.score.toString()
          }

          // Add word to destroyed words list
          gameStateRef.current.destroyedWords.push(asteroid.word)
          updateDestroyedWordsList()

          gameStateRef.current.lastAsteroidTime = Date.now()
          updateStatus("Hit! Word destroyed: " + asteroid.word)
          break
        }
      }
    }
  }

  const updateDestroyedWordsList = () => {
    if (!wordsListRef.current || !noWordsMessageRef.current) return

    // Hide "no words" message if we have words
    if (gameStateRef.current.destroyedWords.length > 0) {
      noWordsMessageRef.current.style.display = "none"
    }

    // Clear the list and rebuild it
    wordsListRef.current.innerHTML = ""

    // Add back the "no words" message (hidden if we have words)
    wordsListRef.current.appendChild(noWordsMessageRef.current)

    // Add each destroyed word to the list
    gameStateRef.current.destroyedWords.forEach((word, index) => {
      const wordItem = document.createElement("div")
      wordItem.className = "word-item"

      const wordNumber = document.createElement("div")
      wordNumber.className = "word-number"
      wordNumber.textContent = (index + 1).toString()

      const wordText = document.createElement("div")
      wordText.textContent = word

      wordItem.appendChild(wordNumber)
      wordItem.appendChild(wordText)
      wordsListRef.current.appendChild(wordItem)
    })
  }

  const updateStatus = (message) => {
    if (statusRef.current) {
      statusRef.current.textContent = message
    }
    console.log(message)
  }

  // Control button handlers
  const handleLeftBtnDown = () => {
    gameStateRef.current.movingLeft = true
  }

  const handleLeftBtnUp = () => {
    gameStateRef.current.movingLeft = false
  }

  const handleRightBtnDown = () => {
    gameStateRef.current.movingRight = true
  }

  const handleRightBtnUp = () => {
    gameStateRef.current.movingRight = false
  }

  const handleShootBtnDown = () => {
    gameStateRef.current.shooting = true
  }

  const handleShootBtnUp = () => {
    gameStateRef.current.shooting = false
  }

  const onExit = () => {
    onGameCompleted(0,0)
  }
  return (
  
    <div className="game-container" ref={gameContainerRef}>
  
      <div className="game-layout">
        {/* Game Canvas (Left) */}
        <div className="canvas-container">
          <canvas ref={canvasRef} width={260} height={650} tabIndex={0} />

          <div className="ui-container">
            <div className="score-display">
              Score: <span ref={scoreElementRef}>0</span>/10
            </div>
            <div className="timer-display">
              Time: <span ref={timerElementRef}>00:00.000</span>
            </div>
            <div className="time-remaining" ref={timeRemainingElementRef}>
              Time left: <span ref={countdownElementRef}>60</span>s
            </div>

            {showStartScreen && (
              <div className="start-screen">
                <h1>Word Asteroid Shooter</h1>
                <div className="mobile-instructions">
                  <p>Destroy 10 word asteroids to win.</p>
                  <p>Asteroids change direction as they fall!</p>
                  <p>You have 60 seconds to complete.</p>
                  <p>Tap to shoot, drag to move.</p>
                </div>
                <button onClick={startGame}>Start Game</button>
              </div>
            )}

            {showVictoryScreen && (
              <div className="victory-screen">
                <h1>Congratulations!</h1>
                <p>You have crossed this level!</p>
                <p>
                  Your time:{" "}
                  <span ref={finalTimeElementRef} className="time-display">
                    00:00.000
                  </span>
                </p>
                <button onClick={resetGame}>Play Again</button>
                <button onClick={navigateNext}>Exit</button>
              </div>
            )}

            {showTimeoutScreen && (
              <div className="timeout-screen">
                <div className="timeout-message">Time's Up!</div>
                <p className="timeout-message">
                  You destroyed <span ref={timeoutScoreElementRef}>0</span> out of 10 words.
                </p>
                <p className="timeout-message">Try again when you're ready.</p>
                <button onClick={resetGame} className="timeout-btn">
                  Try Again
                </button>
                <button onClick={navigateNext} className="timeout-btn">
                  Exit
                </button>
              </div>
            )}

            <div className="status" ref={statusRef}>
              Ready to start
            </div>
          </div>
        </div>

        {/* Words Panel (Right) */}
        <div className="words-panel">
           <button className="words-item" onClick={onExit}>Exit</button>
          <h3>Destroyed Words</h3>
          <div className="words-count">
            <span ref={wordsScoreElementRef}>0</span> / 10
          </div>
          <div className="words-list" ref={wordsListRef}>
            <div className="no-words" ref={noWordsMessageRef}>
              No words destroyed yet
            </div>
          </div>
          
        </div>
        
       
      </div>

      {/* Touch Controls (Bottom) */}
      <div className="controls">
        <button
          className="control-btn left-btn"
          onMouseDown={handleLeftBtnDown}
          onMouseUp={handleLeftBtnUp}
          onTouchStart={handleLeftBtnDown}
          onTouchEnd={handleLeftBtnUp}
        >
          ←
        </button>
        <button
          className="control-btn shoot-btn"
          onMouseDown={handleShootBtnDown}
          onMouseUp={handleShootBtnUp}
          onTouchStart={handleShootBtnDown}
          onTouchEnd={handleShootBtnUp}
        >
          SHOOT
        </button>
        <button
          className="control-btn right-btn"
          onMouseDown={handleRightBtnDown}
          onMouseUp={handleRightBtnUp}
          onTouchStart={handleRightBtnDown}
          onTouchEnd={handleRightBtnUp}
        >
          →
        </button>
      </div>
    </div>

  )
}

export default SpaceShooterGame
