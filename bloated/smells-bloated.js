const bloatedBtn = document.getElementById("run-original");

bloatedBtn.addEventListener("click", () => {
  const user = {
    name: "Fred Smells",
    dob: "2000-01-31",
  };
  const processedUser = processUser(user);
  console.log(processedUser);
});

function processUser(user) {
  // Validate
  if (!user.name || user.name.length < 3) {
    throw new Error("Invalid name");
  }

  // Format date of birth
  const dob = new Date(user.dob);
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const formattedDob = dob.toLocaleString("default", options);

  // Calculate age
  const ageMs = Date.now() - dob.getTime();
  const age = Math.floor(ageMs / (1000 * 60 * 60 * 24 * 365));

  // Check eligibility
  if (age < 18) {
    return "Too young";
  }

  // Create user code
  const code = `${user.name.toUpperCase()}_${Date.now()}`;

  return { ...user, formattedDob, age, code };
}
