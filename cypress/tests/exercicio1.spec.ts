import { only } from "node:test"

describe('Login com sucesso', () => {
  it('Deve fazer login com um usuário válido', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("#username").type("Heath93")
    cy.get("#password").type("s3cret")
    cy.get("button[type='submit']").click()

  })
})
describe('Deve fazer login com um usuário inválido', () => {
  it('Deve exibir uma mensagem de erro ao fazer login com credenciais inválidas', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("#username").type("admininválido")
    cy.get("#password").type("1234")
    cy.get("button[type='submit']").click()
    cy.get('[role= "alert"]').contains('Username or password is invalid')

  })
})
  describe('Registro de novo usuário com sucesso', () => {
  it('Deve registrar um novo usuário com informações válidas', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("[data-test='signup']").click()
    cy.get('#firstName').type('Paulo Vinicius')
    cy.get('#lastName').type('Silva')
    cy.get('#username').type('Pa2506')
    cy.get('#password').type('1234')
    cy.get('#confirmPassword').type('1234')
    cy.get("[type='submit']").click()
    cy.get('h1').contains('Sign in')

})
  })

describe('Tentar registrar um novo usuário com informações incompletas', () => {
it('Deve exibir mensagens de erro ao tentar registrar um novo usuário sem preencher todas as informações obrigatórias', () => {
    cy.visit('http://localhost:3000/signin')
    cy.get("[data-test='signup']").click()
    cy.get('#firstName').type('Paulo Vinicius')
    cy.get('#lastName').type('Silva')
    cy.get('#username').type('Pa2506')
    cy.get('#password').type('123')
    cy.get('#password-helper-text').contains('Password must contain at least 4 characters')
    

})
})
