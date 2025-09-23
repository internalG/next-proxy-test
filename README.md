# Proxy with Next.js and OAuth

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
Its purpose is to test proxy support using Node.js environment variables.

## Getting Started

Follow the following steps to set up and run the app:

1. Generate an `AUTH_SECRET`
  Run `npx auth secret`
  Auth.js requires an AUTH_SECRET environment variable.
  This is a random string used to encrypt tokens and email verification hashes.

2. Configure GitHub OAuth Credentials
   Create a GitHub OAuth application:
     * Go to GitHub → Settings → Developer settings → OAuth Apps.
     * Click New OAuth App and fill in the required fields.
     * Get your Client ID and Client Secret.

   For more detailed instructions check out: <https://authjs.dev/guides/configuring-github>

3. After completing the steps above, your .env.local should look like:

   ```env
    AUTH_SECRET={AUTH_SECRET}
    AUTH_GITHUB_ID={CLIENT_ID}
    AUTH_GITHUB_SECRET={CLIENT_SECRET}
   ```

4. Start the Proxy Server.
   You can use the provided `proxyserver.js` 
   or substitute your own proxy server.

5. Run the development server with Proxy Environment Variables.
   Run the development server with NODE_USE_ENV_PROXY set to 1, along with HTTP_PROXY / HTTPS_PROXY environment variables:

   Example, for this app with proxy server `proxyserver.js`:

   ```bash
    NODE_USE_ENV_PROXY=1 \
    HTTP_PROXY=http://127.0.0.1:8000 \
    npm run dev
   ```

6. You should now see all requests to `api.github.com` logged by the proxy server.
