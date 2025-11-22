import { NextResponse, NextRequest } from 'next/server'
import { BlobServiceClient, BlobSASPermissions } from "@azure/storage-blob"

const connectionString = process.env.AZURE_CONNECTION_STRING
const containerName = process.env.AZURE_CONTAINER_NAME

export async function POST(request: NextRequest) {
  if (!connectionString || !containerName) {
    return NextResponse.json({ error: "Azure configuration missing" }, { status: 500 })
  }

  try {
    const { fileName, linkType, expiresIn, password } = await request.json()

    if (!fileName) {
      return NextResponse.json({ error: "File name is required" }, { status: 400 })
    }

    // Generate a unique share ID
    const shareId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)

    // Calculate expiration date
    const expiresAt = expiresIn === 'never' ? null :
      new Date(Date.now() + parseInt(expiresIn) * 24 * 60 * 60 * 1000)

    // In a real application, you'd store this share metadata in a database
    // For now, we'll create a shareable URL that can be used to access the file
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    const shareUrl = `${baseUrl}/share/${shareId}`

    // Store share metadata (in production, use a database)
    // For demo purposes, we'll use a simple in-memory store or localStorage simulation
    const shareData = {
      id: shareId,
      fileName,
      linkType,
      expiresAt: expiresAt?.toISOString(),
      password: password || null,
      createdAt: new Date().toISOString(),
      accessCount: 0
    }

    // In production, save to database here
    console.log('Share created:', shareData)

    return NextResponse.json({
      success: true,
      shareUrl,
      shareId,
      expiresAt: expiresAt?.toISOString()
    })
  } catch (error) {
    console.error("Share error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 })
  }
}

// GET endpoint to access shared files
export async function GET(request: NextRequest) {
  if (!connectionString || !containerName) {
    return NextResponse.json({ error: "Azure configuration missing" }, { status: 500 })
  }

  try {
    const { searchParams } = new URL(request.url)
    const shareId = searchParams.get('id')

    if (!shareId) {
      return NextResponse.json({ error: "Share ID is required" }, { status: 400 })
    }

    // In a real application, you'd fetch share metadata from database
    // For demo, we'll simulate this
    const shareData = {
      fileName: searchParams.get('file') || 'sample-file.txt',
      linkType: 'download',
      expiresAt: null,
      password: null
    }

    // Check if share has expired
    if (shareData.expiresAt && new Date() > new Date(shareData.expiresAt)) {
      return NextResponse.json({ error: "Share link has expired" }, { status: 410 })
    }

    // Generate SAS token for the file
    const blobServiceClient = BlobServiceClient.fromConnectionString(connectionString)
    const containerClient = blobServiceClient.getContainerClient(containerName)
    const blobClient = containerClient.getBlockBlobClient(shareData.fileName)

    // Create SAS token with appropriate permissions
    const sasOptions = {
      containerName,
      blobName: shareData.fileName,
      permissions: BlobSASPermissions.parse('r'), // Read permission
      expiresOn: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
    }

    const sasToken = await blobClient.generateSasUrl(sasOptions)

    return NextResponse.json({
      fileName: shareData.fileName,
      url: sasToken,
      linkType: shareData.linkType
    })
  } catch (error) {
    console.error("Share access error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 })
  }
}