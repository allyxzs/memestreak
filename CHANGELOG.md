# Histórico de alterações

## 1.2.0 — 12/12/2026

### Correções medidas

- **Backup inconsistente era aceito:** um meme pessoal podia reutilizar o ID de um meme do catálogo (favoritar, votar e excluir atingiam os dois), favoritos/votos/eventos vistos podiam vir duplicados ou apontando para memes inexistentes e imagens com base64 malformado entravam e quebravam na galeria. A importação agora recusa esses casos.
- **Arquivado × pausas:** um backup com hábito arquivado sem pausa aberta fazia o hábito continuar acumulando dias não cumpridos e derrubando a consistência; um hábito ativo com pausa aberta nunca mais era programado (e arquivar criava uma segunda pausa aberta). Pausas sobrepostas, duplicadas ou anteriores à criação também são recusadas. Dados gerados pelo aplicativo sempre mantiveram esse invariante e seguem compatíveis.
- **Contador de pendentes:** o menu contava dias marcados como “Pulei” como pendentes; agora conta só dias programados sem registro, e o cabeçalho reconhece o dia registrado.
- **Meme do dia:** o índice diário é calculado por dias de calendário em UTC, sem repetir nem pular em viradas de horário de verão ou fusos com deslocamento fracionário.
- **Abas simultâneas:** alternar o modo sem julgamento, arquivar e salvar meme usam o estado mais recente recebido, sem sobrescrever alterações de outra aba com uma cópia antiga.

### Novidades

- Busca de memes por texto, insensível a acentos, combinável com filtros e ordenação.
- Meme pessoal com emoji e cor do cartão escolhíveis (antes eram sempre 🫠 e amarelo).
- Exportação do histórico em CSV nas Preferências.
- Estatísticas com sequência atual e próximo dia programado de cada hábito.
- Comemoração ao atingir a meta de sequência.
- Publicação no GitHub Pages via exportação estática opcional (`STATIC_EXPORT=1`), sem mudar o build padrão para hospedagem Node.
- Testes: motor 12 → 19 e interface 8 → 11, cobrindo as correções e novidades acima.

O formato de dados e a chave `memestreak:v1` foram preservados. Backups artesanais inconsistentes que a 1.1 aceitava agora são recusados na importação com a mensagem de backup inválido; os dados já salvos no navegador não são apagados — se estiverem inconsistentes, a tela de recuperação preserva o arquivo original para exportação.

## 1.1.0 — 24/11/2026

- Restaurados os dez arquivos ausentes no commit `496abb0` do repositório: os três módulos de `lib/`, o ícone, o banner, as configurações Next.js/Playwright, as declarações Next.js e os testes do motor e E2E.
- Corrigida a causa dos erros de importação de `@/lib/engine`, `@/lib/store` e `@/lib/utils`, sem desativar a tipagem estrita.
- Adicionada checagem de integridade da estrutura antes da análise TypeScript, com lista legível de arquivos ausentes.
- A análise de tipos gera as declarações do Next.js antes do `tsc`, para funcionar em uma instalação limpa.
- Versão atualizada na interface, README, package.json e lockfile.

Os hábitos e backups da versão 1.0 continuam compatíveis. O formato de dados e a chave `memestreak:v1` foram preservados.
