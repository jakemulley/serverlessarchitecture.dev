---
title: Simple API
tagline: Reference architecture for a simple serverless API.
---

## Generic

```mermaid
flowchart TD
  accTitle: Generic serverless API
  accDescr: An API Gateway connects to a Function-as-a-Service, which connects to a backend database. Both connections are bidirectional.
  gateway[API Gateway] <--> fn[Function-as-a-Service]
  fn <--> database[Backend database]
```

## AWS

```mermaid
flowchart TD
  accTitle: AWS serverless API
  accDescr: Amazon API Gateway connects to AWS Lambda, which connects to Amazon DynamoDB. Both connections are bidirectional.
  gateway[Amazon API Gateway] <--> fn[AWS Lambda]
  fn <--> database[Amazon DynamoDB]
```
