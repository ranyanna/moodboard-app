/* global describe, beforeEach, it, cy */

describe('Módulo de Autenticação - Moodboard', () => {

  const URL_MOODBOARD = 'https://moodboard-app-mu.vercel.app/';

  beforeEach(() => {
    cy.visit(URL_MOODBOARD);
  });

  it('CT02 - Deve bloquear login e exibir alerta com campos vazios', () => {
    cy.contains('button', 'Entrar no Moodboard').click();
    cy.contains('Preencha os campos').should('be.visible');
  });

  it('CT03 - Deve exibir erro ao tentar logar com credenciais inválidas', () => {
    cy.get('input[type="email"]').type('usuario.invalido@teste.com');
    cy.get('input[type="password"]').type('senhaerrada123');
    cy.contains('button', 'Entrar no Moodboard').click();
    cy.contains('Email ou senha incorretos.').should('be.visible');
  });

});
