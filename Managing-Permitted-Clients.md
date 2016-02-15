Taken from [OAuth 2.0 Framework](https://tools.ietf.org/html/rfc6749#section-1.1)

   _**client**_

>  An application making protected resource requests on behalf of the
>       resource owner and with its authorization.  The term "client" does
>       not imply any particular implementation characteristics (e.g.,
>       whether the application executes on a server, a desktop, or other
>       devices).

***

## Getting Clients

A list of clients, `isPermitted` meaning that the company allows the client to access its data.
Only if calling user is huddle admin, we return `add`, `permit` and `delete` links on response objects.

### JSON ###
#### Request ####
```
GET /people/companies/:id/clients HTTP/1.1
Accept: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/json
```
```json
{
	"links": [{
		"rel": "self",
		"href": "..."
	},{
		"rel": "add",
		"href": "..."
	},{
		"rel": "permit",
		"href": "..."
	}],
	"clients": [{
		"links": [{
			"rel": "self",
			"href": "..."
		},{
			"rel": "delete",
			"href": "..."
		}],
		"name": "Huddle for Mac",
		"isPermitted": true,
		"isPublic": true
	}, {
		"links": [{
			"rel": "self",
			"href": "..."
		},{
			"rel": "delete",
			"href": "..."
		}],
		"name": "Huddle for Office",
		"isPermitted": true,
		"isPublic": true
	}]
}
```
### XML ###
#### Request ####
```
GET /people/companies/:id/clients HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<clients>
    <links>
        <link rel="self" href="..." />
        <link rel="add" href="..." />
        <link rel="permit" href="..." />
    </links>
    <client>
        <links>
            <link rel="self" href="..." />
            <link rel="delete" href="..." />
        </links>
        <name>Huddle for Mac</name>
        <isPermitted>true</isPermitted>
        <isPublic>true</isPublic>
    </client>
    <client>
        <links>
            <link rel="self" href="..." />
            <link rel="delete" href="..." />
        </links>
        <name>Huddle for Office</name>
        <isPermitted>true</isPermitted>
        <isPublic>true</isPublic>
    </client>
</clients>
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Manager of Company or Huddle Administrator|
|404|Company or Client Not Found|

## Permitting Clients
Replace the clients permitted by a company to access its data with the clients sent in the request.

### JSON ###
#### Request ####
```
PUT /people/companies/:id/clients/permitted HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
	"permittedClients": [{
		"rel": "client",
		"href": "..."
	}, {
		"rel": "client",
		"href": "..."
	}]
}
```
#### Response ####
```
HTTP/1.1 204 OK
```

### XML ###
#### Request ####
```
PUT /people/companies/:id/clients/permitted HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```xml
<permittedClients>
	<link rel="client" href="..." />
	<link rel="client" href="..." />
</permittedClients>
```

#### Response ####
```
HTTP/1.1 204 OK
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Manager of Company or Huddle Administrator|
|404|Company or Client Not Found|
|400|Clients were not able to be permitted|

## Getting Permitted Clients
Get the clients permitted by a company to access its data.

### JSON ###
#### Request ####
```
GET /people/companies/:id/clients/permitted HTTP/1.1
Accept: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/json
```
```json
{
	"permittedClients": [{
		"rel": "client",
		"href": "..."
	}, {
		"rel": "client",
		"href": "..."
	}]
}
```

### XML ###
#### Request ####
```
GET /people/companies/:id/clients/permitted HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```xml
<permittedClients>
	<link rel="client" href="..." />
	<link rel="client" href="..." />
</permittedClients>
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Manager of Company or Huddle Administrator|
|404|Company or Client Not Found|

# Administration only APIs

To use these APIs the client must be authorized as a Huddle Administrator. When making a client available the default value of `IsPermitted` will be `false`.  Only once a client is made available to a company, can it be permitted using the non-administration APIs.

## Make a client available on a company list
### JSON ###
#### Request ####
```
POST /people/companies/:id/clients HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```json
{
	"rel": "client",
	"href": "..."
}
```

#### Response ####
```
HTTP/1.1 200 OK
```

### XML ###
#### Request ####
```
POST /people/companies/:id/clients HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```xml
<link rel="client" href="..." />
```

#### Response ####
```
HTTP/1.1 200 OK
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Huddle Administrator|
|404|Company or Client Not Found|

## Remove a client from a company list
### JSON ###
#### Request ####
```
DELETE /people/companies/:id/clients/:clientid HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
```

### XML ###
#### Request ####
```
DELETE /people/companies/:id/clients/:clientid HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Huddle Administrator|
|404|Company or Client Not Found|

## Make a client available for all companies
When making a client available the default value of `IsPermitted` will be `false`.  Only once a client is made available to a company, can it be permitted using the non-administration APIs. Link header is returned containing link to progress link. In addition to header body contains information about the progress link. Details on monitoring performance can be found in [query progress section](https://github.com/Huddle/huddle-apis/wiki/Managing%20Permitted%20Clients#query-progress). 

### JSON ###
#### Request ####
```
POST /people/bulk-process/clients HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```
{
	"add": {
		"rel": "client",
		"href": "..."
	}
}
```

#### Response ####
```
HTTP/1.1 201 Created
Content-Type: application/json
Link: <...>;rel="progress"
```

```json
{
  "link": {
    "rel": "progress",
    "href": "..."
  },
}
```

### XML ###
#### Request ####
```
POST /people/bulk-process/clients HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```
<clients>
    <add rel="client" href="..." />
</clients>
```

#### Response ####
```
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+xml
Link: <...>;rel="progress"
```
```
<clients>
  <link rel="progress" href="..." />
</clients>
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Huddle Administrator|
|404|Company or Client Not Found|


## Permit a client for all companies

Permitting a client for all companies will overwrite existing setting for any company client. Link header is returned containing link to progress link. In addition to header body contains information about the progress link. Details on monitoring performance can be found in [query progress section](https://github.com/Huddle/huddle-apis/wiki/Managing%20Permitted%20Clients#query-progress). 

### JSON ###
#### Request ####
```
POST /people/bulk-process/clients HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```
{
	"permit": {
		"rel": "client",
		"href": "..."
	}
}
```

#### Response ####
```
HTTP/1.1 201 Created
Content-Type: application/json
Link: <...>;rel="progress"
```

```json
{
  "link": {
    "rel": "progress",
    "href": "..."
  },
}
```

### XML ###
#### Request ####
```
POST /people/bulk-process/clients HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```
<clients>
    <permit rel="client" href="..." />
</clients>
```

#### Response ####
```
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+xml
Link: <...>;rel="progress"
```
```
<clients>
  <link rel="progress" href="..." />
</clients>
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Huddle Administrator|
|404|Company or Client Not Found|

## Remove a client from all companies
Link header is returned containing link to progress link. In addition to header body contains information about the progress link. Details on monitoring performance can be found in [query progress section](https://github.com/Huddle/huddle-apis/wiki/Managing%20Permitted%20Clients#query-progress). 

### JSON ###
#### Request ####
```
POST /people/bulk-process/clients HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```
{
	"remove": {
		"rel": "client",
		"href": "..."
	}
}
```

#### Response ####
```
HTTP/1.1 201 Created
Content-Type: application/json
Link: <...>;rel="progress"
```

```json
{
  "link": {
    "rel": "progress",
    "href": "..."
  },
}
```

### XML ###
#### Request ####
```
POST /people/bulk-process/clients HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

```
<clients>
    <remove rel="client" href="..." />
</clients>
```

#### Response ####
```
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+xml
Link: <...>;rel="progress"
```
```
<clients>
  <link rel="progress" href="..." />
</clients>
```

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Huddle Administrator|
|404|Company or Client Not Found|
## Query Progress

### JSON ###
#### Request ####
```
GET /people/bulk-process/clients/progress/:requestId  HTTP/1.1
Content-Type: application/json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/json
Link: <...>;rel="progress"
```

```json
{
  "link": {
    "rel": "self",
    "href": "..."
  },
  "status": "InProgress"
}
```


### XML ###
#### Request ####
```
GET /people/bulk-process/clients/progress/:requestId  HTTP/1.1
Content-Type: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
Link: <...>;rel="progress"
```
```
<clients>
  <link rel="self" href="..." />
  <status>InProgress</status>
</clients>
```

### Status values
|Status| Reason |
|:-----|:-------|
|InProgress|Request is currently in progress|
|Finished|Request has completed successfully|
|Error|Requested has finished in error|

### Response - Other (no body) ###
|Status Code|Reason|
|:----------|:-----|
|403|Not a Huddle Administrator|
|404|Request Not Found|
