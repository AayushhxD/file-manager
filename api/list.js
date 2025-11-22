import { BlobServiceClient } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
    const containerClient = blobServiceClient.getContainerClient(containerName)

    const blobs = []
    for await (const blob of containerClient.listBlobsFlat()) {
      blobs.push({
        name: blob.name,
        size: blob.properties.contentLength,
        lastModified: blob.properties.lastModified,
        url: `${containerClient.getBlockBlobClient(blob.name).url}`,
      })
    }

    return res.status(200).json(blobs)
  } catch (error) {
    console.error("List error:", error)
    return res.status(500).json({ error: error.message })
  }
}
