# NexusMed - Clinic Management System Setup Guide

This guide explains how to set up the backend database (Supabase), link Google Calendar, and deploy this application to Netlify.

## 1. Deploying to Netlify (For the Demo & Production)
Since this is a "No-Build" static site, deploying it is incredibly easy:
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag and drop the `clinic-management-app` folder directly into your browser window.
3. Netlify will instantly generate a live URL (e.g., `https://friendly-name-123.netlify.app`).
4. (Optional) To connect a custom domain, log in to Netlify, go to **Domain Management**, and add the doctor's custom domain.

## 2. Setting up the Database (Supabase)
Currently, the app uses mock data for the demo. To connect it to a real database:
1. Create a free account at [Supabase](https://supabase.com/).
2. Create a New Project.
3. Once the project is ready, navigate to the **SQL Editor** in the left sidebar.
4. Copy the entire contents of the `supabase-schema.sql` file provided in this folder.
5. Paste it into the SQL Editor and click **Run**. This will create your `patients`, `appointments`, and `medical_records` tables with secure access policies.
6. Go to **Settings > API** to get your `Project URL` and `anon public` key. 
7. In your `index.html`, uncomment the Supabase script and initialize the client using those keys.

## 3. Setting up Supabase Authentication
1. In the Supabase Dashboard, go to **Authentication > Providers**.
2. Ensure **Email** is enabled.
3. The doctor will log in using their email and password through the Supabase Auth UI (which you can build using the Supabase JS client).

## 4. Google Calendar API Integration
To sync appointments with the doctor's Google Calendar:
1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a New Project.
3. Navigate to **APIs & Services > Library** and enable the **Google Calendar API**.
4. Go to **Credentials** and create an **OAuth 2.0 Client ID** (choose Web Application).
5. Add your Netlify URL to the **Authorized JavaScript origins** and **Authorized redirect URIs**.
6. Google will provide a `Client ID` and `Client Secret`. You can use these with the Google API JavaScript Client (`gapi`) in your frontend to read/write events to the calendar.

## 5. Next Steps for Development
*   **Authentication Flow**: Add a login screen that hides the dashboard until `supabase.auth.getSession()` returns a valid user.
*   **Dynamic Data**: Replace the static arrays in `app.js` with `supabase.from('appointments').select('*')`.
*   **Calendar Sync**: Implement the `gapi.client.calendar.events.insert` method when the "New Entry" button is clicked.
