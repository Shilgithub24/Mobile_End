"use client"
import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from "react"
import "./WordGame.css"

const WordGame = ({onGameCompleted}) => {
    // All words and hints from the PDF
    const navigate = useNavigate();


    // All words and hints from the PDF
    const ALL_WORD_DATA = [
        { word: "SAVE", hint: "Keep money or resources for later" },
        { word: "GOAL", hint: "What you aim to achieve" },
        { word: "TIME", hint: "What clocks measure" },
        { word: "SAFE", hint: "Not in danger" },
        { word: "FAST", hint: "Opposite of slow" },
        { word: "GROW", hint: "What plants and children do" },
        { word: "DEAL", hint: "A business agreement" },
        { word: "FRAUD", hint: "Cheating or tricking for gain" },
        { word: "SLOW", hint: "Opposite of fast" },
        { word: "VCN", hint: "Virtual credit card number" },
        { word: "LOAN", hint: "Money you borrow and return" },
        { word: "ORDER", hint: "You place this to buy" },
        { word: "SALES", hint: "Selling something" },
        { word: "BUYER", hint: "Person who purchases" },
        { word: "DATA", hint: "Raw facts or figures" },
        { word: "MODEL", hint: "Representation of a system" },
        { word: "RISK", hint: "Chance of loss or harm" },
        { word: "SCORE", hint: "Points in a game or test" },
        { word: "ALERT", hint: "Warning or notice" },
    ]

    // Filter words that are 4-5 letters long (to fit in 6x6 grid)
    const SUITABLE_WORDS = ALL_WORD_DATA.filter((item) => item.word.length <= 5)

    // Game variables
    const [WORD_DATA, setWORD_DATA] = useState([])
    const [HORIZONTAL_WORDS, setHORIZONTAL_WORDS] = useState([])
    const [VERTICAL_WORDS, setVERTICAL_WORDS] = useState([])
    const [ALL_WORDS, setALL_WORDS] = useState([])

    // Grid size constant
    const GRID_SIZE = 6

    // Game state
    const [grid, setGrid] = useState([])
    const [selectedCells, setSelectedCells] = useState({})
    const [foundWords, setFoundWords] = useState([])
    const [timeLeft, setTimeLeft] = useState(90)
    const [gameOver, setGameOver] = useState(false)
    const [finishTime, setFinishTime] = useState(null)
    const [startTime, setStartTime] = useState(null)
    const [showAnswers, setShowAnswers] = useState(false)
    const [timerInterval, setTimerInterval] = useState(null)
    const [gameStarted, setGameStarted] = useState(false)
    const [showTimer, setShowTimer] = useState(false)
    const [showFoundCounter, setShowFoundCounter] = useState(false)
    const [showGameContent, setShowGameContent] = useState(false)

    // Track used words to avoid repetition
    const [usedWords, setUsedWords] = useState([])

    // Load used words from localStorage
    const loadUsedWords = useCallback(() => {
        const savedUsedWords = localStorage.getItem("wordSearchUsedWords")
        if (savedUsedWords) {
            setUsedWords(JSON.parse(savedUsedWords))
        }
    }, [])

    // Save used words to localStorage
    const saveUsedWords = useCallback((words) => {
        localStorage.setItem("wordSearchUsedWords", JSON.stringify(words))
    }, [])

    // Select random words for the game
    const selectRandomWords = useCallback(() => {
        // Load previously used words
        loadUsedWords()

        // If all words have been used, reset the used words list
        if (usedWords.length >= SUITABLE_WORDS.length - 4) {
            setUsedWords([])
            console.log("All words have been used. Resetting the word pool.")
        }

        // Filter out words that have already been used
        const availableWords = SUITABLE_WORDS.filter((word) => !usedWords.includes(word.word))

        // Shuffle the available words array
        const shuffled = [...availableWords].sort(() => 0.5 - Math.random())

        // Select 4 words (first 4 from shuffled array)
        const selectedWords = shuffled.slice(0, 4)

        // Add these words to the used words list
        const newUsedWords = [...usedWords]
        selectedWords.forEach((word) => {
            newUsedWords.push(word.word)
        })

        setUsedWords(newUsedWords)

        // Save the updated used words list
        saveUsedWords(newUsedWords)

        // Assign 2 as horizontal and 2 as vertical
        const wordData = [
            { ...selectedWords[0], horizontal: true },
            { ...selectedWords[1], horizontal: true },
            { ...selectedWords[2], horizontal: false },
            { ...selectedWords[3], horizontal: false },
        ]

        setWORD_DATA(wordData)
        setHORIZONTAL_WORDS(wordData.filter((w) => w.horizontal).map((w) => w.word))
        setVERTICAL_WORDS(wordData.filter((w) => !w.horizontal).map((w) => w.word))
        setALL_WORDS(wordData.map((w) => w.word))

        console.log(
            "Selected words for this game:",
            wordData.map((w) => w.word),
        )
        console.log("Words used so far:", newUsedWords)

        return wordData
    }, [SUITABLE_WORDS, loadUsedWords, saveUsedWords, usedWords])

    // Generate a random letter
    const getRandomLetter = () => {
        return String.fromCharCode(65 + Math.floor(Math.random() * 26))
    }

    // Check if a word can be placed at a specific position
    const canPlaceWord = (grid, word, row, col, horizontal) => {
        if (horizontal) {
            if (col + word.length > GRID_SIZE) return false
            for (let i = 0; i < word.length; i++) {
                if (grid[row][col + i] !== "" && grid[row][col + i] !== word[i]) return false
            }
        } else {
            if (row + word.length > GRID_SIZE) return false
            for (let i = 0; i < word.length; i++) {
                if (grid[row + i][col] !== "" && grid[row + i][col] !== word[i]) return false
            }
        }
        return true
    }

    // Place a word in the grid
    const placeWord = (grid, word, row, col, horizontal) => {
        const newGrid = JSON.parse(JSON.stringify(grid))
        if (horizontal) {
            for (let i = 0; i < word.length; i++) {
                newGrid[row][col + i] = word[i]
            }
        } else {
            for (let i = 0; i < word.length; i++) {
                newGrid[row + i][col] = word[i]
            }
        }
        return newGrid
    }

    // Generate a new grid with hidden words
    const generateGrid = useCallback(() => {
        const wordData = WORD_DATA.length ? WORD_DATA : selectRandomWords()
        const horizontalWords = wordData.filter((w) => w.horizontal).map((w) => w.word)
        const verticalWords = wordData.filter((w) => !w.horizontal).map((w) => w.word)

        // Initialize empty grid
        let newGrid = Array(GRID_SIZE)
            .fill(null)
            .map(() => Array(GRID_SIZE).fill(""))

        // Place horizontal words
        for (const word of horizontalWords) {
            let placed = false
            let attempts = 0
            while (!placed && attempts < 100) {
                const row = Math.floor(Math.random() * GRID_SIZE)
                const col = Math.floor(Math.random() * (GRID_SIZE - word.length + 1))
                if (canPlaceWord(newGrid, word, row, col, true)) {
                    newGrid = placeWord(newGrid, word, row, col, true)
                    placed = true
                }
                attempts++
            }

            // If we couldn't place the word after 100 attempts, try again with new words
            if (!placed) {
                selectRandomWords()
                return generateGrid()
            }
        }

        // Place vertical words
        for (const word of verticalWords) {
            let placed = false
            let attempts = 0
            while (!placed && attempts < 100) {
                const row = Math.floor(Math.random() * (GRID_SIZE - word.length + 1))
                const col = Math.floor(Math.random() * GRID_SIZE)
                if (canPlaceWord(newGrid, word, row, col, false)) {
                    newGrid = placeWord(newGrid, word, row, col, false)
                    placed = true
                }
                attempts++
            }

            // If we couldn't place the word after 100 attempts, try again with new words
            if (!placed) {
                selectRandomWords()
                return generateGrid()
            }
        }

        // Fill remaining cells with random letters
        for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = 0; j < GRID_SIZE; j++) {
                if (newGrid[i][j] === "") {
                    newGrid[i][j] = getRandomLetter()
                }
            }
        }

        return newGrid
    }, [GRID_SIZE, WORD_DATA, selectRandomWords])

    // Get word positions for highlighting answers
    const getWordPositions = useCallback(() => {
        const positions = {}

        // Find positions of all words
        for (const word of ALL_WORDS) {
            // Check horizontal
            for (let row = 0; row < GRID_SIZE; row++) {
                for (let col = 0; col <= GRID_SIZE - word.length; col++) {
                    let found = true
                    for (let i = 0; i < word.length; i++) {
                        if (grid[row]?.[col + i] !== word[i]) {
                            found = false
                            break
                        }
                    }
                    if (found) {
                        positions[word] = { row, col, horizontal: true }
                        break
                    }
                }
            }

            // Check vertical
            if (!positions[word]) {
                for (let col = 0; col < GRID_SIZE; col++) {
                    for (let row = 0; row <= GRID_SIZE - word.length; row++) {
                        let found = true
                        for (let i = 0; i < word.length; i++) {
                            if (grid[row + i]?.[col] !== word[i]) {
                                found = false
                                break
                            }
                        }
                        if (found) {
                            positions[word] = { row, col, horizontal: false }
                            break
                        }
                    }
                }
            }
        }

        return positions
    }, [ALL_WORDS, GRID_SIZE, grid])

    // Check if a cell is part of a word that should be highlighted
    const shouldHighlightCell = useCallback(
        (row, col) => {
            if (!showAnswers || foundWords.length === 4) return false

            const positions = getWordPositions()

            for (const word of ALL_WORDS) {
                if (foundWords.includes(word)) continue

                const pos = positions[word]
                if (!pos) continue

                if (pos.horizontal) {
                    if (row === pos.row && col >= pos.col && col < pos.col + word.length) {
                        return true
                    }
                } else {
                    if (col === pos.col && row >= pos.row && row < pos.row + word.length) {
                        return true
                    }
                }
            }

            return false
        },
        [ALL_WORDS, foundWords, getWordPositions, showAnswers],
    )

    // Handle cell click
    const handleCellClick = (row, col) => {
        if (gameOver) return

        const cellKey = `${row}-${col}`

        setSelectedCells((prev) => {
            const newSelectedCells = { ...prev }

            if (newSelectedCells[cellKey]) {
                delete newSelectedCells[cellKey]
            } else {
                newSelectedCells[cellKey] = true
            }

            return newSelectedCells
        })
    }

    // Check if selected cells form any of the hidden words
    const checkForWords = useCallback(() => {
        // Check horizontal words
        for (const word of ALL_WORDS) {
            if (foundWords.includes(word)) continue

            // Check horizontal
            for (let row = 0; row < GRID_SIZE; row++) {
                for (let col = 0; col <= GRID_SIZE - word.length; col++) {
                    let found = true
                    for (let i = 0; i < word.length; i++) {
                        if (!selectedCells[`${row}-${col + i}`] || grid[row]?.[col + i] !== word[i]) {
                            found = false
                            break
                        }
                    }
                    if (found) {
                        setFoundWords((prev) => [...prev, word])
                        return
                    }
                }
            }

            // Check vertical
            for (let col = 0; col < GRID_SIZE; col++) {
                for (let row = 0; row <= GRID_SIZE - word.length; row++) {
                    let found = true
                    for (let i = 0; i < word.length; i++) {
                        if (!selectedCells[`${row + i}-${col}`] || grid[row + i]?.[col] !== word[i]) {
                            found = false
                            break
                        }
                    }
                    if (found) {
                        setFoundWords((prev) => [...prev, word])
                        return
                    }
                }
            }
        }
    }, [ALL_WORDS, GRID_SIZE, foundWords, grid, selectedCells])

    // Start the game
    const startGame = () => {
        // Hide start button and show timer and found counter
        setShowTimer(true)
        setShowFoundCounter(true)

        // Show game content
        setShowGameContent(true)

        // Initialize the game
        initGame()

        // Set game as started
        setGameStarted(true)
    }


    // Initialize or reset the game
    const initGame = useCallback(() => {
        // Clear any existing timer
        if (timerInterval) {
            clearInterval(timerInterval)
            setTimerInterval(null)
        }

        // Select new random words for this game
        selectRandomWords()

        // Reset game state
        setGrid(generateGrid())
        setSelectedCells({})
        setFoundWords([])
        setTimeLeft(90)
        setGameOver(false)
        setFinishTime(null)
        setStartTime(Date.now())
        setShowAnswers(false)

        // Make sure game content and counters are visible
        setShowGameContent(true)
        setShowTimer(true)
        setShowFoundCounter(true)

        // Start the timer
        const interval = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(interval)
                    setGameOver(true)
                    setShowAnswers(true)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        setTimerInterval(interval)
    }, [generateGrid, selectRandomWords, timerInterval])


    const onGameFinish = () => {
        onGameCompleted(foundWords.length, finishTime)
    }

    // Check for found words when selectedCells changes
    useEffect(() => {
        if (Object.keys(selectedCells).length > 0) {
            checkForWords()
        }
    }, [checkForWords, selectedCells])

    // Check if game is over when foundWords changes
    useEffect(() => {
        if (foundWords.length === 4 && !gameOver) {
            setGameOver(true)
            setFinishTime(startTime ? Math.floor((Date.now() - startTime) / 1000) : null)
            setShowAnswers(true)

            if (timerInterval) {
                clearInterval(timerInterval)
                setTimerInterval(null)
            }

            // Hide timer
            setShowTimer(false)
        }
    }, [foundWords, gameOver, startTime, timerInterval])

    // Clean up timer on unmount
    useEffect(() => {
        return () => {
            if (timerInterval) {
                clearInterval(timerInterval)
            }
        }
    }, [timerInterval])


    return (
        <div className="app">
            <div className="word-game-container-content">
                <h1 className="game-title">Word Search Game</h1>
                <p className="game-description">Find 4 hidden words (2 horizontal, 2 vertical) within 90 seconds!</p>

                <div className="status-bar">
                    {!gameStarted && (
                        <button onClick={startGame} className="start-button">
                            Start Game
                        </button>
                    )}

                    {showTimer && (
                        <div className="timer">
                            <svg
                                className="timer-icon"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <span className={timeLeft <= 10 ? "timer-text warning" : "timer-text"}>{timeLeft}s</span>
                        </div>
                    )}

                    {showFoundCounter && <div className="found-counter">Found: {foundWords.length}/4</div>}
                </div>

                {showGameContent && (
                    <>
                        <div className="grid">
                            {grid.map((row, rowIndex) =>
                                row.map((letter, colIndex) => {
                                    const isSelected = selectedCells[`${rowIndex}-${colIndex}`]
                                    const shouldHighlight = shouldHighlightCell(rowIndex, colIndex)

                                    return (
                                        <button
                                            key={`${rowIndex}-${colIndex}`}
                                            className={`cell ${isSelected ? "selected" : ""} ${shouldHighlight ? "highlight" : ""}`}
                                            onClick={() => handleCellClick(rowIndex, colIndex)}
                                            disabled={gameOver}
                                        >
                                            {letter}
                                        </button>
                                    )
                                }),
                            )}
                        </div>

                        <div className="hints-section">
                            <h2 className="hints-header">
                                <svg
                                    className="help-icon"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <circle cx="12" cy="12" r="10"></circle>
                                    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                                    <line x1="12" y1="17" x2="12.01" y2="17"></line>
                                </svg>
                                Word Hints:
                            </h2>
                            <div className="hints-grid">
                                {WORD_DATA.map((wordData, index) => (
                                    <div key={index} className={`hint-card ${foundWords.includes(wordData.word) ? "found" : ""}`}>
                                        <div className="hint-header">
                                            <span className="hint-type">
                                                {wordData.horizontal ? "Horizontal" : "Vertical"} {(index % 2) + 1}:
                                            </span>
                                            {foundWords.includes(wordData.word) && <span className="hint-word">{wordData.word}</span>}
                                        </div>
                                        <p>{wordData.hint}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {showAnswers && (
                            <div className="word-list">
                                {ALL_WORDS.map((word) => (
                                    <div key={word} className={`word-item ${foundWords.includes(word) ? "found" : "not-found"}`}>
                                        {foundWords.includes(word) && (
                                            <svg
                                                className="check-icon"
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <circle cx="12" cy="12" r="10"></circle>
                                                <path d="M9 12l2 2 4-4"></path>
                                            </svg>
                                        )}
                                        {word}
                                    </div>
                                ))}
                            </div>
                        )}

                        {gameOver && (
                            <div className="alert">
                                {foundWords.length === 4
                                    ? `Congratulations! You found all words in ${finishTime} seconds!`
                                    : "Time's up! The answers are now revealed."}
                            </div>
                        )}

                        <button
                            onClick={() => {
                                initGame()
                                // Ensure game is in started state
                                setGameStarted(true)
                            }}
                            className="button"
                        >
                            {gameOver ? "Play Again" : "Reset Game"}
                        </button>

                          <button
                           onClick={onGameFinish}
                            className="button"
                        >
                            Exit
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}

export default WordGame
