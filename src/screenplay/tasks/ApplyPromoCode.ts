import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class ApplyPromoCode extends Task {
    constructor(private code: string) {
        super();
    }

    static with(code: string): ApplyPromoCode {
        return new ApplyPromoCode(code);
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Fill promo code field
        // Selector: input for promo/coupon code
        // Common attributes: name="promo", name="coupon", placeholder="Promo Code"
        const promoInput = page.locator('input[name*="promo"], input[name*="coupon"], input[placeholder*="Promo"]').first();
        await promoInput.fill(this.code);

        // Click apply button if it exists
        // Some forms auto-apply, others have an "Apply" button
        try {
            const applyButton = page.getByRole('button', { name: /apply|submit/i });
            await applyButton.click({ timeout: 2000 });
        } catch (error) {
            // No apply button found - code may auto-apply
            console.log('No apply button found for promo code');
        }
    }
}
