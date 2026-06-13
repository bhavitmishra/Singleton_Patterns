interface Game {
    id : string;
    whitePlayerName : string;
    blackPlayerName : string;
    moves : string[]
}

export class GameManager {
    games:Game[] = []
    private static instance : GameManager
    static getInstance(){
        if(GameManager.instance) return GameManager.instance
        GameManager.instance = new GameManager() 
        return GameManager.instance;
    }
    private constructor() {
        this.games = [];
    }
    addMove(gameId : string , move : string)
    {
        // console.log(`Adding move ${move} to the game ${gameId}`)
        const game = this.games.find(game => game.id === gameId);
        game?.moves.push(move)
    }
    addGame(gameId : string)
    {
        const game = {
            id : gameId,
            whitePlayerName : "Alice",
            blackPlayerName : "Wonder",
            moves : []
        }
        this.games.push(game);
    }
    log(){
        console.log(this.games)
    }
}
export const gameManager = GameManager.getInstance();
