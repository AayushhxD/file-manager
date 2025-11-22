import { NextResponse, NextRequest } from 'next/server'
import { BlobServiceClient } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME

export async function DELETE(request: NextRequest) {
  if (!connectionString || !containerName) {
    return NextResponse.json({ error: "Azure configuration missing" }, { status: 500 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const name = searchParams.get('name')

    if (!name) {
      return NextResponse.json({ error: "File name is required" }, { status: 400 })
    }

    const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
    const containerClient = blobServiceClient.getContainerClient(containerName)
    const blockBlobClient = containerClient.getBlockBlobClient(name)

    await blockBlobClient.delete()

    return NextResponse.json({ success: true, message: "File deleted" })
  } catch (error) {
    console.error("Delete error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 })
  }
}