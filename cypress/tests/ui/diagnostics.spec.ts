describe('Enquête : diagnostiquer trois échecs', () => {

    beforeEach(() => {
        cy.visit('/signin')
    })

    it('Enquête A', () => {
        cy.get('[name="username"]') //attribut était incorrect
            .should('be.visible')
        cy.pause();
    })

    it('Enquête B', () => {
        cy.get('[data-test="signin-username"]')
            .find('input')
            .type('Sherlock')
            .should('have.value', 'Sherlock');
            //.debug();  //valeur à vérifier était incorrecte
       
       // cy.screenshot('viewport');
       // cy.pause();
    })

    it('Enquête C', () => {
        cy.fixture('utilisateur-inexistant.json')
            .then((user) => {
                cy.get('[data-test="signin-username"]')
                    .type(user.username)
                
            });
        cy.screenshot();
    })

})