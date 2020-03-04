# Summary

The Membership Workspaces API is a representation of a given Workspace within Huddle.

## Warning

The Membership Workspace API is in Alpha

# Status

| **Operation**                                                             | **Status** |
| :------------------------------------------------------------------------ | :--------- |
| [Retrieving a workspace](WorkspaceNew#Retrieve-a-Workspace)               | Alpha      |
| [Retrieving user workspaces](WorkspaceNew#Retrieve-User-Workspaces)       | Alpha      |
| [Create a workspace](WorkspaceNew#Create-a-Workspace)                     | Alpha      |
| [Leave a workspace](WorkspaceNew#Leave-a-Workspace)                       | Alpha      |
| [Retrieving workspace managers](WorkspaceNew#Retrieve-Workspace-managers) | Alpha      |
| [Add workspace managers](WorkspaceNew#Add-Workspace-managers)             | Alpha      |
| [Remove workspace managers](WorkspaceNew#Remove-Workspace-managers)       | Alpha      |

# Operations

## Retrieve a Workspace

You can GET a given Workspace by its ID.

### Example

Example request, asking for the Workspace with ID 123:

```http
GET /workspaces/123 HTTP/1.1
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
  "links": [
    { "rel": "self", "href": "..." },
    { "rel": "parent", "href": "..." },
    { "rel": "leave", "href": "..." },
    { "rel": "teams", "href": "..." },
    { "rel": "managers", "href": "..." }
  ],
  "name": "My Important Workspace",
  "createdDate": "2014-07-04T14:13:57.447Z"
}
```

### Response Properties

| **Name**    | **Description**                    |
| :---------- | :--------------------------------- |
| name        | The name of the workspace          |
| createdDate | The date the workspace was created |

### Response Link relations

| **Name** | **Description**                                            | **Methods** |
| :------- | :--------------------------------------------------------- | :---------- |
| self     | The URI of this Workspace.                                 | GET         |
| parent   | The URI of the Account the Workspace belongs to.           | GET         |
| leave    | The URI to leave this Workspace.                           | GET         |
| teams    | The URI to request the list of Teams for the Workspace.    | GET         |
| managers | The URI to request the list of Managers for the Workspace. | GET         |

### Other Responses

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Actor is not an authorised user | 403 Forbidden    |
| Workspace does not exist        | 404 Not Found    |

## Retrieve User Workspaces

Gets all workspaces the authorised user has access to.

### Example

An example of a request to get all workspaces accessible to an authorised user.

#### Request

```http
GET /workspaces HTTP/1.1
Accept: application/json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

## Request Properties

There is no request body and therefore no request properties for this API endpoint.

#### Response

```http
HTTP/1.1 200 Ok
Content-Type: application/json
```

```json
{
    "links": [
        {"rel" : "self", "href" : "..."},
        {"rel" : "parent", "href" : "..."}
    ],
    "workspaces": [
        {
            "links": [
                ...

            ],
            "name": "Workspace 1",
            "createdDate": "2019-12-11T00:00:00.000Z"
        },
        {
            "links": [
                ...

            ],
            "name": "Workspace 2",
            "createdDate": "2019-12-10T00:00:00.000Z"
        }
    ]
}
```

## Response Properties

| **Name**   | **Description**                                                      |
| :--------- | :------------------------------------------------------------------- |
| workspaces | Individual links to each workspace the authorised user has access to |

### Response Link relations

See [Retrieving a workspace](WorkspaceNew#Retrieve-a-Workspace)

#### Other Responses

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource

| Case                        | Response         |
| :-------------------------- | :--------------- |
| Invalid authorization token | 401 Unauthorized |

## Create a Workspace

Workspaces can be created by account managers - or any account member if the account is configured to allow anyone to create workspaces.

The workspace creator will be added as a workspace manager of the new workspace by default.

### Example

#### Request

```http
POST /accounts/456/workspaces HTTP/1.1
Content-Type: application/json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```json
{
  "name": "My first workspace!",
  "description": "My first workspace description"
}
```

#### Response

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+json
Location: .../workspaces/12345
```

```json
{
  "links": [
    { "rel": "self", "href": "..." },
    { "rel": "parent", "href": "..." },
    { "rel": "leave", "href": "..." },
    { "rel": "teams", "href": "..." },
    { "rel": "managers", "href": "..." }
  ],
  "name": "My first workspace!",
  "description": "My first workspace description",
  "createdDate": "2019-05-04T14:13:57.447Z"
}
```

## Response Properties

| **Name**    | **Description**                    |
| :---------- | :--------------------------------- |
| name        | The name of the workspace          |
| description | The description of the workspace   |
| createdDate | The date the workspace was created |

#### Other Responses

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Account does not exist          | 404 Not Found    |
| Actor is not an authorised user | 403 Forbidden    |

### Create a Workspace Using Another Workspace As a Template

#### Request

```http
POST /accounts/456/workspaces HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```json
{
  "name": "My first workspace!",
  "description": "My first workspace description",
  "template": {
    "sourceWorkspace": "...accounts/456/workspaces/12345",
    "copyFolders": true,
    "copyDocuments": true,
    "copyTasks": true,
    "dueDateOfFirstTask": "2019-12-06",
    "copyTeams": true
  }
}
```
* dueDateOfFirstTask accepts date according to ISO 8601 format.

#### Response

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+json
Location: .../workspaces/12346
```

```json
{
  "links": [
    { "rel": "self", "href": "..." },
    { "rel": "parent", "href": "..." },
    { "rel": "leave", "href": "..." },
    { "rel": "teams", "href": "..." },
    { "rel": "managers", "href": "..." }
  ],
  "name": "My first workspace!",
  "createdDate": "2019-12-06T00:00:00.000Z"
}
```

## Response Properties

| **Name**    | **Description**                    |
| :---------- | :--------------------------------- |
| name        | The name of the workspace          |
| description | The description of the workspace   |
| createdDate | The date the workspace was created |

#### Other Responses

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Account does not exist          | 404 Not Found    |
| Actor is not an authorised user | 403 Forbidden    |

## Leave a Workspace

#### Request

```http
POST /workspaces/123/leave HTTP/1.1
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 202 Accepted
```

#### Other Responses

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource

| Case                        | Response         |
| :-------------------------- | :--------------- |
| Invalid authorization token | 401 Unauthorized |
| Workspace does not exist    | 404 Not Found    |

## Retrieve Workspace managers

You can GET all workspace managers and the metadata of the managers in a workspace.

### Example

Example request, asking for the Workspace managers from the Workspace with ID 123:

```http
GET /workspaces/123/managers HTTP/1.1
Content-Type: application/vnd.huddle.data+json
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
    { "rel" : "add-managers", "href" : "..." },
    { "rel" : "remove-managers", "href" : "..." },
    { "rel" : "first", "href" : "..." },
    { "rel" : "previous", "href" : "..." },
    { "rel" : "next", "href" : "..." }
  ],
  "managers" : [
    {
      "name" : "Peter Parker",
      "email" : "im_spiderman@huddle.com",
      "links" : [
            { "rel" : "self", "href" : "..." },
            { "rel" : "avatar", "href" : "..." },
            { "rel" : "alternate", "href": "..." }
      ]
    },
    ...
  ]
}
```

## Response Properties

| **Name** | **Description**                              |
| :------- | :------------------------------------------- |
| managers | The list of managers for the given workspace |

### Response Link relations

| **Property** | **Name**        | **Description**                                        | **Methods** |
| :----------- | :-------------- | :----------------------------------------------------- | :---------- |
|              | self            | The URI of the workspace managers collection.          | GET         |
|              | parent          | The URI of the Workspace that the managers belongs to. | GET         |
|              | add-managers    | The URI to add managers to the Workspace.              | POST        |
|              | remove-managers | The URI to remove managers from the Workspace.         | POST        |
|              | first           | The URI of the first page of managers.                 | GET         |
|              | previous        | The URI of the previous page of managers.              | GET         |
|              | next            | The URI of the next page of managers.                  | GET         |
| managers     | self            | The URI of the user                                    | GET         |
| managers     | avatar          | The URI of the user's avatar                           | GET         |
| managers     | alternate       | The URI of the user's profile                          | GET         |

### Other Responses

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Actor is not an authorised user | 403 Forbidden    |
| Workspace does not exist        | 404 Not Found    |

### Filters

Query string parameters are used to filter the managers in a workspace. Returns empty list of managers if no managers were found that match your query.

Request:

```http
GET /workpaces/123/managers?q=jon&pagesize=20&skip=0 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

| **Parameter** | **Default value** | **Additional notes**                                          |
| :------------ | :---------------- | :------------------------------------------------------------ |
| `q`           |                   | Match a workspace manager on `firstname`, `lastname`, `email` |
| `pagesize`    | `20`              |                                                               |
| `skip`        | `0`               |                                                               |

Response shape is the same as in [Retrieve Workspace Managers](WorkspaceNew#retrieve-workspace-managers)

## Add Workspace Managers

You can add managers to a workspace.

### Example

Example request to add workspace managers for the Workspace with ID 123:

```http
POST /workspaces/123/managers/add HTTP/1.1
Content-Type: application/json
Authorization: Bearer frootymcnooty/vonbootycherooty

{
  "links" : [
    { "rel" : "manager", "href" : "..." },
    ...
  ]
}
```

### Example response:

If successful, this method will return with a 200 OK status code. The response body will be the updated Workspace Manager collection. This response uses the [standard error codes](https://github.com/Huddle/huddle-apis/wiki/ErrorHandling) and returns [standard response headers](https://github.com/Huddle/huddle-apis/wiki/ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
Content-Location: /workspaces/123/managers
```

```json
{
  "links" : [
    { "rel" : "self", "href" : "..." },
    { "rel" : "parent", "href" : "..." },
    { "rel" : "add-managers", "href" : "..." },
    { "rel" : "remove-managers", "href" : "..." },
    { "rel" : "first", "href" : "..." },
    { "rel" : "previous", "href" : "..." },
    { "rel" : "next", "href" : "..." }
  ],
  "managers" : [
    {
      "name" : "Peter Parker",
      "email" : "im_spiderman@huddle.com",
      "links" : [
            { "rel" : "self", "href" : "..." },
            { "rel" : "avatar", "href" : "..." },
            { "rel" : "alternate", "href": "..." }
      ]
    },
    ...
  ]
}
```

## Response Properties

| **Name** | **Description**                                        |
| :------- | :----------------------------------------------------- |
| rel      | The relationship of the resource for the given context |
| href     | The URI of the specified resource                      |

### Other Responses

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Actor is not an authorised user | 403 Forbidden    |
| Workspace does not exist        | 404 Not Found    |
| User/s manager/s does not exist | 404 Not Found    |

## Remove Workspace Managers

You can remove managers from a workspace.

### Example

Example request for removing workspace managers from the workspace with ID 123:

```http
POST /workspaces/123/managers/remove HTTP/1.1
Content-Type: application/json
Authorization: Bearer frootymcnooty/vonbootycherooty

{
  "links" : [
    { "rel" : "manager", "href" : "..." },
    ...
  ]
}
```

### Example response:

If successful, this method will return with a 200 OK status code. The response body will be the updated Workspace Manager collection. This response uses the [standard error codes](https://github.com/Huddle/huddle-apis/wiki/ErrorHandling) and returns [standard response headers](https://github.com/Huddle/huddle-apis/wiki/ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
Content-Location: /workspaces/123/managers

{
  "links" : [
    { "rel" : "self", "href" : "..." },
    { "rel" : "parent", "href" : "..." },
    { "rel" : "add-managers", "href" : "..." },
    { "rel" : "remove-managers", "href" : "..." },
    { "rel" : "first", "href" : "..." },
    { "rel" : "previous", "href" : "..." },
    { "rel" : "next", "href" : "..." }
  ],
  "managers" : [
    {
      "name" : "Joseph Alligator",
      "email" : "joseph.alligator@huddle.org",
      "links" : [
            { "rel" : "self", "href" : "..." },
            { "rel" : "avatar", "href" : "..." },
            { "rel": "alternate", "href": "..." }
      ]
    },
    ...
  ]
}
```

## Response Properties

| **Name** | **Description**                                        |
| :------- | :----------------------------------------------------- |
| rel      | The relationship of the resource for the given context |
| href     | The URI of the specified resource                      |

### Other Responses

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Actor is not an authorised user | 403 Forbidden    |
| Workspace does not exist        | 404 Not Found    |
| User/s manager/s does not exist | 404 Not Found    |

## Retrieve Workspace users

You can GET all workspace users and their associated metadata.

### Example

Example request, asking for the Workspace users from the Workspace with ID 123:

```http
GET /workspaces/123/users HTTP/1.1
Content-Type: application/vnd.huddle.data+json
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
    { "rel" : "first", "href" : "..." },
    { "rel" : "previous", "href" : "..." },
    { "rel" : "next", "href" : "..." }
  ],
  "users" : [
    {
      "name" : "Peter Parker",
      "email" : "im_spiderman@huddle.com",
      "lastLogin" : "2020-03-03T00:00:00.000Z",
      "teams" : [
        {
          "name" : "Midtown High School",
          "links" : [
            { "rel" : "self", "href" : "..." },
          ]
        },
        {
          "name" : "Super Heroes",
          "links" : [
            { "rel" : "self", "href" : "..." },
          ]
        },
        ...
      ],
      "isWorkspaceManager" : "true",
      "links" : [
        { "rel" : "self", "href" : "..." },
        { "rel" : "avatar", "href" : "..." },
        { "rel" : "alternate", "href": "..." },
        { "rel" : "remove-from-workspace", "href": "..." },
        { "rel" : "remove-from-account", "href": "..." },
      ]
    },
    ...
  ]
}
```

## Response Properties

| **Name** | **Description**                              |
| :------- | :------------------------------------------- |
| users    | The list of users in the given workspace     |

### Response Link relations

| **Property** | **Name**                   | **Description**                                        | **Methods** |
| :----------- | :------------------------- | :----------------------------------------------------- | :---------- |
|              | self                       | The URI of the workspace managers collection.          | GET         |
|              | parent                     | The URI of the Workspace that the managers belongs to. | GET         |
|              | first                      | The URI of the first page of managers.                 | GET         |
|              | previous                   | The URI of the previous page of managers.              | GET         |
|              | next                       | The URI of the next page of managers.                  | GET         |
| users        | self                       | The URI of the user                                    | GET         |
| users        | avatar                     | The URI of the user's avatar                           | GET         |
| users        | alternate                  | The URI of the user's profile                          | GET         |
| users        | remove-from-workspace      | The URI to remove the user from this workspace         | POST        |
| users        | remove-from-account        | The URI to remove the user from this account           | POST        |


### Other Responses

| Case                            | Response         |
| :------------------------------ | :--------------- |
| Invalid authorization token     | 401 Unauthorized |
| Actor is not an authorised user | 403 Forbidden    |
| Workspace does not exist        | 404 Not Found    |

### Filters

Query string parameters are used to filter the users in a workspace. Returns empty list of users if no users were found that match your query.

Request:

```http
GET /workpaces/123/users?q=jon&pagesize=20&skip=0 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

| **Parameter** | **Default value** | **Additional notes**                                          |
| :------------ | :---------------- | :------------------------------------------------------------ |
| `q`           |                   | Match a workspace user on `firstname`, `lastname`, `email`    |
| `pagesize`    | `20`              |                                                               |
| `skip`        | `0`               |                                                               |

Response shape is the same as in [Retrieve Workspace Users](WorkspaceNew#retrieve-workspace-users)
