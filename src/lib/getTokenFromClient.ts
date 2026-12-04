
import { authClient } from "./auth-client";

export const getTokenFromClient = async () => {
    try {
        const { data, error } = await authClient.token();

        if (error) {
            console.error("Better Auth Token Error:", error);
            return null;
        }

        const token = data?.token;

        if (!token) {
            console.error("JWT token not found!");
            return null;
        }

        return token;

    } catch (error) {
        console.error("Failed to get JWT token:", error);
        return null;
    }
};
