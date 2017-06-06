# Summary #
Company managers and admins are able to view and export security audits related to login/logout actions of the members of their company.

# Status #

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

{"security_audits":[{"email":"user@huddle.local","ip_address":"127.0.0.1","client_id":"my.huddle","type":"SecurityAuditType","timestamp":"2017-06-01T09:37:13.0000000"},{"email":"user@huddle.local","ip_address":"127.0.0.1","client_id":"my.huddle","type":"SecurityAuditType","timestamp":"2017-05-31T14:55:57.0000000"},"links":[links to next/previous/last page]}
```
Note: The api supports pagination which provides links to the next, previous and last page with the page size to be of size 100. 


## Link relations ##

| **Name** | **Description** | **Methods** |
|:---------|:----------------|:------------|
| self     | The current URI of this secuirty audits list. | GET |
| next     | The URI of the next page of secuirty audits, using sort order specified. | GET |
| prev     | The URI of the previous page of secuirty audits, using sort order specified. | GET |
| first    | The URI of the first page of secuirty audits, using sort order specified.  | GET |
| last     | The URI of the last page of secuirty audits, using sort order specified. | GET |

The 'prev' link is not present on the first page of members.

The 'next' link is not present on the last page of members.

The 'last' and 'first' links are not present if there is only a single page.

#### Other Responses ####


