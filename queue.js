/**
 * A basic First-In-First-Out (FIFO) queue implementation using an internal array.
 * Useful for breadth-first traversal or any scenario where elements are processed
 * in the order they were added.
 */
class Queue {
  /** @type {Array<any>} */
  #storage;

  /**
   * Creates an empty queue.
   */
  constructor() {
    this.#storage = [];
  }

  /**
   * Adds an element to the back of the queue.
   * @param {*} element - The element to add.
   */
  enqueue(element) {
    this.#storage.push(element);
  }

  /**
   * Removes and returns the front element from the queue.
   * If the queue is empty, logs a message and returns undefined.
   * @returns {*|undefined} The front element, or undefined if the queue is empty.
   */
  deqeueue() {
    if (!this.isEmpty()) {
      return this.#storage.shift();
    } else {
      console.log('Queue is empty');
      return undefined;
    }
  }

  /**
   * Returns the front element of the queue without removing it.
   * If the queue is empty, logs a message and returns undefined.
   * @returns {*|undefined} The front element, or undefined if the queue is empty.
   */
  front() {
    if (!this.isEmpty()) {
      return this.#storage[0];
    } else {
      console.log('Queue is empty');
      return undefined;
    }
  }

  /**
   * Checks whether the queue is empty.
   * @returns {boolean} True if the queue is empty, false otherwise.
   */
  isEmpty() {
    return this.#storage.length === 0;
  }

  /**
   * Returns the number of elements in the queue.
   * @returns {number} The number of elements.
   */
  size() {
    return this.#storage.length;
  }
}

export default Queue;
