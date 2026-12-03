describe('Duly Noted', () => {
  it('loads the application and redirects to the notes page', () => {
    cy.visit('/');

    cy.location('pathname').should('eq', '/notes');

    cy.get('ion-app').should('exist');

    cy.get('ion-tab-bar').should('be.visible');

    cy.get('ion-tab-button[tab="notes"]')
      .should('be.visible')
      .and('contain.text', 'Notes');

    cy.get('ion-tab-button[tab="editor"]')
      .should('be.visible')
      .and('contain.text', 'Edit');

    cy.get('ion-tab-button[tab="archived"]')
      .should('be.visible')
      .and('contain.text', 'Archived');

    cy.get('ion-tab-bar')
      .should('have.attr', 'selected-tab', 'notes');
  });
});