'use server'

import {insertTrait} from "~/server/trait/TraitRepository";

export async function createTrait(traitContent: string) : Promise<void> {
    await insertTrait(traitContent);
}