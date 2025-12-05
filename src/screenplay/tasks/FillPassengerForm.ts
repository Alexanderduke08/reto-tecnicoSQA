import { Task } from '../Task';
import { Actor } from '../Actor';
import { BrowseTheWeb } from '../abilities/BrowseTheWeb';

export class FillPassengerForm extends Task {
    constructor(
        private name: string,
        private email: string,
        private ssn: string,
        private phone: string,
        private filePath?: string
    ) {
        super();
    }

    static with(params: {
        name: string;
        email: string;
        ssn: string;
        phone: string;
        filePath?: string;
    }): FillPassengerForm {
        return new FillPassengerForm(
            params.name,
            params.email,
            params.ssn,
            params.phone,
            params.filePath
        );
    }

    async performAs(actor: Actor): Promise<void> {
        const page = actor.abilityTo(BrowseTheWeb).getPage();

        // Fill name field
        // Selector: input for passenger name
        // Common attributes: name="name", id="name", placeholder="Name"
        await page.locator('input[name="name"], input[id="name"], input[placeholder*="Name"]').first().fill(this.name);

        // Fill email field
        // Selector: input for email
        await page.locator('input[name="email"], input[type="email"], input[placeholder*="Email"]').first().fill(this.email);

        // Fill SSN field
        // Selector: input for social security number
        await page.locator('input[name*="ssn"], input[name*="social"], input[placeholder*="SSN"]').first().fill(this.ssn);

        // Fill phone field
        // Selector: input for phone number
        // Note: This should validate format +1787XXXXXXX
        await page.locator('input[name="phone"], input[type="tel"], input[placeholder*="Phone"]').first().fill(this.phone);

        // Upload file if provided
        if (this.filePath) {
            // Selector: file input element
            // Usually input[type="file"]
            const fileInput = page.locator('input[type="file"]').first();
            await fileInput.setInputFiles(this.filePath);
        }
    }
}
