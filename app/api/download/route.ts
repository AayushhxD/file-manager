import { NextResponse, NextRequest } from 'next/server'
import { BlobServiceClient, generateBlobSASQueryParameters, BlobSASPermissions, StorageSharedKeyCredential } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME
const accountName = process.env.AZURE_STORAGE_ACCOUNT_NAME
const accountKey = process.env.AZURE_STORAGE_ACCOUNT_KEY

export async function GET(request: NextRequest) {
  if (!connectionString || !containerName || !accountName || !accountKey) {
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
    const expiryTime = new Date()
    expiryTime.setHours(expiryTime.getHours() + 1)

    const sasUrl = generateBlobSASQueryParameters(
      {
        containerName,
        blobName: name,
        permissions: BlobSASPermissions.parse("r"),
        expiresOn: expiryTime,
      },
      new StorageSharedKeyCredential(accountName, accountKey)
    ).toString()

    const fullUrl = `${containerClient.getBlockBlobClient(name).url}?${sasUrl}`

    return NextResponse.json({ success: true, url: fullUrl })
  } catch (error) {
    console.error("Download error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 })
  }
}