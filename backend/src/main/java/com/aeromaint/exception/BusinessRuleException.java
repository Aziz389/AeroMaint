package com.aeromaint.exception;

/**
 * The request is valid but breaks a business rule
 * (invalid status transition, duplicate username, zone still has equipment...).
 * Returned as 409 Conflict.
 */
public class BusinessRuleException extends ApiException {
    public BusinessRuleException(String messageKey, Object... args) {
        super(messageKey, args);
    }
}
