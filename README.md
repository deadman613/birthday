# A Little World for You

A cinematic, interactive birthday story built with Next.js, React, Tailwind CSS, and Framer Motion. The journey begins in darkness with a clickable light bulb, then continues through a pink-lit doorway and gift before Jaggu's birthday wish, an August-to-December photo journey, and the final letter.

## Run locally

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create a production build with `npm run build`, then serve it with `npm start`.

## Personalize the story

Edit [`src/data/story.js`](./src/data/story.js) to change the recipient name, birthday age, photo order, little-things cards, or letter.

### Photo story

The special birthday portrait is `public/photos/mejaggu.JPG`. The other provided photos are arranged as a tilted, interactive scrapbook wall spanning **August to December**; individual pictures are not assigned or tagged to a month. Tap any photo to open a full-size viewer. To add or reorder photos, edit `storyPhotos`:

```js
export const storyPhotos = [
 "/photos/WhatsApp Image 2026-12-19 at 3.18.02 PM (1).jpeg",
 // ...
 "/photos/your-new-photo.jpg",
];
```

Put new photos in `public/photos/` and add their paths to `storyPhotos`. Only supplied photos are used. The letter in `finalLetter` is your message, revealed paragraph by paragraph after opening the envelope.

### Birthday decorations

The birthday scene uses the cake and balloon illustrations from `src/resources/img/`, served from `public/decorations/` for Next.js.

### Optional music

Use **Add a song** in the experience to choose a local audio file. Music does not start until you press **Play song**.

## Existing Parcel version

The older template and its builder are still in the repository. The default `dev`, `build`, and `start` commands run the new Next.js experience. The previous Parcel commands remain available as `legacy:watch` and `legacy:build`.
