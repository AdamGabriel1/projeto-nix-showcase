# projeto-nix-showcase — microsite da pesquisa

Vitrine estática do PCCT **"Otimização do Gerenciamento de Ambientes de TI em Instituições de Ensino com NixOS e Nix Flakes"** (IFAM Campus Maués, 2025), de Adam Gabriel Garcia de Souza, João Eduardo dos Santos Monteiro e Samuel Kauã Pinheiro dos Santos, orientados pelo Prof. Dr. Yuri Freitas Assayag. Publicado em `https://adamgabriel1.github.io/projeto-nix-showcase/` — HTML, CSS e JS puros, sem build.

## Como rodar localmente

```sh
python3 -m http.server 8000
# abra http://localhost:8000
```

## Como publicar no GitHub Pages

1. Envie o conteúdo para o repositório `projeto-nix-showcase` (branch `main`, raiz).
2. Settings → Pages → *Deploy from a branch* → `main` / `/ (root)`. O `.nojekyll` já está incluído.
3. O PDF do trabalho fica em `pdf/PCCT-Versao-Final.pdf` (~23 MB) e é linkado com o atributo `download` no hero e na seção de links — sempre com o aviso de coautoria.

## Como adicionar ou editar conteúdo

O site é uma única página (`index.html`) com seções na ordem do PCCT: hero → resumo/abstract → contexto → objetivos → fundamentação → metodologia → arquitetura → resultados → conclusões → links. Edite diretamente o HTML da seção correspondente; não há dados externos — as tabelas 1–5 estão no HTML, com `<caption>` e `<th scope>`.

- **Gráfico (Tabela 3):** SVG puro dentro de `index.html` (`viewBox="0 0 760 400"`); as barras crescem de zero quando entram na viewport (IntersectionObserver em `js/app.js`). Para alterar um valor, ajuste `y`/`height` do `<rect>` (base y=320, escala: altura = valor/300 × 240) e o rótulo de texto.
- **Fotos:** `img/lab-1.jpg` a `lab-4.jpg` (1600×1200, extraídas do PDF com `pdfimages` e reduzidas). Substitua mantendo o `alt` descritivo e `loading="lazy"`.
- **Tema/accents:** tokens em `css/styles.css` (`--accent` e escala de cinzas).

## Schema de dados

Não há JSON externo — todo o conteúdo é estático e citado do PCCT. Números usados: Tabela 3 (120/240/300/270/300 min), Tabela 4 (2/12/16/15/22 comandos), Tabela 5 (14 h→2 h; 15–22→2; 25–35→3–5; 70–80%→100%; 3+ h→5–10 min) e as reduções corrigidas com cálculo: 50,0% (Fedora), 55,6% (Mint), 56,8% (média 277,5 min), 85,7% (840 min).

## Estrutura

```
index.html  404.html  .nojekyll  .gitignore
css/styles.css
js/app.js
img/lab-1..4.jpg
pdf/PCCT-Versao-Final.pdf
CHECKLIST.md
```
