import { Ability } from './abilities/BrowseTheWeb';
import { Performable } from './Task';

export class Actor {
    private abilities: Map<Function, Ability> = new Map();

    constructor(public name: string) { }

    static named(name: string): Actor {
        return new Actor(name);
    }

    whoCan(ability: Ability): Actor {
        this.abilities.set(ability.constructor, ability);
        return this;
    }

    // Alias for whoCan to support different syntax styles
    can(ability: Ability): Actor {
        return this.whoCan(ability);
    }

    abilityTo<T extends Ability>(abilityClass: new (...args: any[]) => T): T {
        const ability = this.abilities.get(abilityClass);
        if (!ability) {
            throw new Error(`Actor ${this.name} does not have the ability to ${abilityClass.name}`);
        }
        return ability as T;
    }

    async attemptsTo(...tasks: Performable[]): Promise<void> {
        for (const task of tasks) {
            await task.performAs(this);
        }
    }

    // Method to ask Questions
    async asks<T>(question: { answeredBy(actor: Actor): Promise<T> }): Promise<T> {
        return await question.answeredBy(this);
    }
}
