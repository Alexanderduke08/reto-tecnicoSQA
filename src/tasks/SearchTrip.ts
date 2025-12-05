import { Task } from '../screenplay/Task';
import { Actor } from '../screenplay/Actor';
import { BrowseTheWeb } from '../screenplay/abilities/BrowseTheWeb';
import { BookingPage } from '../ui/BookingPage';

export class SearchTrip extends Task {
    constructor(private tripDetails: any) {
        super();
    }

    static with(tripDetails: any): SearchTrip {
        return new SearchTrip(tripDetails);
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        await page.goto(BookingPage.URL);

        // Wait for page to load
        await page.waitForLoadState('networkidle');

        // Fill Origin and Destination if they are inputs (sometimes they are dropdowns)
        // For this demo, we'll assume we can type or select. 
        // We might need to adjust if they are complex custom dropdowns.

        // Using generic locators for now as labels might vary
        await BookingPage.ORIGIN_GENERIC(page).fill(this.tripDetails.origin);
        await BookingPage.DESTINATION_GENERIC(page).fill(this.tripDetails.destination);

        // Dates - simplistic handling for demo
        // await BookingPage.DEPARTING_DATE(page).fill(this.tripDetails.departing);
        // await BookingPage.RETURNING_DATE(page).fill(this.tripDetails.returning);

        // Adults and Children
        const adults = parseInt(this.tripDetails.adults);
        for (let i = 0; i < adults; i++) {
            // Assuming default is 0 or 1, we click plus. 
            // Ideally we check current value.
            await BookingPage.ADULTS_PLUS(page).click();
        }

        const children = parseInt(this.tripDetails.children);
        for (let i = 0; i < children; i++) {
            await BookingPage.CHILDREN_PLUS(page).click();
        }

        await BookingPage.SELECT_DESTINATION_BUTTON(page).click();
    }
}
