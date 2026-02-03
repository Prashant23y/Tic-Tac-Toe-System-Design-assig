class Board {
    grid: string[][] = [
        ["_", "_", "_"],
        ["_", "_", "_"],
        ["_", "_", "_"],
    ];

    display(): void {
        console.log("\n  1 2 3");
        console.log("A", this.grid[0].join(" "));
        console.log("B", this.grid[1].join(" "));
        console.log("C", this.grid[2].join(" "));
        console.log();
    }

    isFull(): boolean {
        return this.grid.flat().every(cell => cell !== "_");
    }
}