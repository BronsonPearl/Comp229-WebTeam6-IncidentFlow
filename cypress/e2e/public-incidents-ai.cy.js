
describe('Public incident search and filtering', () => {
  it('allows visitors to search and filter incidents', () => {
    cy.visit('/');

    cy.get('#root div.public-links a[href="/incidents"]').click();

    cy.get('#incident-search').click();
    cy.get('#incident-search').type('Wi-Fi{enter}');

    cy.contains('Wi-Fi unavailable in Lab 4')
      .should('be.visible');

    cy.contains(/^1 result$/)
      .should('be.visible');
  });
});
