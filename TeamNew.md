# Summary #

The Membership Team API is a representation of a given Team within Huddle.

## Beta warning ##

The Membership Team API is in Alpha 

# Status #
| **Operation** | **Status** |
|:--------------|:-----------|
|[Retrieving a team](TeamNew#Retrieve-a-Team)|Alpha        |
|[Create a team](TeamNew#Create-a-Team)|Alpha        |

# Operations #

## Retrieve a Team ##

You can GET a given team and it will display the information for that team.

### Example for getting a team ###

The following example requests information for a team with id 456 within a workspace with id 123.

#### Request ####
```http
GET /membership/workspace/123/team/456 HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```http
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+json
```
```json
{
  "links" : [
    { "rel" : "self", "href" : ".../membership/workspace/123/team/456"/},
    { "rel" : "parent", "href" : ".../membership/workspace/123"/}
  ],
  "name" : "My Important team",
  "createdDate" : "2014-07-04T14:13:57.447Z",
}
```
## Response Properties ##

| **Name** | **Description** |
|:---------|:----------------|
| name    | The name of the team |
| createdDate | The date the team was created |

## Response Link relations ##

| **Name** | **Description** | **Methods** |
|:---------|:----------------|:------------|
| self     | The URI of this team | GET         |
| parent  | The URI of the workspace the team belongs to | GET         |

#### Other Responses ####

|Case|Response|
|:---|:-------|
|Invalid authorization token|401 Unauthorized|
|Actor must be workspace member or Account Manager or Company Manager|403 Forbidden|
|Team or workspace does not exist|404 Not Found|

## Create a Team ##
The following example requests a team to be created for a workspace with id 123. A workspace cannot contain duplicate team names.

#### Request ####
```http
POST /membership/workspace/123/team HTTP/1.1
Accept: application/vnd.huddle.data+json
Content-Type: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```
```json
{
    "name": "My first team!"
}
```
#### Response ####

```http
HTTP/1.1 201 Created
Content-Type: application/vnd.huddle.data+json
Location: .../membership/workspace/123/team/456

```
```json
{
  "links" : [
    { "rel" : "self", "href" : ".../membership/workspace/123/team/456" },
    { "rel" : "parent", "href" : ".../membership/workspace/123"}
  ],
  "name" : "My first team!",
  "createdDate" : "2019-05-04T14:13:57.447Z",
}
```

## Request Properties ##

| **Name** | **Description** |
|:---------|:----------------|
| name    | The name of the team |


#### Other Responses ####
Refer to [General HTTP Status Codes](HttpStatusCodes).

Below are responses related to this resource:

|Case|Response|
|:---|:-------|
|Actor is not a Workspace Manager|403 Forbidden|
|Name already exists| 409 Conflict|


