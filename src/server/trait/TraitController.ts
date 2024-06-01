'use server'

import {createTrait, getRandomTrait} from "~/server/trait/TraitService";

export async function submitTrait(formData: FormData) : Promise<void> {
    await createTrait(formData.get("content") as string, parseInt(formData.get("gameId") as string));
}

export async function pickTrait(gameId: number) : Promise<string> {
    return getRandomTrait(gameId);
}
