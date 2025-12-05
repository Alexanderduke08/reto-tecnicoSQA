import { Actor } from './Actor';

export interface Performable {
    performAs(actor: Actor): Promise<void>;
}

export abstract class Task implements Performable {
    abstract performAs(actor: Actor): Promise<void>;
}

export abstract class Interaction implements Performable {
    abstract performAs(actor: Actor): Promise<void>;
}
