import { Task } from '../screenplay/Task';
import { Actor } from '../screenplay/Actor';
import { BrowseTheWeb } from '../screenplay/abilities/BrowseTheWeb';
import { BookingPage } from '../ui/BookingPage';

export class BookFlight extends Task {
    constructor(private passengerDetails: any) {
        super();
    }

    static withDetails(passengerDetails: any): BookFlight {
        return new BookFlight(passengerDetails);
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        await BookingPage.NAME_INPUT(page).fill(this.passengerDetails.name);
        await BookingPage.EMAIL_INPUT(page).fill(this.passengerDetails.email);
        await BookingPage.SSN_INPUT(page).fill(this.passengerDetails.ssn);
        await BookingPage.PHONE_INPUT(page).fill(this.passengerDetails.phone);
        await BookingPage.PROMO_CODE_INPUT(page).fill(this.passengerDetails.promo_code);

        // Terms
        await BookingPage.TERMS_CHECKBOX(page).click();

        // Pay
        await BookingPage.PAY_NOW_BUTTON(page).click();
    }
}
