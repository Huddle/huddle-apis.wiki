
# Summary

Shows all APIs available for the current authenticated user.

## Operations

| **Operation** | **Status** |
|:--------------|:-----------|
|[Retrieve available APIs](#retrieve-available-apis)|Alpha|

---

## Retrieve Available APIs

Uses the authenticated user details to get all the APIs available to the user.

### Example

```http
GET /entry HTTP/1.1
Accept: application/json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

Example response:

```http
HTTP/1.1 200 OK
Content-Type: application/json
```

```json
{
    "links": [
        {"rel": "user", "href": "/user/123"},
        {"rel": "workspaces", "href": "/workspaces"}
    ]
}
```

### Response Link relations

| **Name** | **Description** | **Methods** |
|:---------|:-------------------------------------------------------|:------------|
| user     | The URI of current authenticated user.                             | GET      |
| workspaces | The URI to get all workspaces the current authenticated user is authorised to access | GET |

#### Other Responses

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource:

|Case                                                         |Response     |
|:------------------------------------------------------------|:------------|
|Invalid authorization token                                  |401 Unauthorized|
