import {insertPartner, selectCurrentPartner, upsertCurrentPartner} from "~/server/partner/PartnerRepository";
import {type Partner} from "~/server/partner/Partner";

export async function createPartner(playerId: number): Promise<Partner> {
    const partner: Partner = await insertPartner(playerId);
    await upsertCurrentPartner(playerId, partner.id);
    return partner;
}

export async function getCurrentPartner(playerId: number): Promise<Partner> {
    return selectCurrentPartner(playerId);
}

export async function dumpPartner(formData: FormData): Promise<void> {
    await createPartner(parseInt(formData.get('playerId') as string));
}
