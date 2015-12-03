# End an impersonation session

Request
```
POST https://login.huddle.net/impersonation/end HTTP/1.1
Host: login.huddle.net
Authorization: ... an impersonation access token ...
```

Response
```
HTTP/1.1 204 No Content
Set-Cookie: auth_token=;max-age=0
```