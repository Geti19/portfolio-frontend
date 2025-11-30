const BASE_URL = "http://localhost:5173";

describe("Portfolio basic navigation smoke tests", () => {
  it("loads the landing page", () => {
    cy.visit(BASE_URL);
    cy.contains("Portfolio Studio");
  });

  it("opens the Sign Up page", () => {
    cy.visit(BASE_URL);
    cy.contains(/sign up/i).click();
    cy.contains(/create account/i);
  });

  it("opens the Sign In page", () => {
    cy.visit(BASE_URL);
    cy.contains(/sign in/i).click();
    cy.contains(/sign in/i);
  });

  it("opens the Projects section", () => {
    cy.visit(BASE_URL);
    cy.contains(/projects/i).click();
  
    cy.contains(/projects/i);
  });
});
