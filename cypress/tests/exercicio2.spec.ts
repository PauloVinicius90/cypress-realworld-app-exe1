import { only } from "node:test"



describe('Enviar dinheiro com saldo suficiente', () => {
  it('Deve enviar dinheiro com sucesso', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("#username").type("Heath93")
    cy.get("#password").type("s3cret")
    cy.get("button[type='submit']").click()
    cy.get(".NavBar-newTransactionButton").click()
    cy.get(".MuiGrid-spacing-xs-1").eq(0).click()
    cy.get("#amount").type("900")
    cy.get("#transaction-create-description-input").type("empréstimo")
    cy.get("[data-test='transaction-create-submit-payment'][type='submit']").click()
    cy.contains('Transaction Submitted!')
    

  })
})
describe('Enviar dinheiro com saldo insuficiente', () => {
  it.only('Deve exibir mensagem de erro ao enviar dinheiro sem saldo suficiente', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("#username").type("Heath93")
    cy.get("#password").type("s3cret")
    cy.get("button[type='submit']").click()
    cy.get(".NavBar-newTransactionButton").click()
    cy.get(".MuiGrid-spacing-xs-1").eq(0).click()
    cy.get("#amount").type("10000")
    cy.get("#transaction-create-description-input").type("empréstimo")
    cy.get("[data-test='transaction-create-submit-payment'][type='submit']").click()
    
  })
})