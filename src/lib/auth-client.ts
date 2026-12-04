// // import { createAuthClient } from "better-auth/react"
// // import { jwtClient } from "better-auth/client/plugins"
// // export const authClient = createAuthClient({
// //     /** The base URL of the server (optional if you're using the same domain) */
// //     baseURL: process.env.BETTER_AUTH_URL,
// // })

// // export const { signIn, signUp, signOut, updateUser, useSession } = createAuthClient()

// // plugins: [jwtClient()],


// // import { createAuthClient } from "better-auth/react";
// // import { jwtClient } from "better-auth/client/plugins";

// // export const authClient = createAuthClient({
// //   /** The base URL of the server */
// //   baseURL:
// //     typeof window !== "undefined"
// //       ? window.location.origin
// //       : process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
// //         process.env.BETTER_AUTH_URL ||
// //         "http://localhost:3000",

// //   plugins: [jwtClient()],
// // });

// // export const {
// //   signIn,
// //   signUp,
// //   signOut,
// //   updateUser,
// //   useSession,
// // } = authClient;




// // import { createAuthClient } from "better-auth/react";
// // import { jwtClient } from "better-auth/client/plugins";

// // const baseURL =
// //     process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
// //     process.env.BETTER_AUTH_URL ||
// //     "http://localhost:8000";

// // export const authClient = createAuthClient({
// //     baseURL,
// //     plugins: [jwtClient()],
// // });

// // export const {
// //     signIn,
// //     signUp,
// //     signOut,
// //     updateUser,
// //     useSession,
// // } = authClient;



// import { createAuthClient } from "better-auth/react";
// import { jwtClient } from "better-auth/client/plugins";

// const baseURL =
//     process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
//     "http://localhost:8000";

// export const authClient = createAuthClient({
//     baseURL,
//     plugins: [jwtClient()],
// });

// export const {
//     signIn,
//     signUp,
//     signOut,
//     updateUser,
//     useSession,
// } = authClient;





import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

const baseURL =
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL ||
    "http://localhost:3000";

export const authClient = createAuthClient({
    baseURL,
    plugins: [jwtClient()],
});

export const {
    signIn,
    signUp,
    signOut,
    updateUser,
    useSession,
} = authClient;
