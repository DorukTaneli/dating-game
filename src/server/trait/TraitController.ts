'use server'

import {createTrait, getRandomTrait} from "~/server/trait/TraitService";

export async function submitTrait(formData: FormData) : Promise<void> {
    console.log(formData);
    await createTrait(formData.get("content") as string);
}

export async function pickTrait() : Promise<string> {
    return getRandomTrait();
}
