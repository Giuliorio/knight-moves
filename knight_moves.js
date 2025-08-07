import Queue from './queue';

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
