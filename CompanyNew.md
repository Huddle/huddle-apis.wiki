# Summary

The Membership Companies API is a representation of companies within Huddle.

## Warning ##

The Membership Companies API is in Alpha

# Status

| **Operation** | **Status** |
|:--------------|:-----------|
|[Retrieve a company](CompanyNew#Retrieve-a-Company)|Alpha|
|[Create a company](CompanyNew#Create-a-Company)|Alpha|

# Operations

## Retrieve a company

You can GET a given company by its ID.

### Example

Example request, asking for the company with ID 123:

```http
GET /companies/123 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

Example response:

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```

```json
{
  "links" : [
    { "rel" : "self", "href" : "..." }
  ],
  "name" : "My company",
}
```

## Response Properties ##

| **Name**    | **Description**                    |
|:------------|:-----------------------------------|
| name        | The name of the company            |

### Response Link relations

| **Name** | **Description** | **Methods** |
|:---------|:-------------------------------------------------------|:------------|
| self     | The URI of this company.                             | GET         |

### Other Responses

|Case                                                                 |Response        |
|:--------------------------------------------------------------------|:---------------|
|Invalid authorization token                                          |401 Unauthorized|
|Actor is not a Company Manager or a Huddle admin                     |403 Forbidden   |
|Company does not exist                                               |404 Not Found   |

## Create a Company

Companies can be created by Huddle admins only.

### Example

#### Request ####

```http
POST /companies HTTP/1.1
Content-Type: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```

```json
{
    "name": "My brand new company!"
}
```

#### Response ####

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+json
Location: .../companies/123
```

```json
{
  "links" : [
    { "rel" : "self", "href" : "..." }
  ],
  "name" : "My brand new company!"
}
```

## Request Properties ##

| **Name** | **Description**           |
|:---------|:--------------------------|
| name     | The name of the workspace |

#### Other Responses ####

Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource

|Case                                                         |Response     |
|:------------------------------------------------------------|:------------|
|Invalid authorization token                                  |401 Unauthorized|
|A non admin user request to create a company                 |403 Forbidden|
|Admin is sending the request without a name                  |400 Bad Request|
|The company name exceeds 255 characters                      | 400 Bad Request|
|The company name already exits                               | 409 Conflict|

