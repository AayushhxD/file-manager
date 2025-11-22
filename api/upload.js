import { BlobServiceClient } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME

export default async function handler(req, res) {
  if (!req || !res) {
    // Vite dev server fallback
    return
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
    const containerClient = blobServiceClient.getContainerClient(containerName)

    const files = req.files

    if (!files || Object.keys(files).length === 0) {
      return res.status(400).json({ error: "No files provided" })
    }

    const uploadedFiles = []

    for (const key in files) {
      const file = files[key]
      const blobName = file.name
      const blockBlobClient = containerClient.getBlockBlobClient(blobName)

      await blockBlobClient.uploadData(file.data)

      const blobUrl = blockBlobClient.url
      uploadedFiles.push({ name: blobName, url: blobUrl })
    }

    return res.status(200).json({ success: true, files: uploadedFiles })
  } catch (error) {
    console.error("Upload error:", error)
    return res.status(500).json({ error: error.message })
  }
}
