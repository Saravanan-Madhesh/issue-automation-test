const members = ["Alice", "Bob"];

function greetEmployee(name, role) {
  if (role) {
    return `Welcome, ${name} (${role})!`;
  }
  return `Welcome, ${name}!`;
}

module.exports = { greetEmployee, members };
