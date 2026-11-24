import app from "./app";
import config from "./config";
import { pool } from "./config/db";
import { initDatabase } from "./config/initDB";

const startServer = async () => {
    try {
        app.listen(config.port, () => {
            console.log(`Server is listening on PORT: ${config.port}`);
        })

        const time = await pool.query(`SELECT NOW()`)
        console.log(`Database is connected on:`, time.rows[0].now);

        await initDatabase()
        console.log('Database is initialized!');

    } catch (error) {
        console.error(`Faild to connect to the server!`, error);
    }
}

startServer()

