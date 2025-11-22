import { BlobServiceClient, generateBlobSASUrl, BlobSASPermissions, SharedKeyCredential } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME
const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME
const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const { name } = req.query

    if (!name) {
      return res.status(400).json({ error: "File name is required" })
    }

    const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
    const containerClient = blobServiceClient.getContainerClient(containerName)

    // Generate SAS URL for temporary access
    const expiryTime = new Date()
    expiryTime.setHours(expiryTime.getHours() + 1)

    const sasUrl = generateBlobSASUrl(
      accountName,
      containerName,
      name,
      new SharedKeyCredential(accountName, accountKey),
      {
        permissions: BlobSASPermissions.parse("r"),
        expiresOn: expiryTime,
      },
    )

    return res.status(200).json({ success: true, url: sasUrl })
  } catch (error) {
    console.error("Download error:", error)
    return res.status(500).json({ error: error.message })
  }
}
