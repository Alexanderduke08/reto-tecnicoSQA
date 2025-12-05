import { Given, When, Then, Before, After, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { Actor } from '../../src/screenplay/Actor';
import { BrowseTheWeb } from '../../src/screenplay/abilities/BrowseTheWeb';
import { OpenHomePage } from '../../src/screenplay/tasks/OpenHomePage';
import { SearchTrip } from '../../src/screenplay/tasks/SearchTrip';
import { LoadAllDestinations } from '../../src/screenplay/tasks/LoadAllDestinations';
import { FilterByPrice } from '../../src/screenplay/tasks/FilterByPrice';
import { SelectDestination } from '../../src/screenplay/tasks/SelectDestination';
import { FillPassengerForm } from '../../src/screenplay/tasks/FillPassengerForm';
import { ApplyPromoCode } from '../../src/screenplay/tasks/ApplyPromoCode';
import { AcceptTerms } from '../../src/screenplay/tasks/AcceptTerms';
import { PayNow } from '../../src/screenplay/tasks/PayNow';
import { DestinationBookedMessage } from '../../src/screenplay/questions/DestinationBookedMessage';
import { expect } from '@playwright/test';

setDefaultTimeout(60 * 1000);

let browser: Browser;
let page: Page;
let actor: Actor;

Before(async function () {
    browser = await chromium.launch({ headless: true, channel: 'chrome' });
    const context = await browser.newContext();
    page = await context.newPage();
    actor = Actor.named('Usuario').whoCan(BrowseTheWeb.using(page));
});

After(async function () {
    if (browser) {
        await browser.close();
    }
});

Given('que abro la página principal de Space & Beyond', async function () {
    await actor.attemptsTo(OpenHomePage.at());
});

When('busco un viaje con origen {string} y destino {string}', async function (origen: string, destino: string) {
    // Store for later use in SearchTrip
    this.origen = origen;
    this.destino = destino;
});

When('selecciono la fecha de salida {string} y regreso {string}', async function (fechaSalida: string, fechaRegreso: string) {
    this.fechaSalida = fechaSalida;
    this.fechaRegreso = fechaRegreso;
});

When('selecciono {int} adultos y {int} niños', async function (adultos: number, ninos: number) {
    // Now we have all the search parameters, execute the search
    await actor.attemptsTo(
        SearchTrip.with({
            origin: this.origen,
            destination: this.destino,
            departureDate: this.fechaSalida,
            returnDate: this.fechaRegreso,
            adults: adultos,
            children: ninos
        })
    );
});

When('cargo todos los destinos disponibles', async function () {
    await actor.attemptsTo(LoadAllDestinations.ifAvailable());
});

When('filtro por rango de precio entre {int} y {int}', async function (precioMin: number, precioMax: number) {
    await actor.attemptsTo(FilterByPrice.range(precioMin, precioMax));
});

When('selecciono el destino {string}', async function (destinoSeleccionado: string) {
    await actor.attemptsTo(SelectDestination.named(destinoSeleccionado));
});

When('completo el formulario de pasajero con nombre {string}, email {string}, SSN {string} y teléfono {string}',
    async function (nombre: string, email: string, ssn: string, telefono: string) {
        this.nombre = nombre;
        this.email = email;
        this.ssn = ssn;
        this.telefono = telefono;
    });

When('adjunto el archivo {string}', async function (archivo: string) {
    // Execute the form filling with all collected data
    await actor.attemptsTo(
        FillPassengerForm.with({
            name: this.nombre,
            email: this.email,
            ssn: this.ssn,
            phone: this.telefono,
            filePath: archivo
        })
    );
});

When('aplico el código promocional {string}', async function (codigoPromo: string) {
    await actor.attemptsTo(ApplyPromoCode.with(codigoPromo));
});

When('acepto los términos y condiciones', async function () {
    await actor.attemptsTo(AcceptTerms.now());
});

When('hago clic en el botón PAY NOW', async function () {
    await actor.attemptsTo(PayNow.execute());
});

Then('debería ver el mensaje de confirmación {string}', async function (mensaje: string) {
    const isVisible = await DestinationBookedMessage.isVisible().answeredBy(actor);
    expect(isVisible).toBe(true);
});

Then('debería ver un mensaje de error de validación de teléfono', async function () {
    // Check for phone validation error message
    // Selector: error message near phone field
    const errorMessage = page.locator('.error, .validation-error, [role="alert"]').filter({
        hasText: /phone|teléfono|invalid/i
    });

    await expect(errorMessage).toBeVisible({ timeout: 5000 });
});
