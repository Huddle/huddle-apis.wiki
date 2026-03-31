# Summary

The GET operation shows which fields are editable and provides a template for the PUT operation, which updates the company settings. The link for editing the settings can be found by retrieving the settings.

> **Note:** This document uses the `/people` API prefix. A newer `/membership` equivalent is also available — see [CompanyNew](CompanyNew).

## Operations

| Method | Path | Purpose | Details |
| :-- | :-- | :-- | :-- |
| `GET` | `/people/companies/123/settings/edit` | Retrieve the editable company settings | [Jump](#retrieve-the-editable-company-settings) |
| `PUT` | `/people/companies/{companyId}/settings/edit` | Creating or updating the settings | [Jump](#creating-or-updating-the-settings) |

## Retrieve the editable company settings

If the company settings has not been created for a Company then a default template, which has  as disabled, will be returned.

### XML Example

In this example we are asking for the setting from the company with id 123

#### Request

```http
GET /people/companies/123/settings/edit HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/xml
```

```xml
<settings>
  <setting>
    <name>MobilePin</name>
    <enabled>true</enabled>
  </setting>
</settings>
```

### JSON Example

#### Request

```http
GET /people/companies/123/settings/edit HTTP/1.1
Accept: application/vnd.huddle.data+json
Content-Type: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response

```json
{
  settings: [
    {
      "name" : "MobilePin",
      "enabled" : true
    }
  ]
}
```

### Other Responses

|Case|Response|
|:---|:-------|
|401 Unauthorized|Invalid authorization token|
|404 Not Found|Not a company manager|
|404 Not Found|Company does not exist|

---

## Creating or updating the settings

A PUT to the  settings API will create or update it (overwriting the previous settings setup for the company) to the contents of the request.
The Actor must be a Company Manager to update the company settings.

## Retrieve the editable settings

If the company settings has not been created for a Company then a default template, which has the settings as disabled, will be returned.

### XML Example

#### Request

```http
PUT /people/companies/123/settings/edit HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response

```http
HTTP/1.1 200 OK
Content-Type: application/xml
```

```xml
<companysettings>
<settings>
  <setting>
    <name>MobilePin</name>
    <enabled>true</enabled>
  </setting>
</settings>
</companysettings>
```

### JSON Example

#### Request

```http
PUT /people/companies/123/settings/edit HTTP/1.1
Accept: application/vnd.huddle.data+json
Content-Type: application/vnd.huddle.data+json
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response

```json
{
  settings: [
    {
      "name" : "MobilePin",
      "enabled" : true
    }
  ]
}
```

### Other Responses

|Case|Response|
|:---|:-------|
|400 Unauthorized|Invalid company settings type|
|401 Unauthorized|Invalid authorization token|
|404 Not Found|Not a company manager|
|404 Not Found|Company does not exist|
