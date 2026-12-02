import { faker } from '@faker-js/faker'


const user = {
  firstName: faker.person.firstName(),
  lastName: faker.person.lastName(),
  username: `qa_${Date.now()}`,
  password: 's3cret'
}

describe('Inscription', () => {


    beforeEach(() => {
        cy.visit('/signup');
    });



    it('Créer un compte', () => {

        cy.get('[name="firstName"]')
            .type(user.firstName);

        cy.get('[name="lastName"]')
            .type(user.lastName);

        cy.get('[name="username"]')
            .type(user.username);

        cy.get('[name="password"]')
            .type(user.password, {log:false});

        cy.get('[name="confirmPassword"]')
            .type(user.password, {log:false});

         cy.pause();

        cy.get('[data-test="signup-submit"]')
            .should('exist')
            .should("be.visible")
            .click();


    });

})
