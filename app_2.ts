// tic-tac-toe/tic-tac-toe.service.ts — داخل move()

// ── تطبيق الحركة على اللوحة ───────────────────────────────────────────
const newBoard     = this.cloneBoard(state.board);   // deep clone أولاً
newBoard[row][col] = state.currentPlayer;            // وضع العلامة
const newMoveCount = state.moveCount + 1;

// ── ★ فحص الفوز (8 خطوط محتملة) بعد كل حركة ─────────────────────────
const winResult = this.checkWinner(newBoard);

if (winResult.hasWinner) {
  const newStatus = state.currentPlayer === 'X'
    ? TicTacToeStatus.X_WON
    : TicTacToeStatus.O_WON;

  return {
    board        : newBoard,
    currentPlayer: state.currentPlayer,   // يبقى نفس اللاعب (الفائز)
    status       : newStatus,
    winner       : winResult.winner,
    winningLine  : winResult.winningLine, // الخلايا الثلاث للتمييز بصرياً
    moveCount    : newMoveCount,
  };
}

// ── فحص التعادل (O(1) باستخدام moveCount) ──────────────────────────────
if (newMoveCount === TOTAL_CELLS) {
  return {
    board        : newBoard,
    currentPlayer: state.currentPlayer,
    status       : TicTacToeStatus.DRAW,
    winner       : null,
    winningLine  : null,
    moveCount    : newMoveCount,
  };
}

// ── اللعبة مستمرة — تبديل الدور ────────────────────────────────────────
return {
  board        : newBoard,
  currentPlayer: this.switchPlayer(state.currentPlayer),
  status       : TicTacToeStatus.PLAYING,
  winner       : null,
  winningLine  : null,
  moveCount    : newMoveCount,
};