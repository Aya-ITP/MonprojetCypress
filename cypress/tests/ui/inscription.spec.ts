describe('Inscription', () => {


    beforeEach(() => {
        cy.visit('/signup');
    });

    it('Cas non passant | Passwords ne sont pas cohérents', () => {

        cy.get('[name="firstName"]')
            .type('Aya');

        cy.get('[name="lastName"]')
            .type('Moutaouakil');

        cy.get('[name="username"]')

            .type('AyaM');

        cy.get('[name="password"]')
        .should('be.enabled')
        .type('s3cret');

//cy.pause();

        cy.get('[name="confirmPassword"]')
        .should('be.enabled')
            .type('s3caret');

        // cy.pause();

        cy.get('[data-test="signup-submit"]')
            .should('exist')
            .should("be.disabled");


    });

    it('Cas  passant', () => {

        cy.get('[name="firstName"]')
            .type('Aya');

        cy.get('[name="lastName"]')
            .type('Moutaouakil');

        cy.get('[name="username"]')
            .type('AyaM');

        cy.get('[name="password"]')
            .type('s3cret');

        cy.get('[name="confirmPassword"]')
            .type('s3cret');

        // cy.pause();

        cy.get('[data-test="signup-submit"]')
            .should('exist')
            .should("be.visible")
            .click();


    });




})