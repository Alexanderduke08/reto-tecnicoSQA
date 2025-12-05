import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class FilterByPrice extends Task {
    constructor(private minPrice: number, private maxPrice: number) {
        super();
    }

    static range(minPrice: number, maxPrice: number): FilterByPrice {
        return new FilterByPrice(minPrice, maxPrice);
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Price filter implementation
        // This depends on the actual implementation on the page
        // Common patterns:
        // 1. Two input fields for min/max
        // 2. A slider with two handles
        // 3. Dropdown selections

        // Option 1: Input fields
        // Selector: input fields for price range
        try {
            const minPriceInput = page.locator('input[name*="min"][name*="price"]').or(
                page.locator('input[placeholder*="Min"]')
            ).first();
            const maxPriceInput = page.locator('input[name*="max"][name*="price"]').or(
                page.locator('input[placeholder*="Max"]')
            ).first();

            await minPriceInput.fill(this.minPrice.toString());
            await maxPriceInput.fill(this.maxPrice.toString());
        } catch (error) {
            console.log('Price filter inputs not found, trying slider approach');

            // Option 2: Slider approach
            // Selector: slider elements (usually input[type="range"] or custom slider)
            const priceSlider = page.locator('.price-slider, input[type="range"]').first();

            // This is a simplified example - actual slider manipulation may require
            // more complex logic depending on the slider library used
            // You may need to use dragTo() or set value directly
        }
    }
}
