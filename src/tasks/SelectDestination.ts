import { Task } from '../screenplay/Task';
import { Actor } from '../screenplay/Actor';
import { BrowseTheWeb } from '../screenplay/Ability';
import { BookingPage } from '../ui/BookingPage';

export class SelectDestination extends Task {
    static fromList(): SelectDestination {
        return new SelectDestination();
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Wait for results
        await page.waitForSelector('.theme__job-item___3t-4V', { timeout: 10000 }).catch(() => { }); // Generic wait

        // Load more if available
        if (await BookingPage.LOAD_MORE_BUTTON(page).isVisible()) {
            await BookingPage.LOAD_MORE_BUTTON(page).click();
        }

        // Filter price (optional implementation for demo)
        // await BookingPage.PRICE_FILTER(page).dragTo(...)

        // Select first available
        await BookingPage.BOOK_BUTTON(page).click();
    }
}
