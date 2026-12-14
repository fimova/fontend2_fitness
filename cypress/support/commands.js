Cypress.Commands.add("agregarEntrenamientoAlPlan", (id) => {
    cy.visit(`/entrenamientos/${id}`);

    cy.get('[data-cy="alternar-plan"]')
        .should("be.visible")
        .and("contain.text", "Agregar a mi plan")
        .click();
});