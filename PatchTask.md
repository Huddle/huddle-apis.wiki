## Update a Task's assignments, attachments and custom fields

Allows the assignments, attachments and custom fields of a Todo to be modified.

### Example

#### Request

```
PATCH /tasks/12345 HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
    "links" : [
        { "rel": "self", "href": "..." },
        { "rel": "parent", "href": "..." },
    .
    .
    .
    ],
    "title": "Updated Task Title",
    "description": "Updated Description",
    "status": "InProgress",
    "dueDate": "2020-06-19",
    "plannedStartDate": "2020-05-15",
    "type": "todo",
    "replaceAssignments" : [
        { "rel": "assignee", "href": "..." },
        { "rel": "assignee", "href": "..." }
    .
    .
    .
    ],
    "addAttachments": [
        { "rel": "document", "href": "..."},
        { "rel": "document", "href": "..."}
    .
    .
    .
    ],
    "removeAttachments": [
        { "rel": "document", "href": "..."},
        { "rel": "document", "href": "..."}
    .
    .
    .
    ],
    "updateCustomFields": [
        {
            "customFieldId": 123,
            "value": "value1"
        },
        {
            "customFieldId": 456,
            "value": "value2"
        },
    .
    .
    .
    ]
}
```
#### Response

If successful, this method will return with a No Content status code. This response uses the standard error codes and returns standard response headers.

```
HTTP/1.1 204 OK
Content-Type: application/json
Content-Location: /tasks/12345
```