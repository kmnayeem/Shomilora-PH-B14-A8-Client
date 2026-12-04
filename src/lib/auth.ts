
// // import { betterAuth } from "better-auth";
// // import { MongoClient } from "mongodb";
// // import { mongodbAdapter } from "@better-auth/mongo-adapter";
// // import { jwt } from "better-auth/plugins";

// // const client = new MongoClient(process.env.MONGO_URI!);

// // const db = client.db("Shomilora");

// // export const auth = betterAuth({
// //     database: mongodbAdapter(db, {
// //         client,
// //     }),

// //     baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",

// //     secret: process.env.BETTER_AUTH_SECRET,

// //     emailAndPassword: {
// //         enabled: true,
// //         autoSignIn: false,
// //     },

// //     socialProviders: {
// //         google: {
// //             clientId: process.env.GOOGLE_CLIENT_ID!,
// //             clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
// //         },
// //     },

// //     plugins: [
// //         jwt({
// //             jwt: {
// //                 expirationTime: "1h",
// //             },
// //         }),
// //     ],
// // });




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

const mongoUri = process.env.MONGO_URI;
const authSecret = process.env.BETTER_AUTH_SECRET;

if (!mongoUri) {
    throw new Error("MONGO_URI is missing from environment variables");
}

if (!authSecret) {
    throw new Error("BETTER_AUTH_SECRET is missing from environment variables");
}

const client = new MongoClient(mongoUri);
const db = client.db("Shomilora");

export const auth = betterAuth({
    database: mongodbAdapter(db, {
        client,
    }),

    baseURL:
        process.env.BETTER_AUTH_URL ||
        "http://localhost:3000",

    secret: authSecret,

    trustedOrigins: [
        "http://localhost:3000",
        "https://shomilora-client.vercel.app",
    ],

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
