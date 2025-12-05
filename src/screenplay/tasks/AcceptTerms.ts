import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class AcceptTerms extends Task {
    static now(): AcceptTerms {
        return new AcceptTerms();
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Click terms and conditions checkbox
        // Selector: checkbox for terms acceptance
        // Common patterns:
        // - input[type="checkbox"] with label containing "terms"
        // - Custom checkbox component

        // Try to find by label text first
        const termsCheckbox = page.locator('input[type="checkbox"]').filter({
            has: page.locator('text=/terms|conditions|agree/i')
        }).first();

        // Alternative: find by nearby label
        // const termsCheckbox = page.locator('label:has-text("terms") input[type="checkbox"]');

        await termsCheckbox.check();
    }
}
