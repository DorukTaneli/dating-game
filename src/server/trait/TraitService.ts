'use server'

import {insertTrait, selectRandomTrait} from "~/server/trait/TraitRepository";
import {type Trait} from "~/server/trait/Trait";

export async function createTrait(traitContent: string) : Promise<void> {
    await insertTrait(traitContent);
}

export async function getRandomTrait() : Promise<string> {
    const trait : Trait = await selectRandomTrait();
    return trait.content;
}
