import { API_URL } from "../config/api";

export const loginUser = async (email, password) => {
    const response = await fetch(`${API_URL}/api/accounts/login/`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error(
            response.status === 401 || response.status === 400
                ? "Invalid email or password."
                : "Login failed. Please try again."
        );
    }

    return response.json();
};

export const registerUser = async (registrationData) => {
    const response = await fetch(`${API_URL}/api/accounts/register/`, {
        method: "POST",
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
        },
        body: JSON.stringify(registrationData),
    });

    if (!response.ok) {
        const data = await response.json().catch(() => null);

        if (response.status === 400 && data?.email) {
            const message = Array.isArray(data.email)
                ? data.email[0]
                : data.email;

            throw new Error(
                message.includes("already exists")
                    ? "An account with this email already exists."
                    : message
            );
        }

        if (response.status === 400 && data?.password) {
            throw new Error(data.password[0]);
        }

        throw new Error(
            "Registration failed. Please try again."
        );
    }

    return response;
};

export const getCurrentUser = async (token) => {
    const response = await fetch(`${API_URL}/api/accounts/me/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (response.status === 401) {
        return null;
    }

    if (!response.ok) {
        throw new Error("Failed to fetch user.");
    }

    return response.json();
};

export const clearAuthTokens = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
};

export const forgotPassword = async (email) => {
    const response = await fetch(
        `${API_URL}/api/accounts/forgot-password/`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({ email }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            "Unable to process your request. Please try again."
        );
    }

    return data;
};

export const resetPassword = async (
    uid,
    token,
    password,
    passwordConfirm
) => {
    const response = await fetch(
        `${API_URL}/api/accounts/reset-password/`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                uid,
                token,
                password,
                passwordConfirm,
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error ||
            data.password?.[0] ||
            data.passwordConfirm?.[0] ||
            "Password reset failed. Please try again."
        );
    }

    return data;
};