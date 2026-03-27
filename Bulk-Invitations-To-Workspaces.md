# Summary

Bulk invitations add people to **teams in a workspace** via the Membership API. The POST URL is on the workspace; team targets are supplied as `parent` links and must belong to that workspace.

# Operations

## Create Invitation(s)

To create invitations, POST a collection of email addresses, at least one team link (`rel` **`parent`**), a **`message`** (required, non-null, max **2500** characters), and **`isDefaultMessage`**.

The response returns one entry per supplied email. **`accepted`**: `false` means an invite email was sent (new / pending); `true` means an existing company member was added to the teams and a **member** summary may be included.

Existing Huddle users only receive the message when **`isDefaultMessage`** is **`false`**.

#### Request

```http
POST .../membership/workspaces/123/invitations HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```json
{
  "links": [{
    "rel": "parent",
    "href": "..."
  }],
  "emails": ["newuser@huddle.com", "existinguser@huddle.com"],
  "message": "Hello!",
  "isDefaultMessage": false
}
```

In the examples, `newuser@huddle.com` has never used Huddle before and `existinguser@huddle.com` is already a member of a company in Huddle.

#### Response

**`202 Accepted`** with a body listing each email and acceptance state.

```http
HTTP/1.1 202 Accepted
Content-Type: application/vnd.huddle.data+json
```

```json
{
  "invitations": [
    {
      "email": "newuser@huddle.com",
      "accepted": false
    },
    {
      "email": "existinguser@huddle.com",
      "accepted": true,
      "member": {
        "links": [
          { "rel": "self", "href": "..." },
          { "rel": "delete", "href": "..." },
          { "rel": "company", "href": "..." },
          { "rel": "user", "href": "..." },
          { "rel": "avatar", "href": "..." },
          { "rel": "profile", "href": "..." },
          { "rel": "edit", "href": "..." }
        ],
        "displayName": "Existing User",
        "firstName": "Existing",
        "lastName": "User",
        "emailAddress": "existinguser@huddle.com",
        "role": "Founder",
        "internal": true,
        "companyManager": false,
        "lastLoginDate": "2013-04-04T23:50:34Z"
      }
    }
  ]
}
```

`member.links` can vary (for example **`edit`** is only present when the authenticated user is the same as the member’s user). **`companyManager`** may appear on the member when applicable.

### Invalid / non-whitelisted emails

#### Request

```http
POST .../membership/workspaces/123/invitations HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```json
{
  "links": [{
    "rel": "parent",
    "href": "..."
  }],
  "emails": ["invalid.email", "nonallowlisted@huddle.com", "inviter@huddle.com", "valid@huddle.com"],
  "message": "Hello!",
  "isDefaultMessage": true
}
```

#### Response

```http
HTTP/1.1 400 Bad Request
Content-Type: application/vnd.huddle.data+json
```

```json
{
  "links": [
    {
      "rel": "companyManager",
      "href": "..."
    }
  ],
  "emails": [
    {
      "value": "invalid.email",
      "reason": "Invalid"
    },
    {
      "value": "nonallowlisted@huddle.com",
      "reason": "NotInWhitelist"
    },
    {
      "value": "inviter@huddle.com",
      "reason": "SelfInvited"
    }
  ]
}
```

`links` with **`companyManager`** is only present when a company manager user id is available for the workspace’s company.

#### Other Responses

| Case | Response |
|:-----|:---------|
| Any of the teams do not exist | `400 Bad Request` |
| Teams are not all in the workspace for this invitations URL | `400 Bad Request` |
| Any email is not valid (RFC) | `400 Bad Request` |
| Any email is not on the company allowlist / whitelist | `400 Bad Request` |
| Actor invited themselves | `400 Bad Request` |
| Missing / null message, no team links resolved, or message over 2500 characters | `400 Bad Request` |
| Invalid authorization token | `401 Unauthorized` |
| Actor is not allowed to invite (e.g. not workspace manager / company manager / team member as required by policy) | `403 Forbidden` |
| Workspace does not exist | `404 Not Found` |
| Actor not in the same company as the workspace | `404 Not Found` |
