# Todos attached to Documents

## Summary

API to return all the Todos for a document, where that document has been attached to the Todo.

## Status

| **Operation**                                                                 | **Status** |
|:------------------------------------------------------------------------------|:-----------|
|[Retrieve the todo collection for attached document](#retrieve-todo-for-document) |      Alpha |
|[Create a todo and attach the document](#create-todo-against-document)            |      Alpha |

## Operations

### Retrieve Todos attached Document 

This endpoint returns the title, description, assignments, status, start and due dates for all Todo Tasks that have been created for a [Document](Document).

#### Get Request

```http
GET /tasks/todo/document/123 HTTP/1.1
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
            "title": "The title of the Todo task",
            "description": "The description, if supplied, of the todo task",
            "status": "InProgress",
            "plannedStartDate": "Thur, 28 Feb 2019 00:00:00 GMT",
            "dueDate": "Fri, 1 Mar 2019 00:00:00 GMT",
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
                    "rel": "delete",
                    "href": "https://api.huddle.local/tasks/987"
                }
            ]
        }
    ],
    "links": [
        {
            "rel": "self",
            "href": "https://api.huddle.local/tasks/todo/document/123"
        },
        {
            "rel": "parent",
            "href": "https://api.huddle.local/files/documents/123"
        },
        {
            "rel": "create",
            "href": "https://api.huddle.local/tasks/todo/document/123"
        }
    ]
}
```

#### Get Link Relations

| **Type**  | **Name**    | **Description**                                       | **Methods** |
|:----------|:------------|:------------------------------------------------------|:------------|
| tasks     | `self`      | The current API URI of this Documents Todo            |       `GET` |
| tasks     | `parent`    | The URI for the current Document                      |       `GET` |
| tasks     | `create`    | The URI for creating a new Todo against the Document  |      `POST` |
| task      | `self`      | The URI for the Todo task                             |       `GET` |
| task      | `alternate` | The web URI of the Todo task                          |       `GET` |
| task      | `parent`    | The URI for the workspace this Todo task is in        |       `GET` |
| task      | `edit`      | The URI for updating a Todo task                      |       `PUT` |
| task      | `delete`    | The URI for setting the Todo task to deleted          |    `DELETE` |
| actor     | `self`      | The URI for the User                                  |       `GET` |
| actor     | `avatar`    | The URI for the Users avatar                          |       `GET` |
| actor     | `alternate` | The web Uri for the Users profile                     |       `GET` |

#### Get Error Responses

| **Case**                                                         | **Response Code** | **Error Code**               |
|:-----------------------------------------------------------------|:------------------|:-----------------------------|
| Document is deleted                                              | `404 Not Found`   | `DocumentDeleted`            |
| User is not a member of a team with permissions to the folder    | `403 Forbidden`   | `FolderPermissionRequired`   |
| User is not a member of the Workspace                            | `403 Forbidden`   | `WorkspaceMembershipRequired`|
| Workspace is locked                                              | `403 Forbidden`   | `WorkspaceLocked`            |
| Workspace is archived                                            | `403 Forbidden`   | `WorkspaceArchived`          |
| Workspace is deleted                                             | `404 Not Found`   | `WorkspaceDeleted`           |

### Create Todo Against Document

This endpoint is used to create new Todo tasks that have the current document as an [attachment](https://github.com/Huddle/huddle-apis/wiki/TaskAttachments).

#### Create Request

```http
POST /tasks/todo/document/123 HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "title": "A new task",
  "description": "This is a task to do something",
  "status": "NotStarted",
  "dueDate": "2019-03-05",
  "plannedStartDate": "2019-03-04"
}
```

#### Create Response

If successful, this endpoint will return an empty response with a status code of `201` and a `Location` header containing the URI of the created todo task.

```http
HTTP/1.1 201 Created
Location: /tasks/123
```

#### Create Error Responses

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------|-------------------|---------------------------------|
| Title is missing or empty                 | `400 Bad Request` |                       `Invalid` |
| Status is missing or empty                | `400 Bad Request` |                       `Invalid` |
| Any date is malformed                     | `400 Bad Request` |                       `Invalid` |
| Document is deleted                       |   `404 Not Found` |               `DocumentDeleted` |
| User is not a member of the Workspace     |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                       |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is archived                     |   `403 Forbidden` |             `WorkspaceArchived` |
| Workspace is deleted                      |   `404 Not Found` |              `WorkspaceDeleted` |