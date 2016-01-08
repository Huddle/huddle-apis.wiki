# Summary #
Exports all Members of a Company to a CSV file.
## Beta warning ##
The API is in Beta
# Operations #
All operations must be performed by a Company Manager, otherwise the response will be 403 forbidden.
## Create Member Export ##
This resource supports the creation of a CSV file containing all Members of a Company. As this can take some time, it is treated as an asynchronous process.

A successful POST will initiate this process and return a 202 Accepted response containing a URI to GET the progress of the action in the link header.

The link to this API can be found on the [Company](Company) resource with the rel "members-export".

The response will be 403 Forbidden if the number of Members in the Company is too large.
#### Request ####
```
POST /people/companies/123/members/export HTTP/1.1
Accept: application/vnd.huddle.data+xml (or +json)
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response ####
```
HTTP/1.1 202 Accepted
Content-Type: application/vnd.huddle.data+xml (or +json)
Link: <...>;rel="progress"
```
## Get Progress ##
This resource returns the progress of the action. Clients are expected to poll the progress endpoint to retrieve the current status of the operation.

While in progress, this endpoint will return a 200 OK response. On completion, it will return a 303 See Other response with a link to download the CSV file in the location header.
#### Request ####
```
GET /people/companies/123/members/export/d8a3d254-9b2a-40c0-b4f5-dbd94c13430a HTTP/1.1
Accept: application/vnd.huddle.data+xml (or +json)
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response - In Progress ####
Header
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml (or +json)
```
XML
```
<memberExport>
  <status>InProgress</status>
<memberExport>
```
JSON
```
{ "status": "InProgress" }
```
#### Response - Complete ####
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml (or +json)
Link: <...>;rel="content"
```
XML
```
<memberExport>
  <status>Complete</status>
<memberExport>
```
JSON
```
{ "status": "Complete" }
```
## Download CSV ##
The endpoint to download the CSV file once it has been created.
#### Request ####
```
GET /people/companies/123/members/export/d8a3d254-9b2a-40c0-b4f5-dbd94c13430a/content HTTP/1.1
Accept: text/csv
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response ####
```
HTTP/1.1 200 OK
Content-Type: text/csv
```