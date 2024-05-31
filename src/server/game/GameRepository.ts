'use server'

import {db} from "~/server/db";
import {games} from "~/server/db/schema";
import type {Game} from "~/server/game/Game";

export async function createGame() : Promise<Game> {
    const result = await db.insert(games).values({}).returning();
    return result[0]!;
}
