To provision users into Huddle, there's a number of APIs that support the [SCIM](http://www.simplecloud.info/) specification.

# Authentication #

To authenticate to the SCIM APIs, use the [client credentials flow](https://github.com/Huddle/huddle-apis/wiki/OAuth%20Integration#client-credentials-flow) to obtain an access token

# Operations #
## Users ##
### Create a new user ###
To create a new user, you can issue a POST request
#### JSON example ####
##### Request #####
```
POST /people/companies/123/users HTTP/1.1
Content-Type: application/scim+json
Accept: application/scim+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
Host: api.huddle.net
{
  "schemas": ["urn:ietf:params:scim:schemas:core:2.0:User"],
  "userName":"bjensen@huddle.net",
  "name":{
    "familyName": "Jensen",
    "givenName": "Barbara"
  },
  "phoneNumbers":[
    {
      "value":"555-555-8377"
    }
  ],
  "title":"Tour Guide",
  "preferredLanguage":"en-US",
  "timezone":"America/Los_Angeles"
}
```
##### Response #####
If successful the method returns a 201 Created response with the created resource. The response includes _id_ and _meta_ data as well as a location header
```
HTTP/1.1 201 Created
Content-Type: application/scim+json
Location: https://api.huddle.net/people/companies/123/users/78579b5f-39c2-4932-b72a-2485ae233645
{
  "schemas": ["urn:ietf:params:scim:schemas:core:2.0:User"],
  "id": "78579b5f-39c2-4932-b72a-2485ae233645",
  "userName":"bjensen@huddle.net",
  "name":{
    "familyName": "Jensen",
    "givenName": "Barbara"
  },
  "phoneNumbers":[
    {
      "value":"555-555-8377"
    }
  ],
  "title":"Tour Guide",
  "preferredLanguage":"en-US",
  "timezone":"America/Los_Angeles",
  "meta":{
    "location":"https://api.huddle.net/people/companies/123/users/78579b5f-39c2-4932-b72a-2485ae233645"
  },
}
```
#### XML example ####
##### Request #####
```
POST /people/companies/123/users HTTP/1.1
Content-Type: application/xml
Accept: application/xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
Host: api.huddle.net
```
##### Response #####
```
HTTP/1.1 201 Created
Content-Type: application/xml
Location: https://api.huddle.net/people/companies/123/users/78579b5f-39c2-4932-b72a-2485ae233645
```

##### Other Responses #####

|Case|Response|
|:---|:-------|
|Actor does not have provisioning permissions|403 Forbidden|
|Actor is not in company|403 Forbidden|
|Email domain of provisioned user is not authorized for company|403 Forbidden|
|Request is invalid|400 Bad Request|
|Provisioned user already exists|409 Conflict|