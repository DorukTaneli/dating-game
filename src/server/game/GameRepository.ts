'use server'

import {db} from "~/server/db";
import {game} from "~/server/db/schema";
import type {Game} from "~/server/game/Game";
import {eq} from "drizzle-orm";

export async function insertGame(password: string | null): Promise<Game> {
    const [createdGame] = await db.insert(game).values({password: password, userTurn: 1}).returning();
    if (createdGame == null) {
        throw new Error('Failed to create game');
    }
    return createdGame;
}

export async function getGame(gameId: number): Promise<Game | null> {
    const [selectedGame] = await db.select().from(game).where(eq(game.id, gameId));
    return selectedGame!;
}
