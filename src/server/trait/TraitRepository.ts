'use server'

import {sql, eq} from 'drizzle-orm'
import {db} from "~/server/db";
import {trait} from "~/server/db/schema";
import type {Trait} from "~/server/trait/Trait";

export async function insertTrait(traitContent: string, gameId: number, playerId: number) : Promise<Trait> {
    const result = await db.insert(trait).values({content: traitContent, gameId: gameId, playerId: playerId}).returning();
    return result[0]!;
}

export async function selectRandomTrait(gameId: number) : Promise<Trait> {
    const result = await db
        .select()
        .from(trait)
        .where(eq(trait.gameId, gameId))
        .orderBy(sql`RANDOM()`)
        .limit(1);
    return result[0]!;
}
