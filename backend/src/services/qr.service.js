const QRCode = require("qrcode");
const crypto = require("crypto");

exports.generateQRToken = async () => {
  const token = crypto.randomUUID();
  const qrImage = await QRCode.toDataURL(token);

  return { token, qrImage };
};
