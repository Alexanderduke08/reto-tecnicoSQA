import { Before, After, Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { expect } from '@playwright/test';
import { Actor } from '../../src/screenplay/Actor';
import { BrowseTheWeb } from '../../src/screenplay/abilities/BrowseTheWeb';
import { SearchTrip } from '../../src/tasks/SearchTrip';
import { BookFlight } from '../../src/tasks/BookFlight';
import { DestinationBookedMessageText } from '../../src/screenplay/questions/DestinationBookedMessage';

// Set default timeout for Cucumber steps (30 seconds)
setDefaultTimeout(30 * 1000);

// Global variables to hold browser and actor
let browser: Browser;
let page: Page;
let actor: Actor;

/**
 * Before hook: Launches the browser and creates the actor with BrowseTheWeb ability
 */
Before(async function () {
    // Launch browser in headless mode (set headless: false for debugging)
    browser = await chromium.launch({
        headless: true,
        args: ['--start-maximized']
    });

    // Create a new browser context and page
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }
    });
    page = await context.newPage();

    // Create the actor with the BrowseTheWeb ability
    actor = new Actor('Usuario');
    actor.can(BrowseTheWeb.using(page));
});

/**
 * After hook: Closes the browser after each scenario
 */
After(async function () {
    if (browser) {
        await browser.close();
    }
});

/**
 * Step: Given the user is on the booking page
 */
Given('el usuario está en la página de reservas', async function () {
    await page.goto('https://demo.testim.io/', { waitUntil: 'networkidle' });

    // Verify the page loaded correctly
    await expect(page).toHaveTitle(/Testim.io/i);
});

/**
 * Step: When the user searches for a trip with specific parameters
 * @param origin - Origin city
 * @param destination - Destination city
 * @param departureDate - Departure date
 * @param returnDate - Return date
 * @param adults - Number of adults
 * @param children - Number of children
 */
When(
    'el usuario busca un viaje desde {string} hasta {string} con fecha de salida {string} y regreso {string} para {int} adultos y {int} niños',
    async function (
        origin: string,
        destination: string,
        departureDate: string,
        returnDate: string,
        adults: number,
        children: number
    ) {
        await actor.attemptsTo(
            SearchTrip.with({
                origin,
                destination,
                departureDate,
                returnDate,
                adults,
                children
            })
        );
    }
);

/**
 * Step: When the user selects a specific destination from results
 * @param destinationName - Name of the destination to select
 */
When('el usuario selecciona el destino {string}', async function (destinationName: string) {
    // This step is handled within the BookFlight task
    // We store the destination name for later use
    this.selectedDestination = destinationName;
});

/**
 * Step: When the user completes the booking form with passenger details
 * @param name - Passenger name
 * @param email - Passenger email
 * @param ssn - Social Security Number
 * @param phone - Phone number
 * @param promoCode - Promotional code
 */
When(
    'el usuario completa el formulario con nombre {string}, email {string}, SSN {string}, teléfono {string} y código promocional {string}',
    async function (
        name: string,
        email: string,
        ssn: string,
        phone: string,
        promoCode: string
    ) {
        await actor.attemptsTo(
            BookFlight.withDetails({
                destinationName: this.selectedDestination,
                name,
                email,
                ssn,
                phone,
                promoCode
            })
        );
    }
);

/**
 * Step: Then the user should see the confirmation message
 */
Then('el usuario debería ver el mensaje de confirmación {string}', async function (expectedMessage: string) {
    const confirmationMessage = await actor.asks(DestinationBookedMessageText.text());

    // Assert that the confirmation message is visible and matches expected text
    expect(confirmationMessage).toBeTruthy();
    expect(confirmationMessage).toContain(expectedMessage);

    // Additional assertion: verify the element is visible on the page
    const messageElement = page.locator('text=Destination Booked');
    await expect(messageElement).toBeVisible({ timeout: 10000 });
});

/**
 * Step: Then the user should see an error message for invalid phone
 * Expected error message: "Please enter a valid phone number"
 * Expected selector: .error-message or similar validation message near phone input
 */
Then('el usuario debería ver un mensaje de error indicando teléfono inválido', async function () {
    // Wait for error message to appear
    // Note: The exact selector may need adjustment based on the actual application behavior
    // Common selectors for validation errors:
    // - .error-message
    // - .validation-error
    // - [role="alert"]
    // - .invalid-feedback

    const errorSelectors = [
        'text=/invalid.*phone/i',
        'text=/phone.*invalid/i',
        '.error-message:has-text("phone")',
        '.validation-error:has-text("phone")',
        '[role="alert"]:has-text("phone")',
        '.invalid-feedback'
    ];

    let errorFound = false;
    let errorMessage = '';

    // Try each selector to find the error message
    for (const selector of errorSelectors) {
        try {
            const errorElement = page.locator(selector).first();
            if (await errorElement.isVisible({ timeout: 5000 })) {
                errorMessage = await errorElement.textContent() || '';
                errorFound = true;
                break;
            }
        } catch (e) {
            // Continue to next selector
            continue;
        }
    }

    // Assert that an error message was found
    expect(errorFound).toBeTruthy();
    expect(errorMessage.toLowerCase()).toMatch(/phone|teléfono|invalid|inválido/);

    console.log(`Phone validation error detected: "${errorMessage}"`);
});
