package com.aeromaint.exception;

/** The requested object does not exist. Returned as 404 Not Found. */
public class NotFoundException extends ApiException {
    public NotFoundException(String messageKey, Object... args) {
        super(messageKey, args);
    }
}
