import { Question } from '../Question';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class DestinationBookedMessage extends Question<boolean> {
    static isVisible(): DestinationBookedMessage {
        return new DestinationBookedMessage();
    }

    async answeredBy(actor: Actor): Promise<boolean> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();
        // Wait for the confirmation message to appear
        // Selector: h3 containing "Destination Booked" text
        try {
            await page.locator('h3').filter({ hasText: 'Destination Booked' }).waitFor({
                state: 'visible',
                timeout: 10000
            });
            return true;
        } catch (e) {
            return false;
        }
    }
}

// Question to get the text of the confirmation message
export class DestinationBookedMessageText {
    static text() {
        return {
            async answeredBy(actor: Actor): Promise<string | null> {
                const page = actor.abilityTo(BrowseTheWeb).getPage();
                try {
                    const element = page.locator('h3').filter({ hasText: 'Destination Booked' });
                    await element.waitFor({ state: 'visible', timeout: 10000 });
                    return await element.textContent();
                } catch (e) {
                    return null;
                }
            }
        };
    }
}

