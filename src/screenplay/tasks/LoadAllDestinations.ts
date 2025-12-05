import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class LoadAllDestinations extends Task {
    static ifAvailable(): LoadAllDestinations {
        return new LoadAllDestinations();
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Check if "Load More" button exists and is visible
        // Selector: button with text "Load More" or similar
        // Adjust based on actual DOM structure
        const loadMoreButton = page.getByRole('button', { name: /load more/i });

        try {
            // Wait for button to be visible (with timeout)
            await loadMoreButton.waitFor({ state: 'visible', timeout: 5000 });

            // Click the button if it exists
            await loadMoreButton.click();

            // Wait for new content to load
            await page.waitForTimeout(1000);
        } catch (error) {
            // Button doesn't exist or isn't visible - that's okay
            console.log('Load More button not found or not visible');
        }
    }
}
