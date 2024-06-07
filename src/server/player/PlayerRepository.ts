'use server'

import {db} from "~/server/db";
import {player} from "~/server/db/schema";
import {type Player} from "~/server/player/Player";
import {eq, and, sql} from "drizzle-orm";


export async function insertPlayer(gameId: number, userId: string, nickname: string): Promise<Player> {
    const [insertedPlayer] = await db.insert(player).values({gameId: gameId, userId: userId, nickname: nickname}).returning();
    if (insertedPlayer == null) {
        throw new Error('Failed to insert player');
    }
    return insertedPlayer;
}

export async function selectPlayer(gameId: number, userId: string): Promise<Player | null> {
    const [selectedPlayer] = await db.select().from(player).where(
        and(
            eq(player.gameId, gameId),
            eq(player.userId, userId)
        )
    );
    if (selectedPlayer == null) {
        return null;
    }
    return selectedPlayer;
}

export async function selectPlayersInGameOrderedById(gameId: number): Promise<Player[]> {
    return db.select().from(player).where(eq(player.gameId, gameId)).orderBy(player.id);
}

export async function selectCurrentTurnsPlayer(gameId: number): Promise<Player> {
    const [selectedPlayer] = await db.select().from(player).where(eq(player.id, sql<number>`(SELECT player_id FROM turn WHERE game_id = ${gameId})`));
    if (selectedPlayer == null) {
        throw new Error('No player found for current turn');
    }
    return selectedPlayer;
}
