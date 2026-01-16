const bcrypt = require("bcrypt");

exports.hashValue = async (value) => {
  return await bcrypt.hash(value, 10);
};

exports.compareValue = async (value, hash) => {
  return await bcrypt.compare(value, hash);
};
