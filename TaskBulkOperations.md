# Summary

## Alpha warning ##
The Task Bulk Operations API is in Alpha.


# Status #
| **Operation**                                                   | **Status** | **Location** |
|:----------------------------------------------------------------|:-----------|--------------|
| [Bulk create tasks](#bulk-create-tasks)                         |      Alpha | Advertised on [retrieving all tasks](FileRequest#link-relations-2) with rel `bulk-create`|
| [Bulk edit tasks](#bulk-edit-tasks)                             |      Alpha | Advertised on [retrieving all tasks](FileRequest#link-relations-2) with rel `bulk-edit`||


# Operations
## Bulk create tasks
Limited to 500 tasks at once and if any of the Tasks are invalid/have insufficient permission then no Tasks will be created. All tasks must be created in the same workspace.

This endpoint allows the creation of multiple tasks at once. Mandatory elements are `title`, `type` (must be `FileRequest`), `workspace` link and `destination-folder` link. Optional elements that are not supplied will have sensible defaults inferred by the server.

To specify an element value to be the same across all of the tasks it should be added to the `defaults` element. The `workspace` link must be supplied in the `defaults` element. The `title` element cannot be specified in the `defaults` element.

The `defaults` can be overriden on a per task basis. The validation is the same as [creating a file request](FileRequest#create-a-file-request).

### Example
#### JSON Request
```http
POST /tasks/bulk-create HTTP/1.1
Accept: application/vnd.huddle.data+json
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "defaults": {
    "type": "FileRequest",
    "status": "NotStarted",
    "dueDate": "2011-05-10",
    "links": [
      {
        "rel": "workspace",
        "href": "..."
      },
      {
        "rel": "destination-folder",
        "href": "..."
      }
    ]
  },
  "tasks": [
    {
      "title": "My first task",
      "status": "InProgress",
      "dueDate": "2020-08-10"
    },
    {
      "title": "My second task",
      "links": [
        {
          "rel": "destination-folder",
          "href": "..."
        }
      ]
    }
  ]
}
```


#### Success Response
The server responds with a 202 Accepted, and provides a `Location` header with the URI
of the progress endpoint for that operation.

```http
HTTP/1.1 202 Accepted
Location: /tasks/bulk-create/07ea5eb9-dde7-4e68-8868-3a57dc314b8f
```

Issue `GET` requests against the advertised progress endpoint to determine the status of
the bulk operation. Values for the `processingStatus` are `InProgress` and `Complete`.

```http
HTTP/1.1 200 Ok
Content-Type: application/json
```
```json
{
    "processingStatus": "Complete"
}
```

### Error Response (invalid defaults)
If the defaults are invalid, then the errors will be shown as below using the [standard error responses](ErrorHandling) . If there are also invalid tasks, the errors for them will not be shown.

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json
```
```json
{
  "errorCode": "BulkOperationDefaultsInvalid",
  "errorMessages": [
    "The specified status is not valid."
  ]
}
```

### Error Response (invalid tasks)
If there are invalid individual tasks, then the errors will be shown as below. The index in the request collection and the proposed task title are returned to aid identifying the erroneous task(s).

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json
```
```json
{
  "errorCode": "BulkOperationTasksInvalid",
  "errorMessages": [
    "There are one or more tasks with invalid fields."
  ],
  "errors": [
    {
      "index": 1,
      "title": "My second task",
      "errorCode": "Invalid",
      "errorMessages": [
        "The specified due date is not valid."
      ]
    }
  ]
}
```

### Error Responses ###

| **Case**                                              | **Response Code** |                   **Error Code** |
|-------------------------------------------------------|-------------------|----------------------------------|
| Any error with default values                         | `400 Bad Request` |   `BulkOperationDefaultsInvalid` |
| Any error with values in tasks                        | `400 Bad Request` |      `BulkOperationTasksInvalid` |
| No Tasks                                              | `400 Bad Request` |                        `Invalid` |
| Too many Tasks                                        | `400 Bad Request` |     `BulkOperationLimitExceeded` |
| User is not a member of the Workspace                 |   `403 Forbidden` |    `WorkspaceMembershipRequired` |
| Workspace is archived                                 |   `403 Forbidden` |              `WorkspaceArchived` |
| Workspace is locked                                   |   `403 Forbidden` |                `WorkspaceLocked` |
| Workspace is deleted                                  |   `404 Not Found` |               `WorkspaceDeleted` |

Refer to the error code documentation on the [Create file request endpoint](FileRequest#create-a-file-request)
for individual field error codes.

## Bulk edit tasks
Limited to 500 tasks at once and if any of the Tasks are invalid/have insufficient permissions then no Tasks will be updated. All Tasks to be updated must be in the same Workspace.

This endpoint allows the editing of multiple tasks at once to have the same values supplied in the `editTask` element. Values that are not supplied will not be updated. The validation is the same as [editing a file request](FileRequest#edit-a-file-request).

The Tasks to be updated are supplied in the `links` collection.

### Example
#### JSON Request
```http
POST /tasks/bulk-edit HTTP/1.1
Accept: application/vnd.huddle.data+json
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "links": [
      {
        "rel": "task",
        "href": "..."
      },
      {
        "rel": "task",
        "href": "..."
      }
    ],
  "editTask": {
    "title": "My new task",
    "status": "InProgress",
    "dueDate": "2011-05-10"
  }
}
```

#### Success Response
The server responds with a 202 Accepted, and provides a `Location` header with the URI
of the progress endpoint for that operation. Values for the `processingStatus` are
`InProgress` and `Complete`.

```http
HTTP/1.1 202 Accepted
Location: /tasks/bulk-edit/07ea5eb9-dde7-4e68-8868-3a57dc314b8f
```

Issue `GET` requests against the advertised progress endpoint to determine the status of
the bulk operation. Values for the `processingStatus` are `InProgress` and `Complete`.

```http
HTTP/1.1 200 Ok
Content-Type: application/json
```
```json
{
    "processingStatus": "Complete"
}
```

### Error Response (invalid EditTask element)
```http
HTTP/1.1 400 Bad Request
Content-Type: application/json
```
```json
{
  "errorCode": "BulkOperationEditTaskInvalid",
  "errorMessages": [
    "The specified status is not valid."
  ]
}
```

### Error Response (permission errors)
```http
HTTP/1.1 403 Forbidden
Content-Type: application/json
```
```json
{
  "errorCode": "NotFound",
  "errorMessages": [
    "You do not have permissions to edit all of the specified tasks."
  ],
  "errors": [
    {
      "link": { "rel": "task", "href": "..." },
      "errorCode": "TaskDeleted",
      "errorMessages": [
        "The Task has been deleted."
      ]
    }
  ]
}
```

### Error Responses ###

| **Case**                                              | **Response Code** |                   **Error Code** |
|-------------------------------------------------------|-------------------|----------------------------------|
| Any error with EditTask values                        | `400 Bad Request` |   `BulkOperationEditTaskInvalid` |
| Any permission errors                                 |   `403 Forbidden` |        `InsufficientPermissions` |
| Any Tasks deleted or do not exist                     |   `403 Forbidden` |                       `NotFound` |
| Too many Tasks                                        | `400 Bad Request` |     `BulkOperationLimitExceeded` |
| No Tasks                                              | `400 Bad Request` |                        `Invalid` |
| Not all Tasks in the same Workspace                   | `400 Bad Request` | `BulkOperationWorkspacesInvalid` |
| User is not a member of the Workspace                 |   `403 Forbidden` |    `WorkspaceMembershipRequired` |
| Workspace is archived                                 |   `403 Forbidden` |              `WorkspaceArchived` |
| Workspace is locked                                   |   `403 Forbidden` |                `WorkspaceLocked` |
| Workspace is deleted                                  |   `404 Not Found` |               `WorkspaceDeleted` |

Refer to the error code documentation on the [Edit file request endpoint](FileRequest#edit-a-file-request)
for individual field error codes.
