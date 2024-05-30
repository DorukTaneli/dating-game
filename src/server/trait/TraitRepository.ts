'use server'

import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import {traits} from "~/server/db/schema";
import {eq} from "drizzle-orm";
import type {Trait} from "~/server/trait/Trait";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql);

export async function insertTrait(traitContent: string) : Promise<Trait> {
    const result = await db.insert(traits).values({content: traitContent}).returning();
    return result[0]!;
}

export async function getTrait(id: number) : Promise<Trait> {
    const result = await db.select().from(traits).where(eq(traits.id, id));
    return result[0]!;
}