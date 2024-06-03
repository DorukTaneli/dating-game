'use server'

import {insertTrait, selectRandomTrait} from "~/server/trait/TraitRepository";
import {type Trait} from "~/server/trait/Trait";

export async function createTrait(formData: FormData): Promise<void> {
    await insertTrait(
        formData.get('content') as string,
        parseInt(formData.get('gameId') as string),
        parseInt(formData.get('playerId') as string)
        );
}

export async function getRandomTrait(gameId: number): Promise<string> {
    const trait: Trait = await selectRandomTrait(gameId);
    return trait.content;
}
