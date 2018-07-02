# Summary
Actions API is for retriveing the status, details and assignment status of actions (File Requests, To Do's, and approvals). e.g. An approval with multiple assignees will return one record with the file name, mimetype, and other details along with status of each assignee.

# Status #
| **Operation**                                                         | **Status** |
|:----------------------------------------------------------------------|:-----------|
|[Retrieve the actions overview collection](#retrieve-actions-overview) |      Alpha |
|[Retieve the actions overview stats](#retrieve-actions-stats)      |      Alpha |

# Operations

## Retrieve actions overview
This endpoint returns the title, type, status, target, due date, and assignments of all Tasks in a [Workspace](Workspace).

### Filters ###
Filters are query string parameters that are used to filter the actions that are returned in the overview, e.g.
```http
GET /actions/workspace/123?type=all&createdby=123,456&assignedto=me&status=notstarted,inprogress&sort=desc&page=1
```

| **Parameter** | **Default value** | **Additional notes**                                                           |
|:--------------|:------------------|:-------------------------------------------------------------------------------|
|`type`         |             `all` | Available fields: `all`, `filerequest`, `todo`, `approval`                     |
|`createdby`    |                   | Comma separated list of user ids, e.g. `123,456,789`                           |
|`assignedto`   |             `any` | Available fields: `me`, `none`, `any`, or a comma separated list of user ids, e.g. `123,456,789`   | 
|`status`       |             `any` | Available fields: `any`, `notstarted`,`inprogress`, or `complete`              |
|`sort`         |           `desc`  | Due date `desc` or `asc`. No due date is considered to be end of time.         |
|`page`         |               `1` | 

### Link relations ###
| **Name** | **Description**                       | **Methods** |
|:---------|:--------------------------------------|:------------|
| `self`   | The current URI of this overview.     |        `GET`|
| `parent` | The URI of the [Workspace](Workspace).|        `GET`|

### Example
In this example, we request the workspace overview for workspace 123

#### Request
```http
GET /actions/workspace/123?type=all&status=inprogress HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty 
```

#### Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
    "overview": [
        {
            "title": "The name of the File Request task",
            "status": "InProgress",
            "type": "FileRequest",
            "target": {
                "type": "Folder",
                "links": [
                    { "rel": "self", "href": "..." },
                    { "rel": "parent", "href": "..." }
                ]
            },
            "dueDate": "Thu, 28 June 2018 12:34:56 GMT",
            "assignments": [
                {
                    "status": "InProgress",
                    "assignees": [
                        {
                            "displayName": "Andrew",
                            "links": [
                                { "rel": "self", "href": "..." },
                                { "rel": "avatar", "href": "..." },
                                { "rel": "alternate", "href": "..." }
                            ]
                        }, 
                        {
                            "displayName": "Wing",
                            "links": [
                                { "rel": "self", "href": "..." },
                                { "rel": "avatar", "href": "..." },
                                { "rel": "alternate", "href": "..." }
                            ]
                        }
                    ],
                }
            ],
            "links": [
                { "rel": "self", "href": "..." },
                { "rel": "parent", "href": "...", "title": "..." }
            ]
        },
        {
            "title": "Name of the document without file extension",
            "extension": ".doc",
            "status": "InProgress",
            "type": "Approval",
            "target": {
                "mimeType": "application/msword",              
                "type": "Document",
                "links": [
                    { "rel": "self", "href": "..." },
                    { "rel": "parent", "href": "..." }
                ]
            },
            "dueDate": "Fri, 29 June 2018 12:34:56 GMT",
            "assignments": [
                {
                    "status": "Complete",
                    "assignees": [
                        {
                            "displayName": "Jonny",
                            "links": [
                                { "rel": "self", "href": "..." },
                                { "rel": "avatar", "href": "..." },
                                { "rel": "alternate", "href": "..." }
                            ]
                        }
                    ],
                }, {
                    "status": "InProgress",
                    "assignees": [
                        {
                            "displayName": "George",
                            "links": [
                                { "rel": "self", "href": "..." },
                                { "rel": "avatar", "href": "..." },
                                { "rel": "alternate", "href": "..." }
                            ]
                        }
                    ],
                }
            ]
        }
    ],
    "links": [
        { "rel": "self", "href": "..." },
        { "rel": "parent", "href": "..." }
    ]
}
```

### Error Responses ###

| **Case**                              | **Response Code** | **Error Code**               |
|:--------------------------------------|:------------------|:------------------------------|
| User is not a member of the workspace | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                   | `403 Forbidden`   | `Workspace Locked`            |
| Workspace is deleted                  | `404 Not Found`   | `WorkspaceDeleted`            |

## Retrieve the actions overview stats
This endpoint returns totals for not started, in progress, and completed Tasks in a [Workspace](Workspace).

### Filters ###
Filters are query string parameters that are used to filter the Tasks that are returned in the overview, e.g.
```http
GET /actions/workspace/123/stats?type=all&createdby=123,456&assignedto=me&status=NotStarted,InProgress
```

| **Parameter** | **Default value** | **Additional notes**                                                           |
|:--------------|:------------------|:-------------------------------------------------------------------------------|
|`type`         |             `all` | Available fields: `all`, `filerequest`, `todo`, `approval`                     |
|`createdby`    |                   | Comma separated list of user ids, e.g. `123,456,789`                           |
|`assignedto`   |             `any` | Available fields: `me`, `none`, `any`, or a comma separated list of user ids, e.g. `123,456,789` | 
|`status`       |             `any` | Available fields: `any`, `notstarted`,`inprogress`, or `complete`              |


### Link relations ###
| **Name** | **Description**                       | **Methods** |
|:---------|:--------------------------------------|:------------|
| `self`   | The current URI of this overview.     |        `GET`|
| `parent` | The URI of the [Workspace](Workspace).|        `GET`|

### Example
In this example, we request the actions overview summary for workspace 123

#### Request
```http
GET /actions/workspace/123/stats?type=all&status=any HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty 
```

#### Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
    "counts": {
        "fileRequest": 0,
        "todo": 0,
        "approval" : 0
    },
    "links": [
        { "rel": "self", "href": "..." },
        { "rel": "parent", "href": "..." }
    ]
}
```

### Error Responses ###

| **Case**                              | **Response Code** | **Error Code**               |
|:--------------------------------------|:------------------|:------------------------------|
| User is not a member of the workspace | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                   | `403 Forbidden`   | `Workspace Locked`            |
| Workspace is deleted                  | `404 Not Found`   | `WorkspaceDeleted`            |
