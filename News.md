# Summary #

This classic API provides functionality for retrieving news feeds for users. The Workspaces API provides functionality for retrieving news feeds for an individual workspace.

News is a [Classic API](Classic)

## Get News for User ##

What's new feed items are generated when an item is created or modified in Huddle.

The values returned are as follows:
* `DateAdded`
* `Description`
* `DisplayName`
* `Operation`
* `TargetId` - The ID of the created or modified resource.
* `TargetText`
* `TargetType` - The type of resource that has been modified.
* `UpdatedItemDataType` - The type of item that relates to what has been modified, e.g. `document` for feed items of `"TargetType" : "Comment"`
* `Uri` - The Uri where the resource can be queried or retrieved. For some items this value will be null.
* `UserAvatar` - The link to the avatar of the user who created or modified the resource.
* `UserId` - The unique ID of the user who created or modified the resource.
* `VersionNumber` 
* `WorkspaceId` - The id of the workspace where the resource was modified. This will be `null` for the news feed items: User Profile Updated, Comments Updated.
* `WorkspaceTitle` - The title of the workspace where the resource was modified. This will be `null` for the news feed items: User Profile Updated, Comments Updated.

By default, the last 10 news items are returned. To control the number of items returned, use the optional "count" parameter in the querystring as follows: https://api.huddle.net/v1/json/workspaces/{workspace-id}/whats-new?count=5 The maximum number of items returned is 50.

No validation is performed on the count parameter, and we will default to 10 items if the parameter is missing or otherwise invalid. If the count parameter exceeds 50, we will return 50 items.

## Example 
In this example we request the whats new feed for the current authenticated user across all their workspaces

### Request
```
GET https://{host}/v1/json/whats-new HTTP/1.1
Accept: application/json
Authorization: Bearer theresamooseloose/abootthishoose
```

### Response
```
HTTP/1.1 200 OK
Content-Type: application/json
```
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

### Response Data
* `Action order:`File Added|File Updated|User Joined WS|Task Added|Task Updated|Comment added to Doc

*`Types`
* Description: null|null|null|null|null|null|comment text
* TargetType: Document|Document|User|Task|Task|Comment
* UserId: UserId|UserId|null|UserId|UserId|UserId
* TargetId: TargetId|TargetId|UserId|TargetId|TargetId|TargetId
* TargetTitle: TargetTitle|TargetTitle|Username|TargetTitle|TargetTitle|TargetTitle
* OpType: Create|Update|null|Create|Update|Create
* Date: Date|Date|Date|Date|Date|Date
* WSId: WSId|WSId|WSId|WSId|WSId|WSId 
* WSTitle: WSTitle|WSTitle|WSTitle|WSTitle|WSTitle|WSTitle|

### Error Codes

401: Authentication Error

### TargetTypes
* `Comment`
* `Document`
* `Task`
* `User`

### Operation Types
* `Create`
* `Update`
* `Delete`
* `Restore`
