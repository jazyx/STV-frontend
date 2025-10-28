# STV: Subtitles and Transcripts for Video #

A React app to show videos from YouTube, with the ability to show subtitles and a full transcript in the original language or another language of your choice.

The list of films available on YouTube for which SRT (subtitle) files have been found is stored in a database on the server. Future versions may allow you to add your own subtitled films to the database.


## Technical Details

A barebones React app created using Vite.

This React app is designed to be served by an Express backend, which is found in the `backend/` sub-directory in the same parent directory. During development, this app should be run separately

To serve this frontend with the Express backend, as a single Web Service:

1. Open a Terminal window in the **parent directory** of this `frontend/` sub-directory
2. Run `npm run publish`
3. Run `npm start`

This will run Vite's `build` process and copy all the files from `frontend/dist/` to `backend/public/`, then launch the Express backend.