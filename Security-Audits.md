# Summary #
Company managers and admins are able to view and export security audits related to login/logout actions of all members in their company.

# Operations #
## Retrieve the security audits ##
#### Request ####

```
GET login.huddle.local/companies/{companyId}/securityaudits
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response ####
```
HTTP/1.1 200 OK
Cache-Control: private
Content-Type: application/json

{"security_audits":[{"email":"user@huddle.local","ip_address":"127.0.0.1","client_id":"my.huddle","type":"SecurityAuditType","timestamp":"2017-06-01T09:37:13.0000000"},{"email":"user@huddle.local","ip_address":"127.0.0.1","client_id":"my.huddle","type":"SecurityAuditType","timestamp":"2017-05-31T14:55:57.0000000"},"links":[links to first/next/previous/last page]}
```
Note: The api supports pagination which provides links to the next, previous and last page of the retrieved results with the page size set to 100. 

## Link relations ##

| **Name** | **Description** | **Methods** |
|:---------|:----------------|:------------|
| next     | The URI of the next page of security audits. | GET |
| prev     | The URI of the previous page of security audits. | GET |
| first    | The URI of the first page of security audits. | GET |
| last     | The URI of the last page of security audits. | GET |

The 'prev' link is not present on the first page of members.

The 'next' link is not present on the last page of members.

The 'last' and 'first' links are not present if there is only a single page.

#### Other Responses ####
|Case|Response|
|:---|:-------|
|Invalid authorization token|401 Unauthorized|
|Actor does not have company manager or admin permissions|403 Forbidden|
|Requested page does not exist (greater than last page)|404 Not Found|

## Export all security audits of a Company to a CSV file ##
This resource supports the creation of a CSV file containing all security audits of a company. As this can take some time, it is treated as an asynchronous process.

A successful POST will initiate this process and return a 202 Accepted response containing a link header with a URI to GET the progress of the action.
#### POST Request ####

```
POST login.huddle.local/companies/{companyId}/securityaudits
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response ####
```
HTTP/1.1 202 Accepted
Cache-Control: private
Content-Type: application/json

{
   "status":"InProgress",
   "links":[
      {"rel":"self",
       "href":" "
     }]
}
```
#### Response - Member Limit Exceeded ####
Due to the processing cost, this API is limited to 10,000 security audits per company.

#### Other Responses ####
|Case|Response|
|:----------|:-----|
|Not a manager of company or admin|403|
|Company Not Found|404|

####GET Request ####

