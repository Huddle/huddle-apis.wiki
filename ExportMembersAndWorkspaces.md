# Summary #

As a company manager, I want to get a list of all members and all workspaces within my company, so that I can see who is in my company

## Beta warning ##

The API is in Beta

|  |
|:-|

# Operations #

## Export the members and workspaces within my company to CSV ##

You can GET the company for a given ID and it will display the representation for a single Company.

### XML Example ###

In this example we are asking for the company with id 123
#### Request ####
```
GET /people/companies/123/exportmembersandworkspaces HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```
HTTP/1.1 200 OK
Content-Type: application/xml
```
```
<company>
  <link rel="self" href="people/companies/123/exportmembersandworkspaces " />  
</company>
```

### JSON Example ###

In this example we are asking for a company specifying json in the accept header.

#### Request ####
```
GET /people/companies/123/exportmembersandworkspaces  HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```

  {
    "links" : [{
      "rel" : "self",
        "href" : "people/companies/123/exportmembersandworkspaces "
    }]
  }

```


---


