import { Page } from '@playwright/test';

export class BookingPage {
    static readonly URL = 'https://demo.testim.io/';

    // Home Page
    static readonly ORIGIN_INPUT = (page: Page) => page.getByLabel('Departing from'); // Guessing label
    static readonly DESTINATION_INPUT = (page: Page) => page.getByLabel('Arriving at'); // Guessing label
    // Fallback if labels don't exist, use generic selectors or placeholders
    static readonly ORIGIN_GENERIC = (page: Page) => page.locator('input[type="text"]').first();
    static readonly DESTINATION_GENERIC = (page: Page) => page.locator('input[type="text"]').nth(1);

    static readonly DEPARTING_DATE = (page: Page) => page.locator('.react-datepicker__input-container input').first();
    static readonly RETURNING_DATE = (page: Page) => page.locator('.react-datepicker__input-container input').last();

    static readonly ADULTS_PLUS = (page: Page) => page.locator('button').filter({ hasText: '+' }).first();
    static readonly CHILDREN_PLUS = (page: Page) => page.locator('button').filter({ hasText: '+' }).nth(1);

    static readonly SELECT_DESTINATION_BUTTON = (page: Page) => page.getByRole('button', { name: 'Select Destination' });

    // Results Page
    static readonly LOAD_MORE_BUTTON = (page: Page) => page.getByRole('button', { name: 'Load More' });
    static readonly PRICE_FILTER = (page: Page) => page.locator('.input-range__slider'); // Common slider class
    static readonly BOOK_BUTTON = (page: Page) => page.getByRole('button', { name: 'Book' }).first(); // Select first available

    // Checkout Page
    static readonly NAME_INPUT = (page: Page) => page.locator('input[name="name"]');
    static readonly EMAIL_INPUT = (page: Page) => page.locator('input[name="email"]');
    static readonly SSN_INPUT = (page: Page) => page.locator('input[name="socialSecurity"]');
    static readonly PHONE_INPUT = (page: Page) => page.locator('input[name="phone"]');
    static readonly PROMO_CODE_INPUT = (page: Page) => page.locator('input[name="promo"]');
    static readonly TERMS_CHECKBOX = (page: Page) => page.locator('.theme__checkbox___3i-sI'); // Likely a custom checkbox, might need adjustment
    static readonly PAY_NOW_BUTTON = (page: Page) => page.getByRole('button', { name: 'Pay Now' });

    static readonly CONFIRMATION_MESSAGE = (page: Page) => page.locator('h3').filter({ hasText: 'Destination Booked' });
}
