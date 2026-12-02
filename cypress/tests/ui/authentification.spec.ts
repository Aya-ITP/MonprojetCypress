describe('Authentification', () => {

    it('Connexion',()=> {

  cy.Seconnecter();

    });
  


    /*const user = {
        username: 'Arvilla_Hegmann',
        password: 's3cret'
    };*/

  /*  beforeEach(() => {
        cy.visit('/signin');
    });

    it('Connexion avec des identifiants valides', () => {

       cy.fixture('users').then((user) => {

         cy.get('[name="username"]')
            .type(user.username);

        cy.get('[name="password"]')
            .type(user.password, {log:false});
       })
       
        cy.pause();

        cy.get('[data-test="signin-submit"]')
            .should('exist')
            .should("be.visible")
            .debug()
            .click();
            */

       
       /* cy.get('[data-test="sidenav-username"]')
            .should('be.visible')
            .should('contain', `@${user.username}`);
    });*/

   /* it('Connexion avec des identifiants incorrectes', () => {
        cy.get('[name="username"]')
            .type(user.username);

        cy.get('[name="password"]')
            .type('wrongpassword');


          //cy.wait(10000);
        cy.get('[data-test="signin-submit"]',{timeout:10000})
            .should('exist')
            .should("be.visible")
            .click();

        

        cy.get('.MuiAlert-message')
        .should('be.visible')
        .should('contain','Username or password is invalid');
    });
*/

})