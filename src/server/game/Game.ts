export class Game {
    id: number;
    password: string | null;

    public constructor(id: number, password: string | null) {
        this.id = id;
        this.password = password;
    }
}
