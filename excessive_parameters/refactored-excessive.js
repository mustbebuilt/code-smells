// REFACTORED — Use parameter object + domain structures

function formatAddress({ street, city, postcode }) {
  return `${street}, ${city}, ${postcode}`;
}

function registerUserRefactored({ name, age, address, marketingOptIn }) {
  if (!name?.first || !name?.last) {
    throw new Error("Name is required");
  }

  return {
    fullName: `${name.first} ${name.last}`,
    age,
    address: formatAddress(address),
    marketingOptIn,
  };
}
