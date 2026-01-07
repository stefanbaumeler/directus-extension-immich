export type TImmichAlbum = {
    id: string
    albumName: string
    assetCount: number
    albumThumbnailAssetId: string
}

export type TImmichAsset = {
    id: string
    originalFileName: string
    originalMimeType: string
    exifInfo: {
        exifImageHeight: number
        exifImageWidth: number
        fileSizeInByte: number
    }
}
