'use server'

import {sql, and, eq, ne, count} from 'drizzle-orm'
import {db} from "~/server/db";
import {trait} from "~/server/db/schema";
import type {Trait} from "~/server/trait/Trait";

export async function insertTrait(traitContent: string, gameId: number, playerId: number) : Promise<Trait> {
    const result = await db.insert(trait).values({content: traitContent, gameId: gameId, playerId: playerId}).returning();
    return result[0]!;
}

export async function selectAndUpdateTrait(gameId: number, playerId: number, partnerId: number) : Promise<Trait | null> {
    const result: Trait[] = await db
        .select()
        .from(trait)
        .where(
            and(
                eq(trait.gameId, gameId),
                ne(trait.playerId, playerId),
                eq(trait.picked, false)))
        .orderBy(sql`RANDOM()`)
        .limit(1);

    if (result[0] != null) {
        await db.update(trait)
            .set({picked: true, partnerId: partnerId})
            .where(eq(trait.id, result[0].id));

        return result[0];
    }

    return null;
}

export async function numberOfRemainingTraits(gameId: number) : Promise<number> {
    const [traitCount] = await db
        .select({count: count()})
        .from(trait)
        .where(
            and(
                eq(trait.gameId, gameId),
                eq(trait.picked, false)));

    if (traitCount == null) {
        throw new Error('Could not count remaining traits');
    }

    return traitCount.count;
}
