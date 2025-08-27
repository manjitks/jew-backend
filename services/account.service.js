const { readData, writeData } = require("../utils/dataUtils");
const AppError = require("../utils/AppError");

const getNextAddressId = (allAddresses) => {
  let maxId = 0;
  Object.values(allAddresses).forEach((userAddresses) => {
    userAddresses.forEach((addr) => {
      if (addr.id > maxId) maxId = addr.id;
    });
  });
  return maxId + 1;
};

const getAddressesByUserId = (userId) => {
  const allAddresses = readData("addresses.json", {});
  return allAddresses[userId] || [];
};

const addAddress = (userId, addressData) => {
  const allAddresses = readData("addresses.json", {});
  const newAddress = {
    id: getNextAddressId(allAddresses),
    userId,
    ...addressData,
  };

  if (!allAddresses[userId]) {
    allAddresses[userId] = [];
  }

  allAddresses[userId].push(newAddress);
  writeData("addresses.json", allAddresses);
  return newAddress;
};

const updateAddress = (userId, addressId, addressData) => {
  const allAddresses = readData("addresses.json", {});
  const userAddresses = allAddresses[userId] || [];
  const addressIndex = userAddresses.findIndex((addr) => addr.id === addressId);

  if (addressIndex === -1) {
    throw new AppError("Address not found.", 404);
  }

  const updatedAddress = { ...userAddresses[addressIndex], ...addressData };
  userAddresses[addressIndex] = updatedAddress;
  writeData("addresses.json", allAddresses);
  return updatedAddress;
};

const deleteAddress = (userId, addressId) => {
  const allAddresses = readData("addresses.json", {});
  if (!allAddresses[userId]) throw new AppError("Address not found.", 404);

  const initialLength = allAddresses[userId].length;
  allAddresses[userId] = allAddresses[userId].filter(
    (addr) => addr.id !== addressId
  );
  if (allAddresses[userId].length === initialLength)
    throw new AppError("Address not found.", 404);

  writeData("addresses.json", allAddresses);
};

module.exports = {
  getAddressesByUserId,
  addAddress,
  updateAddress,
  deleteAddress,
};
