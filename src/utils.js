function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function sum(a, b) {
  return a + b;
}

module.exports = { capitalize, sum };