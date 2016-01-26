# OAuth #

Huddle use OAuth 2 for authentication on their APIs.

Full documentation on the OAuth flow and details on getting an API token are available at [Integrating Using OAuth](OAuth Integration)

All API examples assume that you have already been issued an API token from the OAuth server. Once you have received a token, you can use it by placing it in the header as follows:

```
GET /someresource HTTP/1.1
Authorization: OAuth2 some-long-token-string
```

If the token is not present, is malformed, or has expired, you will receive a 401 not authenticated. For information on refreshing your token or retrieving a new token, see the documentation at [Integrating Using OAuth](OAuth Integration)

# Automated Testing #
For developers using automated testing practices (which Huddle advocates) the OAuth flow can be difficult to use. Your tests need to store the authorization code for a known test user and request tokens with that code - as attempting to successfully login and authorize the caller with each test tends to result in fragile tests.

Of course this authorization code will expire after a year, which could cause your tests to break unexpectedly. For this scenario we do support the alternative of [password profile](PasswordProfile). Note that we do not support password profile for live environments only for test ones, and we will require you to use a separate client id for this. This is because storing user passwords is not safe.
