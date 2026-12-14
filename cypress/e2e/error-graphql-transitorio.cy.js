describe("Recuperación de la API GraphQL", () => {
    it("recupera los ejercicios al reintentar un error transitorio", () => {
        cy.visit("/entrenamientos/yoga-movilidad");

        // espera a que el detalle se haya cargado antes de simular el error
        cy.contains("Yoga y movilidad").should("be.visible");

        cy.get('[data-cy="simular-graphql-transitorio"]')
            .should("be.visible")
            .click();

        cy.get('[data-cy="simular-graphql-transitorio"]')
            .should("have.attr", "aria-pressed", "true");

        cy.contains("No se pudieron cargar los ejercicios")
            .should("be.visible");

        cy.contains("button", /reintentar/i)
            .should("be.visible")
            .click();

        // el reintento debe volver a mostrar el detalle del entrenamiento
        cy.contains("Yoga y movilidad").should("be.visible");
        cy.contains("No se pudieron cargar los ejercicios")
            .should("not.exist");
    });
});