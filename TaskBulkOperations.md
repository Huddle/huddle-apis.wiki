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
      "field": "status",
      "errorCode": "Invalid",
      "errorMessages": [
        "The specified status is not valid."
      ]
    },
    {
      "field": "workspace",
      "errorCode": "WorkspaceMembershipRequired",
      "errorMessages": [
        "User 12453213 is not a member of the Workspace."
      ]
    }
  ]
}
```

### Error Response (invalid tasks)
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
          "field": "dueDate",
          "errorCode": "Invalid",
          "errorMessages": [
            "The specified due date is not valid."
          ]
        },
        {
          "field": "destination-folder",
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
