import { Question } from '../Question';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../Ability';
import { BookingPage } from '../../ui/BookingPage';

export class BookingConfirmation extends Question<boolean> {
    static isVisible(): BookingConfirmation {
        return new BookingConfirmation();
    }

    async answeredBy(actor: Actor): Promise<boolean> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();
        // Wait for the confirmation to appear
        try {
            await BookingPage.CONFIRMATION_MESSAGE(page).waitFor({ state: 'visible', timeout: 10000 });
            return true;
        } catch (e) {
            return false;
        }
    }
}
