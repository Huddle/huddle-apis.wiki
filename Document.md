# Summary

Documents represent files stored within Huddle, including spreadsheets, PDFs, images, and more. Each document has associated metadata, such as comments, activity history, version history, and other relevant details.

## Operations

| **Operation**                                                                         |
|:--------------------------------------------------------------------------------------|
| [Retrieving a Document](#retrieving-a-document)                                       |
| [Downloading Document Content](#downloading-document-content)                         |
| [Publishing](#publishing)                                                             |
| [Approvals](#approvals)                                                               |
| [Lock](#lock)                                                                         |
| [Updating Document Title and Descriptions](#updating-document-title-and-description)  |
| [Moving a Document](#moving-a-document)                                               |
| [Creating a New Version of a Document](#creating-a-new-version-of-a-document)         |
| [Difference between document versions](#difference-between-document-versions)         |
| [Version Promotion](#version-promotion)                                               |
| [Deleting a Document](#deleting-a-document)                                           |
| [Copying a Document](#copying-a-document)                                             |
| [Converting a Document](#converting-a-document)                                       |
| [Retrieving a Document Thumbnail](#retrieving-a-document-thumbnail)                   |
| [Pins](#pins)                                                                         |
| [Comments](#comments)                                                                 |
| [Tracking Document Changes](#tracking-document-changes)                               |
| [Sharing a Document](#sharing-a-document)                                             |
| [Previews](#previews)                                                                 |
| [Last viewed version of document](#last-viewed-version-of-document)                   |

---

## Retrieving a Document

When [retrieving a folder](Folder#Retrieving-a-folder), the folder response will contain a list of documents within the folder. Each document will advertise a @rel value of `self` link, which can be used to `GET` the full document's details. This endpoint also supports `HEAD` requests.

If a document's processing status is `Complete`, the document resource will advertise links with @rel values of `content`, `latest-content`, and `print-preview`.

An `If-Modified-Since` header can be specified in the request to indicate that the resource should only be returned if it has changed since the specified time. Additionally, the `Last-Modified` header is included in the response to indicate the last time the document resource was generated.

### Example

#### Request

Send a `GET` request to the document's `self` URI to retrieve the document resource.

```http
GET /files/documents/123 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
Last-Modified: Thu, 04 Dec 1986 12:45:26 GMT
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document" mimetype="application/..." description="My Document Descriptions" extension="docx">
        <lock>...lock element is returned if a document is locked...</lock>
        <created>2025-01-15T02:44:30.213Z</created>
        <updated>2025-01-24T08:05:21.957Z</updated>
        <version>2</version>
        <actor name="Ian Cooper" email="ian.cooper@example.com" rel="owner">
            <link>...other actor links elements...</link>
        </actor>
        <size>1234</size>
        <processingStatus>Complete</processingStatus>
        <views>5</views>
        <workspace title="My Workspace">
            <link rel="self" href="..." />
            <link rel="alternate" href="..." />
            <link rel="pinneditems" href="..." />
            <downloadEnabled>true</downloadEnabled>
            <printEnabled>true</printEnabled>
        </workspace>
        <publications>
            ...if document is not published...
            <scope>none</scope>
            ...if document is published...
            <scope>public</scope>
            <publishedDate>2014-06-15T09:43:17Z</publishedDate>
            <link rel="bookmark" href="..." />
            <documentVersion title="My document is amazing">
               <link rel="self" href="..." />
               <version>2</version>
               <contentType>application/pdf</contentType>
            </documentVersion>
        </publications>
        ...approval element is returned if document has approval...
        <approval>
            <status>Complete</status>
            <actor name="Ian Cooper" email="ian.cooper@example.com" rel="requester">
                <link>...other actor links elements...</link>
            </actor>
        </approval>
        ...assignment element is returned if document has assigned approval...
        <assignment>
            <actor name="Ian Cooper" email="ian.cooper@example.com" rel="assignee">
                <link>...other actor links elements...</link>
            </actor>
            <status>Rejected</status>
            <created>2025-01-24T04:09:07.597Z</created>
            <link rel="self" href="..." />
            ...if status is open...
            <link rel="edit" href="..." />
            ...if status is complete... 
            <completed>2025-01-24T04:09:07.597Z</completed>
            ...for more info, go to [Approvals](#approvals)
        </assignment>
        <link rel="content" href="/files/documents/1234/content" type="application/..." title="My Document.docx" />
        <link rel="latest-content" href="/files/documents/1234/versions/latest/content" type="application/..." title="My Document.docx" />
        <link rel="print-preview" href="..." />
        <link rel="integrations" href="..." />
        <link rel="parent" href="..." title="My Folder" />
        <link rel="paged-parent-folder" href="..." title="My Workspace" />
        <link rel="parent-folder" href="..." title="My Folder" />
        <link rel="bulk-delete" href="..." />
        <link rel="edit" href="..." />
        <link rel="create-version" href="..." />
        <link rel="promote-latest" href="..." />
        <link rel="lock" href="..." />
        <link rel="publish" href="..." />
        ...if document is published...
        <link rel="unpublish" href="..." />
        <link rel="delete" href="..." />
        <link rel="move" href="..." />
        <link rel="copy" href="..." />
        <link rel="self" href="..." />
        <link rel="last-viewed" href="..." />
        <link rel="version-history" href="..." />
        <link rel="comments" href="..." count="11" />
        <link rel="comments-paged" href="..." count="11" />
        <link rel="approvals" href="..." />
        <link rel="viewed" href="..." />
        <link rel="tasksUri" href="..." />
        <link rel="permissions" href="..." />
        <link rel="share" href="..." />
        <link rel="audittrail" href="..." />
        <link rel="current-lock" href="..." />
        <link rel="previews" href="..." />
        <link rel="alternate" href="..." />
        <link rel="alternate" href="..." type="text/html" />
        <link rel="shortlink" href="..." type="text/html" />
        <link rel="recipients" href="..." />
        <link rel="make-offline" href="..." />
        <link rel="tags" href="..." />
        <link rel="pin" href="..." />
        <link rel="difference-previous-version" href="..." />
       ...if the document MIME type supports thumbnails...
        <thumbnails>
            <thumbnail type="medium">
                <link rel="content" href="..." />
            </thumbnail>
        </thumbnails>
        ...if document has tags...
        <tags>
            <tag value="documentation">
                <link rel="self" href=".../files/documents/123/tags/documentation" />
            </tag>
        </tags>
        ...pin element is returned if document is pinned...
        <pin>
            <link rel="self" href="..."/>...
            <link rel="delete" href="..."/>
            <pinnedDate>2018-05-10T09:02:17Z</pinnedDate>
            <actor name="Ian Cooper" email="ian.cooper@example.com" rel="pinned-by">
                <link>...other actor links elements...</link>
            </actor>
            ...for more info, go to [Pinning a document](https://github.com/Huddle/huddle-apis/wiki/Pins#pinning-a-document)
        </pin>
</document>
```

## Downloading Document Content

If the authenticated user has permissions to download and print a document, the document resource will advertise a link with a @rel value of `content`. For more information on document content operations, please visit [Document Content](DocumentContent)

## Publishing

If the authenticated user has permissions to publish a document, the document resource will advertise a link with a @rel value of `publish` and set the `publications` elements to _none_. For more information on publishing a document, please visit [Publish Documents](PublishDocument).

If a document is published, the document resource will advertise a link with a @rel value of `unpublish` and the `publications` elements containing the publications details. For more information on the published document, please visit [Published Document](PublishedDocuments).

## Approvals

If the authenticated user has permissions to request document approvals from specified assignees, the document resource will advertise a link with a @rel value of `approvals`. Additionally, it will return `approval` elements containing details about the requester, along with `assignment` elements that provide information on the assigned approvers and other relevant details.

For more information on approvals operations, please visit [Document Approvals](DocumentApprovals).

## Lock

Every document has a locking mechanism attached to it. If the authenticated user has permissions to lock a document, the document resource will advertise a link with a @rel value of `lock`, which can be used to lock the document to prevent others from modifying it.

If a document is locked, the document resource will not return a @rel value of `lock` link; instead, it returns the `lock` elements containing the lock details. Only individuals with a `LockType` of _exclusive_, _coAuthoring_, and _eSign_, have specific permission to edit the locked file.

For more information on the lock operations, please visit [Lock](Lock).

## Updating document title and description

If the authenticated user is authorized to edit a document, the document resource will advertise a link with a @rel value of `edit`. To update document metadata, submit a PUT request to this `edit` URI with the editable fields of the document.

Note that if the document is locked by another user, this operation will fail with a [409 Conflict](HttpStatusCodes).

### Example

In this example, we first need to send a `GET` request to the `edit` URI advertised in the document resource.

#### Request

```http
GET /files/documents/123/edit HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document"
    description="My Document description">
        <link rel="parent" href="..." />
</document>
```

#### Request

The user then updates the `title` and `description` attributes in the editable document resource and sends a `PUT` request back to the server.

```http
PUT /files/documents/123/edit HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document is awesome"
    description="This is my document">
        <link rel="parent" href="..." />
</document>
```

#### Response

If successful, this operation will return a `202 Accepted`, with a [link header](Header) giving the location of the updated document.

```http
HTTP/1.1 202 Accepted
Link: </files/documents/123>;rel="parent"
```

If a document with the same title and the same extension already exists within the folder, you will receive a [409 Conflict](HttpStatusCodes).

Once the document is updated, the document resource will return a new `actor` element with a @rel value of `updated-by`.

#### Request

Send a `GET` request to the document's self URI to retrieve the updated document resource.

```http
GET /files/documents/123 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
Last-Modified: Thu, 04 Dec 1986 12:45:26 GMT
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document is awesome" mimetype="application/..." description="This is my document" extension="docx">
        <link rel="self" href=".../files/documents/1" />
        ... other document elements ...
        <actor name="Ian Cooper" email="ian.cooper@example.com" rel="owner">
            <link>...other actor links elements...</link>
        </actor>
        <actor name="Ian Cooper" email="ian.cooper@example.com" rel="updated-by">
            <link>...other actor links elements...</link>
        </actor>
</document>
```

This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

## Moving a document

The document resource supports moving a document to a new location, whether to a different workspace or a different part of the user's folder structure. If the authenticated user has a permission to move a document, the document resource will advertise a link with a @rel value of `move`. Note that moving a document also moves its metadata, including comments, activity history, and versions. The document ID remains the same, but it may change who has access to this document. If a document has approval request, moving it to a different workspace will remove the approval request.

Since moving is actually an edit operation, the @href for this action is the same as the @href for editing a document: the link with a @rel value of `edit`. To move a document, send a `PUT` request to the `edit` URI with the `parent` link updated to point at the new parent folder.

### Example

In this example, the current document self URI is `.../files/documents/1`, and the parent URI is `.../files/folders/2`.

The user wants to move this document to a new parent with a self URI of `.../files/folders/3`.

#### Request

Send a `GET` request to the document's `edit` URI to retrieve the editable document resource.

```http
GET /files/documents/1/edit HTTP/1.1
Accept: application/vnd.huddle.data+xml
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document"
    description="My Document is awesome">
        <link rel="parent" href=".../files/folders/2" />
</document>
```

#### Request

The user then updates the @rel `parent` link, setting the @href to the URI of the new parent folder, and sends a `PUT` request back to the server.

```http
PUT /files/documents/1/edit HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document"
    description="My Document is awesome">
        <link rel="parent" href=".../files/folders/3" />
</document>
```

#### Response

If successful, the server will respond with a `202 Accepted` and provide a link header with a @rel value of `parent` pointing to the document being moved, where the user can monitor the value of the `processingStatus` element.

```http
HTTP/1.1 202 Accepted
Content-Type: application/vnd.huddle.data+xml
Link: </files/documents/1>;rel="parent"
```

If a document with the same title and the same extension already exists within the folder, you will receive a [409 Conflict](HttpStatusCodes).

The user can monitor the value of the `processingStatus` element to determine the status of the move operation by sending a `GET` request to the document's self URI. When the `processingStatus` element is equal to `Moving`, the operation is still ongoing. When the operation is completed, the `processingStatus` element becomes `Complete`. While the document is moving, it is not possible to download its content, and a [409 Conflict](HttpStatusCodes) will be returned if a client attempts to do so.

### Example of a moving document

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document" mimetype="application/..." description="My Document Descriptions" extension="docx">
        <link rel="self" href=".../files/documents/1" />
        ... other document elements ...
        <processingStatus>Moving</processingStatus>
</document>
```

## Creating a new version of a document

The document resource supports creating a new version of a document. If the authenticated user has a permission to create a new version, the document resource will advertise a link with a @rel value of `create-version`.

To create a new version, send a `POST` request to the `create-version` URI with either an empty body or a `documentVersion` representation (see example below). The document version consists of `title`, `description`, `mimeType`, `extension`, and optionally `versionNote` attributes. If these attributes are omitted, the previous version's title, description, MIME type, and extension values are used.

If the document is locked by another user, this operation will fail with a [409 Conflict](HttpStatusCodes) response, which will include information about the [lock](Lock). To ensure that no one else creates a new version or changes the content of the document while you are creating a new version, you should lock the document before performing this operation as described in the [lock](Lock) section.

The type of [lock](Lock) (either **Exclusive** or **CoAuthoring**) has an impact on how these versions are managed against the document. With an **Exclusive** lock, each time you create a version and upload associated content, the document is immediately updated and visible to all permitted users. With a **CoAuthoring** lock, the versions are stored privately and do not affect the document until a [Version Promotion](#version-promotion) is invoked.  In this scenario, members of the **CoAuthoring** lock can retrieve and download these versions (provided the requests originate from the same user that acquired the lock), but cannot generate [previews](Previews).

#### Properties

| **Name**      | **Description**                                                                                |
|:--------------|:-----------------------------------------------------------------------------------------------|
| `title`       | The title of the document (optional)                                                           |
| `description` | The description of the document (optional)                                                     |
| `versionNote` | A note for the version (optional)                                                              |
| `extension`   | An extension for the document (optional but recommended). It helps identify duplicate file names |
| `mimeType`    | The MIME type of the document (optional)                                                       |

### Example

#### Request

The current version of the document is version 1. The user wants to create a new version of the document.
Send a `POST` request with an empty body to the document's `create-version` URI to create a new version of the document.

```http
POST /files/documents/12345/version HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+xml
Link: </files/documents/1>;rel="parent"
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document" mimetype="application/vnd.openxmlformats-officedocument.wordprocessingml.document" description="My Document Descriptions" extension="docx">
        <link rel="upload" href=".../files/uploads/562eafc7-3d01-4651-9541-94acd1dad91e" />
        ... other document elements ...
        <version>2</version>
        <size>0</size>
        <updated>2025-02-28T03:22:50.753Z</updated>
        <created>2025-02-27T02:41:53.56Z</created>
        <processingStatus>Complete</processingStatus>
</document>
```

#### Request

The current version of the document is version 2. The user wants to create a new version of the document with new title and descriptions.
Send a `POST` request with a `documentVersion` representation to the document's `create-version` URI to create a new version of the document.

```http
POST /files/documents/12345/version HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```xml
<documentVersion xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" 
    title="My Document V3" mimetype="application/vnd.openxmlformats-officedocument.wordprocessingml.document" description="This is the 3rd version of the document" extension="docx" />
```

#### Response

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+xml
Link: <.../files/documents/1>;rel="parent"
```

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document V3" mimetype="application/vnd.openxmlformats-officedocument.wordprocessingml.document" description="This is the 3rd version of the document" extension="docx" versionNote="Document note">
        <link rel="upload" href=".../files/uploads/562eafc7-3d01-4651-9541-94acd1dad91e" />
        ... other document elements ...
        <version>3</version>
        <size>0</size>
        <updated>2025-02-28T03:22:50.753Z</updated>
        <created>2025-02-27T02:41:53.56Z</created>
        <processingStatus>Complete</processingStatus>
</document>
```

If successful, the server will respond with a `201 Created`, and the newly created document resource will advertise a link with a @rel value of `upload` for uploading the content of the document. For information on uploading a document operation, please visit [Uploading Documents](UploadingDocuments). Until new binary content is uploaded, the document resource will not advertise a @rel value of `content`. Earlier versions of document content will still be accessible through the [VersionHistory](VersionHistory) resource.

If `extension` is **provided** on the `POST` request, the conflict check only applies to documents with the same title and same extension. A document with the **same title but a different extension** will **not cause** a [409 Conflict](HttpStatusCodes).

If `extension` is **not provided** on the `POST` request, the conflict check applies to all documents in the folder, regardless of extension. A document with the **same title but a different extension** will **cause** a [409 Conflict](HttpStatusCodes).

This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

## Difference Between Document Versions

If a user has enabled the **Word Comparison** feature on their account and in the workspace where the document resides, and there is more than one document version, the document resource will advertise a link with a @rel value of `difference-previous-version`. When this feature is enabled, the user can compare the current document version with its previous version, with differences highlighted and a statistical summary of those differences. This feature helps users who are collaborating on a Microsoft Word document to identify what changed in the latest version when compared to the previous version.

Note, only the workspace manager can enable or disable this feature for a workspace, and it is currently available only for Microsoft Word documents.

For more information on differences between document versions, please visit [Document Version Difference](Difference).

## Version Promotion

When versions are created for a document that is currently locked for **CoAuthoring**, they are not automatically applied to the document - meaning they are not visible unless the user is a member of the lock, and the request comes from the same user that the lock was taken in. For these versions to be applied to the document, they must be **Promoted**.  It is only currently possible to promote the most recent save made during a particular **CoAuthoring** lock.

If the authenticated user has a permission to promote a version, the document resource will advertise a link with a @rel value of `promote-latest`.  A `POST` to this URI with an empty request body will take the most recent version uploaded since the **CoAuthoring**' lock was taken and make that as the Latest Version for the document.

### Example

#### Request

```http
POST /files/documents/12345/promote/latest HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

If the operation is successful, it will return a representation of the updated document resource, along with a `Location` header pointing to the document resource.

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+json
Location: /files/documents/12345/
```

```json
{
  "title": "document title",
  "description": "document description",
  "links": [
    {
      "rel": "self",
      "href": "..."
    },
    "...other links..."
  ],
  "...other document elements..."
}

```

If no promotion occurred (i.e. there wasn't a version created during the lifetime of the 'CoAuthoring' lock that required promotion), a 204 No Content response will be returned.

This response uses the [standard error codes](ErrorHandling) and returns standard [response headers](ResponseHeaders).

## Deleting a document

The document resource supports deleting a document. If the authenticated user has a permission to delete a document, the document resource will advertise a link with a @rel value of `delete`. To delete the document, issue a `DELETE` request to the `delete` URI.

#### Example

#### Request

```http
DELETE /files/documents/123 HTTP/1.1
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

If successful, the server will respond with a `200 OK` and provide a link header with a @rel value of `parent` for the containing folder.

```http
HTTP/1.1 200 OK
Link: <.../files/folders/123>;rel="parent"
```

## Copying a document

The document resource supports making a copy of a document. If the authenticated user has a permission to copy a document, the document resource will advertise a link with a @rel value of `copy`. Documents can be copied to the same folder, to another folder within the workspace, or to a folder in another workspace. Note that only the latest version of the document will be copied. It does _not_ copy previous document versions, comments, activity history, and approvals.

When a document is copied, the copy retains the same title as the original. However, if a document with the same title and description already exists in the target folder, the copied document will be suffixed with a number. For example, a copy of the document _My document.doc_ would be named _My document (1).doc_.

When making a `POST` request to the Copy Document endpoint, the user should include a link to the target folder in the `POST` body of the request (see the example below).

#### Example

##### Request

To copy a document, send a `POST` request to the `copy` URI with a link to the target folder.

```http
POST /files/documents/123/copy HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```xml
<copyDocument>
    <targetFolder>
        <link rel="self" href=".../files/folders/456" />  
    </targetFolder>
</copyDocument>
```

##### Response

If successful, the server will respond with a `201 Created` and provide a link to the new document in the `Location` header.

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+xml
Location: /files/documents/789
```

### Error Response

| Case                                                                  | Response       |
|:----------------------------------------------------------------------|:---------------|
| Document does not exist                                               | 404 Not Found  |
| Document is deleted                                                   | 410 Gone       |
| Document is in a moving state                                         | 409 Conflict   |
| Document is in a processing state                                     | 409 Conflict   |
| Document is in an error state                                         | 409 Conflict   |
| Target folder not provided                                            | 400 Bad Request|
| Target folder does not exist                                          | 400 Bad Request|
| Target folder is deleted                                              | 410 Gone       |
| User does not have permission to copy documents from the source folder| 403 Forbidden  |
| User does not have permission to create documents in the target folder| 403 Forbidden  |
| User does not have permission to publish a document                   | 403 Forbidden  |
| User does not have permission to unpublish a document                 | 403 Forbidden  |

## Converting a document

The document resource supports converting a document to PDF format. If the authenticated user has permission to convert a document, the document resource will advertise a link with a @rel value of `convert`. This operation initiates an asynchronous process that converts the original document to PDF format and creates a new document in the target folder.

Only certain document types can be converted (doc, docx, docm, dot, dotm, dotx, odt). The conversion process is asynchronous, and the progress can be monitored using the progress URI provided in the response.

When making a `POST` request to the Convert Document endpoint, the user should include a link to the target folder and an optional version number in the request body (see Example below).

### Example

#### Request

To convert a document, send a `POST` request to the `convert` URI with a link to the target folder.

```http
POST /documents/123/convert HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```json
{
  "targetFolder": {
    "link": {
      "rel": "self",
      "href": "/folders/456"
    }
  },
  "version": null
}
```

#### Response

If successful, the server will respond with a `202 Accepted` and provide a link with a @rel value of `progress` in the `Link` header.

```http
HTTP/1.1 202 Accepted
Link: </documents/convert/11111111-2222-3333-4444-555555555555>; rel="progress"
```

The client can then poll the progress URI to check the status of the conversion. When the conversion is complete, the new document will be available in the target folder.

### Error Response

| Case                                                                      | Response       |
|:--------------------------------------------------------------------------|:---------------|
| Document does not exist                                                   | 404 Not Found  |
| Document is deleted                                                       | 410 Gone       |
| Target folder not provided                                                | 400 Bad Request|
| Target folder does not exist                                              | 400 Bad Request|
| Document doesn't have convertible versions                                | 409 Conflict   |
| Document extension is not supported for conversion                        | 409 Conflict   |
| User does not have permission to read the source document                 | 403 Forbidden  |
| User does not have permission to create documents in the target folder    | 403 Forbidden  |

### Checking conversion progress

To check the progress of a document conversion, send a `GET` request to the progress URI provided in the response of the conversion request.

#### Request

```http
GET /documents/convert/11111111-2222-3333-4444-555555555555 HTTP/1.1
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
    "progress": "Complete",
    "documentPreviewUrl": "https://huddle.com/workspaces/12345/files/67890"
}
```

The response includes:

- `progress`: The current status of the conversion process. Possible values are defined in the `DocumentConversionProcessingType` enum:
  - `CopyingFileMetadata` (0): Preparing the document metadata
  - `ConvertingFile` (1): The file is currently being converted
  - `CopyingFileObject` (2): Copying the converted file
  - `Complete` (3): The conversion has finished successfully
  - `Error` (4): The conversion failed
- `documentPreviewUrl`: When conversion is complete, this field contains a URL to preview the converted document. The URL follows the pattern `https://huddle.com/workspaces/{workspaceId}/files/{documentId}`

## Retrieving a document thumbnail

For certain file types, a thumbnail is automatically and asynchronously created when the file is uploaded. This includes the most common image and video MIME types.

If the document version's MIME type is supported, the document resource will return a `thumbnails` element containing one or more `thumbnail` child elements, each of which contains a link with a @rel value of `content`. A `GET` request to the thumbnail's content URI will return the thumbnail content. If thumbnails do not exist, the server will respond with a [404 Not Found](HttpStatusCodes).

### Example: A document resource with a thumbnail

```xml
<document xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
    title="My Document" mimetype="application/..." description="My Document Descriptions" extension="docx">
        <link rel="self" href=".../files/documents/1" />
        ... other document elements ...
        <thumbnails>
            <thumbnail type="medium">
                <link rel="content" href=".../files/documents/versions/123/thumbnails/medium/content" />
            </thumbnail>
        </thumbnails>
</document>
```

### Example: Getting the content of a thumbnail

#### Request

Send a `GET` request to the thumbnail's `content` URI.

```http
GET /files/documents/versions/123/thumbnails/medium/content HTTP/1.1
Authorization: Bearer frootymcnooty/vonbootycherooty
```

#### Response

If the thumbnail exists, the server will respond with a `200 OK` and the thumbnail content.

```http
HTTP/1.1 200 OK
Cache-Control: private, max-age=600
Content-Type: image/jpeg
Content-Length: 930
```

```xml
A stream that makes up the image...
```

## Pins

The document resource supports pinning a document to a workspace. If the authenticated user has permission to pin a document, the document resource will advertise a link with a @rel value of `pin`. A pinned document is displayed at the top of the workspace's pinned files and folders, making it easier to reach. When a document is pinned, the document resource will not return a @rel value of `pin`; instead, it returns the `pin` element containing the pin details.

## Comments

For more information on retrieving a collection of comments, creating a comment, or deleting a comment from a document, see [Document Comments](DocumentComments).

## Tracking Document Changes

For more information on retrieving a collection of changes made to a document, or to manually create document changes, see [Audit Trail](AuditTrail).

## Sharing a document

If the authenticated user has a permission to share a document, the document resource will advertise a link with a @rel value of `share`. For more information on sharing a document, see [Sharing](Share).

## Previews

If previews are supported for the document's file type, the document resource will advertise a link with a @rel value of `previews`. For more information on document previews, see [Previews](Previews).

## Last viewed version of document

When a user views a document, the action is recorded in the document's activity trail. Sending a `GET` request to the link with a @rel value of `last-viewed` will return the details of the last document version viewed by the user. For more information, see [Document Last Viewed](DocumentLastViewed).

## Syntax

### Examples

#### A locked document retrieved by the owner of the lock

```xml
<document itemType="Document" title="My Document">
  <link rel="self" href="..." />
  ... other document elements ...
  <lock>
    <link rel="self" href="..." />
    <link rel="delete" href="..." />
    <link rel="parent" href="..." />
    <actor name="Peter Gibson" rel="owner">
      <link rel="self" href="..." />
      <link rel="avatar" href="..." type="image/jpg" />
      <link rel="alternate" href="..." type="text/html" />
    </actor>
    <lockDate>2007-10-10T09:02:17Z</lockDate>
  </lock>
</document>
```

#### A locked document retrieved by a user that doesn't own the lock

```xml
<document itemType="Document" title="My Document">
  <link rel="self" href="..." />
  ... other document elements ...
  <lock>
    <link rel="self" href="..." />
    <actor name="Peter Gibson" email="peter.gibson@example.com" rel="owner">
      <link rel="self" href="..." />
      <link rel="avatar" href="..." type="image/jpg" />
      <link rel="alternate" href="..." type="text/html" />
    </actor>
    <lockDate>2007-10-10T09:02:17Z</lockDate>
  </lock>
</document>
```

### Properties

| **Name**            | **Description** |
|:--------------------|:----------------|
| `@title`            | The title of the document. |
| `@description`      | The description of the document. |
| `@mimetype`         | The document MIME type. |
| `@extension`        | The document file extension. |
| `actor`             | One or more actors related to the document, such as `owner` or `updated-by`. |
| `lock`              | Present if the document is [locked](Lock). |
| `size`              | The size of the document expressed in bytes. |
| `version`           | The current document version number. |
| `created`           | The date and time when the document was created. |
| `updated`           | The date and time when the document was last updated. |
| `processingStatus`  | One of `Complete`, `Processing`, `Moving`, `Error`, or `Uploaded`. |
| `views`             | Deprecated field representing the number of views. |
| `workspace`         | Information about the containing workspace, including related links and feature flags. |
| `publications`      | Publication details for the document, including publication scope and public metadata when applicable. |
| `approval`          | Approval details for the document if applicable. |
| `assignment`        | Approval assignment details for the current user or document if applicable. |
| `thumbnails`        | Thumbnail links for supported MIME types. |
| `tags`              | Tags associated with the document. |
| `pin`               | Present if the document is [pinned](Pins). |

### Link relations

| **Name**                      | **Description**                                                                                                                                                                        | **Methods**             |
|:------------------------------|:---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:------------------------|
| `content`                     | The link is returned if the document contains binary content and user is permitted to download the document content. The `type` attribute specifies the file's MIME type, and the `title` attribute represents the filename.                                                                                                                                                                                                             | `GET`                   |
| `latest-content`              | The link is returned if user has enabled the Office for Browser Integration feature in the workspace settings and is permitted to open the document in Microsoft Office Online, either for editing or read-only access.                                                                                                                                                                                                           | N/A                     |
| `print-preview`               | To add an 'opened print preview' audit trail to the document's activity. The link is returned if the user has enabled download and print features in the workspace settings.           | `POST`                  |
| `integrations`                | The link is returned if the user has enabled the Office for Browser Integration feature in the workspace settings. A `GET` request to this URI will return the OfficeOnline permission summary resource.                                                                                                                                                                                                                                 | `GET`                   |
| `parent`                      | The folder which contains this document. The `title` attribute is the name of the folder.                                                                                              | `GET`                   |
| `paged-parent-folder`         | The folder which contains this document. The `title` attribute is the name of the folder.                                                                                              | `GET`                   |
| `parent-folder`               | The folder which contains this document. The `title` attribute is the name of the folder.                                                                                              | `GET`                   |
| `bulk-delete`                 | The link is returned if user is permitted to delete multiple documents in one request. For more info on this operation, see [Bulk Delete](BulkProcess#bulk-delete)                                                                                                                                                                                                            | `POST`                  |
| `edit`                        | To update the document details.                                                                                                                                                        | `PUT`                   |
| `create-version`              | To create a new version of the document.                                                                                                                                               | `POST`                  |
| `promote-latest`              | The link is returned if there is a version uploaded during the current `CoAuthoring` lock and user is permitted to promote that version to be the latest version of the document.      | `POST`                  |
| `lock`                        | To lock or unlock a document. Locking a document returns the [Lock](Lock) resource.                                                                                                    | `POST`, `DELETE`        |
| `publish`                     | To publish a document, making it accessible either publicly or privately.                                                                                                              | `POST`                  |
| `unpublish`                   | The link is returned if a document is published and user is permitted to unpublish the document.                                                                                       | `DELETE`                |
| `delete`                      | To delete a document.                                                                                                                                                                  | `DELETE`                |
| `move`                        | To move a document to a different folder or workspace. Note that this URI is the same as `edit` URI.                                                                                   | `PUT`                   |
| `copy`                        | To copy a document.                                                                                                                                                                    | `POST`                  |
| `self`                        | The current URI of this document.                                                                                                                                                      | `GET`                   |
| `last-viewed`                 | To retrieve the details of the last document version viewed by a user.                                                                                                                 | `GET`                   |
| `version-history`             | The link is returned if the document has more than one version and the user is permitted to retrieve the collection of versions.                                                       | `GET`                   |
| `upload`                      | To change the binary content of the document.                                                                                                                                          | `POST`                  |
| `comments`                    | To retrieve a list of existing comments on a document, create a new comment, or delete a comment. The `count` attribute is the total number of comments for the document.              | `GET`, `POST`, `DELETE` |
| `comments-paged`              | To retrieve a paged list of comments on a document. The `count` attribute is the total number of comments for the document.                                                            | `GET`                   |
| `approvals`                   | If present, this URI can be used to retrieve a collection of approval assignments for a document. It returns the [DocumentApprovals](DocumentApprovals) resource.                      | `GET`                   |
| `viewed`                      | To add a 'Viewed' audit trail to the document's activity.                                                                                                                              | `POST`                  |
| `tasksUri`                    | To retrieve, create, or delete tasks associated with a document.                                                                                                                       | `GET`, `POST`, `DELETE` |
| `permissions`                 | To retrieve a list of users who have been granted permissions to read or edit a document.                                                                                              | `GET`                   |
| `share`                       | To share a document.                                                                                                                                                                   | `POST`                  |
| `audittrail`                  | To retrieve the audit trail or activity history of a document.                                                                                                                         | `GET`                   |
| `current-lock`                | To retrieve the current document lock details.                                                                                                                                         | `GET`                   |
| `previews`                    | The link is returned if the document's file type supports previews.                                                                                                                    | `GET`                   |
| `alternate`                   | Huddle's custom scheme URI follows the format: huddle://_relative\_self\_link_, allowing external applications to register as handlers for the link and retrieve the document when clicked. | N/A                |
| `shortlink`                   | A shortened link to the document on the Huddle website.                                                                                                                                | N/A                     |
| `recipients`                  | To retrieve the details of document's notification recipients.                                                                                                                         | `GET`                   |
| `make-offline`                | The link is returned if the user has enabled the Office offline feature.                                                                                                               | `GET`, `POST`, `DELETE` |
| `tags`                        | To add or remove a document's tag.                                                                                                                                                     | `POST`, `DELETE`        |
| `pin`                         | To pin a document to the workspace pins view or unpin it from the workspace pins view.                                                                                                 | `POST`, `DELETE`        |
| `difference-previous-version` | To compare between current version and previous version of a document.                                                                                                                 | `POST`                  |

### Schema

The schema below is illustrative and partial. It is intended to show the shape of the document resource used throughout this page, not to serve as a complete authoritative contract for every optional child element or link relation.

```
start = document

document = element h:document {
  attribute itemType {xsd:string}?,
  attribute title {xsd:string},
  attribute description {xsd:string}?,
  attribute mimetype {xsd:string}?,
  attribute extension {xsd:string}?,
  attribute versionNote {xsd:string}?,
  (
    empty
    | (
        link*,
        actor*,
        lock?,
        element h:size {xsd:unsignedLong}?,
        element h:version {xsd:unsignedInt}?,
        element h:created {xsd:dateTime}?,
        element h:updated {xsd:dateTime}?,
        element h:processingStatus {"Complete"|"Error"|"Moving"|"Processing"|"Uploaded"}?,
        element h:views {xsd:unsignedInt}?,
        workspace?,
        publications?,
        approval?,
        assignment*,
        thumbnails?,
        tags?,
        pin?
      )
  )
}

lock = element h:lock {
  link+,
  actor,
  element h:lockDate {xsd:dateTime}?
}

workspace = element h:workspace {
  attribute title {xsd:string}?,
  link*,
  element h:downloadEnabled {xsd:boolean}?,
  element h:printEnabled {xsd:boolean}?
}

publications = element h:publications {
  element h:scope {"none"|"public"},
  element h:publishedDate {xsd:dateTime}?,
  link*,
  documentVersion?
}

documentVersion = element h:documentVersion {
  attribute title {xsd:string}?,
  link*,
  element h:version {xsd:unsignedInt}?,
  element h:contentType {xsd:string}?
}

approval = element h:approval {
  element h:status {xsd:string}?,
  actor*
}

assignment = element h:assignment {
  actor*,
  element h:status {xsd:string}?,
  element h:created {xsd:dateTime}?,
  element h:completed {xsd:dateTime}?,
  link*
}

pin = element h:pin {
  link+,
  actor,
  element h:pinnedDate {xsd:dateTime}
}

tags = element h:tags {
  tag+
}

tag = element h:tag {
  attribute value {xsd:string},
  link*
}

thumbnails = element h:thumbnails {
  thumbnail+
}

thumbnail = element h:thumbnail {
  attribute type {xsd:string}?,
  link+
}
```
