# BETA Summary #

The DocumentComments resource represents the paged collection of comments for a specific document resource. Comments can have mentioned entities including users, teams and everyone. 

## Keyset Pagination ##

This a lazy loading technique to perform pagination which is more performant on large datasets. On each request the client is provided with a subset of the comments with a set of links to help navigate to the next or previous set of data. Therefore the client never makes an unbounded call to the API and data can be retrieved incrementally which improves the user experience. 

The default paging for comments is to return the first 50 items sorted by its created date (with the most recent appearing first). The next and prev links are used to navigate through the pagination and bring the next/previous set of 50 comments. 

### Examples of pagination links ### 
| **Link** | **Description** |
|:---------|:----------------|
| `<link rel="current" href="../documents/123/pagedcomments?commentId=150" />` | Current results showing comments 150-199 |
| <link rel="prev" href="../documents/123/pagedcomments?commentId=100" /> | Previous page of results showing comments 100-149 |
| <link rel="next" href="../documents/123/pagedcomments?commentId=200" /> | Next page of results showing comments 150-199 |
| <link rel="first" href="../documents/123/pagedcomments" /> | First page of results showing comments 0-49 |

### Parameters ###
| **Name** | **Description** | **Methods** | **Optional** | **Default** | 
|:---------|:----------------|:------------|:-------------|:------------|
| `projection` | The response the metadata for @mentions | GET         | Yes          | Content is plain text without @mention metadata  | 

# Operations #

### Example ###

#### Request ####
```
GET /documents/123/pagedcomments HTTP/1.1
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
  <link rel="current" href="..." />
  <link rel="prev" href="..." />
  <link rel="next" href="..." />
  <link rel="first" href="..." />

  <comments>
    <comment>
      <link rel="self" href="documents/123/pagedcomments/987" />
      <link rel="delete" href="documents/123/comments/987" />   
      <content>Hey Everyone and John Smith could you help Team Comments and Jim Taylor with their work</content>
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

## Include Projection for Enriched @Mentions ##
When retrieving the comments, a projection query string can be added to the request URL in order to obtain additional information about the @mentioned, users and teams. Without the project the content will contain plain text without the @mentioned metadata to do the necessary substitutions.

The @mentions in the text are denoted by a unique identifier wrapped with square brackets. The identifiers are in the format of "resourcetype:selflink" which the client will parse and search for the information with the list of actors or teams that is provided in the response. This provides greater flexiblity for the client to render or style the @mentions without changing the API response. 

## Retrieving document comments with projection ##

### Example ###

#### Request ####
```
GET /documents/123/pagedcomments?projection=true HTTP/1.1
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
      <content>Hey [Everyone:Everyone] and [actor:http://user/id/1] could you help [team:http://team/1] and [actor:http://user/id/2] with their work</content>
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

### Error Responses ###

|Case|Response|
|:---|:-------|
|Document does not exist|404 Not Found|
|User does not have permission to document|403 Forbidden|
