'use server'

import {db} from "~/server/db";
import {partner, current_partner} from "~/server/db/schema";
import type {Partner} from "~/server/partner/Partner";
import {eq} from "drizzle-orm";

export async function insertPartner(playerId: number): Promise<Partner> {
    const [createdPartner] = await db.insert(partner).values({playerId: playerId}).returning();
    if (createdPartner == null) {
        throw new Error('Failed to create partner');
    }
    return createdPartner;
}

export async function selectCurrentPartner(playerId: number, ): Promise<Partner> {
    const [currentPartner] = await db.select().from(current_partner).where(eq(current_partner.playerId, playerId));
    if (currentPartner == null) {
        throw new Error('Current partner not found');
    }
    const [selectedPartner] = await db.select().from(partner).where(eq(partner.id, currentPartner.partnerId));
    if (selectedPartner == null) {
        throw new Error('Partner not found');
    }
    return selectedPartner;
}

export async function upsertCurrentPartner(playerId: number, partnerId: number): Promise<void> {
    await db
        .insert(current_partner)
        .values({playerId: playerId, partnerId: partnerId})
        .onConflictDoUpdate({
            target: current_partner.playerId,
            set: {partnerId: partnerId}
        });
}
