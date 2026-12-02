describe('AI-powered incident search', () => {
  it('verifies public incident search using AI', () => {
    cy.visit('/');

    // cy.prompt([
    //   'Click the Public Incidents navigation link',
    //   'Type "Wi-Fi" into the incident search field',
    //   'Verify that "Wi-Fi unavailable in Lab 4" is visible',
    //   'Verify that "1 result" is visible'
    // ])
    // Prompt step 1: Click the Public Incidents navigation link
    cy.get("#root div.public-links a[href=\"/incidents\"]").click();

    // Prompt step 2: Type "Wi-Fi" into the incident search field
    cy.get("#incident-search").type("Wi-Fi")

    // Prompt step 3: Verify that "Wi-Fi unavailable in Lab 4" is visible
    cy.contains(/^\s*Wi-Fi unavailable in Lab 4\s*$/).should("be.visible")

    // Prompt step 4: Verify that "1 result" is visible
    cy.contains(/^\s*1 result\s*$/).should("be.visible")
  });
});