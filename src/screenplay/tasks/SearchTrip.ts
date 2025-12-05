import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class SearchTrip extends Task {
    constructor(
        private origin: string,
        private destination: string,
        private departureDate: string,
        private returnDate: string,
        private adults: number,
        private children: number
    ) {
        super();
    }

    static with(params: {
        origin: string;
        destination: string;
        departureDate: string;
        returnDate: string;
        adults: number;
        children: number;
    }): SearchTrip {
        return new SearchTrip(
            params.origin,
            params.destination,
            params.departureDate,
            params.returnDate,
            params.adults,
            params.children
        );
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Fill origin field
        // Selector: input field for origin/departing from
        // Adjust if the actual selector is different (e.g., by placeholder, label, or data-testid)
        await page.locator('input[placeholder*="Departing"]').first().fill(this.origin);

        // Fill destination field
        // Selector: input field for destination/arriving at
        await page.locator('input[placeholder*="Arriving"]').first().fill(this.destination);

        // Fill departure date
        // Selector: date picker for departure
        // May need to click calendar icon and select date
        await page.locator('input[placeholder*="Departure"]').first().fill(this.departureDate);

        // Fill return date
        // Selector: date picker for return
        await page.locator('input[placeholder*="Return"]').first().fill(this.returnDate);

        // Select number of adults
        // Selector: increment button for adults or direct input
        // This assumes there's a +/- button or input field
        const adultsInput = page.locator('input[aria-label*="Adults"]').first();
        await adultsInput.fill(this.adults.toString());

        // Select number of children
        // Selector: increment button for children or direct input
        const childrenInput = page.locator('input[aria-label*="Children"]').first();
        await childrenInput.fill(this.children.toString());

        // Click search/submit button
        // Selector: button to search for destinations
        await page.getByRole('button', { name: /search|select destination/i }).click();
    }
}
