import { only } from "node:test"

describe('Visualizar histórico de transações com sucesso', () => {
  it('Deve exibir o histórico de transações de um usuário corretamente', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("#username").type("Heath93")
    cy.get("#password").type("s3cret")
    cy.get("button[type='submit']").click()
    cy.get(".MuiTab-root").eq(2).click()
    cy.contains("Personal")
  })
})
describe('Tentar visualizar o histórico de transações sem transações anteriores', () => {
  it.only('Deve exibir uma mensagem indicando que o usuário não possui transações anteriores', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("#username").type("Heath93")
    cy.get("#password").type("s3cret")
    cy.get("button[type='submit']").click()
    cy.get(".Mui-selected").click()
    cy.get(".MuiChip-deleteIcon").eq(0).click()
    cy.get("[aria-label='28 de outubro de 2025']").click()

    
    
  })
})