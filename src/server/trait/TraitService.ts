'use server'

import {insertTrait, selectAndUpdateTrait} from "~/server/trait/TraitRepository";
import {getCurrentPartner} from "~/server/partner/PartnerService";
import {type Trait} from "~/server/trait/Trait";
import {type Partner} from "~/server/partner/Partner";
import {nextTurn} from "~/server/turn/TurnService";

export async function createTrait(formData: FormData): Promise<void> {
    await insertTrait(
        formData.get('content') as string,
        parseInt(formData.get('gameId') as string),
        parseInt(formData.get('playerId') as string)
        );
}

export async function pickTrait(gameId: number, playerId: number): Promise<Trait | null> {
    const partner: Partner = await getCurrentPartner(playerId);
    const trait: Trait | null = await selectAndUpdateTrait(gameId, playerId, partner.id);
    await nextTurn(gameId, playerId);
    return trait;
}
