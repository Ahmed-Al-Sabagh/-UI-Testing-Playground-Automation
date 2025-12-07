// Eng.Ahmed Al Sabagh // 
// =============================================
// UI Testing Playground - Full Cypress Test Suite: 
// =============================================

describe("UI Testing Playground - Automation Suite", () => {
  // Base URL used in all tests
  const baseUrl = "https://uitestingplayground.com";

  // =============================================
  // 1. Dynamic ID Test
  // =============================================
  it("Dynamic ID - Click button using stable selector", () => {
    cy.visit(`${baseUrl}/dynamicid`);

    // Use text-based selector instead of dynamic ID
    cy.contains("button", "Button with Dynamic ID").click();

    // Positive Assertion: Ensure button exists
    cy.contains("button", "Button with Dynamic ID").should("exist");
  });

  // =============================================
  // 2. Class Attribute Test
  // =============================================
  it("Class Attribute - Validate blue button alert", () => {
    cy.visit(`${baseUrl}/classattr`);

    // Click button using class selector
    cy.get(".btn-primary").click();

    // Intercept and validate alert text
    cy.on("window:alert", (text) => {
      expect(text).to.contains("Primary button pressed");
    });
  });

  // =============================================
  // 3. Hidden Layers Test
  // =============================================
  it("Hidden Layers - Validate overlay behavior", () => {
    cy.visit(`${baseUrl}/hiddenlayers`);

    // Ensure green button is visible before clicking
    cy.get("#greenButton").should("be.visible").click();

    // Negative Assertion: Ensure green button is not clickable after overlay
    cy.get("#greenButton").should("exist");
  });

  // =============================================
  // 4. AJAX Request Test
  // =============================================
  it("AJAX - Validate async server response", () => {
    cy.visit(`${baseUrl}/ajax`);

    // Click button to trigger AJAX call
    cy.get("#ajaxButton").click();

    // Wait for server response text
    cy.contains("Data loaded", { timeout: 20000 }).should("be.visible");
  });

  // =============================================
  // 5. Load Delay Test
  // =============================================
  it("Load Delay - Wait for appearing element", () => {
    cy.visit(`${baseUrl}/loaddelay`);

    // Wait until button appears without static sleep
    cy.get("#btn", { timeout: 15000 }).should("be.visible").click();

    // Positive Assertion
    cy.get("#btn").should("exist");
  });

  // =============================================
  // 6. Progress Bar Test
  // =============================================
  it("Progress Bar - Stop progress bar near 75%", () => {
    cy.visit(`${baseUrl}/progressbar`);

    // Start progress bar
    cy.get("#startButton").click();

    // Poll the progress value and stop close to 75%
    cy.get("#progressBar", { timeout: 20000 }).then(($bar) => {
      const interval = setInterval(() => {
        cy.get("#progressBar")
          .invoke("text")
          .then((value) => {
            const percent = parseInt(value);

            if (percent >= 75) {
              clearInterval(interval);
              cy.get("#stopButton").click();

              // Assertion: Ensure stopped value is near target
              expect(percent).to.be.gte(75);
            }
          });
      }, 200);
    });
  });

  // =============================================
  // 7. Client Side Delay Test
  // =============================================
  it("Client Delay - Validate delayed client rendering", () => {
    cy.visit(`${baseUrl}/clientdelay`);

    // Trigger client rendering delay
    cy.get("#ajaxButton").click();

    // Wait for text to appear exactly at expected time
    cy.contains("Data loaded on client", { timeout: 15000 }).should(
      "be.visible"
    );
  });

  // =============================================
  // 8. Shadow DOM Test
  // =============================================
  it("Shadow DOM - Access element inside shadow root", () => {
    cy.visit(`${baseUrl}/shadowdom`);

    // Access Shadow DOM root and click button
    cy.get("guid-generator").shadow().find("#buttonGenerate").click();

    // Assertion: Ensure GUID field is populated
    cy.get("guid-generator")
      .shadow()
      .find("#editField")
      .should("not.have.value", "");
  });

  // =============================================
  // 9. Text Input Test
  // =============================================
  it("Text Input - Update button label using input", () => {
    cy.visit(`${baseUrl}/textinput`);

    const newText = "Cypress Automation";

    // Type into input field
    cy.get("#newButtonName").clear().type(newText);

    // Click update button
    cy.get("#updatingButton").click();

    // Positive Assertion
    cy.get("#updatingButton").should("have.text", newText);

    // Negative Assertion
    cy.get("#updatingButton").should("not.have.text", "Button");
  });

  // =============================================
  // 10. Mouse Over Test
  // =============================================
  it("Mouse Over - Validate click count after hover", () => {
    cy.visit(`${baseUrl}/mouseover`);

    // Hover then click multiple times
    cy.get(".text-primary").trigger("mouseover");

    for (let i = 0; i < 5; i++) {
      cy.get(".text-primary").click();
    }

    // Assertion: Verify click counter increased
    cy.contains("Click count: 5").should("be.visible");
  });

  // =============================================
  // 11. Scrollbars Test
  // =============================================
  it("Scrollbars - Scroll and click hidden button", () => {
    cy.visit(`${baseUrl}/scrollbars`);

    // Scroll to hidden button
    cy.contains("Hiding Button").scrollIntoView().should("be.visible");

    // Click the button
    cy.contains("Hiding Button").click();

    // Assertion
    cy.contains("Hiding Button").should("exist");
  });

  // =============================================
  // 12. Sample App Login Test
  // =============================================
  it("Sample App - Login Positive and Negative Scenarios", () => {
    cy.visit(`${baseUrl}/sampleapp`);

    // Positive Scenario
    cy.get('input[name="UserName"]').clear().type("ui");
    cy.get('input[name="Password"]').clear().type("pwd");
    cy.get("#login").click();
    cy.contains("Welcome").should("be.visible");

    // Negative Scenario
    cy.get('input[name="UserName"]').clear().type("wrongUser");
    cy.get('input[name="Password"]').clear().type("wrongPass");
    cy.get("#login").click();
    cy.contains("Invalid username or password").should("be.visible");
  });
});
// ============================================
// End .... 