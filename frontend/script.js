const url = 'http://localhost:3000/disciplinas';

async function carregarDisciplinas() {
    const mensagem = document.getElementById('mensagem');

    try {
        const resposta = await fetch(url);
        const disciplinas = await resposta.json();

        disciplinas.forEach(disciplina => {
            const lista = document.getElementById(`fase-${disciplina.fase}`);

            const item = document.createElement('li');

            item.innerHTML = `
                <strong>${disciplina.nome}</strong><br>
                Carga horária: ${disciplina.cargaHoraria} horas<br>
                Eixo: ${disciplina.eixo}<br>
                Modalidade: ${disciplina.ead ? 'EAD' : 'Presencial'}
            `;

            lista.appendChild(item);
        });

        mensagem.textContent = 'Disciplinas carregadas com sucesso!';

    } catch (erro) {
        mensagem.textContent = 'Erro ao carregar disciplinas.';
        console.error(erro);
    }
}

carregarDisciplinas();