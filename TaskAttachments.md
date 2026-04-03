# Summary
Attachments are a way of associating a [Document](Document) with a [Task](FileRequest) and can be used to fufill a File Request.

# Status
| Method | Path | Purpose | Details |
| :-- | :-- | :-- | :-- |
| `GET` | `-` | Retrieve an attachment | [Jump](#retrieve-an-attachment) |
| `GET` | `-` | Retrieve all attachments on a task | [Jump](#retrieve-all-attachments-on-a-task) |
| `-` | `-` | Attach documents to a task | [Jump](#attach-documents-to-a-task) |
| `DELETE` | `-` | Delete an attachment | [Jump](#delete-an-attachment) |


# Operations
| Method | Path | Purpose | Details |
| :-- | :-- | :-- | :-- |
| `GET` | `/tasks/{taskId}/attachments/{attachmentId}` | Retrieve an attachment | [Jump](#retrieve-an-attachment) |
| `GET` | `/tasks/{taskId}/attachments` | Retrieve all attachments on a task | [Jump](#retrieve-all-attachments-on-a-task) |
| `POST` | `/tasks/{taskId}/attachments` | Attach documents to a task | [Jump](#attach-documents-to-a-task) |
| `DELETE` | `/tasks/{taskId}/attachments/{attachmentId}` | Delete an attachment | [Jump](#delete-an-attachment) |

## Retrieve an attachment
### Link relations
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Attachment.                |       `GET` |
| `parent` | The URI of the [Task](Task).                        |       `GET` |
| `delete` | The URI to delete the Attachment.               |      `DELETE` |
| `document` | The URI to the attached [Document](Document).               |      `GET` |

### Example
#### Request
```http
GET /tasks/12345/attachments/23 HTTP/1.1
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
    "actors": [{
        "name": "Jimmy Snake",
        "email": "jimmy.snake@example.com",
        "rel": "attacher",
        "links": [
            { "rel": "self", "href": ".." },
            { "rel": "avatar", "href": "..", "type": "image/jpeg" },
            { "rel": "alternate", "href": "..", "type": "text/html" }
        ]
    }],
    "created": "Thu, 15 Sep 2016 12:38:28 GMT",
    "links": [
        { "rel": "self", "href": "..." },
        { "rel": "parent", "href": "..." },
        { "rel": "delete", "href": "..." },
        { "rel": "document", "href": "..." }
    ]
}
```
#### XML Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<attachment>
    <actor name="Peter Gibson" email="peter.gibson@example.com" rel="attacher">
        <link rel="self" href="..." />
        <link rel="avatar" href="..." type="image/jpeg" />
        <link rel="alternate" href="..." type="text/html" />
    </actor>
    <created>2007-10-10T09:02:17Z</created>
    <link rel="self" href="..." />
    <link rel="parent" href="..." />
    <link rel="delete" href="..." />
    <link rel="document" href="..." />
</attachment>
```
### Error Responses

| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Attachment does not exist                             | `404 Not Found`   | `AttachmentNotFound`              |
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`              |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`              |
| User is not a member of the Workspace                 | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`              |

## Retrieve all attachments on a task
This is limited to your 500 most recent attachments.
### Link relations
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| `self`   | The URI of the Attachments on the Task.                |       `GET` |
| `parent` | The URI of the [Task](Task).                        |       `GET` |
| `create` | The URI to add an Attachment to the Task.               |      `POST` |
### Example
#### Request
```http
GET /tasks/12345/attachments HTTP/1.1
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
        { "rel": "create", "href": "..." }
    ],
    "attachments": [{
        "links": [
            { "rel": "self", "href": "..." },
            ... other attachment links ...
        ],
        ... other attachment elements ...
    }]
}
```
#### XML Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<attachments>
    <link rel="self" href=".." />
    <link rel="parent" href=".." />
    <link rel="create" href=".." />
    <items>
        <attachment>
            <link rel="self" href="..." />
            ... other attachment elements ...
        </attachment>
    </items>
</attachments>
```
| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`              |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`              |
| User is not a member of the Workspace                 | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`              |

## Attach documents to a task
### Example
#### JSON Request
```http
POST /tasks/12345/attachments HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```
```json
[{
  "links":
    [{
      "href": "...",
      "rel": "document"
    }]
},{
  "links":
    [{
      "href": "...",
      "rel": "document"
    }]
}]
```

#### XML Request
```http
POST /tasks/12345/attachments HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```
```xml
<attachments>
    <attachment>
        <link rel="document" href=".." />
    </attachment>
    <attachment>
        <link rel="document" href=".." />
    </attachment>
</attachments>

```

#### Response
If successful, this method will return an empty response with a Created status code and a `Location` header containing the URI of the Attachments collection.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 201 Created
Location: /tasks/12345/attachments
```

### Error Responses

| **Case**                                              | **Response Code** |                **Error Code** |
|-------------------------------------------------------|-------------------|-------------------------------|
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`              |
| Task is deleted                                       | `404 Not Found`   | `TaskDeleted`              |
| Not a Document URI                                    | `400 Bad Request` | `Invalid`                  |
| User is not a member of the Workspace                 | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is archived                                 | `403 Forbidden`   | `WorkspaceArchived`           |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`              |

## Delete an attachment
### Example
#### Request
```http
DELETE /tasks/12345/attachments/23 HTTP/1.1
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
| Attachment does not exist                             | `404 Not Found`   | `AttachmentNotFound`          |
| Task does not exist                                   | `404 Not Found`   | `TaskNotFound`                |
| User is not a member of the Workspace                 | `403 Forbidden`   | `WorkspaceMembershipRequired` |
| Workspace is locked                                   | `403 Forbidden`   | `WorkspaceLocked`             |
| Workspace is archived                                 | `403 Forbidden`   | `WorkspaceArchived`           |
| Workspace is deleted                                  | `404 Not Found`   | `WorkspaceDeleted`            |
