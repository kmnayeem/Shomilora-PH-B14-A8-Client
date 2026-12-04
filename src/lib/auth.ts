
// import { betterAuth } from "better-auth";
// import { MongoClient } from "mongodb";
// import { mongodbAdapter } from "@better-auth/mongo-adapter";
// import { jwt } from "better-auth/plugins";

// const client = new MongoClient(process.env.MONGO_URI!);

// const db = client.db("Shomilora");

// export const auth = betterAuth({
//     database: mongodbAdapter(db, {
//         client,
//     }),

//     baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",

//     secret: process.env.BETTER_AUTH_SECRET,

//     emailAndPassword: {
//         enabled: true,
//         autoSignIn: false,
//     },

//     socialProviders: {
//         google: {
//             clientId: process.env.GOOGLE_CLIENT_ID!,
//             clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//         },
//     },

//     plugins: [
//         jwt({
//             jwt: {
//                 expirationTime: "1h",
//             },
//         }),
//     ],
// });




import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const client = new MongoClient(process.env.MONGO_URI!);

const db = client.db("Shomilora");

export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client,
    }),

    baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",

    secret: process.env.BETTER_AUTH_SECRET,

    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
    },

    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
    },

    plugins: [
        jwt({
            jwt: {
                expirationTime: "1h",
            },
        }),
    ],
});
