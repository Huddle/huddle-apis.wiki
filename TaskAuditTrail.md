# Summary

## Alpha warning ##
The Task Audit Trail API is in Alpha

# Status #
| **Operation**                                                   | **Status** |
|:----------------------------------------------------------------|:-----------|
| [Retrieve the audit trail for a task](#retrieve-the-audit-trail-for-a-task) | Alpha |

# Operations

## Retrieve the audit trail for a task

### Link relations ###
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Audit Trail.                         |       `GET` |
| `parent` | The URI of the [Task](Task).                        |       `GET` |
| `workspace` | The URI of the [Workspace](Workspace).           |       `GET` |
| `current`| The URI of the current page.                        |       `GET` |
| `first`  | The URI of the first page.                          |       `GET` |
| `next`   | The URI of the next page.                           |       `GET` |
| `prev`   | The URI of the previous page.                       |       `GET` |

### Example

#### Request
```http
GET /tasks/12345/audit-trail HTTP/1.1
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
<auditTrail>
  <link rel="self" href="..." />
  <link rel="parent" href="..." />
  <link rel="workspace" href="..." />
  <link rel="current" href="..." />
  <link rel="first" href="..." />
  <link rel="prev" href="..." />
  <link rel="next" href="..." />
  <items>
    <auditEntry>
      <type>TaskCreated</type>
      <timeStamp>2007-10-10T09:02:17Z</timeStamp>
      <clientId>my.huddle<clientId>
      <actor name="Peter Gibson" email="peter.gibson@example.com">
        <link rel="self" href="..." />
        <link rel="avatar" href="..." type="image/jpeg" />
        <link rel="alternate" href="..." type="text/html" />
      </actor>
    </auditEntry>
    ... more audit entries ...
  </items>
</auditTrail>
```

### Error Responses ###

| **Case**                                              | **Response Code** |                  **Error Code** |
|-------------------------------------------------------|-------------------|---------------------------------|
| Task does not exist                                   |   `404 Not Found` |                  `TaskNotFound` |
| Task is deleted                                       |   `404 Not Found` |                   `TaskDeleted` |
| User is not a member of the Workspace                 |   `403 Forbidden` |   `WorkspaceMembershipRequired` |
| Workspace is locked                                   |   `403 Forbidden` |               `WorkspaceLocked` |
| Workspace is deleted                                  |   `404 Not Found` |              `WorkspaceDeleted` |
