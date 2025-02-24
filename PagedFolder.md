# Summary #

Folders are used to organise, group, and protect [documents](Document) that are stored in Huddle.

Folders in Huddle are conceptually similar to folders on a hard drive; they can contain other folders and documents.

[Access control](https://github.com/Huddle/huddle-apis/wiki/AccessControl) can be set on a folder to allow different groups of people to read, write, and delete documents.

A paged folder is designed to handle a large set of items by breaking them into a manageable page. It allows API users to request a subset of its contents (folders and documents) with each call. This helps to reduces the server response time and the size of the of the entity body in the response. Huddle advises against making unbounded requests.

The link for a paged folder is included in the [Folder](Folder) response with a rel value of `collection`. The parent folder's collection is also included in the [Folder](Folder) and [Document](Document) responses with a rel value of `parent-collection`.

# Operations #
| **Operation**                                                                 |
|:------------------------------------------------------------------------------|
| [General Operations on a Paged Folder](#general-operations-on-a-paged-folder) |
| [Retrieving a Paged Folder](#retrieving-a-paged-folder)                       |
| [Controlling Paging in a Paged Folder](#controlling-paging-in-a-paged-folder) |

## General operations on a paged folder ##
A Paged Folder resource supports most of the operations available for a [Folder](Folder) resource, such as Creating a Document. For detailed information on these operations, please refer to the documentation for the [Folder](Folder) resource. 

## Retrieving a paged folder ##
The top-level folder in any workspace is returned as part of a [Workspace](Workspace). If a workspace manager has restricted download and print permissions, the response with a rel value of `bulk-download` will not be returned.

The root folder element contains a displayName attribute, as well as a title. In most cases, these will be the same; however, if the folder being retrieved is the document library (i.e. root) folder in the workspace, the displayName attribute's value will match the name of the workspace, which is generally more appropriate than `DocumentLibrary` for display purposes. Please note that this is a read-only property, and including a displayName attribute in any `PUT` or `POST` requests will have no effect.

### Example (XML) ###

#### Request ####
```http
GET /files/pagedfolders/12345 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
If-Modified-Since: Sat, 29 Oct 1994 19:43:31 GMT
```

#### Response ####
This response uses the standard error codes and returns standard response headers.
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
Last-Modified: Tue, 1 Feb 2011 13:18:42 GMT
```
```xml
<folder xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="DocumentLibrary"
    displayName="Your first workspace"
    description="Your first workspace automatically created for you by Huddle">
        <created>2025-01-15T02:44:25.68Z</created>
        <updated>2025-02-12T08:14:48.517Z</updated>
        <workspace title="Your first workspace">
            <link rel="self" href="... />
            <link rel="alternate" href="... />
            <link rel="pinneditems" href="..." />
            <downloadEnabled>true</downloadEnabled>
            <printEnabled>true</printEnabled>
        </workspace>
        <actors>
            <actor name="Ian Cooper" email="ian.cooper@example.com" rel="owner">
                <link rel="self" href="..." />
                <link rel="avatar" href="..." />
                <link rel="alternate" href="..." />
            </actor>
        </actors>
        <collection>
            <links>
                <link rel="self" href="/files/pagedfolders/1234" />
                <link rel="first" href="..." />
                <link rel="next" href="..." />
                <link rel="prev" href="..." />
            </links>
            <items>
                <folder title="My folder" displayName="My folder" description="My folder descriptions" type="folder">
                    <link rel="self" href="..." />
                    <link rel="parentCollection" href="..." />
                    ... other sub-folder's link elements ...
                    <updated>2025-02-10T08:21:41.62Z</updated>
                    <created>2025-01-15T02:44:27.467Z</created>
                    ...other folder elements ...
                </folder>
                <document title="My document" mimetype="application/pdf" description="My document descriptions" extension="pdf" type="document">>
                    <link rel="self" href="..." />
                    <link rel="parentCollection" href="..." />
                    ... other document's link elements ...
                    <version>1</version>
                    <updated>2025-01-15T02:44:31.243Z</updated>
                    <lock>...documents lock's element...</lock>
                    ...other document elements...
                </document>
            </items>
        </collection>
        <link rel="self" href="files/pagedfolders/12345" />
        <link rel="alternate" href="..." />
        <link rel="paged-folder" href="..." />
        <link rel="parent" href="..." />
        <link rel="paged-parent-folderr" href="..." />
        <link rel="create-documents" href="..."/>
        <link rel="create-folder" href="..." />
        <link rel="edit" href="..." />
        <link rel="folder" href="..." /> 
        <link rel="permissions" href="..." />
        <link rel="editPermissions" href="..." />
        <link rel="workspace-summary" href="..." />
        <link rel="document-library-settings" href="..." />
        <link rel="workspace-tags" href="..." /> 
        <link rel="account-settings" href="..." />
        <link rel="share" href="..." />
        <link rel="bulk-delete" href="..." />
        <link rel="bulk-move" href="..." />
        <link rel="bulk-download" href="..."/>
        <link rel="move" href="..." />
        <link rel="copy" href="..." />
        <link rel="publications" href="..." />
        <link rel="recycleBin" href="..." />
        <link rel="upload-archive" href="..." />
        <link rel="lock" href="..." />
        <link rel="integrations" href="..."/>
        <link rel="export" href="..." />
        <link rel="pin" href="..." />
        <ancestry>... see below ...</ancestry>
        <permissionsSummary>... see below ...</permissionsSummary>
        <queries>
            <query>
                <link rel="paging" href="/files/pagedfolders/12345" />
                <prompt>Enter paging choices</prompt>
                <data>
                    <parameter name="sortByFolderIndex" value="" />
                    <parameter name="groupByFolderIndex" value="0" />
                    <parameter name="sortByDocumentIndex" value="" />
                    <parameter name="groupByDocumentIndex" value="0" />
                    <parameter name="size" value="50" />
                    <parameter name="direction" value="forwards" />
                    <parameter name="orderBy" value="title" />
                    <parameter name="q" value="" /> 
                    <parameter name="paging" value="keyset" />
                    <parameter name="grouping" value="folders;documents" />
                </data>
            </query>
        </queries>
</folder>
```

### Example (JSON) ###

#### Request ####
```http
GET /files/pagedfolders/12345 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
If-Modified-Since: Sat, 29 Oct 1994 19:43:31 GMT
```
#### Response ####
This response uses the standard error codes and returns standard response headers.
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
Last-Modified: Tue, 1 Feb 2011 13:18:42 GMT
```
```json
{
    "title": "DocumentLibrary",
    "displayName": "Your first workspace",
    "description": "Your first workspace automatically created for you by Huddle",
    "created": "Wed, 15 Jan 2011 02:44:25 GMT",
    "updated": "Wed, 12 Feb 2010 08:14:48 GMT",
    "workspace": {
        "title": "Your first workspace",
        "links": [
            {"rel": "self", "href": "..."},
            {"rel": "alternate", "href": "..."},
            {"rel": "pinneditems", "href": "..."},
        ],
        "downloadEnabled": true,
        "printEnabled": true
    },
    "actors": [
        {
            "name": "Ian Cooper",
            "email": "ian.cooper@example.com",
            "rel": "owner",
            "links": [
                {"rel": "self", "href": "..."},
                {"rel": "avatar", "href": "..."},
                {"rel": "alternate", "href": "..."},
            ]
        }
    ],
    "collection": {
        "links": [
            {"rel": "self", "href": "/files/pagedfolders/1234"},
            {"rel": "first", "href": "..."},
            {"rel": "next", "href": "..."},
            {"rel": "prev", "href": "..."}
        ],
        "items": [
            {
                "title": "My folder",
                "displayName": "My folder",
                "description": "My folder descriptions"
                "type": "folder",
                "updated": "Mon, 10 Feb 2025 08:21:41 GMT",
                "created": "Wed, 15 Jan 2025 02:44:27 GMT",
                "workspace": ["..."],
                "permissions": ["..."],
                "links": ["...other folder's link elements..."] 
            },
            {
                "title": "My document",
                "mimeType": "application/pdf",
                "description": "My document description",
                "extension": "pdf",
                "type": "document",
                "links": ["... other document's link elements ..."],
                "lock": {["...documents lock's element..."]}
                "... other document elements ..."
            }
        ]
    },
    "links": [
        {"rel": "self", "href": "/files/pagedfolders/1234"},
        {"rel": "alternate", "href": "..."},
        {"rel": "paged-folder", "href": "..."},
        {"rel": "parent", "href": "..."},
        {"rel": "paged-parent-folder", "href": "..."},
        {"rel": "create-documents", "href": "..."},
        {"rel": "create-folder", "href": "..."},
        {"rel": "edit", "href": "..."},
        {"rel": "folder", "href": "..."},
        {"rel": "permission", "href": "..."},
        {"rel": "editPermissions", "href": "..."},
        {"rel": "workspace-summary", "href": "..."},
        {"rel": "document-library-settings", "href": "..."},
        {"rel": "workspace-tags", "href": "..."},
        {"rel": "account-setitns", "href": "..."},
        {"rel": "share", "href": "..."},
        {"rel": "bulk-delete", "href": "..."},
        {"rel": "bulk-move", "href": "..."},
        {"rel": "bulk-download", "href": "..."},
        {"rel": "move", "href": "..."},
        {"rel": "copy", "href": "..."},
        {"rel": "publications", "href": "..."},
        {"rel": "recycleBin", "href": "..."},
        {"rel": "upload-archive", "href": "..."},
        {"rel": "lock", "href": "..."},
        {"rel": "integrations", "href": "..."},
        {"rel": "export", "href": "..."},
        {"rel": "pin", "href": "..."},
    ],
    "ancestry": ["... see below ..."],
    "permissionsSummary": {"...see below..."},
    "queries": [
        {
            "link": {"rel": "paging", "href": "/files/pagedfolders/1234"},
            "prompt": "Enter paging choices",
            "data": [
                {"name": "sortByFolderIndex", "value": ""},
                {"name": "groupByFolderIndex", "value": ""},
                {"name": "sortByDocumentIndex", "value": ""},
                {"name": "sgroupByDocumentIndex", "value": ""},
                {"name": "size", "value": "50"},
                {"name": "direction", "forwards": ""},
                {"name": "orderBy", "value": "title"},
                {"name": "q", "value": "title"},
                {"name": "paging", "value": "keyset"},
                {"name": "grouping", "value": "folders;documents"},
            ]
        }
    ]
}
```

### Checking For Modifications ###
With a paged folder we recommend using a `HEAD` request with an `If-Modified-Since` header to the resource without a query string to determine if the underlying resource has changed.

An `If-Modified-Since` header can be specified in the Request header to indicate that only if there are changes to the Folder resource since the specified time should they be sent. Additionally, `Last-Modified` is included in the response to indicate the last time the Folder resource was generated.

### Included projections ###
When retrieving a Folder, a `projection` query string can be added to the request URL in order to retrieve additional information about the Folder. Currently supported are `permissions` and `ancestry`.

With a Paged Folder resource, we fold the projections into the resource; it is not possible at the time to request a representation of the resource that omits them.

This means, the `<folder>` element will contain a `<permissionsSummary>` element

```xml
<folder xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My folder"
    displayName="My folder"
    description="My folder descriptions">
    ... other folder elements ...
    <permissionsSummary restricted=true>
        <link rel="self" href="files/folders/12345/permissions" />
        <actor name="Bob Loblaw" email="bob.loblaw@bobloblawlawblog.com" rel="owner">
            <link rel="self" href="..." />
            ... other actor elements ...
        </actor>
        <actorPermission>
            <actor name="Bob Loblaw" email="bob.loblaw@bobloblawlawblog.com" rel="owner">
                <link rel="self" href="..." />
                ... other actor elements ...
            </actor>
            <permissions>
                <permission type="Read" />
                <permission type="Edit" />
            </permissions>
        </actorPermission>
        <teams>
            <team title="Team 1" type="members">
                <link rel="self" href="teams/23456" />
                <link rel="view-as-team" href="/files/team/23456/folder/12345" />
                <members>
                    <actor name="Mark Addams" email="mark.addams@bobloblawlawblog.com" rel="members">
                        <link rel="self" href="..." />
                        ... other actor elements ...
                    </actor>
                    ...one actor element for each member...
                </members>
                <permissions>
                    <permission type="Read" />
                    <permission type="Edit" />
                </permissions>
            </team>
            <team title="Workspace Managers" type="managers">
                <link rel="self" href="workspaces/1234/managers" />
                <members>
                    <actor name="Bob Loblaw" email="bob.loblaw@bobloblawlawblog.com" rel="owner">
                        <link rel="self" href="..." />
                        ... other actor elements ...
                    </actor>
                    ...one actor element for each manager...
                </members>
                <permissions>
                    <permission type="Read" />
                    <permission type="Edit" />
                    <permission type="Delete" />
                </permissions>
            </team>
        </teams>
    </permissionsSummary>    
</folder>
```

The information returned includes a list of the teams that consist of its team members (actors) and the type of permissions granted on a folder. 
The `permissionsSummary` attribute `restricted` is deprecated and should be ignored.

A `self` link is also included as a link to the full [Permissions](Permissions) entity for the folder, which _does_ include the member list for each team.

In addition to the information above, the `<folder>` element will also contain a `<ancestry>` element like so:

```xml
<folder xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My folder"
    displayName="My folder"
    description="My folder descriptions">
    ... other folder elements ...
    <ancestry>
        <folder title="Parent Folder">
            <link rel="self" href="..." />
            <link rel="folder" href="..." />
            <link rel="paged-folder" href="..." />
            <link rel="paged-parent-folder" href="..." />
            <link rel="parent-folder" href="..." />
        </folder>
        <folder title="Grandparent Folder">
            <link rel="self" href="..." />
            <link rel="folder" href="..." />
            <link rel="paged-folder" href="..." />
            <link rel="paged-parent-folder" href="..." />
            <link rel="parent-folder" href="..." />
        </folder>
    </ancestry>
</folder>
```

The information returned includes a list of the folders directly above this one in the folder structure, up until the document library. This is an ascending-ordered list, so the first parent will be first, then the grandparent, then the great-grandparent, and so on.

The limit of the amount of ancestors returned for a given folder is 52, so in order to get the full ancestry when there are more than 52 ancestors, one would need to make a request for the ancestry of the 52nd parent, and so on until the root is reached. The root will be identified by having no parent link.

Each folder includes the title (as an attribute) and a link to itself and its parent.

Finally, the root `<ancestry>` element includes a UNIX-style path from the root folder to the current folder.

## Controlling Paging in a Paged Folder ##
The default paging for a Paged Folder is to return the first 50 items, sorted by title. You can adjust this by varying the query string used to provide the previous and next links. The queries element describes the syntax used when composing a query. Well-designed clients should use the queries element when building query strings as it is possible we will add new parameters, or retire them.

We pre-generate links for a default and expose them on the resource. If you create your own query string to replace the default, then links generated from that request will respect the choices made in that request.

Normally you would only want to change the orderBy and size parameters on a request, without index values, to refresh the view of a folder, paging items from the beginning. You should not need to set the index values manually from the client.

```xml
<queries>
    <query>
        <link rel="paging" href="/files/pagedfolders/12345" />
        <prompt>Enter paging choices</prompt>
        <data>
            <parameter name="sortByFolderIndex" value="" />
            <parameter name="groupByFolderIndex" value="0" />
            <parameter name="sortByDocumentIndex" value="" />
            <parameter name="groupByDocumentIndex" value="0" />
            <parameter name="size" value="50" />
            <parameter name="direction" value="forwards" />
            <parameter name="orderBy" value="title" />
            <parameter name="q" value="" /> 
            <parameter name="paging" value="keyset" />
            <parameter name="grouping" value="folders;documents" />
        </data>
    </query>
</queries>
```

### Parameters ###
| **Name**               | **Description**                                                                                    | **Methods** | **Optional** | **Default**                 | **Notes**                                     |
|:-----------------------|:---------------------------------------------------------------------------------------------------|:------------|:-------------|:----------------------------|:----------------------------------------------| 
| `sortByFolderIndex`    | The index of the sort-by expression of the folder we want to page from in this set                 | GET         | Yes          | Return the first page       | Must be used with `groupByFolderIndex`        |
| `groupByFolderIndex`   | The id of the folder we want to page from (to handle the case where sort-by values are the same)   | GET         | Yes          | 0                           | Must be used with `sortByFolderIndex`         |
| `sortByDocumentIndex`  | The index of the sort-by expression of the document we want to page from in this set               | GET         | Yes          | Return the first page       | Must be used with `groupByDocumentIndex`      |
| `groupByDocumentIndex` | The id of the document we want to page from (to handle the case where sort-by values are the same) | GET         | Yes          | 0                           | Must be used with `sortByDocumentIndex`       |
| `direction`            | The paging direction: `forwards` or `backwards`. If `forwards`, items with a sort-by expression _greater than_ the provided index will be returned. If `backwards`, items with a sort-by expression _less than_ the provided index will be returned.                                                                                            | GET         | Yes          | `forwards`                  |                                               |
| `size`                 | Number of items to retrieve on a page                                                              | GET         | Yes          | 50                          | Maximum is 250                                |
| `orderBy`              | The order by which to sort items within a group                                                    | GET         | Yes          | title;extension;updateddate | Must be available to both folder and document |
| `q`                    | A list of space separated words by which you want to filter on document or folder title            | GET         | Yes          | ""                          | Uses 'starts with'                            |
| `paging`               | Style of paging documents to use                                                                   | GET         | Yes          | keyset                      | Only keyset is currently supported            |
| `grouping`             | Group by item type                                                                                 | GET         | Yes          | folders;documents           | Only folders;documents is currently supported |

Request with parameter
```http
GET /files/pagedfolders/12345?orderBy=title&size=10 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```


### Link relations ###
| **Name** | **Description**                                                           | **Methods** |
|:---------|:----------------                                                          |:------------|
| next     | The URI of the next page of folder items, using sort order specified.     | GET         |
| prev     | The URI of the previous page of folder items, using sort order specified. | GET         |
| first    | The URI of the first page of folder items, using sort order specified.    | GET         |


The 'prev' link is not present on the first page of published documents.

The 'next' link is not present on the last page of published documents.

The 'last' and 'first' links are not present if there is only a single page.

### Error Responses ###
|Case                                    |Response       |
|:---------------------------------------|:--------------|
|Folder does not exist                   | 404 Not Found |
|Folder is deleted                       | 410 Gone      |
|User does not have permission to folder | 403 Forbidden |


## Viewing as a particular team ##
Workspace Managers have the ability to request a view of the current folder with a particular team's permissions set applied.

This returns a lightweight response, similar to the page folder get, but in a 'read-only' mode (i.e. write operation links are not returned), and without document data (as permissions apply to folders).  It is posible to navigate the folders in a similar view by using the 'as-team' links.

The endpoint also follows the same paging mechanisms as the regular paged folder request.

#### Request ####
```http
GET /files/team/2345/folder/12345 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
If-Modified-Since: Sat, 29 Oct 1994 19:43:31 GMT
```

#### Response ####
```json
{   
    "title": "DocumentLibrary",
    "displayName": "My folder",
    "description": "My folder descriptions",
    "created": "Wed, 15 Jan 2025 02:44:25 GMT",
    "updated": "Mon, 24 Feb 2025 01:22:28 GMT",
    "collection": {
        "links": [
            {"rel": "next", "href": "files/team/1/folder/1234"},
            {"rel": "first", "href": "..."},
            {"rel": "self", "href": "..."}
        ],
        "items": [
            {
                "links": [
                    {"rel": "self", "href": "/files/pagedfolders/1234"},
                    {"rel": "folder-as-team", "href": "/files/team/F1/folder/1234"},
                    {"rel": "permissions", "href": "/files/folders/1234/permissions"},
                    {"rel": "parent-as-team", "href": "/files/team/1/folder/1234"},
                    {"rel": "edit-permissions", "href": "/files/folders/1234/permissions"}
                ],
                "title": "Sub Folder 1",
                "displayName": "Sub Folder 1",
                "description": "The first sub folder",
                "updated": "Mon, 10 Feb 2025 08:21:41 GMT",
                "created": "Wed, 15 Jan 2025 02:44:27 GMT",
                "type": "folder",
                "permissions": [
                    {"type": "Read"},
                    {"type": "Edit"}
                ]
            }
        ]
    },
    "links": [
        {"rel": "self", "href": "/files/pagedfolders/1234"},
        {"rel": "folder-as-team", "href": "/files/team/F1/folder/1234"},
        {"rel": "permissions", "href": "/files/folders/1234/permissions"},
        {"rel": "parent-as-team", "href": "/files/team/1/folder/1234"},
        {"rel": "edit-permissions", "href": "/files/folders/1234/permissions"}
    ],
    "permissions": [
        {"type": "Read"},
        {"type": "Write"},
        {"type": "CreateChild"}
    ],
    "queries": [
        {
            "link": {"rel": "paging", "href": "https://api.huddle.q3/apigateway/files/pagedfolders/7456"},
            "prompt": "Enter paging choices",
            "data": [
                {"name": "sortByFolderIndex", "value": ""},
                {"name": "groupByFolderIndex", "value": ""},
                {"name": "size", "value": "50"},
                {"name": "direction", "value": "forwards"},
                {"name": "orderby", "value": "title"}
            ]
        }
    ]
}
```