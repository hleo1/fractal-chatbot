import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "./src/index"; // your drizzle instance
import * as schema from "./auth-schema"

export const auth = betterAuth({
    emailAndPassword: { 
        enabled: true, 
    }, 
    database: drizzleAdapter(db, {
        provider: "pg", // or "pg" or "mysql"
        schema: schema,
    }),
})