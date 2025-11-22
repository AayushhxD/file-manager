import { NextResponse } from 'next/server'
import { BlobServiceClient } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME

export async function GET() {
  if (!connectionString || !containerName) {
    return NextResponse.json({ error: "Azure configuration missing" }, { status: 500 })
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

    return NextResponse.json(blobs)
  } catch (error) {
    console.error("List error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 })
  }
}