'use server'

import {db} from "~/server/db";
import {game} from "~/server/db/schema";
import type {Game} from "~/server/game/Game";

export async function insertGame() : Promise<Game> {
    const result = await db.insert(game).values({}).returning();
    return result[0]!;
}
