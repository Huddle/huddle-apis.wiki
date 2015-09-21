# Summary #

This classic API provides functionality for retrieving news feeds for users. The Workspaces API provides functionality for retrieving news feeds for an individual workspace.

News is a Classic API See [Classic](Classic)

|  |
|:-|

# Operations #

## Get News for User ##

What's new feed items are generated when an item is created or modified in Huddle.net.

The **TargetId** is the unique Id of the modified resource.

The **TargetType** is the type of item that has been modified.

The **UpdatedItemDataType** is the type of item that relates to what has been modified.

The **UserId** is the unique ID of the user who created or modified the resource.

The **UserAvatar** is the link to the avatar of the user who created or modified the resource.

The **Uri** is the Uri where the resource can be queried or retrieved. If we do not yet support accessing a resource through the API, the value will be null.

The **WorkspaceId** is the id of the workspace where the resource was modified. This property will be null when a user profile or comment section is updated.

By default, the last 10 news items are returned. To control the number of items returned, use the optional "count" parameter in the querystring as follows: https://api.huddle.net/v1/json/workspaces/{workspace-id}/whats-new?count=5 The maximum number of items returned is 50.

No validation is performed on the count parameter, and we will default to 10 items if the parameter is missing or otherwise invalid. If the count parameter exceeds 50, we will return 50 items.

### URL Template ###
```
GET https://{host}/v1/json/whats-new
```

This call gets the news for the authenticated user
### Example Response ###
```json
{
    "Data": [
        {
            "DateAdded": {
                "Day": 7,
                "Hour": 10,
                "Minute": 52,
                "Month": 8,
                "Year": 2008
            },
            "Description": "test",
            "DisplayName": "Test User for Whats new Ip Restriction test",
            "TargetId": 382720,
            "TargetText": "I should appear in tests",
            "TargetType": "Whiteboard",
            "UpdatedItemDataType": "whiteboard",
            "Uri": null,
            "UserId": 382694,
            "UserAvatar": "...",
            "VersionNumber": 1,
            "WorkspaceId": 382713,
            "WorkspaceTitle": "Open workspace"
        }
    ],
    "Error": null,
    "Success": true
}
```
# Error Codes #
400: The id provided could not be recognised

401: Authentication error

403: You do not have permission to access the item requested

500: There was an error processing your request
