To provision users into Huddle, there's a number of APIs that support the ([SCIM](http://www.simplecloud.info/)) specification.

# Authentication #

To authenticate to the SCIM APIs, use the ([Client Credentials flow](https://github.com/Huddle/huddle-apis/wiki/OAuth%20Integration#client-credentials-flow)) to obtain an access token

# Operations #
## Users ##
### Create a new user
To create a new user, you can issue a POST request
#### Request ####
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
