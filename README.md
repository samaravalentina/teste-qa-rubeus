# Testes Automatizados - Avaliação Técnica QA

Este repositório contém testes automatizados desenvolvidos com Cypress como parte de uma avaliação técnica para a área de Quality Assurance.

---

## 🎯 Objetivo

Validar comportamentos críticos das páginas disponibilizadas no ambiente:

https://qualidade.apprbs.com.br

Os testes automatizados foram desenvolvidos para complementar a análise manual realizada durante o processo, com foco em validação funcional e comportamento da aplicação.

---

## 🧪 Cenários Automatizados

### ✅ AUTO-01 - Validação de erro no fluxo de certificação
Valida a exibição da mensagem “É necessário informar a base legal” ao tentar avançar no formulário da página de certificação após o preenchimento dos campos obrigatórios.

### ✅ AUTO-02 - Validação do botão "INSCREVA-SE"
Verifica o comportamento do botão principal da página institucional.

### ✅ AUTO-03 - Validação de navegação via menu
Valida a navegação para a seção "Diferenciais" ao interagir com o menu principal da página.

---

## 🛠 Tecnologias Utilizadas

- Cypress  
- JavaScript  
- Node.js  

---

## ▶ Pré-requisitos

É necessário possuir instalado:

- Node.js (versão 16 ou superior recomendada)
- npm (instalado junto com o Node.js)

---

## ▶ Como executar o projeto

```bash
# 1️⃣ Instalar dependências
npm install

# 2️⃣ Executar os testes (modo interativo)
npx cypress open

# 3️⃣ Executar os testes (modo headless)
npx cypress run

```

## 📌 Observações

Os testes foram desenvolvidos com foco em validação de fluxo e comportamento funcional.

Cenários relacionados a conteúdo institucional, consistência visual e usabilidade foram analisados manualmente.

O objetivo da automação foi demonstrar aplicação prática de testes E2E em cenários críticos identificados durante a análise.