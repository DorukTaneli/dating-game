'use server'

import {db} from "~/server/db";
import {eq} from "drizzle-orm";
import {turn} from "~/server/db/schema";
import type {Turn} from "~/server/turn/Turn";

export async function insertTurn(gameId: number, playerId: number): Promise<void> {
    await db
        .insert(turn)
        .values({gameId: gameId, playerId: playerId});
}

export async function updateTurn(gameId: number, playerId: number): Promise<void> {
    await db
        .update(turn)
        .set({playerId: playerId})
        .where(eq(turn.gameId, gameId));
}
