describe('Authentification', () => {

    const apiUrl = 'http://localhost:3002/signin';
   const apiUrlTrans= 'http://localhost:3002/transaction/public'
   
   
 beforeEach(() => {
        cy.Seconnecter();
    });


    it('répond correctement sur le login', () => {
        cy.request({
            method: 'GET',
            url: `${apiUrl}/`,
        }).then((response) => {
            // Vérification du code HTTP
            expect(response.status).to.eq(200);

            // Vérification que le contenu de la réponse n'est pas vide
            expect(response.body).to.not.be.empty;
        });
    });

it('répond correctement sur les transactions', () => {
        cy.request({
            method: 'GET',
            url: `${apiUrlTrans}/`,
        }).then((response) => {
            // Vérification du code HTTP
            expect(response.status).to.eq(200);

            // Vérification que le contenu de la réponse n'est pas vide
            expect(response.body).to.not.be.empty;
        });

    cy.get('.MuiContainer-maxWidthMd')
      .should('be.visible')
      .find('[data-test*="transaction-item"]')
      .should('have.length.greaterThan', 0);
    });
   
})