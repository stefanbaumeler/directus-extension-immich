# Immich Directus extension

## Installation

1. `npm i directus-extension-immich`
2. In your Immich Dashboard, create an API key. It requires the following permissions: `asset.view`, `asset.read` and
   `album.read`
3. In your `docker-compose.yml` or in your `.env`, define the following environmental variables:

| Key              | Example Value                              | Description                                       |
|------------------|--------------------------------------------|---------------------------------------------------|
| `IMMICH_API_URL` | `https://example.com/api`                  | The URL to the API of your Immich instance.       |
| `IMMICH_API_KEY` | `5qDMwx3kilo3A9H2Vi3812B5c0qeLPx6YZ5jD7AS` | The API key for your Immich instance you created. |

4. Restart Directus

## Usage in Directus

### Interfaces

| Name                           | Function                                  | Type     |
|--------------------------------|-------------------------------------------|----------|
| Immich Asset Picker            | Lets you pick one asset from Immich       | `string` |
| Immich Asset Picker (Multiple) | Lets you pick multiple assets from Immich | `json`   | 
| Immich Album Picker            | Lets you pick one album from Immich       | `string` |
| Immich Album Picker (Multiple) | Lets you pick multiple albums from Immich | `json`   |

You can create them in your Data Model by clicking "Create Field". Search for "Immich" and you will find them.

### Displays

| Name                 | Function                                                              |
|----------------------|-----------------------------------------------------------------------|
| Immich Album Display | Display the name of the selected album or of multiple selected albums |

## Usage in your app

When you pick an asset or an album from Immich in Directus, Directus only stores the ID. This is to keep the storage requirements as low as possible and to avoid falling out of sync with Immich as much as possible. Thus only the ID is provided to your app by the Directus API.

- If you request this ID from your backend (for example in an SSR context), you can simply send it and Immich API key to the Immich API to get your asset or your album.
- If you request this ID from your frontend (for example in a CSR context), you have to first sent the ID to a proxy on your backend. From there, you can pass it on to the Immich API with the Immich API key to get your asset or album.
