# Provisional #

# Introduction #

This document proposes a "home document" format for Huddle WEBSITE Entry Points, described using the [proposed json-home specification](http://tools.ietf.org/html/draft-nottingham-json-home-00)

# Details #
Please Note:
  * resources are named with the common base uri 'my.huddle.net'
  * the base uri of the json-home document must be the same as all resources
  * base uris of both the GET request and returned assets are tld specific

```
GET / HTTP/1.1
Host: https://my.huddle.{TLD}
Accept: application/json-home
```

```
HTTP/1.1 200 OK
Content-Type: application/json-home
Cache-Control: max-age=3600
Connection: close
{
  "resources": {
    "http://api.huddle.net/rel/dashboard": {
      "href": "/myhuddle/"
    },
    "http://api.huddle.net/rel/searchpage": {
      "href-template": "/myhuddle/searchresults.aspx?searchquery={query_string}",
      "href-vars": {
        "query_string": "http://api.huddle.net/param/query_string"
      }
    },
    "http://api.huddle.net/rel/workspacepage": {
      "href-template": "/huddleworkspace/default.aspx?workspaceid={workspace_id}/",
      "href-vars": {
        "workspace_id": "http://api.huddle.net/param/workspace_id"
      }
    }
  }
}
```
