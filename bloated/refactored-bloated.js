// Refactored version
const refactoredBtn = document.getElementById("run-refactor");
refactoredBtn.addEventListener("click", () => {
  const user = {
    name: "Fred Refactored",
    dob: "2000-01-31",
  };
  const processedUser = processUser(user);
  console.log(processedUser);
});
function validateUser(user) {
  if (!user.name || user.name.length < 3) {
    throw new Error("Invalid name");
  }
}

function formatDob(dob) {
  const d = new Date(dob);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return d.toLocaleString("default", options);
}

function calculateAge(dob) {
  const ageMs = Date.now() - new Date(dob).getTime();
  return Math.floor(ageMs / (1000 * 60 * 60 * 24 * 365));
}

function generateCode(name) {
  return `${name.toUpperCase()}_${Date.now()}`;
}

function processUser(user) {
  validateUser(user);
  const age = calculateAge(user.dob);

  if (age < 18) return "Too young";

  return {
    ...user,
    formattedDob: formatDob(user.dob),
    age,
    code: generateCode(user.name),
  };
}
