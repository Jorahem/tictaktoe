import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["cell"]

  connect() {
    this.currentPlayer = "X"
    this.board = ["", "", "", "", "", "", "", "", ""]
    this.updateTurn()
    window.addEventListener("keydown", (e) => this.handleKey(e))
  }

  // --- Handle clicking squares ---
  cellClick(event) {
    const index = event.currentTarget.dataset.gameIndex
    this.mark(index)
  }

  // --- Handle keyboard input (1–9) ---
  handleKey(e) {
    if (e.key >= "1" && e.key <= "9") {
      const index = parseInt(e.key) - 1
      this.mark(index)
    }
  }

  // --- Place X or O ---
  mark(index) {
    if (this.board[index] !== "") return // cannot overwrite
    this.board[index] = this.currentPlayer

    this.cellTargets[index].textContent = this.currentPlayer

    if (this.checkWin()) {
      alert(`${this.currentPlayer} wins!`)
      this.resetBoard()
      return
    }

    if (!this.board.includes("")) {
      alert("Draw!")
      this.resetBoard()
      return
    }

    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X"
    this.updateTurn()
  }

  updateTurn() {
    const turnLabel = document.getElementById("turn-label")
    if (turnLabel) turnLabel.textContent = `Turn: ${this.currentPlayer}`
  }

  // --- Win Condition Check ---
  checkWin() {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ]

    return lines.some(([a, b, c]) =>
      this.board[a] &&
      this.board[a] === this.board[b] &&
      this.board[a] === this.board[c]
    )
  }

  // --- Clear board ---
  resetBoard() {
    this.board = ["", "", "", "", "", "", "", "", ""]
    this.cellTargets.forEach(c => (c.textContent = ""))
    this.currentPlayer = "X"
    this.updateTurn()
  }
}
