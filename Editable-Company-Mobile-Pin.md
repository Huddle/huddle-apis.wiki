# Summary #
The GET operation shows which fields are editable and provides a template for the PUT operation, which updates the mobile pin settings. The link for editing the mobile pin settings can be found by retrieving the mobile pin settings.
## Beta warning ##
The Company Mobile Pin API is in Beta
# Operations #
## Retrieve the editable mobile pin settings ##

If the mobile pin settings has not been created for a Company then a default template, which has mobile pin as disabled, will be returned.

### XML Example ###

In this example we are asking for the mobile pin setting from the company with id 123
#### Request ####
```
GET /people/companies/123/mobilepin/edit HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```
HTTP/1.1 200 OK
Content-Type: application/xml
```
```
<companymobilepinsettings>
  <isenabled>true</isenabled>
</companymobilepinsettings>
```

### JSON Example ###

#### Request ####
```
GET /people/companies/123/mobilepin/edit HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```
{
  "isenabled" : "true"
}
```

### Other Responses ###
|Case|Response|
|:---|:-------|
|401 Unauthorized|Invalid authorization token|
|404 Not Found|Not a company manager|
|404 Not Found|Company does not exist|

---

# Creating or updating the mobile pin settings #
A PUT to the mobile pin settings API will create or update it (overwriting the previous mobile pin settings setup for the company) to the contents of the request.
The Actor must be a Company Manager to update the Whitelist.

## Beta warning ##
The Company Mobile Pin API is in Beta
# Operations #
## Retrieve the editable mobile pin settings ##

If the mobile pin settings has not been created for a Company then a default template, which has mobile pin as disabled, will be returned.

### XML Example ###

#### Request ####
```
PUT /people/companies/123/mobilepin/edit HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```
HTTP/1.1 200 OK
Content-Type: application/xml
```
```
<companymobilepinsettings>
  <isenabled>true</isenabled>
</companymobilepinsettings>
```

### JSON Example ###

#### Request ####
```
PUT /people/companies/123/mobilepin/edit HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```
{
  "isenabled" : "true"
}
```

### Other Responses ###
|Case|Response|
|:---|:-------|
|401 Unauthorized|Invalid authorization token|
|404 Not Found|Not a company manager|
|404 Not Found|Company does not exist|

---