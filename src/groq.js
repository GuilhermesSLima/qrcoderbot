const axios = require("axios");

async function extrairLink(texto) {

    const resposta = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "system",
                    content:
                    "você é uma IA responsável para extrair o link presente na mensagem e retornar o link. Caso o usuário tenha alguma dúvida, deve orientar como deverá fazer este processo retornando em texto e não via qrcode"
                },
                {
                    role: "user",
                    content: texto
                }
            ]
        },
        {
            headers: {
                Authorization: `Bearer ${process.env.GROQ_API_KEY}`
            }
        }
    );

    return resposta.data.choices[0].message.content.trim();
}

module.exports = { extrairLink };