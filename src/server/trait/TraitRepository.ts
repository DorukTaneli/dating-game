'use server'

import {sql, and, eq, ne} from 'drizzle-orm'
import {db} from "~/server/db";
import {trait} from "~/server/db/schema";
import type {Trait} from "~/server/trait/Trait";

export async function insertTrait(traitContent: string, gameId: number, playerId: number) : Promise<Trait> {
    const result = await db.insert(trait).values({content: traitContent, gameId: gameId, playerId: playerId}).returning();
    return result[0]!;
}

export async function selectAndUpdateTrait(gameId: number, playerId: number, partnerId: number) : Promise<Trait> {
    const [result] = await db
        .select()
        .from(trait)
        .where(
            and(
                eq(trait.gameId, gameId),
                ne(trait.playerId, playerId),
                eq(trait.picked, false)))
        .orderBy(sql`RANDOM()`)
        .limit(1);

    if (result == null) {
        throw new Error('No trait left for player to select');
    }

    await db.update(trait)
        .set({picked: true, partnerId: partnerId})
        .where(eq(trait.id, result.id));

    return result;
}
