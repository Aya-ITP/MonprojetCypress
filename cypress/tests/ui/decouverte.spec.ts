describe('Authentification', () => {
    it('affiche la page de connexion', () => {
        cy.visit('/signin');
        cy.get('[data-test="signin-username"]')
            .should('be.visible')
            .find('input')
            .type('formation')
            .should('have.value','formation')
            .clear()
            .should("have.value", '');

        cy.get('[data-test="signin-submit"]',{timeout:1000})
            .should('exist')
            .should("be.visible");
    })
})