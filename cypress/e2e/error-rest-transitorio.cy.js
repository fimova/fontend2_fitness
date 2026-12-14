describe("Recuperación de la API REST", () => {
    it("carga el entrenamiento al reintentar un error transitorio", () => {
        cy.visit("/entrenamientos/yoga-movilidad");

        // espera a que el detalle cargue antes de activar la simulación
        cy.contains("Yoga y movilidad").should("be.visible");

        cy.get('[data-cy="simular-rest-transitorio"]')
            .should("be.visible")
            .click();

        cy.get('[data-cy="simular-rest-transitorio"]')
            .should("have.attr", "aria-pressed", "true");

        // la simulación REST transitoria añade un identificador a la URL
        cy.location("search").should("include", "errorId=");

        cy.contains("No se pudieron cargar los entrenamientos")
            .should("be.visible");

        cy.contains("button", /reintentar/i)
            .should("be.visible")
            .click();

        // el reintento debe recuperar el catálogo y mostrar el detalle
        cy.contains("Yoga y movilidad").should("be.visible");
        cy.contains("No se pudieron cargar los entrenamientos")
            .should("not.exist");
    });
});