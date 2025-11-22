import { NextResponse, NextRequest } from 'next/server'
import { BlobServiceClient } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME

export async function POST(request: NextRequest) {
  if (!connectionString || !containerName) {
    return NextResponse.json({ error: "Azure configuration missing" }, { status: 500 })
  }

  try {
    const formData = await request.formData()
    const fileEntry = formData.get('file')
    if (!fileEntry || !(fileEntry instanceof File)) {
      return NextResponse.json({ error: "No valid file provided" }, { status: 400 })
    }

    const file = fileEntry

    const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
    const containerClient = blobServiceClient.getContainerClient(containerName)

    const blobName = file.name
    const blockBlobClient = containerClient.getBlockBlobClient(blobName)

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    await blockBlobClient.uploadData(buffer)

    const blobUrl = blockBlobClient.url

    return NextResponse.json({ success: true, files: [{ name: blobName, url: blobUrl }] })
  } catch (error) {
    console.error("Upload error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 })
  }
}