# BETA Summary #

The DocumentComments resource represents the paged collection of comments for a specific [document](Document) resource. Comments can have mentioned entities including users, teams and everyone. 

|  |
|:-|

# Operations #

## Retrieving document comments ##

The [document](Document) resource will advertise a link with @rel value for paged comments. To retrieve the document comments, GET the _comments_ URI which will return a DocumentComments resource.

Each page will return x (still TBC) comments

### Example ###

#### Request ####
```
GET /documents/123/pagedcomments/1 HTTP/1.1
Accept: application/vnd.huddle.data+xml
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####
```
HTTP/1.1 200 OK
Content-Type: application/vnd.huddle.data+xml
```

```
<documentComments xmlns="http://schema.huddle.net/2011/02/">
  <link rel="self" href="documents/123/comments" />
  <link rel="parent" href="documents/123" />
  <link rel="create" href="..." />
  <link rel="current" href="..." />
  <link rel="prev" href="..." />
  <link rel="next" href="..." />
  <link rel="first" href="" />

  <comments>
    <comment>
      <link rel="self" href="documents/123/comments/987" />
      <link rel="delete" href="documents/123/comments/987" />
      <content>Hey [http://user/1] could you help [Team A] and [http://user/2] with their work</content>
      <contentsubstitutions>
        <people>
           <user>
             <DisplayName>John Hunter</DisplayName>
             <link rel="self" href="http://user/1" />
             <link rel="alternate" href="..." />
           </user>
           <user>
             <DisplayName>John Hunter</DisplayName>
             <link rel="self" href="http://user/1" />
             <link rel="alternate" href="..." />
           </user>
        </people>
        <teams>
           <team>
             <key>Team A</key>
             <value>
               <link rel="self" href="..." />
             </value>
           <team>
        </teams>
      </contentsubstitutions>
      <created>2007-10-10T09:02:17Z</created>
      <version>12</version>

      <actor name="Peter Gibson" email="peter.gibson@example.com" rel="owner">
        <link rel="self" href="..." />
        <link rel="avatar" href="..." type="image/jpg" />
        <link rel="alternate" href="..." type="text/html" />
      </actor>  
    </comment>

    <comment>
      <link rel="self" href="documents/123/comments/986" />
      <content>This is another comment for the document</content>
      <created>2007-10-10T09:02:17Z</created>
      <version>12</version>

      <actor name="Jimmy Snake" email="jimmy.snake@example.com" rel="owner">
        <link rel="self" href="..." />
        <link rel="avatar" href="..." type="image/jpg" />
        <link rel="alternate" href="..." type="text/html" />
      </actor>     
    </comment>
  </comments>
</documentComments>
```