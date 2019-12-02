# Summary
Tasks represent work items to be completed by an arbitrary set of assignees. A File Request is a Task that is linked to a Folder location.

To add or remove assignees, once a task is created, see [Task Assignments](https://github.com/Huddle/huddle-apis/wiki/TaskAssignments).

To add or remove attachments, once a task is created, see [Task Attachments](https://github.com/Huddle/huddle-apis/wiki/TaskAttachments).

To add or remove comments, once a task is created, see [Task Comments](https://github.com/Huddle/huddle-apis/wiki/TaskComments).

# Status #
| **Operation**                                                                                       |
|:----------------------------------------------------------------------------------------------------|
| [Retrieve a file request](#retrieve-a-file-request)                                                 |
| [Retrieve all file requests in a workspace](#retrieve-all-file-requests-in-a-workspace)             |
| [Retrieve all file requests for the current user](#retrieve-all-file-requests-for-the-current-user) |
| [Retrieve workspace task stats](#retrieve-workspace-task-stats)                                     |
| [Create a file request](#create-a-file-request)                                                     |
| [Create a Task (Todo)](#create-a-task-todo)                                                         |
| [Edit a file request](#edit-a-file-request)                                                         |
| [Edit a To-Do](#edit-a-to-do)                                                                       |
| [Update Task Status](#update-task-status)                                                           |
| [Export tasks to CSV](#export-tasks-to-csv)                                                        |
| [Delete a file request](#delete-a-file-request)                                                     |
| [Restore a file request](#restore-a-file-request)                                                   |

# Operations

## Retrieve a file request

### Link relations ###
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Task.                                |       `GET` |
| `alternate` | The Web URI of the Task.                         |       `GET` |
| `parent` | The URI of the [Workspace](Workspace).              |       `GET` |
| `destination-folder` | The URI of the [Destination Folder](Folder). |  `GET` |
| `edit`   | The URI to edit the Task.                           |       `PUT` |
| `delete` | The URI to delete the Task.                         |    `DELETE` |
| `audit-trail` | The URI of the Task's audit trail.             |       `GET` |
| `comments` | The URI of the Task's comments.                 | `GET`, `POST` |
| `attachments` | The URI of the Task's attachments.           | `GET`, `POST` |
| `assignments` | The URI of the Task's assignments.           | `GET`, `POST` |

### Example

#### Request
```http
GET /tasks/12345 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<task title="A new task" type="FileRequest">
    <link rel="self" href="..."/>
    <link rel="alternate" href="..." type="text/html"/>
    <link rel="parent" href="..." title="..."/>
    <link rel="destination-folder" href="..."/>
    <link rel="edit" href="..."/>
    <link rel="delete" href="..."/>
    <link rel="audit-trail" href="..."/>
    <link rel="comments" href="..." count="2"/>
    <link rel="attachments" href="..." count="2" latestUpdatedDate="2011-05-05T09:48:35.1577000Z"/>
    <link rel="assignments" href="..." count="2"/>
    <created>2011-05-05T09:48:35.0151000Z</created>
    <updated>2011-05-05T09:48:35.1577000Z</updated>
    <dueDate>2011-05-10T00:00:00Z</dueDate>
    <completed>2011-05-10T09:48:35.0151000Z</completed>
    <status>NotStarted</status>
    <actor name="Peter Gibson" email="peter.gibson@example.com" rel="owner">
        <link rel="self" href="..."/>
        <link rel="avatar" href="..." type="image/jpeg"/>
        <link rel="alternate" href="..." type="text/html"/>
    </actor>
    <actor name="Barry Potter" email="barry.potter@example.com" rel="completed-by">
        <link rel="self" href="..."/>
        <link rel="avatar" href="..." type="image/jpeg"/>
        <link rel="alternate" href="..." type="text/html"/>
    </actor>
</task>
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Task does not exist                                   |   `404 Not Found` |                `TaskNotFound` |
| Task is deleted                                       |   `404 Not Found` |                `TaskDeleted` |
| User is not a member of the Workspace                |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is deleted                                  | `404 Not Found` |                    `WorkspaceDeleted` |

---

## Retrieve all file requests in a workspace
This endpoint returns all the tasks in a [Workspace](Workspace).

### Filters ###
Filters are query string parameters that are used to filter the tasks in your workspace, e.g.
```http
GET /tasks/workspace/123?pagesize=50&destinationfolderid=123&skip=50&sort=title,asc&earliestduedate=2016-08-13&latestduedate=2016-09-01&statuses=NotStarted,Complete
```

| **Parameter** | **Default value**                     | **Additional notes** |
|:--------------|:--------------------------------------|:---------------------|
| `pagesize`    | `50`                  | Minimum value: 1; Maximum value: 500 |
| `skipitems`   | `0`                                   |                      |
| `sort`        | `duedate,desc` | Available fields: `title`, `startdate`, `duedate`, `status`, `latestattachmentdate`, `updateddate`; Available directions: `asc`, `desc` |
| `destinationfolderid`    | | Single integer id |
| `earliestduedate` | | Expected date format is `YYYY-MM-DD`, e.g. `2016-08-13` |
| `latestduedate` |   | Expected date format is `YYYY-MM-DD`, e.g. `2016-08-13` |
| `attacheddocuments` | | `none`, `any`, or a comma separated list of document ids, e.g. `10,20,30` |
| `assignedtousers` | | `me`, `none`, `any`, or a comma separated list of user ids, e.g. `10,20,30` |
| `createdbyusers` | | Comma separated list of user ids, e.g. `10,20,30` |
| `statuses`    | | Comma separated list of statuses. Available statuses: `NotStarted`, `InProgress`, `Complete` |
|`title` || Tasks with titles containing the text. Empty strings turn the filter off |

All filters are disabled by default.
If there are more tasks than the current page size, the link collection will contain a `next` link.
If there are one or more previous pages, the link collection will return a `prev` and a `first` link.
Use these links to navigate between pages.

### Link relations ###
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Task collection.                     |       `GET` |
| `parent` | The URI of the [Workspace](Workspace).              |       `GET` |
| `stats`  | The URI of the [Workspace stats](#retrieve-workspace-task-stats), using the specified filters. | `GET` |
| `current`| The URI of the current page, using the specified sort order and filters. | `GET` |
| `first`  | The URI of the first page, using the specified sort order and filters. | `GET` |
| `next`   | The URI of the next page, using the specified sort order and filters. | `GET` |
| `prev`   | The URI of the previous page, using the specified sort order and filters. | `GET` |
| `create` | The URI to create Tasks                             |      `POST` |
| `bulk-create` | The URI to bulk create Tasks                   |      `POST` |
| `bulk-edit` | The URI to bulk edit Tasks                       |      `POST` |

### Example

#### Request
```http
GET /tasks/workspace/123 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<tasks>
    <link rel="self" href="..." />
    <link rel="parent" href="..."/>
    <link rel="current" href="..." />
    <link rel="first" href="..." />
    <link rel="prev" href="..." />
    <link rel="next" href="..." />
    <link rel="create" href="..." />
    <link rel="bulk-create" href="..." />
    <link rel="bulk-edit" href="..." />
    <items>
        <task title="A new task" type="FileRequest">
            <link rel="self" href="..."/>
            ... other task elements ...
        </task>
    </items>
</tasks>
```

```http
HTTP/1.1 200 OK
Content-Type: application/json
```
```json
{
  "links": [
    { "rel": "self", "href": "..." },
    { "rel": "parent", "href": "..." },
    { "rel": "current", "href": "..." },
    { "rel": "create", "href": "..." }
  ],
  "tasks": [
    {
      "title": "A new approval",
      "type": "Approval",
      "links": [
        { "rel": "self", "href": "..." },
        { "rel": "parent", "href": "...", "title": "..."      },
        { "rel": "audit-trail", "href": "..." },
        { "rel": "comments", "href": "...", "count": 0 },
        { "rel": "attachments", "href": "...", "count": 0 },
        { "rel": "assignments", "href": "...", "count": 1 },
        { "rel": "edit", "href": "..." },
        { "rel": "update-status", "href": "..." },
        { "rel": "delete", "href": "..." },
        { "rel": "destination-folder", "href": "..." }
      ],
      "actors": [ "..." ],
      "status": "NotStarted",
      "created": "Thu, 18 May 2017 12:54:53 GMT",
      "updated": "Thu, 18 May 2017 12:54:53 GMT",
      "dueDate": "Thu, 18 May 2017 00:00:00 GMT",
      "document":
      {
        "title": "Image-tif-large",
        "contentType": "image/tiff",
        "links": [
           { "rel": "self", "href": "https://my.huddle.bb2/apigateway/files/documents/109961" },
           { "rel": "alternate", "href": "https://my.huddle.bb2/workspaces/120980/files/109961", "type": "text/html" }
         ],
         "workspace":
         {
           "title": "Rebel Alliance",
           "links": [
             { "rel": "self", "href": "https://my.huddle.bb2/apigateway/workspaces/120980" },
             { "rel": "alternate", "href": "https://my.huddle.bb2/workspace/120980", "type": "text/html" }
           ]
         }
       }
     }
  ]
}
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is deleted                                  |   `404 Not Found` |              `WorkspaceDeleted` |

---

## Retrieve all file requests for the current user
This endpoint returns all the tasks visible to the current [User](User),
regardless of [Workspace](Workspace).

### Filters ###
Filters are query string parameters that are used to filter the tasks in your workspace, e.g.
```http
GET /tasks?pagesize=50&skip=50&sort=title,asc&earliestduedate=2016-08-13&latestduedate=2016-09-01&statuses=NotStarted,Complete
```

| **Parameter** | **Default value**                     | **Additional notes** |
|:--------------|:--------------------------------------|:---------------------|
| `pagesize`    | `50`                  | Minimum value: 1; Maximum value: 500 |
| `skipitems`   | `0`                                   |                      |
| `sort`        | `duedate,desc` | Available fields: `title`, `startdate`, `duedate`, `status`, `latestattachmentdate`, `updateddate`; Available directions: `asc`, `desc` |
| `earliestduedate` | | Expected date format is `YYYY-MM-DD`, e.g. `2016-08-13` |
| `latestduedate` |   | Expected date format is `YYYY-MM-DD`, e.g. `2016-08-13` |
| `attacheddocuments` | | `none`, `any`, or a comma separated list of document ids, e.g. `10,20,30` |
| `assignedtousers` | | `me`, `none`, `any`, or a comma separated list of user ids, e.g. `10,20,30` |
| `createdbyusers` | | Comma separated list of user ids, e.g. `10,20,30` |
| `statuses`    | | Comma separated list of statuses. Available statuses: `NotStarted`, `InProgress`, `Complete` |
|`title` || Tasks with titles containing the text. Empty strings turn the filter off |

All filters are disabled by default.
If there are more tasks than the current page size, the link collection will contain a `next` link.
If there are one or more previous pages, the link collection will return a `prev` and a `first` link.
Use these links to navigate between pages.

### Link relations ###
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Task collection.                     |       `GET` |
| `parent` | The URI of the [User](User).                        |       `GET` |
| `current`| The URI of the current page, using the specified sort order and filters. | `GET` |
| `first`  | The URI of the first page, using the specified sort order and filters. | `GET` |
| `next`   | The URI of the next page, using the specified sort order and filters. | `GET` |
| `prev`   | The URI of the previous page, using the specified sort order and filters. | `GET` |

### Example

#### Request
```http
GET /tasks HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<tasks>
    <link rel="self" href="..." />
    <link rel="parent" href="..."/>
    <link rel="current" href="..." />
    <link rel="first" href="..." />
    <link rel="prev" href="..." />
    <link rel="next" href="..." />
    <items>
        <task title="A new task" type="FileRequest">
            <link rel="self" href="..."/>
            ... other task elements ...
        </task>
    </items>
</tasks>
```

---

## Retrieve workspace task stats

This endpoint returns task statistics of the selected [Workspace](Workspace).

### Filters ###
This endpoint supports the same filters as the [Retrieve all file requests in a workspace](#retrieve-all-file-requests-in-a-workspace) endpoint.

### Link relations ###
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Workspace stats.                     |       `GET` |
| `parent` | The URI of the [Tasks in the Workspace collection](#retrieve-all-file-requests-in-a-workspace). | `GET` |

### JSON Example

#### Request
```http
GET /tasks/workspace/123/stats?type=filerequest HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
  "counts": {
    "notStarted": {
      "total": 100,
      "late": 12
    },
    "inProgress": {
      "total": 100,
      "late": 50
    },
    "complete": {
      "total": 1337
    }
  },
  "links":
    [{
        "rel": "self",
        "href": "..."
    }, {
        "rel": "parent",
        "href": "..."
    }]
}
```

### XML Example

#### Request
```http
GET /tasks/workspace/123/stats?type=filerequest HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```

```xml
<workspaceStats>
    <link rel="self" href="..." />
    <link rel="parent" href="..."/>
    <counts>
        <notStarted total="100" late="12">
        <inProgress total="100" late="50">
        <complete total="1337">
    </counts>
</workspaceStats>
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is deleted                                  |   `404 Not Found` |              `WorkspaceDeleted` |

---

## Create an approval

### Example

#### Request
```http
POST /tasks/workspace/123 HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "type": "approval",
  "status": "InProgress",
  "dueDate": "2011-05-10",
  "documentContentVersion": 123
  "links":
    [{
        "rel": "document",
        "href": "...",
     },
     {
        "rel": "assignee",
        "href": "..."
    }]
}
```

#### Response
If successful, this method will return an empty response with a Created status code
and a `Location` header containing the URI of the created task.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 201 Created
Location: /tasks/12345
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------|-------------------|---------------------------------|
| Title is missing or empty                 | `400 Bad Request` |                       `Invalid` |
| Status is missing or empty                | `400 Bad Request` |                       `Invalid` |
| Destination Folder URI is malformed       | `400 Bad Request` |                       `Invalid` |
| Any date is malformed                     | `400 Bad Request` |                       `Invalid` |
| User is not a member of the Workspace     |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                       |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                     |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                      |  `404 Not Found ` |              `WorkspaceDeleted` |

---

## Create a file request

### Example

#### Request
```http
POST /tasks/workspace/123 HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "title": "A new task",
  "status": "NotStarted",
  "dueDate": "2011-05-10",
  "links":
    [{
        "rel": "destination-folder",
        "href": "..."
    }]
}
```

#### Response
If successful, this method will return an empty response with a Created status code
and a `Location` header containing the URI of the created task.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 201 Created
Location: /tasks/12345
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------|-------------------|---------------------------------|
| Title is missing or empty                 | `400 Bad Request` |                       `Invalid` |
| Status is missing or empty                | `400 Bad Request` |                       `Invalid` |
| Destination Folder URI is malformed       | `400 Bad Request` |                       `Invalid` |
| Any date is malformed                     | `400 Bad Request` |                       `Invalid` |
| User is not a member of the Workspace     |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                       |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                     |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                      |  `404 Not Found ` |              `WorkspaceDeleted` |

---

## Create a Task (Todo)

#### Request
```http
POST /tasks/workspace/123 HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "type": "todo",
  "title": "A new task",
  "status": "NotStarted",
  "plannedStartDate": "2011-05-01",
  "dueDate": "2011-05-10",
  "links": [
    {
      "rel": "assignee",
      "href": "..."
    },
    {
      "rel": "attachment"
      "href": "..."
    }
  ]
}
```

#### Response
If successful, this method will return an empty response with a Created status code
and a `Location` header containing the URI of the created task.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 201 Created
Location: /tasks/12345
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------|-------------------|---------------------------------|
| Title is missing or empty                 | `400 Bad Request` |                       `Invalid` |
| Status is missing or empty                | `400 Bad Request` |                       `Invalid` |
| Any date is malformed                     | `400 Bad Request` |                       `Invalid` |
| User is not a member of the Workspace     |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                       |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                     |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                      |  `404 Not Found ` |              `WorkspaceDeleted` |

---

## Edit a file request

To add or remove assignees, once a task is created, see [Task Assignments](https://github.com/Huddle/huddle-apis/wiki/TaskAssignments).

To add or remove attachments, once a task is created, see [Task Attachments](https://github.com/Huddle/huddle-apis/wiki/TaskAttachments).

### Example

#### Request
```http
PUT /tasks/12345 HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "title": "A new task",
  "status": "InProgress",
  "dueDate": "2009-06-15",
  "links":
    [{
        "rel": "destination-folder",
        "href": "..."
    }]
}
```

#### Response
If successful, this method will return an empty response with a No Content status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 204 No Content
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Task does not exist                                   |   `404 Not Found` |                  `TaskNotFound` |
| Task deleted                                          |   `404 Not Found` |                   `TaskDeleted` |
| Title is missing or empty                             | `400 Bad Request` |                       `Invalid` |
| Status is missing or empty                            | `400 Bad Request` |                       `Invalid` |
| Any date is malformed                                 | `400 Bad Request` |                       `Invalid` |
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                                 |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                                  |   `404 Not Found` |              `WorkspaceDeleted` |
| User is not Task Owner or Workspace Manager           |   `403 Forbidden` |       `InsufficientPermissions` |

---

## Edit a To-Do

To add or remove assignees, once a task is created, see [Task Assignments](https://github.com/Huddle/huddle-apis/wiki/TaskAssignments).

To add or remove attachments, once a task is created, see [Task Attachments](https://github.com/Huddle/huddle-apis/wiki/TaskAttachments).

### Example

#### Request

```http
PUT /tasks/12345 HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```json
{
  "title": "Updated Task Title",
  "description": "Updated Description",
  "status": "InProgress",
  "dueDate": "2009-06-15",
  "plannedStartDate": "2009-05-15",
  "type": "todo"
}
```

#### Response
If successful, this method will return with a OK status code. The reponse body will the updated
To-Do.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Task does not exist                                   |   `404 Not Found` |                  `TaskNotFound` |
| Task deleted                                          |   `404 Not Found` |                   `TaskDeleted` |
| Title is missing or empty                             | `400 Bad Request` |                       `Invalid` |
| Status is missing or empty                            | `400 Bad Request` |                       `Invalid` |
| Any date is malformed                                 | `400 Bad Request` |                       `Invalid` |
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                                 |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                                  |   `404 Not Found` |              `WorkspaceDeleted` |
| User is not Task Owner or Workspace Manager           |   `403 Forbidden` |       `InsufficientPermissions` |

---

## Update Task Status
### Example

#### Request

```http
PUT /tasks/12345/status HTTP/1.1
Content-Type: text/plain
Authorization: OAuth2 frootymcnooty/vonbootycherooty

{"status": "InProgress"}
```

#### Valid statuses

Case insensitive

|**Case**|**Status string to use**|
|---|---|
|Update status to being not started| NotStarted|
|Update status to being in progress| InProgress|
|Update status to being complete| Complete|

#### Response

If successful, this method will return with a OK status code. The response body will be the updated Task.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Location: /tasks/12345

{
  "title": "Finish negotiations",
  "status": "InProgress",
  "dueDate": "2019-10-31",
  "links":
    [
    ...
    {
        "rel": "update-status",
        "href": "https://api.huddle.local/tasks/12345/status"
    }]
}
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Task does not exist                                   |   `404 Not Found` |                  `TaskNotFound` |
| Task deleted                                          |   `404 Not Found` |                   `TaskDeleted` |
| Status is missing, empty or invalid                   | `400 Bad Request` |                       `Invalid` |
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                                 |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                                  |   `404 Not Found` |              `WorkspaceDeleted` |
| User is not Task Owner or Workspace Manager           |   `403 Forbidden` |       `InsufficientPermissions` |

---

## Export Tasks to CSV
This endpoint retrieves all the tasks in a workspace in a CSV file.

#### Request

```http
GET /tasks/workspace/123/csv HTTP/1.1
Accept: text/csv
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return with a OK status code. The reponse body will contain the CSV file to download.

```http
HTTP/1.1 200 OK
Cache-Control: private
Content-Type: text/csv
Content-Encoding: gzip
Vary: Accept-Encoding
Server: Microsoft-IIS/10.0
Content-Disposition: attachment; filename="Your first workspace_Tasks_20021212.csv"
X-Powered-By: ASP.NET
Date: Fri, 13 Dec 2053 12:00:00 GMT
Connection: close
Content-Length: 123

[Tasks headers]
[CSV content]
```

### CSV header row example

`Id,Title,Description,PlannedStartDate,DueDate,Completed,AssignedTo,CreatedDate,CreatedBy,CompletedOn,CompletedBy,AttachedFileUrl,DocumentForApprovalUrl,CustomField1,CustomField2,CustomFieldN`

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Workspace does not exist                              |   `404 Not Found` |           `WorkspaceNotFound`   |
| User has no permission                                |   `403 Forbidden` |   `WorkspaceMembershipRequired` |

### Filters

Query string parameters are used to filter the tasks to be retrieved in the CSV. Returns empty list of `tasks` if no tasks were found that match your query.

Request:

```http
GET /tasks/workspace/123/csv?assignedtousers=123&assignedtoteams=456&earliestduedate=MMddyyyy&&latestduedate=MMddyyyy&statuses=InProgress HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

| **Parameter**        | **Default value** | **Additional notes**                                    |
| :------------------- | :---------------- | :------------------------------------------------------ |
| `assignedtousers`    |                   | List of user IDs                                        |
| `assignedtoteams`    |                   | List of team IDs                                        |
| `earliestduedate`    |                   | DateTime value                                          |
| `latestduedate`      |                   | DateTime value                                          |
| `statuses`           |                   | `NotStarted`, `InProgress`, `Complete`                  |

---

## Delete a file request

### Example

#### Request
```http
DELETE /tasks/12345 HTTP/1.1
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return an empty response with a No Content status code and a [link header](Link#header) to restore the deleted Task.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 204 No Content
Link: <...>;rel="restore"
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Task does not exist                                   |   `404 Not Found` |                `TaskNotFound` |
| Task is deleted                                       |   `409 Conflict` |                `TaskDeleted` |
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                                 |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                                  | `404 Not Found` |                    `WorkspaceDeleted` |
| User is not Task Owner or Workspace Manager           |   `403 Forbidden` |       `InsufficientPermissions` |

---

## Restore a file request

### Example

#### Request
```http
POST /tasks/12345/restore HTTP/1.1
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return an empty response with a No Content status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 204 No Content
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Task does not exist                                   |   `404 Not Found` |                `TaskNotFound` |
| Task is not deleted                                   |    `409 Conflict` |              `TaskNotDeleted` |
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                                 |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                                  | `404 Not Found` |                    `WorkspaceDeleted` |
| User is not Task Owner or Workspace Manager           |   `403 Forbidden` |       `InsufficientPermissions` |
