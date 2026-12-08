
import express from 'express';
import cors from 'cors';
import disciplinas from './disciplinas.js';

const app = express();

app.use(cors());
app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de disciplinas do curso de ADS'
    });
});

// Rota para listar as disciplinas
app.get('/disciplinas', (req, res) => {
    res.json(disciplinas);
});

// Rota para o frontend
app.get('/api/disciplinas', (req, res) => {
    res.json(disciplinas);
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('API rodando em http://localhost:3000');
});
