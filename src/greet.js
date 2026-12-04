/**
 * Returns a greeting message for the given name.
 * @param {string} name - The name of the person to greet.
 * @returns {string} The greeting string.
 */
function greet(name) {
  return "Hello " + name;
}

// Export the greet function for use in other modules
module.exports = { greet };
