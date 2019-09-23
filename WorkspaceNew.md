# Summary

The Membership Workspaces API is a representation of a given Workspace within Huddle.

## Warning ##

The Membership Workspace API is in Alpha

# Status

| **Operation** | **Status** |
|:--------------|:-----------|
|[Retrieving a workspace](WorkspaceNew#Retrieve-a-Workspace)|Alpha |
|[Create a workspace](WorkspaceNew#Create-a-Workspace)      |Alpha |
|[Leave a workspace](WorkspaceNew#Leave-a-Workspace)        |Alpha |

# Operations

## Retrieve a Workspace

You can GET a given Workspace by its ID.

### Example

Example request, asking for the Workspace with ID 123:

```http
GET /membership/workspaces/123 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

Example response:

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
  "links" : [
    { "rel" : "self", "href" : "..." },
    { "rel" : "parent", "href" : "..." },
    { "rel" : "leave", "href" : "..." },
    { "rel" : "teams", "href" : "..." }
  ],
  "name" : "My Important Workspace",
  "createdDate" : "2014-07-04T14:13:57.447Z",
}
```

## Response Properties ##

| **Name**    | **Description**                    |
|:------------|:-----------------------------------|
| name        | The name of the workspace          |
| createdDate | The date the workspace was created |

### Response Link relations

| **Name** | **Description** | **Methods** |
|:---------|:-------------------------------------------------------|:------------|
| self     | The URI of this Workspace.                             | GET         |
| parent   | The URI of the Account the Workspace belongs to.       | GET         |
| leave    | The URI to leave this Workspace.                       | GET         |
| teams    | The URI to request the list of Teams for the Workspace.| GET         |

### Other Responses

|Case                                                                 |Response        |
|:--------------------------------------------------------------------|:---------------|
|Invalid authorization token                                          |401 Unauthorized|
|Actor is not a workspace member or Account Manager or Company Manager|403 Forbidden   |
|Workspace does not exist                                             |404 Not Found   |

## Create a Workspace

Workspaces can be created by account managers - or any account member if the account is configured to allow anyone to create workspaces.

The workspace creator will be added as a workspace manager of the new workspace by default.

### Example

#### Request ####

```http
POST /membership/accounts/456/workspaces HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```json
{
    "name": "My first workspace!"
}
```

#### Response ####

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+json
Location: .../membership/workspaces/12345
```

```json
{
  "links" : [
    { "rel" : "self", "href" : "..." },
    { "rel" : "parent", "href" : "..."},
    { "rel" : "leave", "href" : "..." },
    { "rel" : "teams", "href" : "..." }
  ],
  "name" : "My first workspace!",
  "createdDate" : "2019-05-04T14:13:57.447Z",
}
```

## Request Properties ##

| **Name** | **Description**           |
|:---------|:--------------------------|
| name     | The name of the workspace |

#### Other Responses ####

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource

|Case                                                         |Response     |
|:------------------------------------------------------------|:------------|
|Actor is not permitted to create a workspace in this account |403 Forbidden|

## Leave a Workspace ##

#### Request ####

```http
POST /workspaces/123/leave HTTP/1.1
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response ####

```http
HTTP/1.1 202 Accepted
```

#### Other Responses ####

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource

|Case                                             |Response       |
|:------------------------------------------------|:--------------|
| Workspace not found                             | 404 Not Found |
