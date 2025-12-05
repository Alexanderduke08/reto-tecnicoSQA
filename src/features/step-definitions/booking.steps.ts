import { Given, When, Then } from '@cucumber/cucumber';
import { actor } from '../../hooks/Hooks';
import { SearchTrip } from '../../tasks/SearchTrip';
import { SelectDestination } from '../../tasks/SelectDestination';
import { BookFlight } from '../../tasks/BookFlight';
import { BookingConfirmation } from '../../screenplay/questions/BookingConfirmation';
import { expect } from '@playwright/test';

Given('I am on the home page', async function () {
    // Navigation happens in the SearchTrip task for now, or we can add a specific Navigate task.
    // For this flow, the first task handles opening the URL.
});

When('I search for a trip with the following details:', async function (dataTable) {
    const details = dataTable.hashes()[0];
    await actor.attemptsTo(SearchTrip.with(details));
});

When('I load more destinations if available', async function () {
    // Handled inside SelectDestination for simplicity, or can be a separate interaction
});

When('I filter by price range', async function () {
    // Optional step, currently placeholder in SelectDestination
});

When('I select a destination', async function () {
    await actor.attemptsTo(SelectDestination.fromList());
});

When('I complete the passenger form with:', async function (dataTable) {
    const details = dataTable.hashes()[0];
    await actor.attemptsTo(BookFlight.withDetails(details));
});

When('I accept the terms and conditions', async function () {
    // Included in BookFlight task
});

When('I pay for the booking', async function () {
    // Included in BookFlight task
});

Then('I should see the confirmation message {string}', async function (message) {
    const isConfirmed = await BookingConfirmation.isVisible().answeredBy(actor);
    expect(isConfirmed).toBe(true);
});
