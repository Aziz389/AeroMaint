package com.aeromaint.exception;

/**
 * Base of our own exceptions. It carries a message KEY (e.g. "ticket.notFound") and its values,
 * not a final text: GlobalExceptionHandler looks the text up in messages.properties (English)
 * or messages_fr.properties (French), depending on the language of the request.
 */
public abstract class ApiException extends RuntimeException {

    private final transient Object[] args;

    protected ApiException(String messageKey, Object... args) {
        super(messageKey);
        this.args = args;
    }

    public String getMessageKey() {
        return getMessage();
    }

    public Object[] getArgs() {
        return args;
    }
}
