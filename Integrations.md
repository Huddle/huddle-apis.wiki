# Summary
The integrations endpoint is used to retrieve information about available integrations on a folder or document. Which integrations are available depends on the account and, if applicable, the type of the document.

We support the following integrations;

* Office Online.

## Document Integrations - Beta
Document integrations can be used to view or edit a document using a third party client. The link to this endpoint is advertised on the [document response](Document#retrieving-a-document) with the @rel value `integrations`.

### Example
#### Request
```http
GET .../files/integrations/document/123 HTTP/1.1
Accept: application/vnd.huddle.data+json
```

#### Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```
```json
{
    "officeOnline": {
        "links": [
            { 
                "rel": "integration",
                "href": "..."
            }
        ],
        "disabledReasons": []
    }
}
```

#### Response - Other (no body) ###
| Status Code | Reason |
|:------------|:-------|
| 401         | Invalid authorization token |
| 404         | Document not found |

#### Error Codes - DisabledReasons ####
These string values are returned to indicate the reason(s) that an specific integration is not available.

| Code | Reason |
|:------------|:-------|
| ACCOUNT_SETTING_DISABLED | - |
| DOCUMENT_LIBRARY_SETTING_DISABLED (or DOC_LIB_SETTING_DISABLED) | Document library setting disabled |


## Folder Integrations - Beta
Folder integrations can be used to determine which integrations are available. The link to this endpoint is advertised on the
[folder response](Folder#retrieving-a-folder) with the @rel value `integrations`.

It will return a list of integrations that are available.  This is currently only Microsoft Office Online.

If a user can edit the folder, the response contains document template integrations links with a @rel value `create` for every available mime type.

### Example
#### Request
```http
GET .../files/integrations/folder/123 HTTP/1.1
Accept: application/vnd.huddle.data+json
```

#### Response
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```
```json
{
    "documentTemplates": {
        "links": [{
            "rel": "create",
            "type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "href": "..."
        }, {
            "rel": "create",
            "type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
            "href": "..."
        }, {
            "rel": "create",
            "type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "href": "..."
        }]
    },
    "officeOnline": {
        "links": [
            { 
                "rel": "integration",
                "href": "..."
            }
        ],
        "disabledReasons": []
    }
}
```

#### Response - Other (no body) ###
| Status Code | Reason |
|:------------|:-------|
| 401         | Invalid authorization token |
| 404         | Folder not found |


#### Office Online Integration  - Beta #####
Huddle provides an integration with Office Online, which allows users to view and edit content stored in Huddle in the Office Online application.

If enabled by the account, the Office Online integration element will be returned with the response.  In the links collection of this element, there will be one with the @rel value `integration`.  This end point lets you know which specific actions you can perform in Office Online.

If the OfficeOnline integration element does not contain the `integration` link, then the reasons will be returned in the `DisabledReasons` collection, which will contain a list of (string) error codes explaining why Office Online is disabled.

| Code | Reason |
|:------------|:-------|
| ACCOUNT_SETTING_DISABLED | - |
| DOCUMENT_LIBRARY_SETTING_DISABLED (or DOC_LIB_SETTING_DISABLED) | Document library setting disabled |

Also, note that Office Online presently supports the following MimeTypes for 'Edit'

Extension | MIME Type | Integration
----------|-----------|------------
`.docx`   | `application/vnd.openxmlformats-officedocument.wordprocessingml.document` | Office Online
`.pptx`   | `application/vnd.openxmlformats-officedocument.presentationml.presentation` | Office Online
`.xlsx`   | `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet` | Office Online

A successful GET request has been made to the `integration` uri will return a set of links.  The link with a @rel of `view` is the uri for view (read-only) Office Online frame, and the link with a @rel of `edit` is the uri for editable Office Online frame.

### Example
#### Request
```http
GET .../office-online/integration/123 HTTP/1.1
Accept: application/vnd.huddle.data+json
```

#### Response - Success
```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```
```json
{
    "officeOnline": {
        "links": [
            { 
                "rel": "view",
                "href": "..."
            },
            { 
                "rel": "edit",
                "href": "..."
            }
        ],
        "cannotEditReasons": [],
        "cannotViewReasons": []
    }
}
```

#### Error Codes - CannotEditReasons ####
These string values are returned to indicate the reason(s) that a user is unable to edit a document in Office Online.

| Code | Reason |
|:------------|:-------|
| UNSUPPORTED_MIMETYPE | - |
| DOCUMENT_TOO_LARGE | The document is bigger than the maximum permitted size |
| CANNOT_LOCK (or EXCLUSIVELY_LOCKED) | User cannot join current lock |
| EDIT_PERMISSION_DENIED| User does not have permissions to edit the document |


#### Error Codes - CannotViewReasons ####
These string values are returned to indicate the reason(s) that a user is unable to view a document in Office Online.

| Code | Reason |
|:------------|:-------|
| UNSUPPORTED_MIMETYPE | - |
| READ_PERMISSION_DENIED| User does not have permissions to view/read the document |