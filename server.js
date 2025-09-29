const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rota raiz para teste
app.get("/", (req, res) => {
    res.send("API Perguntas está no ar 🚀");
});

// Dados da API
const perguntas = [
    {
        pergunta: "Qual é o valor de lim x→0 (sen(x)/x)?",
        alternativas: ["0", "1", "Infinito", "Não existe"],
        resposta: 1
    },
    {
        pergunta: "Qual é a derivada de f(x) = ln(x²)?",
        alternativas: ["1/x", "2/x", "2x", "1/(2x)"],
        resposta: 1
    },
    {
        pergunta: "Se uma matriz A 3x3 tem determinante igual a 5, qual é o determinante de 2A?",
        alternativas: ["10", "40", "80", "5"],
        resposta: 1 // (2^3)*5 = 8*5 = 40
    },
    {
        pergunta: "Qual é a solução da equação log₂(x) = 3?",
        alternativas: ["6", "8", "9", "2"],
        resposta: 1
    },
    {
        pergunta: "Qual o número de diagonais de um decágono (10 lados)?",
        alternativas: ["45", "35", "40", "50"],
        resposta: 1 // 10*7/2 = 35
    },
    {
        pergunta: "Resolva a integral ∫ x e^x dx.",
        alternativas: ["x e^x", "e^x (x - 1) + C", "e^x (x + 1) + C", "x e^x + C"],
        resposta: 1 // Integração por partes
    },
    {
        pergunta: "Se f(x) = x² + 2x + 3, qual é o valor mínimo de f(x)?",
        alternativas: ["0", "2", "3", "f(x) não tem mínimo"],
        resposta: 1 // mínimo ocorre em x = -1 => f(-1) = 2
    },
    {
        pergunta: "Qual é o valor de (i)^2025, onde i é a unidade imaginária?",
        alternativas: ["i", "-i", "-1", "1"],
        resposta: 0 // i^2025 = i^(4*506 + 1) = i
    },
    {
        pergunta: "Se A e B são eventos independentes, qual é P(A ∩ B)?",
        alternativas: ["P(A) + P(B)", "P(A) × P(B)", "P(A) / P(B)", "P(A) - P(B)"],
        resposta: 1
    },
    {
        pergunta: "Qual é a soma dos ângulos internos de um polígono de 15 lados?",
        alternativas: ["2340°", "1980°", "2160°", "1800°"],
        resposta: 1 // (15 - 2)*180 = 13*180 = 1980°
    }
];

// Rota da API
app.get("/api/perguntas", (req, res) => {
    res.json(perguntas);
});

// Servir arquivos estáticos (HTML/JS)
app.use(express.static(__dirname));

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
