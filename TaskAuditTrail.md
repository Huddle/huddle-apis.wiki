# Tasks Audit Trail APIs

| **Operation**                                                                                 |
|:----------------------------------------------------------------------------------------------|
| [Retrieve the Audits for Tasks in a Workspace](#retrieve-the-audits-for-tasks-in-a-workspace) |

## Operations

### Retrieve the Audits for Tasks in a Workspace

#### Link relations

| **Name**    | **Description**                                     | **Methods** |
|:------------|:----------------------------------------------------|:------------|
| `self`      | The URI of the Audit Trail.                         |       `GET` |
| `parent`    | The URI of the [Workspace](Workspace).              |       `GET` |
| `current`   | The URI of the current page.                        |       `GET` |
| `first`     | The URI of the first page.                          |       `GET` |
| `next`      | The URI of the next page.                           |       `GET` |
| `prev`      | The URI of the previous page.                       |       `GET` |

### Retrieve for Task example

#### Request

```http
GET /tasks/workspace/123/audits HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

### Filters

Filters are query string parameters that are used to filter the tasks in your workspace, e.g.

```http
GET /tasks/workspace/123/audits?daysBack=5&pagesize=50&skipitems=0
```

| **Parameter**         | **Default value** | **Additional notes**                         |
| :-------------------- | :---------------- | :--------------------------------------------|
| `daysBack`            | `30`              | Number of days worth of Audits to bring back |
| `pagesize`            | `50`              | Minimum value: 1; Maximum value: 500.        |
| `skipitems`           | `0`               |                                              |

#### Response

If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
  "audits": [
    {
      "title": "The title of the audited Task",
      "date": "Mon, 20 Jan 2020 15:58:12 GMT",
      "action": "TaskCommentCreated",
      "newValue": "Some comment that was added",
      "actor": {
        "name": "Joe Blogs",
        "email": "joe.bloggs@huddle.local",
        "rel": "Actor",
        "links": [
            { "rel": "self", "href": ".." },
            { "rel": "avatar", "href": "..", "type": "image/jpeg" },
            { "rel": "alternate", "href": "..", "type": "text/html" }
        ]
      }
    },
    ...
  ],
  "links": [
    { "rel": "self", "href": "..." },
    { "rel": "parent", "href": "..." },
    { "rel": "current", "href": "..." },
    { "rel": "first", "href": "..." },
    { "rel": "prev", "href": "..." },
    { "rel": "next", "href": "..." }
  ]
}
```

#### Error Responses

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is deleted                                  |   `404 Not Found` |              `WorkspaceDeleted` |
