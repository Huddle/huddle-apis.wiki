# Custom Fields

## Summary

APIs to return Custom Fields for a Task

## Operations

| **Operation**
|:---------------------------------------------------------------------|
|[Retrieve Custom Fields for a Task](#retrieve-custom-fields-for-a-task) |

### Retrieve Custom Fields for a Task

This endpoint returns the name and value of the Custom Fields assigned to specified Task.

#### GET Request

```http
GET /tasks/123/customfields HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### GET Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
    "customfields": [
        {
            "name": "Custom Status",
            "value": "Ready to Review",
            "links": [
                {
                    "rel": "parent",
                    "href": "..."
                }
            ]
        },
        ...other custom fields...
    ],
    "links": [
        {
            "rel": "self",
            "href": "..."
        },
        {
            "rel": "parent",
            "href": "..."
        }
    ]
}
```

#### GET Link Relations

| **Type**     | **Name** | **Description**                                      | **Methods** |
|:-------------|:---------|:-----------------------------------------------------|:------------|
| customfields | `parent` | The URI for the Task this Custom Field is on         |        `GET`|
| links        | `self`   | The current API URI for Custom Fields on a Task      |        `GET`|
| links        | `parent` | The URI for the Task the Custom Fields are linked to |        `GET`|

#### GET Error Response

| **Case**                              | **Response Code** | **Error Code**                |
|:--------------------------------------|:------------------|:------------------------------|
| Task is deleted                       | `404 Not Found`   | `TaskDeleted`                 |
| User is not a member of the Workspace | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is deleted                  | `404 Not Found`   | `WorkspaceDeleted`            |
