# Summary #

As a company manager, I want to get a list of all members and all workspaces within my company, so that I can see who is in my company

## Beta warning ##

The API is in Beta

|  |
|:-|

# Operations #

## Export the members and workspaces within my company to xls ##

You can GET xls for a given company by company id.

### XML Example ###

In this example we are asking for the xls from company with id 123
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

In this example we are asking for the xls from company with id 123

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


### Attachment for JSON and XML ###
#### Company Export [dd/mm/yyyy].xls ####