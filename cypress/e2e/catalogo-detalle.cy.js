describe("Catálogo y detalle", () => {
    it("muestra los entrenamientos y permite abrir uno", () => {
        cy.visit("/");

        cy.get('[data-cy="lista-entrenamientos"]').should("be.visible");
        cy.get('[data-cy="tarjeta-entrenamiento"]').should("have.length", 3);

        cy.get('[data-cy="tarjeta-entrenamiento"]').first().within(() => {
            cy.get('[data-cy="nombre-entrenamiento"]')
                .should("contain.text", "Carrera por intervalos");

            cy.get('[data-cy="ver-detalle"]').click();
        });

        cy.location("pathname").should(
            "eq",
            "/entrenamientos/carrera-intervalos",
        );

        cy.get('[data-cy="detalle-entrenamiento"]').should("be.visible");
        cy.get('[data-cy="titulo-detalle"]')
            .should("have.text", "Carrera por intervalos");
        cy.get('[data-cy="calorias"]')
            .should("contain.text", "320 calorías estimadas");

        cy.get('[data-cy="lista-ejercicios"]').within(() => {
            cy.get('[data-cy="ejercicio"]').should("have.length", 3);
        });
    });
});