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