# Summary

**People API:** List teams for a workspace with **`GET /people/workspaces/{workspaceId}/teams`**.

**Membership API:** The same information (and team create/update/delete and members) is available under **`/membership/workspaces/{workspaceId}/teams/`** (and related paths). The **`teams`** link on a People workspace often points at Membership when workspace-invite is enabled — **use the link `href`**.

# Status

| **Operation** |
|:--------------|
| [Retrieve teams for a workspace](#retrieve-the-teams-of-a-given-workspace) |

# Operations

| Operation | Method | Path (People, typical) | Path (Membership, typical) |
|:----------|:-------|:------------------------|:----------------------------|
| List teams | `GET` | `/people/workspaces/{workspaceId}/teams` | `/membership/workspaces/{workspaceId}/teams/` |

On Membership, listing teams often supports query parameters such as **`name`**, **`pagesize`**, **`skip`**, and **`hasUser`** — see [WorkspaceNew](WorkspaceNew).

---

## Retrieve the teams of a given workspace

**People:** Company managers or workspace managers see **all** teams in the workspace; other users must belong to at least one team in the workspace or they receive **`403 Forbidden`**. The workspace must exist and the user must be in the workspace’s company.

### XML example

#### Request

```http
GET /people/workspaces/123/teams HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```

```xml
<teams>
  <link rel="self" href="people/workspaces/123/teams" />
  <team>
    <link rel="self" href="..." />
    <name>Team Keen</name>
  </team>
  <team>
    <link rel="self" href="..." />
    <name>Dev Leppard</name>
  </team>
</teams>
```

### JSON example

#### Request

```http
GET /people/workspaces/123/teams HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
  "links": [{ "rel": "self", "href": "..." }],
  "teams": [
    {
      "links": [{ "rel": "self", "href": "..." }],
      "name": "Team Keen"
    },
    {
      "links": [{ "rel": "self", "href": "..." }],
      "name": "Dev Leppard"
    }
  ]
}
```

## Link relations

| **Name** | **Description** | **Methods** |
|:---------|:----------------|:------------|
| `self` | This teams list resource. | GET |

### Other responses

| Case | Response |
|:-----|:---------|
| Invalid authorization | `401 Unauthorized` |
| User in company but not in workspace (unless workspace/company manager) | `403 Forbidden` |
| Workspace missing / user not in company | `404 Not Found` |

---

## Related

- [Workspaces](Workspaces) — single workspace **`WorkspaceView`**.
- [WorkspaceNew](WorkspaceNew) — Membership teams CRUD and members.
