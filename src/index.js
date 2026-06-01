require("dotenv").config();

const path = require("path");

const bot = require("./telegram");
const db = require("./firebase");

const { extrairLink } = require("./groq");
const { gerarQRCode } = require("./qrcode");

bot.on("message", async (msg) => {

    const chatId = msg.chat.id;

    try {

        const link = await extrairLink(
            msg.text
        );

        const caminho = path.join(
            __dirname,
            "temp",
            `${Date.now()}.png`
        );

        await gerarQRCode(
            link,
            caminho
        );

        await db.collection("historico")
        .add({
            usuario: chatId,
            link,
            data: new Date()
        });

        await bot.sendPhoto(
            chatId,
            caminho,
            {
                caption:
                "QR Code gerado com sucesso!"
            }
        );

    } catch (erro) {

        await bot.sendMessage(
            chatId,
            "Não consegui gerar o QR Code."
        );

        console.log(erro);
    }
});