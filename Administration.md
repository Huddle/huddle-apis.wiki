# Administration

The APIs described on this page are accessible only to Huddle administrators.

## Log out a user on all devices

This API will revoke access for the given user, logging them out on all clients.


Request

    DELETE /admin/user/123/sessions
    Host: login.huddle.net
    Authorization: ... an admin access token ...

Response

    204 No Content
