# Summary

Assignment of [Users](User) to [tasks](Tasks-(Todo),-File-Requests-and-Approvals) (including file requests). URLs are under the Tasks API: **`/tasks/{taskId}/assignments`** and **`/tasks/{taskId}/assignments/{assignmentId}`**; replace assignees via **`POST /tasks/{taskId}/assignments/replace`** (see [replacing assignees](#replacing-assignees-on-a-task)).

# Status
| Method | Path | Purpose | Details |
| :-- | :-- | :-- | :-- |
| `GET` | `-` | Retrieve an assignment | [Jump](#retrieve-an-assignment) |
| `GET` | `-` | Retrieve assignments for a task | [Jump](#retrieve-assignments-for-a-task) |
| `-` | `-` | Add assignee(s) to a task | [Jump](#add-assignees-to-a-task) |
| `-` | `-` | Replacing assignees on a task | [Jump](#replacing-assignees-on-a-task) |
| `-` | `-` | Un-assign task from user | [Jump](#un-assign-task-from-user) |


# Operations
| Method | Path | Purpose | Details |
| :-- | :-- | :-- | :-- |
| `GET` | `/tasks/{taskId}/assignments/{assignmentId}` | Retrieve an assignment | [Jump](#retrieve-an-assignment) |
| `GET` | `/tasks/{taskId}/assignments` | Retrieve assignments for a task | [Jump](#retrieve-assignments-for-a-task) |
| `POST` | `/tasks/{taskId}/assignments` | Add assignee(s) to a task | [Jump](#add-assignees-to-a-task) |
| `POST` | `/tasks/{taskId}/assignments/replace` | Replacing assignees on a task | [Jump](#replacing-assignees-on-a-task) |
| `DELETE` | `/tasks/{taskId}/assignments/{assignmentId}` | Un-assign task from user | [Jump](#un-assign-task-from-user) |

## Retrieve an assignment

### Link relations
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Assignment.                            |       `GET` |
| `parent` | The URI of the [Task](Task).                        |       `GET` |
| `delete` | The URI to delete the Assignment.                   |    `DELETE` |

### Example
#### Request
```http
GET /tasks/12345/assignments/23 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```
#### JSON Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```
```json
{
    "links": [
        { "rel": "self", "href": "..." },
        { "rel": "parent", "href": "..." },
        { "rel": "delete", "href": "..." }
    ],
    "created": "Thu, 15 Sep 2016 12:38:28 GMT",
    "actors": [{
        "name": "Jimmy Snake",
        "email": "jimmy.snake@example.com",
        "rel": "assignee",
        "links": [
            { "rel": "self", "href": ".." },
            { "rel": "avatar", "href": "..", "type": "image/jpeg" },
            { "rel": "alternate", "href": "..", "type": "text/html" }
        ]
    },{
        "name": "John Dow",
        "email": "john.doe@example.com",
        "rel": "assigner",
        "links": [
            { "rel": "self", "href": ".." },
            { "rel": "avatar", "href": "..", "type": "image/jpeg" },
            { "rel": "alternate", "href": "..", "type": "text/html" }
        ]
    }]
}

```
#### XML Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<assignment>
    <link rel="self" href="..." />
    <link rel="parent" href="..." />
    <link rel="delete" href="..." />
    <created>2007-10-10T09:02:17Z</created>
    <actor name="Peter Gibson" email="peter.gibson@example.com" rel="assignee">
        <link rel="self" href="..." />
        <link rel="avatar" href="..." type="image/jpeg" />
        <link rel="alternate" href="..." type="text/html" />
    </actor>
    <actor name="JOhn Dow" email="john.doe@example.com" rel="assigner">
        <link rel="self" href="..." />
        <link rel="avatar" href="..." type="image/jpeg" />
        <link rel="alternate" href="..." type="text/html" />
    </actor>
</assignment>
```
### Error Responses

| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Assignment does not exist                             | `404 Not Found`   | `AssignmentNotFound`          |
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`                |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`                 |
| User is not a member of the Workspace                 | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`            |

## Retrieve assignments for a task
This is limited to your 500 most recent assignments.
### Link relations
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Assignment on the Task.              |       `GET` |
| `parent` | The URI of the [Task](Task).                        |       `GET` |
| `create` | The URI to add an Assignment to the Task.           |      `POST` |
| `replace`| The URI to replace the assignees on the Task        |      `POST` |

### Example
#### Request
```http
GET /tasks/12345/assignments HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```
#### JSON Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```
```json
{
    "links": [
        { "rel": "self", "href": "..." },
        { "rel": "parent", "href": "..." },
        { "rel": "create", "href": "..." },
        { "rel": "replace", "href": "..." }
    ],
    "assignments": [{
        "links": [
            { "rel": "self", "href": "..." },
            ... other assignment links ...
        ],
        ... other assignment elements ...
    }]
}
```
#### XML Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<assignments>
    <link rel="self" href=".." />
    <link rel="parent" href=".." />
    <link rel="create" href=".." />
    <link rel="replace" href=".." />
    <items>
        <assignment>
            <link rel="self" href="..." />
            ... other assignment elements ...
        </assignment>
    </items>
</assignments>
```
| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`              |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`              |
| User is not a member of the Workspace                 | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`              |


## Add assignees to a task

Adds one or more assignees to the  task, you can also add all the members of a team to a task. If a user exists in multiple teams, only one assignment is added per user.

### Example
#### JSON Request
```http
POST /tasks/12345/assignments HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```
```json
[{
  "links":
    [{
      "rel": "assignee",
      "href": "..."
    }]
},
{
  "links":
    [{
      "rel": "assignee",
      "href": "..."
    }]
},
{
  "links":
    [{
      "rel": "team",
      "href": "..."
    }]
}]
```

#### XML Request
```http
POST /tasks/12345/assignments HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```
```xml
<assignments>
    <assignment>
        <link rel="assignee" href=".." />
    </assignment>
    <assignment>
        <link rel="assignee" href=".." />
    </assignment>
    <assignment>
        <link rel="team" href=".." />
    </assignment>
</assignments>

```

#### Response
If successful, this method will return an empty response with a Created status code and a `Location` header containing the URI of the created assignment if only one assignment is created. If more than one assignments are created `Location` header contains link to the task assignments.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

##### When single assignment is made
```http
HTTP/1.1 201 Created
Location: /tasks/12345/assignments/1
```

##### When multiple assignments are made
```http
HTTP/1.1 201 Created
Location: /tasks/12345/assignments
```

### Error Responses

| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`              |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`              |
| Not a user URI                                        | `400 Bad Request` | `Invalid`                  |
| Assignee is not a member of the Workspace             | `400 Bad Request`   | `AssigneeWorkspaceMembershipRequired` |
| Assigner is not a member of the Workspace             | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is archived                                 | `403 Forbidden`   | `WorkspaceArchived`           |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`              |
| User is not the Task Owner or Workspace Manager         | `403 Forbidden`   | `InsufficientPermissions` |
| User not found                                        | `404 Not Found`   | `UserNotFound` |
| Team not found                                        | `404 Not Found`   | `TeamNotFound` |
| Number of assignments for task exceeded (Max 500)    | `400 Bad Request`   | `TaskAssignmentLimitExceeded` |

## Replacing assignees on a task

Replaces the current assignees with the new list of assignees which adds and removes existing assignees as needed. Assignees can be provided individually or from one or multiple teams.

### Example
#### JSON Request
```http
POST /tasks/12345/assignments/replace HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```
```json
[{
  "links":
    [{
      "rel": "assignee",
      "href": "..."
    }]
},
{
  "links":
    [{
      "rel": "assignee",
      "href": "..."
    }]
},
{
  "links":
    [{
      "rel": "team",
      "href": "..."
    }]
}]
```

#### XML Request
```http
POST /tasks/12345/assignments/replace HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```
```xml
<assignments>
    <assignment>
        <link rel="assignee" href=".." />
    </assignment>
    <assignment>
        <link rel="assignee" href=".." />
    </assignment>
    <assignment>
        <link rel="team" href=".." />
    </assignment>
</assignments>

```

#### Response
If successful, this method will return an empty response with a 204 No Content status code and a `Location` header containing a link to the task assignments.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

##### When replace assignments are made
```http
HTTP/1.1 204 No Content
Location: /tasks/12345/assignments
```

### Error Responses

| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`              |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`              |
| Not a user URI                                        | `400 Bad Request` | `Invalid`                  |
| Assignee is not a member of the Workspace             | `400 Bad Request` | `AssigneeWorkspaceMembershipRequired` |
| Assigner is not a member of the Workspace             | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is archived                                 | `403 Forbidden`   | `WorkspaceArchived`           |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`              |
| User is not the Task Owner or Workspace Manager       | `403 Forbidden`   | `InsufficientPermissions` |
| User not found                                        | `404 Not Found`   | `UserNotFound` |
| Team not found                                        | `404 Not Found`   | `TeamNotFound` |
| Number of assignments for task exceeded (Max 500)    | `400 Bad Request`   | `TaskAssignmentLimitExceeded` |

## Un-assign task from user

### Example
#### Request
```http
DELETE /tasks/12345/assignments/23 HTTP/1.1
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return an empty response with a No Content status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 204 No Content
```

### Error Responses

| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`              |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`              |
| User is not a member of the Workspace                 | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is archived                                 | `403 Forbidden`   | `WorkspaceArchived`           |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`              |
| User is not the Task Owner or Workspace Manager         | `403 Forbidden`   | `InsufficientPermissions` |
