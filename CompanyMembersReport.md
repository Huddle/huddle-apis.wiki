# Summary #

As a company manager, I want to get a list of all members and all workspaces within my company, so that I can see who is in my company.

## Beta warning ##

The API is in Beta

|  |
|:-|

# Operations #

## Create the Company Members Report ##

You can call GET for the report for a given company by company id of the report to be created. Since the process is async,  the response will provide a link to poll for the creation of the report or return a bad request if the report is too large to process.

### Example Overview ###
In this example we are asking for the Company Members report of a company with id 123

### XML Example ###
#### Request ####
```
GET /people/companies/123/companymembersreport HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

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

## Poll the status of the Company Members Report ##

You can call GET to find the status of the creation of the report

### JSON Example ###
#### Request ####
```
GET /people/companies/123/companymembersreport HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response - CSV Creation inProgress ####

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
| status flag (on bulkMoveProgress)| The status flag for all the items in the bulk move operation. Will be Complete if all the items have been processed, InProgress otherwise. |