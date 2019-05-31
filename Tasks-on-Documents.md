# Tasks attached to Document

## Summary

APIs to return Tasks for a document, where that document has been attached to the Task.

## Status

| **Operation**                                                                      | **Status** |
|:-----------------------------------------------------------------------------------|:-----------|
|[Retrieve the to-do collection for attached document](#retrieve-to-do-for-document) |      Alpha |
|[Create a to-do and attach the document](#create-to-do-against-document)            |      Alpha |
|[Delete a to-do against the document](#delete-to-do-against-document)               |      Alpha |

## Operations

### Retrieve To-dos attached Document 

This endpoint returns the title, description, assignments, status, start and due dates for all To-do Tasks that have been created for a [Document](Document).

#### Get Request

```http
GET /tasks/document/123/todo HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Get Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
    "tasks": [
        {
            "title": "The title of the To-do task",
            "description": "The description, if supplied, of the to-do task",
            "status": "InProgress",
            "plannedStartDate": "2019-02-28",
            "dueDate": "2019-03-01",
            "createdDate": "Thu, 28 Mar 2019 12:36:52 GMT",
            "updatedDate": "Thu, 29 Mar 2019 13:36:52 GMT",
            "actors": [
                {
                    "name": "Bob",
                    "email": "bob@huddle.com",
                    "rel": "owner",
                    "links": [
                        {
                            "rel": "self",
                            "href": "https://api.huddle.local/users/123"
                        },
                        {
                            "rel": "avatar",
                            "href": "https://api.huddle.local/files/users/123/avatar",
                            "type": "image/jpeg"
                        },
                        {
                            "rel": "alternate",
                            "href": "https://my.huddle.local/users/id/123",
                            "type": "text/html"
                        }
                    ]
                },
                {
                    "name": "Jonny",
                    "email": "jonny@huddle.com",
                    "rel": "assignee",
                    "links": [
                        {
                            "rel": "self",
                            "href": "https://api.huddle.local/users/123"
                        },
                        {
                            "rel": "avatar",
                            "href": "https://api.huddle.local/files/users/123/avatar",
                            "type": "image/jpeg"
                        },
                        {
                            "rel": "alternate",
                            "href": "https://my.huddle.local/users/id/123",
                            "type": "text/html"
                        }
                    ]
                }
            ],
            "links": [
                {
                    "rel": "self",
                    "href": "https://api.huddle.local/tasks/987"
                },
                {
                    "rel": "alternate",
                    "href": "https://my.huddle.local/workspace/238/tasks/987"
                },
                {
                    "rel": "parent",
                    "href": "https://api.huddle.local/workspaces/238",
                    "title": "The Workspace this take belongs to"
                },
                {
                    "rel": "edit",
                    "href": "https://api.huddle.local/tasks/987"
                },
                {
                    "rel": "replace",
                    "href": "https://api.huddle.local/tasks/69656/assignments/replace"
                },
                {
                    "rel": "update-status",
                    "href": "https://api.huddle.local/tasks/987"
                },
                {
                    "rel": "delete",
                    "href": "https://api.huddle.local/tasks/987"
                }
            ]
        }
    ],
    "links": [
        {
            "rel": "self",
            "href": "https://api.huddle.local/tasks/document/123/todo"
        },
        {
            "rel": "parent",
            "href": "https://api.huddle.local/files/documents/123"
        },
        {
            "rel": "create",
            "href": "https://api.huddle.local/tasks/document/123/todo"
        }
    ]
}
```

#### Get Link Relations

| **Type**  | **Name**        | **Description**                                        | **Methods** |
|:----------|:----------------|:-------------------------------------------------------|:------------|
| tasks     | `self`          | The current API URI of this Documents To-do            |       `GET` |
| tasks     | `parent`        | The URI for the current Document                       |       `GET` |
| tasks     | `create`        | The URI for creating a new To-do against the Document  |      `POST` |
| task      | `self`          | The URI for the To-do task                             |       `GET` |
| task      | `alternate`     | The web URI of the To-do task                          |       `GET` |
| task      | `parent`        | The URI for the workspace this To-do task is in        |       `GET` |
| task      | `edit`          | The URI for updating a To-do task                      |       `PUT` |
| task      | `update-status` | The URI for updating the status of a To-do task        |       `PUT` |
| task      | `delete`        | The URI for setting the To-do task to deleted          |    `DELETE` |
| task      | `replace`       | The URI for replacing assignees on the To-do task      |       `PUT` |
| actor     | `self`          | The URI for the User                                   |       `GET` |
| actor     | `avatar`        | The URI for the Users avatar                           |       `GET` |
| actor     | `alternate`     | The web Uri for the Users profile                      |       `GET` |
| actor     | `delete`        | The URI for deleting an assignment i.e. rel="assignee" |       `GET` |

#### Get Error Responses

| **Case**                                                         | **Response Code** | **Error Code**               |
|:-----------------------------------------------------------------|:------------------|:-----------------------------|
| Document is deleted                                              | `404 Not Found`   | `DocumentDeleted`            |
| User is not a member of the Workspace                            | `403 Forbidden`   | `WorkspaceMembershipRequired`|
| Workspace is locked                                              | `403 Forbidden`   | `WorkspaceLocked`            |
| Workspace is deleted                                             | `404 Not Found`   | `WorkspaceDeleted`           |

### Create To-do Against Document

This endpoint is used to create new To-do tasks that have the current document as an [attachment](https://github.com/Huddle/huddle-apis/wiki/TaskAttachments).

#### Create Request

```http
POST /tasks/document/123/todo HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "workspaceId": "This is the workspace ID",
  "title": "A new task",
  "description": "This is a task to do something",
  "status": "NotStarted",
  "dueDate": "2019-03-05",
  "plannedStartDate": "2019-03-04",
  "links": [
      {
          "rel": "assignee",
          "href": "https://api.huddle.local/users/123"
      }
  ]
}
```

| **Name**           | **Description**                                                                        | **Required** | **Default**  |
|:-------------------|:---------------------------------------------------------------------------------------|:-------------|:-------------|
|  `workspaceId`      | Workspace in which to create the task                                                  | `Yes`        |
| `title`            | Title of the new task                                                                  | `Yes`        |              |
| `description`      | Description of the new task                                                           | `No`         | Empty        |
| `status`           | The starting status of the Task. Options are `NotStarted`,`InProgress`, and `Complete` | `No`         | `NotStarted` |
| `dueDate`          | Date that the task is completed by                                                     | `No`        |              |
| `plannedStartDate` | Date that the task should be started                                                   | `No`         | `null`       |
| `links`            | Links to the assignees for this task                                                   | `No`         | Empty        |

#### Create Response

If successful, this endpoint will return an empty response with a status code of `201` and a `Location` header containing the URI of the created to-do task.

```http
HTTP/1.1 201 Created
Location: /tasks/123
```

#### Create Error Responses

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------|-------------------|---------------------------------|
| Title is missing or empty                 | `400 Bad Request` |                       `Invalid` |
| Status is invalid                         | `400 Bad Request` |                       `Invalid` |
| Any date is malformed                     | `400 Bad Request` |                       `Invalid` |
| Document is deleted                       |   `404 Not Found` |               `DocumentDeleted` |
| User is not a member of the Workspace     |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                       |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                     |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                      |   `404 Not Found` |              `WorkspaceDeleted` |

### Delete To-do Against-Document

This endpoint is used to delete a To-do tasks that have the current document as an [attachment](https://github.com/Huddle/huddle-apis/wiki/TaskAttachments).


#### Delete Request

```http
DELETE /tasks/document/123/todo/987 HTTP/1.1
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Delete Response

If successful, this method will return an empty response with a No Content status code.

```http
HTTP/1.1 204 No Content
```

#### Delete Responses

| **Case**                                    |          **Response Code** |                **Error Code** |
|---------------------------------------------|----------------------------|-------------------------------|
| No Attachment for Document                  |            `204 No Content`|                  `No Content` |
| No Attachment for Task                      |            `204 No Content`|                  `No Content` |
| Task against the Document is deleted        |             `404 Not Found`|                 `TaskDeleted` |
| User is not a member of the Workspace       |            `403 Forbidden` | `WorkspaceMembershipRequired` |
| User is not Task Owner or Workspace Manager |            `403 Forbidden` |     `InsufficientPermissions` |