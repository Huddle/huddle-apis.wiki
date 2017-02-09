# Summary #
The Bulk Email Validation API validates a given list of emails by returning a valid, invalid or whitelisted value for each of them.

### JSON Example ###
#### Request ####
```
POST /people/companies/{id}/bulkemailvalidation HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```
<bulkemailvalidation>
   <email> foo@bar.com </email>
   <email> foo@something.com </email>
   <email> someone@huddle.com </email> 
</bulkemailvalidation>
```
#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/xml
```

```
  <email foo@bar.com="valid" />
  <email foo@something.com="invalid"/>
  <email huddle.com="whitelisted"/>
```
### JSON Example ###
#### Request ####
```
POST /people/companies/{id}/bulkemailvalidation HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```
{"bulkemailvalidation": [
    {
        "email":"foo@bar.com"
    },
    {
        "email":"foo@something.com"
    },
    {
        "email":"someone@huddle.com"
    }
 ]}
```
#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/json
```
```
{
   "foo@bar.com" : "valid",
   "foo@something.com" : "invalid",
   "someone@huddle.com": "whitelisted"
}
```

### Other Responses ###
|Case|Response|
|:---|:-------|
|401 Unauthorized|Invalid authorization token|
---