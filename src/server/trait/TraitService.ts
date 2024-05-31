'use server'

import {insertTrait, selectRandomTrait} from "~/server/trait/TraitRepository";
import {type Trait} from "~/server/trait/Trait";

export async function createTrait(traitContent: string, gameId: number): Promise<void> {
    await insertTrait(traitContent, gameId);
}

export async function getRandomTrait(gameId: number): Promise<string> {
    const trait: Trait = await selectRandomTrait(gameId);
    return trait.content;
}
