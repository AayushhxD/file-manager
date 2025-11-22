# CloudDrive - Azure File Manager

A modern, beautiful file management application built with Next.js and Azure Blob Storage.

## Features

- 🚀 **Modern UI**: Beautiful gradient design with dark theme
- 📤 **Drag & Drop Upload**: Easy file uploading with progress tracking
- 📁 **File Management**: List, download, and delete files
- ☁️ **Azure Integration**: Secure storage with Azure Blob Storage
- 📊 **Real-time Stats**: Live file count and storage usage
- 🔔 **Toast Notifications**: User-friendly feedback for all actions
- 📱 **Responsive Design**: Works perfectly on all devices

## Tech Stack

- **Frontend**: Next.js 16, React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Storage**: Azure Blob Storage
- **Styling**: Custom CSS with modern gradients and animations

## Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cloud-drive
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Azure Storage**
   - Create an Azure Storage Account
   - Get your connection string, account name, and key
   - Update `.env.local` with your Azure credentials:
   ```
   AZURE_CONNECTION_STRING=your_connection_string
   AZURE_STORAGE_ACCOUNT_NAME=your_account_name
   AZURE_STORAGE_ACCOUNT_KEY=your_account_key
   AZURE_CONTAINER_NAME=your_container_name
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## API Endpoints

- `GET /api/list` - List all files
- `POST /api/upload` - Upload files
- `GET /api/download?name=filename` - Download file
- `DELETE /api/delete?name=filename` - Delete file

## Features in Detail

### File Upload
- Drag and drop interface
- Multiple file selection
- Real-time upload progress
- Success/error notifications

### File Management
- View all uploaded files in a clean table
- Download files with temporary SAS URLs
- Delete files with confirmation modal
- File type icons and size formatting

### User Interface
- Modern gradient backgrounds
- Glassmorphism effects
- Smooth animations and transitions
- Responsive design for mobile and desktop

## Security

- Azure SAS tokens for secure file access
- Environment variable configuration
- No sensitive data exposed to client

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
