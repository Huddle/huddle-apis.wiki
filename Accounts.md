# Summary

The Membership Accounts API is a representation of a given Account within Huddle.

# Table of contents

| **Operation**                                                           |
| :---------------------------------------------------------------------- |
| [Remove a user from an account](Accounts#Remove-a-user-from-an-account) |

# Operations

## Remove a user from an account

You can get the required URL from [Retrieve workspace users](WorkspaceNew#retrieve-workspace-users) response link for `remove-from-account`

### Example

Example request, asking to remove a user from an account:

```http
DELETE /accounts/123/users/456 HTTP/1.1
Authorization: Bearer frootymcnooty/vonbootycherooty
```

Example response:

```http
HTTP/1.1 204 No Content
```

### Other Responses

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Actor is not an authorised user | 403 Forbidden    |
| Account does not exist          | 404 Not Found    |
