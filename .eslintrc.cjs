module.exports = {
    root: true,
    env: {
        browser: true,
        es2022: true,
    },
    parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
            jsx: true,
        },
    },
    plugins: ["react"],
    settings: {
        react: {
            version: "detect",
        },
    },
    rules: {
        "no-unused-vars": "warn",
        "no-undef": "error",
        "react/jsx-uses-vars": "error",
        "react/jsx-key": "warn",
    },
};