function createError(errorCode, errorMessage, messageVars, numericErrorCode, error, statusCode, res) {
    res.set({
        'X-Epic-Error-Name': errorCode,
        'X-Epic-Error-Code': numericErrorCode
    });

    res.status(statusCode).json({
        errorCode: errorCode,
        errorMessage: errorMessage,
        messageVars: messageVars,
        numericErrorCode: numericErrorCode,
        originatingService: "Even-Better-Reload",
        intent: "prod",
        error_description: errorMessage,
        error: error
    });
}

module.exports = {
    createError
}