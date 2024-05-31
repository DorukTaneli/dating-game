'use server'

import {sql, eq} from 'drizzle-orm'
import {db} from "~/server/db";
import {traits} from "~/server/db/schema";
import type {Trait} from "~/server/trait/Trait";

export async function insertTrait(traitContent: string) : Promise<Trait> {
    const result = await db.insert(traits).values({content: traitContent, game_id: 1}).returning();
    return result[0]!;
}

export async function selectRandomTrait() : Promise<Trait> {
    const result = await db
        .select()
        .from(traits)
        .where(eq(traits.game_id, 1))
        .orderBy(sql`RANDOM()`)
        .limit(1);
    return result[0]!;
}
