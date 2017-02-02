# Summary #

The Member Search API provides a list of Members filtered by a query when a given First name, Last name or email address is provided.

# Status #
| **Operation** | **Status** |
|:--------------|:-----------|
|Search Members|200         |

# Operations #

## Search Members ##

When searching for Members, the response will contain a list of Members that match the query across the start of firstname, lastname or email. Members are filtered by the Companies of which the authenticated Identity is a Member. Actor is an abbreviated Member resource. In the current version, actor users can not search for themselves.

The API is hosted on its own website 'member'

### Example ###

#### Request ####

```
GET /members/search?q=dom&hits=10
Accept: application/vnd.huddle.data+xml (or+json)
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```
```
<members>
    <link rel="self" href="..." />
    <members>
        <actor rel="member" name="Dominic Green" email="dominic.green@huddle.com">
            <link rel="avatar" href="..." type="image/jpg" />
            <link rel ="profile" href="..." type="..." />
            <identity email="dominic.green@huddle.com" />
        </actor>
    </members>
</members>
```
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```
```
{
  "links": [
    { "rel": "self", "href": "..." }
  ],
  "members": [{
    "links": [
        {"rel": "avatar", "href" : "...", "type" : "..." },
        {"rel": "profile", "href": "...", "type":"..."}
    ],
    "name": "Dominic Green",
    "email": "dominic.green@huddle.com",
    "rel": "member",
    "identity": {
        "email": "dominic.green@huddle.com"
    }
  }]
}
```

Note: Unlike elsewhere in the API, the Actor links do not currently include self or alternate links.

## Parameters ##
| **Name** | **Description** | **Methods** | **Optional** |
|:---------|:----------------|:------------|:-------------|
| q        | The query to complete on | GET         | No           |
| hits     | The number of results to return. Defaults to 10. Max 20. | GET         | Yes          |

## Link relations ##
| **Name** | **Description** | **Methods** |
|:---------|:----------------|:------------|
| self     | The URI of the resource | GET         |

#### Other Responses ####

|Case|Response|
|:---|:-------|
|q is empty or whitespaces|400 Bad request|
|Actor is not found | 404 Not Found|
|No company ids found for that actor| 404 Not Found|
|Hits less than 1 |400 Bad request|
|Hits more than 20|400 Bad request|
|POST, DELETE, PUT used|405 Method not allowed|
|Elastic Search is unavailable|503 Service unavailable|
