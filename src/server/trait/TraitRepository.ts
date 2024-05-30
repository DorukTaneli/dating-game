'use server'

import {sql} from 'drizzle-orm'
import {neon} from '@neondatabase/serverless';
import {drizzle} from 'drizzle-orm/neon-http';
import {traits} from "~/server/db/schema";
import type {Trait} from "~/server/trait/Trait";

const neonDb = neon(process.env.DATABASE_URL!);
const db = drizzle(neonDb);

export async function insertTrait(traitContent: string) : Promise<Trait> {
    const result = await db.insert(traits).values({content: traitContent}).returning();
    return result[0]!;
}

export async function selectRandomTrait() : Promise<Trait> {
    const result = await db
        .select()
        .from(traits)
        .orderBy(sql`RANDOM()`)
        .limit(1);
    return result[0]!;
}
