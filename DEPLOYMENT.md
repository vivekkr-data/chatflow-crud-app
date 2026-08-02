# Upload to GitHub and deploy

This repository is ready to deploy as one Node.js web service. EJS serves the interface, Express runs the API/routes, and MongoDB Atlas stores messages.

## Part 1 — Upload to GitHub

1. Extract `chatflow-professional-github.zip`.
2. Sign in to [GitHub](https://github.com/) and select **New repository**.
3. Name it `chatflow-crud-app`, keep it Public, and do not add another README or `.gitignore`.
4. Open the empty repository and choose **uploading an existing file**.
5. Drag **all contents inside the extracted `chatflow` folder** into GitHub. Ensure `app.js`, `package.json`, `views`, `public`, `models`, and `render.yaml` are at the repository root.
6. Enter `Initial commit: ChatFlow CRUD application` and choose **Commit changes**.

Never upload a real `.env` file. Only `.env.example` belongs in GitHub.

## Part 2 — Create the MongoDB Atlas database

1. Create or sign in to a [MongoDB Atlas](https://www.mongodb.com/atlas) account.
2. Create a free cluster.
3. Under **Database Access**, create a database user with a strong password.
4. Under **Network Access**, allow connections from your Render service. For the simplest demo deployment, `0.0.0.0/0` allows access from anywhere; protect the database with a strong, unique username/password.
5. Select **Connect → Drivers → Node.js** and copy the connection string.
6. Replace `<password>` and append the database name before the query string. Example:

   `mongodb+srv://USERNAME:PASSWORD@cluster0.example.mongodb.net/chatflow?retryWrites=true&w=majority`

If the password contains characters such as `@`, `/`, `:` or `#`, URL-encode them or generate a password without special URI characters.

## Part 3 — Deploy on Render

1. Sign in at [Render](https://render.com/) with GitHub.
2. Select **New → Blueprint** and connect the `chatflow-crud-app` repository. Render reads `render.yaml` automatically.
3. When asked for `MONGODB_URI`, paste the Atlas connection string. Do not expose it in GitHub.
4. Apply the Blueprint and wait for the deployment to finish.
5. Open the generated `https://chatflow-app-....onrender.com` URL.
6. Test create, edit, search and delete before sharing the link.

Alternative manual Render setup:

- Runtime: **Node**
- Build command: `corepack enable && pnpm install --frozen-lockfile --prod`
- Start command: `npm start`
- Health check path: `/health`
- Environment variables: `MONGODB_URI`, `NODE_ENV=production`

## Add demo records

The deployed app works with an empty database; use **Start a conversation** to add records. To load seed records into Atlas from your computer, temporarily place the Atlas URI in your local `.env`, run `pnpm seed`, then keep `.env` private.

## Updating the deployed app

Edit or upload files to the GitHub repository and commit them. Render automatically redeploys the latest commit.

## Before sending it to the recruiter

- Repository is Public and has the README visible.
- The live Render URL opens without an error.
- At least three realistic messages exist.
- Create, update, delete and search all work.
- MongoDB password and `.env` are not present in GitHub.
- Add the repository and live-demo links to your resume.
