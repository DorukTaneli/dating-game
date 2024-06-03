export class Player {
    id: number;
    gameId: number;
    userId: string;
    nickname: string;

    public constructor(id: number, gameId: number, userId: string, nickname: string) {
        this.id = id;
        this.gameId = gameId;
        this.userId = userId;
        this.nickname = nickname;
    }
}
