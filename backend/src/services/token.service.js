/**
 * Generate auth tokens
 * @param {User} user
 * @returns {Promise<Object>}
 */
const generateAuthTokens = async (user) => {
    return {
        access: { token: 'abc', expires: new Date() },
        refresh: { token: 'def', expires: new Date() }
    };
};

module.exports = {
    generateAuthTokens
};
