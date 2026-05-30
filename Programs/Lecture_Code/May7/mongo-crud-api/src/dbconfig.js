import { connect } from "mongoose";

export async function getConnection() {
    try {
        await connect("mongodb://localhost:27017/dummy_db");
        console.log("Connected to MongoDB");
    }
    catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}