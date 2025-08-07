import Queue from './queue.js';

/**
 * All possible relative moves a knight can make on a chessboard.
 * Each move is represented as a 2D vector [dx, dy],
 * where dx is the horizontal change and dy is the vertical change.
 *
 * The knight moves in an L-shape: two squares in one direction and
 * one square in the perpendicular direction.
 *
 * @type {Array<[number, number]>}
 */
const moves = [
  [+2, +1],
  [+2, -1],
  [-2, +1],
  [-2, -1],
  [+1, +2],
  [+1, -2],
  [-1, +2],
  [-1, -2],
];

/**
 * Checks if a given position is within the bounds of an 8x8 chessboard.
 *
 * @param {[number, number]} position - An array containing the x and y coordinates of the position.
 * @returns {boolean} True if the position is valid (0 <= x < 8 and 0 <= y < 8), otherwise false.
 */
function isValidPosition(position) {
  const [x, y] = position;

  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

/**
 * Finds the shortest path a knight can take from the start position to the end position on a chessboard.
 *
 * Uses Breadth-First Search (BFS) to explore all valid knight moves from the starting square
 * and returns the shortest sequence of moves needed to reach the target square.
 *
 * @param {[number, number]} start - The starting position on the board (e.g., [0, 0]).
 * @param {[number, number]} end - The target position on the board (e.g., [7, 7]).
 * @returns {Array<[number, number]>} An array representing the path of positions taken by the knight.
 *                                    Each position is a [x, y] pair. The first element is the start position,
 *                                    and the last is the end position.
 */
function knightMoves(start, end) {
  const queue = new Queue();
  queue.enqueue([start]);
  console.log(queue.front());

  const visited = new Set(start.toString());

  while (!queue.isEmpty()) {
    const path = queue.deqeue();
    const current = path[path.length - 1];

    if (current[0] === end[0] && current[1] === end[1]) {
      console.log(`You made it in ${path.length} moves`);
      path.forEach((square) => console.log(square));
      return path;
    }

    for (const [x, y] of moves) {
      const next = [current[0] + x, current[1] + y];

      if (isValidPosition(next) && !visited.has(next.toString())) {
        visited.add(next.toString());
        queue.enqueue([...path, next]);
      }
    }
  }
}
