# Summary #

As a company manager, I want to get a list of all members and all workspaces within my company, so that I can see who is in my company.

## Beta warning ##

The API is in Beta

|  |
|:-|

# Operations #

## Create the Company Members Report ##

Thsi resource supports the creation and download of the Company Members report. The initial GET request kicks starts the process of creating and CSV and initially the endpoint will return a 202 Accepted response containing a link to GET the progress of the CSV creation action. 

The polling end point will return the status of the action if completed successfully, will return a link to another end point to download the file. 

### Example Overview ###
In this example we are asking for the Company Members report of a company with id 123

### XML Example ###
#### Request ####
```
POST /people/companies/123/companymembersreport HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
If successful, this method will return a 202 Accepted status code and a URI in the header that can be used in subsequent polling GET requests to check the status of the operation. A 400 will be thrown if the total number of members in the report exceed our performance threhold of 20,000.
```
HTTP/1.1 200 OK
Content-Type: application/xml
```
```
<companymembersreport>
  <link rel="self" href="../people/companies/123/companymembersreport" />  
  <link rel="polling-link" href="../people/companies/123/companymembersreport/bf55b733-1c81-4602-b7eb-1f2a6b3d4e55/status" />  
</companymembersreport>
```
### JSON Example ###
#### Request ####
```
GET /people/companies/123/companymembersreport HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```
  {
    "links" : [{
      "rel" : "self",
        "href" : "../people/companies/123/companymembersreport" },
      "rel" : "polling-link",
        "href" : "../people/companies/123/companymembersreport/download/bf55b733-1c81-4602-b7eb-1f2a6b3d4e55" 
     }]
  }
```

### Status - CSV Creation Request ###
| **Operation** | **Status** |
|:--------------|:-----------|
|Successful|202       |
|Not a company manager|401       |
|Report exceeds perforamnce limitations|403       |

## Poll the status of the Company Members Report ##

You can call GET to find the status of the creation of the report

### Example ###
#### Request ####
```
GET /people/companies/123/companymembersreport HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

### Response - CSV Creation inProgress ###

```
<companyMembersReportDownloadProgress>
  <link rel="self" href="../people/companies/123/companymembersreport" />  
  <documentProgress>
    <link rel="self" href="../people/companies/123/companymembersreport/download/bf55b733-1c81-4602-b7eb-1f2a6b3d4e55" />
    <status>InProgress</status>  
  <documentProgress>
</companyMembersReportDownloadProgress>
```

#### Response - CSV Creation Completed ####

```
<companyMembersReportDownloadProgress>
  <link rel="self" href="../people/companies/123/companymembersreport" />  
  <link rel="content" href="../people/companies/123/companymembersreport/download/bf55b733-1c81-4602-b7eb-1f2a6b3d4e55/content" />  
  <documentProgress>
    <link rel="self" href="../people/companies/123/companymembersreport/download/bf55b733-1c81-4602-b7eb-1f2a6b3d4e55" />
    <status>Completed</status>  
  <documentProgress>
</companyMembersReportDownloadProgress>
```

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