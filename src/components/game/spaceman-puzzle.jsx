"use client"

import { useState, useEffect, useCallback } from "react"
import { useNavigate } from 'react-router-dom'

const GRID_SIZE = 8
const COLORS = [
  "bg-red-300",
  "bg-green-300",
  "bg-blue-300",
  "bg-purple-300",
  "bg-yellow-300",
  "bg-pink-300",
  "bg-orange-300",
  "bg-cyan-300",
  "bg-gray-300",
]

export default function SpacemanPuzzle({ onGameCompleted }) {
  const navigate = useNavigate();
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [gameStarted, setGameStarted] = useState(false)
  const [gameCompleted, setGameCompleted] = useState(false)
  const [time, setTime] = useState(0)
  const [grid, setGrid] = useState([])
  const [notification, setNotification] = useState(null)
  const [showGoal, setShowGoal] = useState(true)
  const [showTouchControls, setShowTouchControls] = useState(true)
  const [showRules, setShowRules] = useState(true)
  const [completionTime, setCompletionTime] = useState(null)

  const generateNewGrid = () => {
    const patterns = [
      [
        [0, 0, 0, 0, 0, 1, 1, 1],
        [0, 0, 0, 0, 2, 1, 1, 1],
        [0, 0, 0, 2, 2, 2, 1, 1],
        [0, 0, 3, 3, 2, 2, 4, 4],
        [0, 3, 3, 3, 2, 5, 5, 4],
        [6, 6, 3, 3, 5, 5, 5, 4],
        [6, 6, 6, 7, 7, 5, 5, 8],
        [6, 6, 7, 7, 7, 7, 8, 8],
      ],
      [
        [0, 0, 0, 1, 1, 1, 2, 2],
        [0, 0, 0, 1, 1, 1, 2, 2],
        [0, 0, 0, 1, 1, 1, 2, 2],
        [3, 3, 3, 4, 4, 4, 5, 5],
        [3, 3, 3, 4, 4, 4, 5, 5],
        [3, 3, 3, 4, 4, 4, 5, 5],
        [6, 6, 6, 7, 7, 7, 8, 8],
        [6, 6, 6, 7, 7, 7, 8, 8],
        [6, 6, 6, 7, 7, 7, 8, 8],
      ],
      [
        [0, 0, 1, 1, 2, 2, 3, 3],
        [0, 0, 1, 1, 2, 2, 3, 3],
        [5, 5, 5, 6, 6, 6, 7, 7],
        [5, 5, 5, 6, 6, 6, 7, 7],
        [5, 5, 5, 6, 6, 6, 7, 7],
        [8, 8, 8, 8, 8, 8, 8, 8],
        [0, 1, 2, 3, 4, 5, 6, 7],
        [0, 1, 2, 3, 4, 5, 6, 7],
        [0, 1, 2, 3, 4, 5, 6, 7],
      ],
    ]

    const selectedPattern = patterns[Math.floor(Math.random() * patterns.length)]

    const newGrid = []
    for (let row = 0; row < GRID_SIZE; row++) {
      newGrid[row] = []
      for (let col = 0; col < GRID_SIZE; col++) {
        newGrid[row][col] = {
          state: "empty",
          region: selectedPattern[row][col],
          row,
          col,
        }
      }
    }
    setGrid(newGrid)
  }

  useEffect(() => {
    generateNewGrid()
  }, [])

  useEffect(() => {
    let interval
    if (gameStarted && !gameCompleted) {
      interval = setInterval(() => {
        setTime((prev) => prev + 10)
      }, 10)
    }
    return () => clearInterval(interval)
  }, [gameStarted, gameCompleted])

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000)
    const mins = Math.floor(totalSeconds / 60)
    const secs = totalSeconds % 60
    const ms = Math.floor((milliseconds % 1000) / 10)
    return `${mins}:${secs.toString().padStart(2, "0")}:${ms.toString().padStart(2, "0")}`
  }

  const startGame = () => {
    setGameStarted(true)
    setTime(0)
    setNotification(null)
    setCompletionTime(null)
    generateNewGrid()
  }

  const handleCellClick = (row, col) => {
    if (!gameStarted || gameCompleted) return

    if (navigator.vibrate) {
      navigator.vibrate(50)
    }

    setGrid((prev) => {
      const newGrid = prev.map((r) => [...r])
      const cell = newGrid[row][col]

      if (cell.state === "empty") {
        cell.state = "x"
      } else if (cell.state === "x") {
        cell.state = "spaceman"
      } else {
        cell.state = "empty"
      }

      return newGrid
    })
  }

  const checkWinCondition = useCallback(() => {
    if (!grid.length) return false

    for (let row = 0; row < GRID_SIZE; row++) {
      const spacemanCount = grid[row].filter((cell) => cell.state === "spaceman").length
      if (spacemanCount !== 1) return false
    }

    for (let col = 0; col < GRID_SIZE; col++) {
      const spacemanCount = grid.filter((row) => row[col].state === "spaceman").length
      if (spacemanCount !== 1) return false
    }

    for (let region = 0; region < GRID_SIZE; region++) {
      let spacemanCount = 0
      for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
          if (grid[row][col].region === region && grid[row][col].state === "spaceman") {
            spacemanCount++
          }
        }
      }
      if (spacemanCount !== 1) return false
    }

    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (grid[row][col].state === "spaceman") {
          for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
              if (dr === 0 && dc === 0) continue
              const newRow = row + dr
              const newCol = col + dc
              if (newRow >= 0 && newRow < GRID_SIZE && newCol >= 0 && newCol < GRID_SIZE) {
                if (grid[newRow][newCol].state === "spaceman") {
                  return false
                }
              }
            }
          }
        }
      }
    }

    return true
  }, [grid])

  useEffect(() => {
    if (gameStarted && !gameCompleted && grid.length) {
      if (checkWinCondition()) {
        setGameCompleted(true)
        setCompletionTime(time)
        const totalSeconds = Math.floor(time / 1000)
        const minutes = Math.floor(totalSeconds / 60)
        const seconds = totalSeconds % 60
        const milliseconds = Math.floor((time % 1000) / 10)
        setNotification(
          `Congratulations! You have crossed the level (time: ${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")})`,
        )
      }
    }
  }, [grid, gameStarted, gameCompleted, checkWinCondition, time])

  const clearGrid = () => {
    setGrid((prev) => prev.map((row) => row.map((cell) => ({ ...cell, state: "empty" }))))
  }

  const undoLastMove = () => {
    setNotification("Undo feature - tap any cell to modify")
  }

  const showHint = () => {
    setNotification("Hint: Look for rows/columns/regions with only one possible spaceman placement")
  }

  const seeResults = () => {
    if (!gameCompleted && gameStarted) {
      setNotification("Please play a new session")
      setGameStarted(false)
      setTime(0)
      setCompletionTime(null)
      generateNewGrid()
    } else if (gameCompleted && completionTime !== null) {
      const totalSeconds = Math.floor(completionTime / 1000)
      const minutes = Math.floor(totalSeconds / 60)
      const seconds = totalSeconds % 60
      const milliseconds = Math.floor((completionTime % 1000) / 10)
      setNotification(
        `Congratulations! You have crossed the level (time: ${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")})`,
      )

      onGameCompleted(0, totalSeconds)
    }
  }

  const finishGame = () => {
    const totalSeconds = Math.floor(completionTime / 1000)
    onGameCompleted(0, totalSeconds)
  }

  const buttonStyle = {
    padding: "4px 16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.2s",
  }

  const primaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#CF4500",
    color: "white",
  }

  const secondaryButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#6b7280",
    color: "white",
  }

  return (
    <div
      style={{
        justifyContent: "center",
        alignContent: "center",
        width: "100%",
        height: "100%",
        backgroundColor: "#111827",
        color: "white",

        display: "flex",
        flexDirection: "column",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div style={{ flex: 1, display: "flex", flexDirection: "column", padding: "12px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "20px",
                height: "20px",
                border: "2px solid white",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: "6px", height: "6px", backgroundColor: "white", borderRadius: "50%" }}></div>
            </div>
            <span style={{ fontSize: "18px", fontFamily: "monospace" }}>{formatTime(time)}</span>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              style={{
                ...secondaryButtonStyle,
                height: "32px",
                padding: "0 12px",
                fontSize: "12px",
                opacity: !gameStarted ? 0.5 : 1,
              }}
              onClick={clearGrid}
              disabled={!gameStarted}
            >
              Clear
            </button>
            <button
              style={{
                ...secondaryButtonStyle,
                height: "32px",
                padding: "0 12px",
                fontSize: "12px",
                opacity: !gameStarted ? 0.5 : 1,
              }}
              onClick={() => setShowExitConfirm(true)}
              disabled={!gameStarted}
            >
              Exit
            </button>
          </div>
        </div>

        {/* Exit Confirmation Dialog */}
        {showExitConfirm && (
          <div style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: "#111827",
              padding: "20px",
              borderRadius: "8px",
              color: "white",
              textAlign: "center"
            }}>
              <p style={{ marginBottom: "16px" }}>Are you sure you want to exit?</p>
              <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
                <button
                  style={{
                    ...primaryButtonStyle,
                    padding: "8px 16px",
                    fontSize: "14px"
                  }}
                  onClick={() => {
                    setShowExitConfirm(false);
                    onGameCompleted(0, 0)
                  }}
                >
                  Yes
                </button>
                <button
                  style={{
                    ...secondaryButtonStyle,
                    padding: "8px 16px",
                    fontSize: "14px"
                  }}
                  onClick={() => setShowExitConfirm(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Notification */}
        {notification && (
          <div
            style={{
              marginBottom: "12px",
              backgroundColor: "#1e3a8a",
              border: "1px solid #1d4ed8",
              padding: "8px",
              borderRadius: "4px",
            }}
          >
            <div style={{ color: "white", fontSize: "14px" }}>{notification}</div>
          </div>
        )}

        {/* Start Button */}
        {!gameStarted && (
          <div style={{ textAlign: "center", marginBottom: "16px" }}>
            <button
              onClick={startGame}
              style={{
                ...primaryButtonStyle,
                height: "48px",
                padding: "0 32px",
                fontSize: "16px",
              }}
            >
              Start Game
            </button>
          </div>
        )}

        {/* Game Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(8, 1fr)",
            gap: "0.3px",
            marginBottom: "12px",
            backgroundColor: "black",
          
            borderRadius: "8px",
            margin: "0 auto",
          }}
        >
          {grid.map((row, rowIndex) =>
            row.map((cell, colIndex) => (
              <button
                key={`${rowIndex}-${colIndex}`}
                style={{
                  width: "24px",
                  height: "32px",
                  border: "1px solid black",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  cursor: !gameStarted ? "not-allowed" : "pointer",
                  opacity: !gameStarted ? 0.5 : 1,
                  backgroundColor: COLORS[cell.region].includes("red")
                    ? "#fca5a5"
                    : COLORS[cell.region].includes("green")
                      ? "#86efac"
                      : COLORS[cell.region].includes("blue")
                        ? "#93c5fd"
                        : COLORS[cell.region].includes("purple")
                          ? "#c4b5fd"
                          : COLORS[cell.region].includes("yellow")
                            ? "#fde047"
                            : COLORS[cell.region].includes("pink")
                              ? "#f9a8d4"
                              : COLORS[cell.region].includes("orange")
                                ? "#fdba74"
                                : COLORS[cell.region].includes("cyan")
                                  ? "#67e8f9"
                                  : "#d1d5db",
                  transition: "all 0.2s",
                }}
                onClick={() => handleCellClick(rowIndex, colIndex)}
                disabled={!gameStarted}
              >
                {cell.state === "spaceman" && "🚀"}
                {cell.state === "x" && "✕"}
              </button>
            )),
          )}
        </div>

        {/* Control Buttons */}
        {gameStarted && (
          <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
            <button style={{ ...secondaryButtonStyle, flex: 1, height: "40px" }} onClick={undoLastMove}>
              ↶ Undo
            </button>
            <button style={{ ...secondaryButtonStyle, flex: 1, height: "40px" }} onClick={showHint}>
              💡 Hint
            </button>
          </div>
        )}

        {/* Rules */}
        <div
          style={{
            backgroundColor: "#374151",
            borderRadius: "8px",
            marginBottom: "12px",
            display: "flex",
            flexDirection: "column",
            height: "200px",
          }}
        >
          <div style={{ flex: 1, overflowY: "scroll", padding: "8px", maxHeight: "200px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px", color: "#d1d5db" }}>
              {/* Goal Section */}
              <div style={{ backgroundColor: "#4b5563", borderRadius: "4px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => setShowGoal(!showGoal)}
                >
                  <p style={{ fontWeight: "500", color: "#fbbf24", margin: 0 }}>🎯 Goal:</p>
                  <button
                    style={{
                      color: "#9ca3af",
                      fontSize: "18px",
                      width: "24px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {showGoal ? "↑" : "↓"}
                  </button>
                </div>
                {showGoal && (
                  <div style={{ padding: "0 8px 8px" }}>
                    <p style={{ margin: "4px 0" }}>Place exactly one 🚀 in each row, column, and color region.</p>
                    <p style={{ margin: "4px 0" }}>
                      Two spaceship icons cannot touch each other horizontally, vertically or diagonally.
                    </p>
                  </div>
                )}
              </div>

              {/* Touch Controls Section */}
              <div style={{ backgroundColor: "#4b5563", borderRadius: "4px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => setShowTouchControls(!showTouchControls)}
                >
                  <p style={{ fontWeight: "500", color: "#60a5fa", margin: 0 }}>📱 Touch Controls:</p>
                  <button
                    style={{
                      color: "#9ca3af",
                      fontSize: "18px",
                      width: "24px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {showTouchControls ? "↑" : "↓"}
                  </button>
                </div>
                {showTouchControls && (
                  <div style={{ padding: "0 8px 8px" }}>
                    <p style={{ margin: "4px 0" }}>
                      • <strong>Tap once:</strong> Place X mark
                    </p>
                    <p style={{ margin: "4px 0" }}>
                      • <strong>Tap twice:</strong> Place 🚀
                    </p>
                    <p style={{ margin: "4px 0" }}>
                      • <strong>Tap third time:</strong> Clear cell
                    </p>
                  </div>
                )}
              </div>

              {/* Rules Section */}
              <div style={{ backgroundColor: "#4b5563", borderRadius: "4px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "8px",
                    cursor: "pointer",
                  }}
                  onClick={() => setShowRules(!showRules)}
                >
                  <p style={{ fontWeight: "500", color: "#f87171", margin: 0 }}>⚠️ Rules:</p>
                  <button
                    style={{
                      color: "#9ca3af",
                      fontSize: "18px",
                      width: "24px",
                      height: "24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    {showRules ? "↑" : "↓"}
                  </button>
                </div>
                {showRules && (
                  <div style={{ padding: "0 8px 8px" }}>
                    <p style={{ margin: "4px 0" }}>• Use X to mark forbidden spots</p>
                    <p style={{ margin: "4px 0" }}>• Two 🚀 cannot touch (even diagonally)</p>
                    <p style={{ margin: "4px 0" }}>• Each colored region needs exactly one 🚀</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* See Results Button */
          !gameCompleted && gameStarted ? (<button
            onClick={seeResults}
            style={{
              ...secondaryButtonStyle,
              width: "100%",
              height: "48px",
              fontSize: "16px",
              backgroundColor: "#4b5563",
            }}
          >
            See Results
          </button>

          ) : (
            <></>
          )


        }

        {
          gameCompleted ? (
               <button
              onClick={finishGame}
              style={{
                ...secondaryButtonStyle,
                width: "100%",
                height: "48px",
                fontSize: "16px",
                backgroundColor: "#4b5563",
              }}
            >
              Finish
            </button>
          ) : (<></>)
        }

      </div>
    </div>
  )
}
