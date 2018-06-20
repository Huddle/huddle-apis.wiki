# Document Content Conversion Links #

## Description ## 

The endpoint exposes the available mime types a document can be downloaded

### Example ###

In this example we request the content download links of a document which is a list of links for each mimetype that's available for conversion. The links will also show whether the file has already been converted. 

#### Request ####
```
GET .../files/document/123/content-links HTTP/1.1
Authorization: OAuth2 frootymcnooty/vonbootycherooty
```

#### Response ####

```
HTTP/1.1 200 OK 
Content-Type: application/json
Content-Length: 198


/files/document/123/content-links:GET {
    links: [
        {
            {
              "rel": "content",
              "href": ".../files/documents/28270305/content?mimetype=application%2Fpdf%2C+application",
              "type": "application/pdf",
              "title": "excel.pdf",
              "conversion-status": ready
            },
            {
              "rel": "content",
              "href": ".../files/documents/40638304/content?mimetype=application%2Fvnd.openxmlformats-officedocument.spreadsheetml.sheet%0D%0A",
              "type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
              "title": "excel.pdf",
              "conversion-status": notdone
            },
        }
    ]
}
```

## Status Codes ##
| **Operation** | **Status** |
|:--------------|:-----------|
| GET for existing document | 200 |
| Document does not exist | 404 |