describe('Vérification du backend Real World App (API)', () => {
  const apiUrl = 'http://localhost:3004';

  it('répond correctement sur la route racine (/)', () => {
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

  it('retourne une erreur 404 sur une route inexistante', () => {
    cy.request({
      method: 'GET',
      url: `${apiUrl}/route-inexistante-xyz`,
      failOnStatusCode: false,
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });
});