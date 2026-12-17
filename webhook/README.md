# n8n Webhook API

This Express API accepts submissions at `POST /api/submit` and forwards them
to the configured n8n webhook.

## Run locally

Install dependencies:

```powershell
npm install
```

Set the n8n webhook URL in the current PowerShell session, then start the API:

```powershell
$env:N8N_WEBHOOK_URL = "https://<your-n8n-host>/webhook/<your-webhook-id>"
npm start
```

The API listens at `http://localhost:3000`. Requests must include `name` and
`email`; `phone` and `message` are optional.




Workflows can be created in n8n to handle the incoming data. For example, you could create a workflow that sends an email notification or stores the data in a database.
![alt text](image.png)
