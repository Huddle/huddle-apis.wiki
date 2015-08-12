# Summary #

A user's summary calendar represents a collection of all the [tasks](Task) a user has access to across all their [workspaces](Workspace).

## Beta warning ##

The calendar APIs are in Beta and differ in format to the other APIs documented here, documentation about how to use the calendar APIs can be found at the CalendarApi page.

|  |
|:-|

# Operations #

## Retrieving the summary calendar for a user ##

### Example ###

#### Request ####
```
GET /v2/calendar/workspaces/all HTTP/1.1
Content-Type: application/xml
Accept: application/xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/xml
```

```
<SummaryCalendar Uri="..." AltUri="..." xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <Events>
    <Task ... />
  </Events>
</SummaryCalendar>
```


---


# Syntax #

## Example ##

```
<SummaryCalendar Uri="..." AltUri="...">
  <Events>
    <Task ... />
  </Events>
</SummaryCalendar>
```

## Properties ##

| **Name** | **Description** |
|:---------|:----------------|
| @Uri     | The current URI of this summary calendar. |
| @AltUri  | The URI of an alternative representation of the user's calendar. This is currently an iCalendar feed that contains the user's meetings and file approvals, as well as the user's tasks. |
| Events   | A collection containing all the [tasks](Task) that the user has access to across all of their [workspaces](Workspace). |
