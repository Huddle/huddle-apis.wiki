# BETA Summary #

The DocumentComments resource represents the paged collection of comments for a specific [document](Document) resource. Comments can have mentioned entities including users, teams and everyone. 

The [document](Document) resource will advertise a link with @rel value for paged comments. To retrieve the document comments, GET the _comments_ URI which will return a DocumentComments resource.

Each page will return x (still TBC) comments

|  |
|:-|

# Operations #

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
      <link rel="self" href="documents/123/pagedcomments/987" />
      <link rel="delete" href="documents/123/comments/987" />   
      <content>Hey John Smith could you help Team Comments and Jim Taylor with their work</content>
         <created>2007-10-10T09:02:17Z</created>
      <version>12</version>
      
      <actors>
        <actor name="Peter Gibson" email="peter.gibson@example.com" rel="owner">
          <link rel="self" href="..." />
          <link rel="avatar" href="..." type="image/jpg" />
          <link rel="alternate" href="..." type="text/html" />
        </actor>    
      </actors>           
    </comment>    

    <comment>
      <link rel="self" href="documents/123/comments/986" />
      <content>This is another comment for the document</content>
      <created>2007-10-10T09:02:17Z</created>
      <version>12</version>
  
      <actors>
        <actor name="Jimmy Snake" email="jimmy.snake@example.com" rel="owner">
          <link rel="self" href="..." />
          <link rel="avatar" href="..." type="image/jpg" />
          <link rel="alternate" href="..." type="text/html" />
        </actor>
      </actors>   
    </comment>
  </comments>
</documentComments>
```

## Include Projections ##
When retrieving the comments, a projection query string can be added to the request URL in order to obtain additional information about the @mentioned, users and teams. Without the project the content will contain plain text without the @mentioned metadata to do the necessary substitutions.

## Retrieving document comments with projection ##

### Example ###

#### Request ####
```
GET /documents/123/pagedcomments/1?projection=true HTTP/1.1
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
      <link rel="self" href="documents/123/pagedcomments/987" />
      <link rel="delete" href="documents/123/comments/987" />   
      <content>Hey [actor:http://user/id/1] could you help [team:http://team/1] and [actor:http://user/id/2] with their work</content>
         <created>2007-10-10T09:02:17Z</created>
      <version>12</version>
      
      <actors>  
        <actor name="Peter Gibson" email="peter.gibson@example.com" rel="owner">
          <link rel="self" href="..." />
          <link rel="avatar" href="..." type="image/jpg" />
          <link rel="alternate" href="..." type="text/html" />
        </actor>    
        <actor name="John Smith" email="john.smith@example.com" rel="mentioned-actor">
          <link rel="self" href="http://user/1" />
          <link rel="avatar" href="..." type="image/jpg" />
          <link rel="alternate" href="..." type="text/html" />
        </actor> 
        <actor name="Jim Taylor" email="Jim.Taylor@example.com" rel="mentioned-actor">
          <link rel="self" href="http://user/2" />
          <link rel="avatar" href="..." type="image/jpg" />
          <link rel="alternate" href="..." type="text/html" />
        </actor> 
      </actors>     
      <team name="Team 1" rel="mentioned-team">
        <link rel="self" href="http://team/1]" />        
      </team> 
    </comment>    

    <comment>
      <link rel="self" href="documents/123/comments/986" />
      <content>This is another comment for the document</content>
      <created>2007-10-10T09:02:17Z</created>
      <version>12</version>
  
      <actors>
        <actor name="Jimmy Snake" email="jimmy.snake@example.com" rel="owner">
          <link rel="self" href="..." />
          <link rel="avatar" href="..." type="image/jpg" />
          <link rel="alternate" href="..." type="text/html" />
        </actor>
      </actors>   
    </comment>
  </comments>
</documentComments>
```