# Como contribuir com o ChapadaTECH

Este site é um **projeto acadêmico permanente**: é desenvolvido e mantido pelos estudantes de ADS, com orientação dos professores. Toda mudança entra por **Pull Request**.

## Fluxo

Há dois caminhos:

- **Alunos das turmas** (membros da organização, com permissão de escrita): crie a branch **no próprio repositório**. O PR abre sozinho e ganha um link de preview, comentado no próprio PR.
- **Comunidade** (ex-alunos, visitantes): faça um **fork** e abra o PR pelo GitHub. O CI valida normalmente; não há preview para forks.

Em ambos, o merge na `main` exige os checks `branch-name` e `build` verdes e a aprovação do time `professores`.

1. Faça um fork (ou crie uma branch, se tiver acesso) com um nome no padrão:
   - `feat/<descricao>` — novidade (projeto, evento, funcionalidade). Ex.: `git checkout -b feat/projeto-agenda-saude`
   - `fix/<descricao>` — correção. Ex.: `fix/link-quebrado-contato`
   - `ci/<descricao>` — automação/workflows. Ex.: `ci/cache-build`
   - `doc/<descricao>` — documentação (README, CONTRIBUTING, guias). Ex.: `doc/guia-primeiro-pr`
   - `teste/<descricao>` — testes automatizados ou experimentos. Ex.: `teste/validacao-schemas`

   Use minúsculas, números e hífens. **Branches fora desse padrão não abrem PR automático e não podem ser mescladas** (o check `branch-name` falha).

   O jeito mais fácil é deixar o script criar a branch, já no padrão e a partir da `main` atualizada:

   ```bash
   npm run branch -- feat "Projeto Agenda Saúde"   # → feat/projeto-agenda-saude
   ```

   O `npm install` também ativa um hook de `pre-push`: se o nome da branch estiver fora do padrão, o push é recusado no seu computador, com a explicação de como renomear.
2. Rode localmente: `npm install && npm run dev` → http://localhost:3000
3. Faça a alteração e confira que `npm run build` passa
4. Faça o push. Em branches do próprio repositório o PR é aberto automaticamente; em forks, abra o PR pelo GitHub. O CI valida e um(a) professor(a) revisa.

## Publicar um projeto (o caso mais comum)

1. Copie `content/projetos/_modelo.md` para `content/projetos/<nome-do-projeto>.md`
   - O nome do arquivo vira a URL: `agenda-saude.md` → `/projetos/agenda-saude/`
   - Use minúsculas e hífens, sem acentos
2. Preencha o frontmatter (o bloco entre `---`). Campos obrigatórios: `titulo`, `resumo`, `problema`, `tecnologias`, `integrantes`, `periodo`
3. Imagens vão em `public/projetos/<nome-do-projeto>/` e são referenciadas como `/projetos/<nome-do-projeto>/capa.png`
4. Escreva o corpo em Markdown: solução, como funciona, aprendizados

Se algum campo estiver errado, o build falha mostrando o arquivo e o campo exato:

```
[conteúdo inválido] content/projetos/meu-projeto.md
✖ Use o formato AAAA.S, ex.: 2026.1
  → at periodo
```

## Criar seu perfil de aluno

Todo estudante de ADS pode aparecer na seção **Comunidade** da home. O perfil é seu: você cria, edita e remove quando quiser, sempre por Pull Request. É um ótimo primeiro PR.

1. Crie uma branch: `feat/perfil-<seu-nome>`
2. Copie `content/alunos/_modelo.md` para `content/alunos/<nome-sobrenome>.md`
3. Preencha só o que quiser tornar público. Apenas `nome` é obrigatório
   - Use em `nome` o mesmo nome que aparece em `integrantes` dos seus projetos (ou informe seu `github`, se nos projetos você aparece como `@usuario`). Assim seus projetos aparecem ligados ao seu perfil
   - Foto opcional: quadrada, até 400×400, em `public/alunos/<nome-sobrenome>.webp`
4. Rode `npm run build`, faça o push e acompanhe o PR

Para sair da página, apague o seu arquivo (e a foto) em um novo PR, ou peça a um professor.

Os outros tipos de conteúdo seguem a mesma ideia — veja os `_modelo.md` em cada pasta:

| Conteúdo   | Pasta                   | Schema                     |
| ---------- | ----------------------- | -------------------------- |
| Projetos   | `content/projetos/`     | `projetoSchema`            |
| Professores| `content/professores/`  | `professorSchema`          |
| Alunos     | `content/alunos/`       | `alunoSchema`              |
| Eventos    | `content/eventos/`      | `eventoSchema`             |
| Blog       | `content/blog/`         | `postSchema` (campo `quadro`) — fora do ar por enquanto |

Arquivos que começam com `_` são ignorados.

## Quem faz o quê

| Trilha                 | Exemplos de contribuição                                         |
| ---------------------- | ---------------------------------------------------------------- |
| Programação            | Novas páginas, filtros de projetos, busca, acessibilidade        |
| Banco de dados         | Evolução dos schemas de conteúdo, migração futura para CMS/API   |
| Engenharia de Software | Documentação, testes, revisão de PRs, ADRs                        |
| UX/UI                  | Identidade visual, componentes, pesquisa com usuários             |

Issues marcadas com `good first issue` são um bom ponto de partida.

## Regras de conteúdo

- **Autorização:** só publique nome, foto ou trabalho de alguém com autorização da pessoa.
- **Marca e informações oficiais:** dados oficiais do curso (matriz, duração, ingresso) só com validação da coordenação.
- **Código:** link para repositório apenas se ele for público e não contiver segredos.
