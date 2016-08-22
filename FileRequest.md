# Summary
Tasks represent work items to be completed by an arbitrary set of assignees.

## Alpha warning ##
The File Request API is in Alpha

# Status #
| **Operation**                                                   | **Status** |
|:----------------------------------------------------------------|:-----------|
| [Retrieve a file request](#retrieve-a-file-request)             | Alpha      |
| [Retrieve all file requests in a workspace](#retrieve-all-file-requests-in-a-workspace) | Alpha |
| [Retrieve all file requests for the current user](#retrieve-all-file-requests-for-the-current-user) | Alpha |
| [Create a file request](#create-a-file-request)                 | Alpha      |
| [Edit a file request](#edit-a-file-request)                     | Alpha      |
| [Delete a file request](#delete-a-file-request)                 | Alpha      |

# Operations

## Retrieve a file request

### Example

#### Request
```http
GET /tasks/12345 HTTP/1.1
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
<task title="A new task" type="FileRequest">
    <link rel="self" href="..."/>
    <link rel="alternate" href="..." type="text/html"/>
    <link rel="parent" href="..." title="..."/>
    <link rel="destination-folder" href="..."/>
    <link rel="edit" href="..."/>
    <link rel="delete" href="..."/>
    <link rel="move" href="..."/>
    <link rel="copy" href="..."/>
    <link rel="share" href="..."/>
    <link rel="audit-trail" href="..."/>
    <link rel="comments" href="..." count="2"/>
    <link rel="attachments" href="..." count="2"/>
    <link rel="assignments" href="..." count="2"/>
    <link rel="custom-fields" href="..." count="2"/>
    <createdDate>2011-05-05T09:48:35.0151996Z</createdDate>
    <updatedDate>2011-05-05T09:48:35.1577686Z</updatedDate>
    <dueDate>2011-05-10T00:00:00Z</dueDate>
    <completedDate>2011-05-10T00:00:00Z</completedDate>
    <status>NotStarted</status>
    <actor name="Peter Gibson" email="peter.gibson@example.com" rel="owner">
        <link rel="self" href="..."/>
        <link rel="avatar" href="..." type="image/jpg"/>
        <link rel="alternate" href="..." type="text/html"/>
    </actor>
    <actor name="Barry Potter" email="barry.potter@example.com" rel="completed-by">
        <link rel="self" href="..."/>
        <link rel="avatar" href="..." type="image/jpg"/>
        <link rel="alternate" href="..." type="text/html"/>
    </actor>
    <workspace title="My workspace">
        <link rel="self" href="..."/>
        <link rel="alternate" href="..." type="text/html"/>
    </workspace>
</task>
```

---

## Retrieve all file requests in a workspace
This endpoints returns all the tasks in a [Workspace](Workspace).

| **Parameter** | **Default value**                     | **Additional notes** |
|:--------------|:--------------------------------------|:---------------------|
| `pagesize`    | `50`                  | Minimum value: 1; Maximum value: 500 |
| `skipitems`   | 0                                     |                      |
| `sort`        | `duedate,desc` | Avalable fields: `title`, `startdate`, `duedate`, `status`; Available directions: `asc`, `desc` |

If there are more tasks than the current page size, the link collection will contain a `next` link.
If there are one or more previous pages, the link collection will return a `prev` and a `first` link.
Use these links to navigate between pages.

### Link relations ###
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| next     | The URI of the next page, using sort order specified. |       GET |
| prev     | The URI of the previous page, using sort order specified. |   GET |
| first    | The URI of the first page, using sort order specified. |      GET |

### Example

#### Request
```http
GET /tasks/workspace/123 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
```
```xml
<tasks>>
    <link rel="self" href="..." />
    <link rel="parent" href="..."/>
    <link rel="current" href="..." />
    <link rel="first" href="..." />
    <link rel="prev" href="..." />
    <link rel="next" href="..." />
    <items>
        <task title="A new task" type="FileRequest">
            <link rel="self" href="..."/>
            ... other task elements ...
        </task>
    </items>
</tasks>
```

---

## Retrieve all file requests for the current user
This endpoints returns all the tasks visible to the current [User](User),
regardless of [Workspace](Workspace).

| **Parameter** | **Default value**                     | **Additional notes** |
|:--------------|:--------------------------------------|:---------------------|
| `pagesize`    | `50`                  | Minimum value: 1; Maximum value: 500 |
| `skipitems`   | 0                                     |                      |
| `sort`        | `duedate,desc` | Avalable fields: `title`, `startdate`, `duedate`, `status`; Available directions: `asc`, `desc` |

If there are more tasks than the current page size, the link collection will contain a `next` link.
If there are one or more previous pages, the link collection will return a `prev` and a `first` link.
Use these links to navigate between pages.

### Link relations ###
| **Name** | **Description**                                     | **Methods** |
|:---------|:----------------------------------------------------|:------------|
| next     | The URI of the next page, using sort order specified. |       GET |
| prev     | The URI of the previous page, using sort order specified. |   GET |
| first    | The URI of the first page, using sort order specified. |      GET |

### Example

#### Request
```http
GET /tasks HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return a response with an OK status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 200 OK
```
```xml
<tasks>
    <link rel="self" href="..." />
    <link rel="parent" href="..."/>
    <link rel="current" href="..." />
    <link rel="first" href="..." />
    <link rel="prev" href="..." />
    <link rel="next" href="..." />
    <items>
        <task title="A new task" type="FileRequest">
            <link rel="self" href="..."/>
            ... other task elements ...
        </task>
    </items>
</tasks>
```
---

## Create a file request

### Example

#### Request
```http
POST /tasks HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "title": "A new task",
  "status": "NotStarted",
  "dueDate": "2011-05-10T00:00:00Z",
  "links": [
    {
      "rel": "destination-folder",
      "href": "..."
    }
  ],
  "workspace": {
    "links": [
      {
        "rel": "self",
        "href": "..."
      }
    ]
  }
}
```

#### Response
If successful, this method will return an empty response with a Created status code
and a `Location` header containing the URI of the created task.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 201 Created
Location: /tasks/12345
```

---

## Edit a file request

### Example

#### Request
```http
POST /tasks/12345 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
  "title": "A new task",
  "status": "InProgress",
  "dueDate": "Mon, 15 Jun 2009 20:45:30 GMT"
}
```

#### Response
If successful, this method will return an empty response with a No Content status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 204 No Content
```

---

## Delete a file request

### Example

#### Request
```http
DELETE /tasks/12345 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response
If successful, this method will return an empty response with a No Content status code.
This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

```http
HTTP/1.1 204 No Content
```
