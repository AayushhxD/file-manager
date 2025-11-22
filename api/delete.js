import { BlobServiceClient } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME

export default async function handler(req, res) {
  if (req.method !== "DELETE") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const { name } = req.query

    if (!name) {
      return res.status(400).json({ error: "File name is required" })
    }

    const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
    const containerClient = blobServiceClient.getContainerClient(containerName)
    const blockBlobClient = containerClient.getBlockBlobClient(name)

    await blockBlobClient.delete()

    return res.status(200).json({ success: true, message: "File deleted" })
  } catch (error) {
    console.error("Delete error:", error)
    return res.status(500).json({ error: error.message })
  }
}
