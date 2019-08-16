## Summary

The Membership Users API is a representation of a given User within Huddle

## Beta warning

The Membership Users API is in Alpha

## Status

| **Operation**                             | **Status** |
|:------------------------------------------|------------|
| [Retrieving a User](#retieving-a-user)    | Alpha      |
| [Updating User Profile](#updating-a-user) | Alpha      |

## Operations

### Retrieving a User

Request:

```http
GET /users/123 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

Response:

```http
HTTP/1.1 200 OK
```

```json
{
    "links": [
        { "rel" : "self", "href": "/users/123" },
        { "rel" : "update", "href": "/users/123/editable" }
    ],
    "user":{
        "firstName": "Joe",
        "lastName": "Bloggs",
        "email": "joe.bloggs@huddle.docs",
        "company": "Huddle",
        "role": "Document Writer",
        "aboutMe": "Some interesting information about me",
        "secondaryEmail": "joe.bloggs@personaldomain.com",
        "address": "Joe's Desk, Joes's Office, Joe's town...",
        "telephone": "01234 567890",
        "fax": "09876 543210",
        "mobile": "07712 345678",
        "status": "Active"
    }
}
```

**NB**
Any fields with null values will be omitted in the response. For example:

```json
{
    "links": [
        { "rel" : "self", "href": "/users/123" },
        { "rel" : "update", "href": "/users/123/editable" }
    ],
    "user":{
        "firstName": "Joe",
        "lastName": "Bloggs",
        "email": "joe.bloggs@huddle.docs",
        "company": "Huddle",
        "status": "Active"
    }
}
```

Response Properties:

| **Name** | **Description**                                            |
|:---------|:-----------------------------------------------------------|
| WIP      | WIP                                                        |

Response Link Relations:

| **Name** | **Description**                                                                                          | **Methods** |
|:---------|:---------------------------------------------------------------------------------------------------------|:------------|
| self     | The URI of this User Profiles editable fields                                                            | GET         |
| update   | If you have permission, the URI to get editable fields to [Update a User Profile](#update-a-user-profile)| GET         |
| update   | If you have permission, the URI to [Update a User Profile](#update-a-user-profile)                       | PUT         |

Other Responses:

| **Name**                        | **Response**     |
|:--------------------------------|:-----------------|
| Invalid authorization token     | 401 Unauthorized |
| User does not exist             | 404 Not Found    |

### Updating a User

Updating a User Profile has two stages. The first is retrieve which User fields are editable, and second is to update all of those fields.

#### Retrieve editable User Profile fields

##### *Retrieve Example*

The following example requests User Profile editable fields for User with Id 123.

Request:

```http
GET /users/123/editable HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

Response:

```http
HTTP/1.1 200 OK
```

```json
{
    "links": [
        { "rel" : "self", "href": "/users/123/editable" },
        { "rel" : "parent", "href": "/users/123" },
        { "rel" : "update", "href": "/users/123/editable" }
    ],
    "user":{
        "firstName": "Joe",
        "lastName": "Bloggs",
        "email": "joe.bloggs@huddle.docs",
        "company": "Huddle",
        "role": "Document Writer",
        "aboutMe": "Some interesting information about me",
        "secondaryEmail": "joe.bloggs@personaldomain.com",
        "address": "Joe's Desk, Joes's Office, Joe's town...",
        "telephone": "01234 567890",
        "fax": "09876 543210",
        "mobile": "07712 345678"
    }
}
```

Response Properties:

| **Name** | **Description**                                            |
|:---------|:-----------------------------------------------------------|
| user     | The editable fields for the user, and their current values |

Response Link Relations:

| **Name** | **Description**                                                                   | **Methods** |
|:---------|:----------------------------------------------------------------------------------|:------------|
| self     | The URI of this User Profiles editable fields                                     | GET         |
| parent   | The URI of this User resource                                                     | GET         |
| update   | If you have permission, the URI to [Update a User Profile](#update-a-user-profile)| PUT         |

Other Responses:

| **Name**                                     | **Response**     |
|:-------------------------------------------- |:-----------------|
| First name, last name, or Email not supplied | 400 Bad Request  |
| Invalid authorization token                  | 401 Unauthorized |
| Actor is not the User requested              | 403 Forbidden    |
| User does not exist                          | 404 Not Found    |
| Users email is already in use                | 409 Conflict     |

#### Update a User Profile

##### *Update Example*

The following example updates a User Profile for User with Id 123.

Request:

```http
PUT /users/123/editable HTTP/1.1
Accept: application/vnd.huddle.data+json
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty

{
    "firstName": "Joe",
    "lastName": "Bloggs",
    "email": "joe.bloggs@huddle.docs",
    "company": "Huddle - Development",
    "role": "Document Writer",
    "aboutMe": "Some interesting information about me",
    "secondaryEmail": "joe.bloggs@personaldomain.com",
    "address": "Joe's Desk, Joes's Office, Joe's town...",
    "telephone": "01234 567890",
    "fax": "09876 543210",
    "mobile": "07712 345678"
}
```

Response:

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
Content-Location: /users/123

{
    links: [
        { "rel" : "self", "href": "/users/123" },
        { "rel" : "update", "href": "/users/123/editable" }
    ],
    "user": {
        "firstName": "Joe",
        "lastName": "Bloggs",
        "email": "joe.bloggs@huddle.docs",
        "company": "Huddle - Development",
        "role": "Document Writer",
        "aboutMe": "Some interesting information about me",
        "secondaryEmail": "joe.bloggs@personaldomain.com",
        "address": "Joe's Desk, Joes's Office, Joe's town...",
        "telephone": "01234 567890",
        "fax": "09876 543210",
        "mobile": "07712 345678"
    }
}
```

Response Properties:

| **Name** | **Description**   |
|:---------|:------------------|
| user     | The User resource |

Response Link Relations:

| **Name** | **Description**                                                                    | **Methods** |
|:---------|:-----------------------------------------------------------------------------------|:------------|
| self     | The URI of this User resource                                                      | GET         |
| update   | If you have permission, the URI to [Update a User Profile](#update-a-user-profile) | GET         |

Other Responses:

| **Name**                        | **Response**     |
|:--------------------------------|:-----------------|
| Empty required fields           | 400 Bad Request  |
| Invalid authorization token     | 401 Unauthorized |
| Actor is not the User requested | 403 Forbidden    |
| User does not exist             | 404 Not Found    |
| Email already in use            | 409 Conflict     |
