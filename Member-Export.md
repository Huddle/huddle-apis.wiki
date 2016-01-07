# Summary #
Exports all Members of a Company to a CSV file.
## Beta warning ##
The API is in Beta
# Operations #
## Create Member Export ##
This resource supports the creation of a CSV file containing all Members of a Company. As this can take some time, it is treated as an asynchronous process.

A successful POST will initiate the process and return a 202 Accepted response containing a link to GET the progress of the action in the location header.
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
| **Operation** | **Status** |
|:--------------|:-----------|
|Successful|202       |
|Not a company manager|403       |
|Too many Members in Company|403       |
## Get Progress ##
This resource returns the progress of the action. Clients are expected to poll the progress endpoint to retrieve the current status of the operation.

While in progress, this endpoint will return a 200 OK response. On completion, it will return a 303 See Other response with a link to download the CSV file in the location header.
#### Request ####
```
GET /people/companies/123/members/export/d8a3d254-9b2a-40c0-b4f5-dbd94c13430a HTTP/1.1
Accept: application/vnd.huddle.data+xml (or +json)
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
### Response - In Progress ###
```
HTTP/1.1 200 OK
```
### Response - Complete ###
```
HTTP/1.1 303 See Other
Location: ...
```
| **Operation** | **Status** |
|:--------------|:-----------|
|In Progress|200      |
|Complete|303      |
|Not a company manager|403       |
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
```
| **Operation** | **Status** |
|:--------------|:-----------|
|Successful|200       |
|Not a company manager|403       |








#### Properties ####
| **Name** | **Description** |
|:---------|:----------------|
| status (on documentProgress)| Indicates the status of the CSV creation operation. Statuses: InProgress, Complete, Error. All elements start as InProgress. On successful creation the status is set to Complete. If an error occurs when creating the CSV element status is set to Error. |
### Status - CSV Creation Progress ###
| **Operation** | **Status** |
|:--------------|:-----------|
|Successful|200       |
|Not a company manager|401       |
|Download not found |404       |

## Download the Company Members Report ##

The endpoint to download the CSV file once it has been created. 

#### Request ####
```
GET /people/companies/123/companymembersreport/download/bf55b733-1c81-4602-b7eb-1f2a6b3d4e55/content HTTP/1.1
Accept: text/csv
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
If successful, this method will return a 200 Accepted status code and the CSV as the attachment. 
```
HTTP/1.1 200 OK
Content-Type: text/csv
```
```
### Status - CSV Download ###
| **Operation** | **Status** |
|:--------------|:-----------|
|Successful|200       |
|File not complete|400       |
|Not a company manager|401       |
|Download not found |404       |