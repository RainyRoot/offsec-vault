# MongoDB (27017)

```bash
mongosh "mongodb://<username>:<password>@<host>:<port>"
```

## Core commands
```javascript
show dbs                              // list databases
use <database>                        // switch database
show collections                      // list collections
db.<collection>.find()                // all documents
db.<collection>.find({ key: "value"}) // filtered
db.getCollectionNames()               // all collections
db.<collection>.stats()               // metadata
db.flag.find().pretty()               // readable output
```

## Useful queries
```javascript
// documents where a password field exists
db.<collection>.find({ "password": { $exists: true } })

// create a user with readWrite
db.createUser({ user: "newuser", pwd: "password",
  roles: [ { role: "readWrite", db: "test" } ] })
```

## Backup / dump
```bash
mongodump   # dump database content
```

## Related
- [[../00-initial-enumeration]]
