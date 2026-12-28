# fps-exam-browser — páginas de teste

Páginas estáticas usadas nos testes manuais do navegador de prova da Faculdade Pernambucana
de Saúde (repositório `fps-exam-browser`, spec 005 — navegador: motor, tela cheia e filtro de
domínios).

Publicadas pelo GitHub Pages em
<https://faculdade-pernambucana-de-saude-fps.github.io/fps-exam-browser-paginas-teste/>.

Este repositório é público porque o `fps-exam-browser` é privado e o plano da organização não
publica GitHub Pages de repositório privado. Aqui só há HTML de teste: nenhum dado de aluno,
nenhum segredo, nenhum código do navegador.

| Arquivo | Para quê |
|---|---|
| `index.html` | um bloco por caso de teste, cada um com o resultado esperado |
| `permitido.html` | página do mesmo domínio, que o navegador deve abrir |
| `prova.pdf` | PDF de exemplo para os casos de download |
| `pagina.js` | script da própria página: mostra "script carregou" e aciona os botões |
| `imagem.svg` | imagem do mesmo domínio |
| `.nojekyll` | publica os arquivos como estão, sem o processamento do Jekyll |

## Links para as abas de consulta

Cada link abre a página de teste a partir de outro site (este, no `github.com`).

- [Página permitida](https://faculdade-pernambucana-de-saude-fps.github.io/fps-exam-browser-paginas-teste/permitido.html)
- [Título que muda](https://faculdade-pernambucana-de-saude-fps.github.io/fps-exam-browser-paginas-teste/titulo.html)
- [Página que se fecha](https://faculdade-pernambucana-de-saude-fps.github.io/fps-exam-browser-paginas-teste/fecha.html)
- [Pede janela ao carregar e 15 s depois](https://faculdade-pernambucana-de-saude-fps.github.io/fps-exam-browser-paginas-teste/pede-janela.html)
- [Relógio com diálogos](https://faculdade-pernambucana-de-saude-fps.github.io/fps-exam-browser-paginas-teste/relogio.html)
- [Pedidos de permissão](https://faculdade-pernambucana-de-saude-fps.github.io/fps-exam-browser-paginas-teste/permissoes.html)
