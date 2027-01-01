# Praneeth Tatipamula — Portfolio

React, Vite and Tailwind CSS. Run locally with

    npm install
    npm run dev -- --host 127.0.0.1 --port 5174

Create a production build with `npm run build` and serve it with `npm run preview`.

## Links

The email and downloadable CV come from the supplied resume. Social links are set in `App.tsx`. Project links default to the GitHub profile. To use individual project URLs, set these variables in a local `.env.local` file and restart Vite.

    VITE_LEGAL_AI_URL=
    VITE_RICE_DETECTION_URL=
    VITE_OPTIBUY_URL=
    VITE_FIELDWISE_URL=
    VITE_HEART_PROJECT_URL=

Use complete URLs. Content and the email can be edited in `App.tsx`. Images and the CV are in `public`. The supplied CV includes personal contact details and a postal address. Review it before publishing publicly.

## Interaction

The theme and sound preferences are saved in local storage. Sound is off by default and generated locally with the Web Audio API. Screenshots open in a keyboard-accessible dialog. Use Escape to close and arrow keys to move through available views.

