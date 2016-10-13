# Summary

## Alpha warning ##
The Task Bulk Operations API is in Alpha


# Status #
| **Operation**                                                   | **Status** |
|:----------------------------------------------------------------|:-----------|
| [Bulk create tasks](#bulk-create-tasks)                         |      Alpha |
| [Bulk edit tasks](#bulk-edit-tasks)                             |      Alpha |


# Operations
## Bulk create tasks
This endpoint allows the creation of multiple tasks at once. Mandatory elements are `title`, `type` (must be `FileRequest`), `workspace` link and `destination-folder` link. Elements that are not supplied will have sensible defaults inferred by the server. 

To specify an element value to be the same across all of the tasks it should be added to the `defaults` element. The `title` element cannot be specified in the `defaults` element.

The `defaults` can be overriden on a per task basis. The validation is the same as [creating a file request](FileRequest#create-a-file-request).

### Example
#### JSON Request
```http
POST /tasks/bulk-create HTTP/1.1
Accept: application/vnd.huddle.data+json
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
      "dueDate": "2020-08-10",
      "links": [
        {
          "rel": "workspace",
          "href": "..."
        }
      ]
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
of the progress endpoint for that operation. Values for the `processingStatus` are
`InProgress` and `Complete`.

```http
HTTP/1.1 202 Accepted
Location: /tasks/bulk-create/07ea5eb9-dde7-4e68-8868-3a57dc314b8f
```
```json
{
    "processingStatus": "Complete"
}
```

### Error Response (invalid defaults)
If the defaults are invalid, then the errors will be shown as below. If there are also invalid tasks, the erorrs for them will not be shown.

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json
```

```json
{
  "errorCode": "BulkRequestDefaultsInvalid",
  "errorMessages": [
    "The specified defaults are not valid."
  ],
  "errors": [
    {
      "element": "status",
      "errorCode": "Invalid",
      "errorMessages": [
        "The specified status is not valid."
      ]
    },
    {
      "element": "workspace",
      "errorCode": "WorkspaceMembershipRequired",
      "errorMessages": [
        "User 12453213 is not a member of the Workspace."
      ]
    }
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
  "errorCode": "BulkRequestTasksInvalid",
  "errorMessages": [
    "There are one or more tasks with invalid fields."
  ],
  "errors": [
    {
      "index": 1,
      "title": "My second task",
      "errors": [
        {
          "element": "dueDate",
          "errorCode": "Invalid",
          "errorMessages": [
            "The specified due date is not valid."
          ]
        },
        {
          "element": "destination-folder",
          "errorCode": "Invalid",
          "errorMessages": [
            "The specified destination-folder uri is not valid."
          ]
        }
      ]
    }
  ]
}
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Any error with default values                         | `400 Bad Request` |    `BulkRequestDefaultsInvalid` |
| Any error with values in tasks                        | `400 Bad Request` |       `BulkRequestTasksInvalid` |

Refer to the error code documentation on the [Create file request endpoint](FileRequest#create-a-file-request)
for individual field error codes.
