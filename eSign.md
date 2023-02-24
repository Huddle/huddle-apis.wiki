# Summary

Huddle workspace user able to request digital signature on their files to same workspace member. Huddle user also able to perform the digital signature on eSign. 

_Note: These APIs are yet to release public._

# Operations
## Create sign request
### Example
The following example to create sign request on document id `123` to user id `1001` and `1002`.

### Request:
```
POST /signrequest HTTP/1.1
Accept: application/vnd.huddle.data+json
Authorization: Bearer frootymcnooty/vonbootycherooty
```
```
{
  "documentId": 123,
  "signees": [
    {
      "signeeId":1001
    },
		{
      "signeeId":1002
    }
  ]
}
```
### Request Properties
|*Name*|*Parent Node*|*Description*|*Type*|*Sample Value*|
|:-----|:------------|:-----|:------------|:-------------|
|documentId| _null_| Document's Id | Integer | 123 |
|signees |_null_| Array of signee | Array of object | |
|signeeId|signees| Integer | Signee's Id | 1001 | 