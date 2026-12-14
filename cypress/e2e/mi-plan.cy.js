describe("Mi plan", () => {
    it("agrega una sesión al plan", () => {
        cy.agregarEntrenamientoAlPlan("yoga-movilidad");

        cy.get('[data-cy="nav-mi-plan"]').click();

        cy.get('[data-cy="contador-plan"]').should("have.text", "1");

        cy.get('[data-cy="lista-plan"]').within(() => {
            cy.get('[data-cy="item-plan"]')
                .should("have.length", 1)
                .and("contain.text", "Yoga y movilidad");
        });
    });

    it("marca una sesión como completada", () => {
        cy.agregarEntrenamientoAlPlan("yoga-movilidad");
        cy.get('[data-cy="nav-mi-plan"]').click();

        cy.get('[data-cy="lista-plan"]').within(() => {
            cy.get('[data-cy="estado-item-plan"]')
                .should("have.text", "Pendiente");

            cy.get('[data-cy="alternar-completado"]').click();

            cy.get('[data-cy="estado-item-plan"]')
                .should("have.text", "Completado");
        });

        cy.get('[data-cy="progreso-plan"]').should(
            "contain.text",
            "1 de 1 entrenamientos completados",
        );
    });

    it("quita una sesión del plan", () => {
        cy.agregarEntrenamientoAlPlan("yoga-movilidad");
        cy.get('[data-cy="nav-mi-plan"]').click();

        cy.get('[data-cy="lista-plan"]').within(() => {
            cy.get('[data-cy="quitar-del-plan"]').click();
        });

        cy.get('[data-cy="plan-vacio"]').should("be.visible");
        cy.get('[data-cy="contador-plan"]').should("have.text", "0");
    });
}); 