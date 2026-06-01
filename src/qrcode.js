const QRCode = require("qrcode");

const buffer = await QRCode.toBuffer(link, {
    width: 500
});