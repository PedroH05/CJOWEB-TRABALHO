<div align="center">

<img src="img/readme/banner.svg" alt="HospedaJá" width="100%">

<br><br>

![HTML5](https://img.shields.io/badge/HTML5-18181b?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-18181b?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-18181b?style=flat-square&logo=javascript&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-18181b?style=flat-square&logo=githubpages&logoColor=white)

<a href="https://pedroh05.github.io/CJOWEB-TRABALHO/"><img src="https://img.shields.io/badge/Acessar%20o%20site%20%E2%86%92-09090b?style=for-the-badge" alt="Acessar o site" height="36"></a>

[Sobre](#sobre) · [Telas](#telas) · [Funcionalidades](#funcionalidades-em-javascript) · [Requisitos](#requisitos-do-trabalho) · [Como rodar](#como-rodar) · [Integrantes](#integrantes)

</div>

<br>

<img src="img/readme/index.png" alt="Página inicial do HospedaJá" width="100%">

<br>

## Sobre

O **HospedaJá** é um site de aluguel de hospedagens por temporada. Nele o visitante pode ver as hospedagens disponíveis, filtrar por tipo e por preço, conhecer os detalhes de um chalé, simular uma reserva com o valor calculado na hora e entrar em contato com a equipe.

Feito só com **HTML, CSS e JavaScript puro**, sem framework, e publicado no **GitHub Pages**.

<br>

## Telas

<table>
  <tr>
    <td width="50%"><img src="img/readme/hospedagens.png" alt="Página de hospedagens"></td>
    <td width="50%"><img src="img/readme/detalhes.png" alt="Página de destaque"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Hospedagens</b></sub></td>
    <td align="center"><sub><b>Destaque</b></sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="img/readme/reserva.png" alt="Página de reserva"></td>
    <td width="50%"><img src="img/readme/contato.png" alt="Página de contato"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Reservar</b></sub></td>
    <td align="center"><sub><b>Contato</b></sub></td>
  </tr>
</table>

<br>

## Páginas

| Página | Arquivo | Conteúdo |
|---|---|---|
| **Início** | `index.html` | Saudação, destaques da semana, como reservar e depoimentos |
| **Hospedagens** | `hospedagens.html` | As 8 hospedagens, com filtro por tipo e por preço |
| **Destaque** | `detalhes.html` | Chalé Pinheiros: galeria de fotos, comodidades e tabela de preços |
| **Reservar** | `reserva.html` | Formulário de reserva com cálculo do valor e cupom de desconto |
| **Contato** | `contato.html` | Formulário de contato, telefones e horário de atendimento |

<br>

## Funcionalidades em JavaScript

| | Funcionalidade | Página | Como testar |
|:---:|---|---|---|
| `01` | **Saudação por horário** | Início | A frase do topo muda entre bom dia, boa tarde e boa noite |
| `02` | **Filtro por tipo** | Hospedagens | Clique em Casas, Chalés, Hotéis... |
| `03` | **Filtro por preço** | Hospedagens | Escolha um preço máximo (Hotéis + Até R$ 300 mostra o aviso de nada encontrado) |
| `04` | **Galeria de fotos** | Destaque | Passe o mouse ou clique nas fotos pequenas |
| `05` | **Cálculo da reserva** | Reservar | Escolha a hospedagem e as datas, o resumo calcula na hora |
| `06` | **Cupom de desconto** | Reservar | Clique em "Tenho um cupom" |
| `07` | **Validação da reserva** | Reservar | Clique em "Confirmar reserva" com campos vazios |
| `08` | **Contador de caracteres** | Contato | Digite na mensagem e veja quantas letras ainda cabem |
| `09` | **Validação do contato** | Contato | Envie com um e-mail sem @ |
| `10` | **Voltar ao topo** | Todas | Desça a página e clique na seta |

> [!NOTE]
> Cupons para testar: `JORDAO10` (10%), `IFSP15` (15%) e `PRIMEIRA20` (20%).

<br>

## Requisitos do trabalho

| Requisito | Status | Onde |
|---|:---:|---|
| No mínimo 5 páginas | ✓ | 5 páginas |
| Comentários no código-fonte | ✓ | HTML, CSS e JS |
| Lista ordenada e não ordenada | ✓ | Início, Destaque e Contato |
| Formulário com no mínimo 5 campos | ✓ | Reservar (12) e Contato (5) |
| Tabela | ✓ | Destaque e Contato |
| Fontes, textos, cores e fundos | ✓ | `css/style.css` |
| 5 funcionalidades em JavaScript | ✓ | 10 funcionalidades |
| Criatividade | ✓ | |

<br>

## Visual

| Cor | Uso |
|---|---|
| ![](https://img.shields.io/badge/%20-0d47a1?style=flat-square) `#0d47a1` | Topo e títulos |
| ![](https://img.shields.io/badge/%20-1976d2?style=flat-square) `#1976d2` | Banners, preços e botões de reservar |
| ![](https://img.shields.io/badge/%20-ffa726?style=flat-square) `#ffa726` | Botões principais |
| ![](https://img.shields.io/badge/%20-f5f5f5?style=flat-square) `#f5f5f5` | Fundo |

Fonte: **Poppins** (Google Fonts).

<br>

## Estrutura

```
CJOWEB-TRABALHO/
├── index.html          página inicial
├── hospedagens.html    lista de hospedagens com filtros
├── detalhes.html       página de destaque do chalé
├── reserva.html        formulário de reserva
├── contato.html        formulário de contato
├── css/
│   └── style.css       estilo do site
├── js/
│   └── script.js       as 10 funcionalidades
└── img/                fotos das hospedagens
```

<br>

## Como rodar

**Online:** https://pedroh05.github.io/CJOWEB-TRABALHO/

**Na sua máquina:**

```bash
git clone https://github.com/PedroH05/CJOWEB-TRABALHO.git
cd CJOWEB-TRABALHO
```

Depois é só abrir o `index.html` no navegador, ou usar a extensão Live Server do VS Code.

<br>

## Integrantes

| Nome | GitHub |
|---|---|
| Pedro Henrique Carvalho Nunes dos Santos | [@PedroH05](https://github.com/PedroH05) |
| Kauã Victor Valério Leal | |
| Enzo Vargas Manfredini | |
| Luis Eduardo Sales de Oliveira | [@Oliveiraluisdev](https://github.com/Oliveiraluisdev) |
| Leonardo Dupont Dias | |

<br>

---

<div align="center">
<sub>Desenvolvimento Web 1 · IFSP Campos do Jordão · 2026 · Fotos: <a href="https://unsplash.com">Unsplash</a></sub>
</div>
