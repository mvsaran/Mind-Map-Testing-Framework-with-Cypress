const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    supportFile: 'cypress/support/commands.js',
    specPattern: 'cypress/e2e/**/*.cy.js',
    video: false,        // set true if you want videos in CI
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 8000,
    
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
