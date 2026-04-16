// tic-tac-toe/tic-tac-toe.service.ts

/**
 * يفحص جميع خطوط الفوز الثمانية ويُعيد نتيجة الفحص.
 *
 * ┌─────┬─────┬─────┐
 * │ 0,0 │ 0,1 │ 0,2 │  ← صف 0 (أفقي)
 * ├─────┼─────┼─────┤
 * │ 1,0 │ 1,1 │ 1,2 │  ← صف 1 (أفقي)
 * ├─────┼─────┼─────┤
 * │ 2,0 │ 2,1 │ 2,2 │  ← صف 2 (أفقي)
 * └─────┴─────┴─────┘
 *   ↑     ↑     ↑
 * عمود  عمود  عمود + قطران
 *   0     1     2
 *
 * الخوارزمية لكل خط:
 *  1. اقرأ قيمة الخلية الأولى — إذا كانت null تجاوز الخط
 *  2. قارن الخلية الثانية والثالثة بالأولى
 *  3. إذا تطابقت الثلاث → فائز وُجد
 *
 * التعقيد الزمني: O(1) — 8 خطوط × 3 خلايا = 24 مقارنة ثابتة
 *
 * @param board اللوحة الحالية بعد تطبيق الحركة
 * @returns كائن يحتوي على hasWinner، winner، وwinningLine
 */
checkWinner(board: Cell[][]): WinnerCheckResult {
  for (const line of WIN_LINES) {
    const [[r0, c0], [r1, c1], [r2, c2]] = line;

    const first  = board[r0][c0];
    const second = board[r1][c1];
    const third  = board[r2][c2];

    // الخلية الأولى فارغة → هذا الخط لا يمكن أن يفوز
    if (first === null) continue;

    // الخلايا الثلاث متطابقة → فائز!
    if (first === second && first === third) {
      return {
        hasWinner  : true,
        winner     : first as Player,
        winningLine: line as [number, number][],
      };
    }
  }

  // لم يُعثَر على فائز
  return { hasWinner: false, winner: null, winningLine: null };
}