Cypress.on('uncaught:exception', () => false)

describe('Teste prático - Qualidade Rubeus', () => {

    it('Deve exibir erro de base legal ao tentar avançar na certificação', () => {
        cy.visit('https://qualidade.apprbs.com.br/certificacao')

        cy.get('input[name="pessoa.nome"]').type('Teste QA')
        cy.get('input[name="pessoa.emailPrincipal"]').type('teste@email.com')
        cy.get('input[name="pessoa.telefonePrincipal"]').type('85999999999')

        cy.contains('Avançar').click()

        cy.contains('base legal')
          .should('be.visible')
    })

    it('Botão INSCREVA-SE do site não redireciona (bug)', () => {
        cy.visit('https://qualidade.apprbs.com.br/site')

        cy.contains('INSCREVA-SE').click()

        cy.url()
          .should('eq', 'https://qualidade.apprbs.com.br/site')
    })

    it('Menu navega para seção Diferenciais', () => {
        cy.visit('https://qualidade.apprbs.com.br/site')

        cy.contains('DIFERENCIAIS').click()

        cy.contains('CONHEÇA NOSSOS DIFERENCIAIS')
          .should('be.visible')
    })
})