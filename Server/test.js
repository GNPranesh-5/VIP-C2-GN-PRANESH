import mongoose from "mongoose";

const uri =
    "mongodb://gnpranesh799_db_user:2PWl35UaKJ6LHyrh@ac-xbux9qx-shard-00-00.dtq0rfn.mongodb.net:27017,ac-xbux9qx-shard-00-01.dtq0rfn.mongodb.net:27017,ac-xbux9qx-shard-00-02.dtq0rfn.mongodb.net:27017/?ssl=true&replicaSet=atlas-1cc7ph-shard-0&authSource=admin&appName=SHOPEZ-Cluster";

console.log(uri);

try {
    const conn = await mongoose.connect(uri);

    console.log("Connected Successfully!");
    console.log(conn.connection.host);

    process.exit(0);
} catch (error) {
    console.error("ERROR:");
    console.error(error);

    process.exit(1);
}