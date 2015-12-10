## Getting Clients
```http
GET /people/companies/:id/clients HTTP/1.1
```
A list of clients, `isPermitted` meaning that the company allows the client to access its data.
```json
{
  "links": [{
    "rel": "self",
    "href": "..."
  }],
	"clients": [{
		"links": [{
			"rel": "self",
			"href": "..."
		}],
		"name": "Huddle for Mac",
		"isPermitted": true,
		"isPublic": true
	}, {
		"links": [{
			"rel": "self",
			"href": "..."
		}],
		"name": "Huddle for Office",
		"isPermitted": true,
		"isPublic": true
	}, {
		"links": [{
			"rel": "self",
			"href": "..."
		}],
		"name": "Huddle for Windows",
		"isPermitted": true,
		"isPublic": true
	}, {
		"links": [{
			"rel": "self",
			"href": "..."
		}],
		"name": "Huddle for iOS",
		"isPermitted": false,
		"isPublic": true
	}, {
		"links": [{
			"rel": "self",
			"href": "..."
		}],
		"name": "3rd Party Company Client",
		"isPermitted": true,
		"isPublic": false
	}]
}
```

```xml
<clients>
    <links>
        <link rel="self" href="..." />
    </links>
    <client>
        <links>
            <link rel="self" href="..." />
        </links>
        <name>Huddle for Mac</name>
        <isPermitted>true</isPermitted>
        <isPublic>true</isPublic>
    </client>
    <client>
        <links>
            <link rel="self" href="..." />
        </links>
        <name>Huddle for Office</name>
        <isPermitted>true</isPermitted>
        <isPublic>true</isPublic>
    </client>
    <client>
        <links>
            <link rel="self" href="..." />
        </links>
        <name>Huddle for Windows</name>
        <isPermitted>true</isPermitted>
        <isPublic>true</isPublic>
    </client>
    <client>
        <links>
            <link rel="self" href="..." />
        </links>
        <name>Huddle for iOS</name>
        <isPermitted>false</isPermitted>
        <isPublic>true</isPublic>
    </client>
    <client>
        <links>
            <link rel="self" href="..." />
        </links>
        <name>3rd Party Client</name>
        <isPermitted>true</isPermitted>
        <isPublic>false</isPublic>
    </client>
</clients>
```

## Permitting Clients
```http
PUT /people/companies/:id/clients/permitted HTTP/1.1
```
Replace the clients permitted by a company to access its data with the clients sent in the request.

Returns a `204 No Content` if the operation was successful. Returns a `400 Bad Request` if clients were not able to be permitted.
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

```xml
<permittedClients>
	<link rel="client" href="..." />
	<link rel="client" href="..." />
</permittedClients>
```

## Getting Permitting Clients
```http
GET /people/companies/:id/clients/permitted HTTP/1.1
```
Get the clients permitted by a company to access its data.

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

```xml
<permittedClients>
	<link rel="client" href="..." />
	<link rel="client" href="..." />
</permittedClients>
```