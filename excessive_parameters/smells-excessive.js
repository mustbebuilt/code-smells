// ORIGINAL — Excessive Parameters

function registerUserOriginal(
  firstName,
  lastName,
  age,
  street,
  city,
  postcode,
  marketingOptIn
) {
  if (!firstName || !lastName) {
    throw new Error("Name is required");
  }

  return {
    fullName: `${firstName} ${lastName}`,
    age,
    address: `${street}, ${city}, ${postcode}`,
    marketingOptIn,
  };
}
