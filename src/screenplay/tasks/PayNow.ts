import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class PayNow extends Task {
    static execute(): PayNow {
        return new PayNow();
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Click the "PAY NOW" button
        // Selector: button with text "PAY NOW" or similar
        // Could also be "Submit", "Complete Booking", "Confirm Payment", etc.
        const payButton = page.getByRole('button', { name: /pay now|submit|confirm|complete/i });

        await payButton.click();

        // Wait for navigation or confirmation to appear
        await page.waitForLoadState('networkidle');
    }
}
