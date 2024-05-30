'use server'

import {createTrait} from "~/server/trait/TraitService";

export async function submitTrait(formData: FormData) : Promise<void> {
    console.log(formData);
    await createTrait(formData.get("content") as string);
}