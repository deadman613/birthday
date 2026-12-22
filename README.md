# A Little World for You

A cinematic, interactive birthday story built with Next.js, React, Tailwind CSS, and Framer Motion. The journey begins in darkness with a clickable light bulb, a birthday MP3, and a bright pink birthday wish, then continues through a pink-lit doorway and gift, a momo treat, an August-to-December photo journey, and the final letter.

## Run locally

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create a production build with `npm run build`, then serve it with `npm start`.

## Personalize the story

Edit [`src/data/story.js`](./src/data/story.js) to change the recipient name, birthday age, photo order, little-things cards, or letter.

### Photo story

The special birthday portrait is `public/photos/mejaggu.JPG`. Provided photos and videos appear in a tilted, interactive scrapbook wall spanning **August to December**; individual pictures are not assigned or tagged to a month. Tap a photo to open it full-size or a video to open its player. Edit `storyPhotos` and `storyVideos` to add or reorder media:

```js
export const storyPhotos = [
 "/photos/WhatsApp Image 2026-12-19 at 3.18.02 PM (1).jpeg",
 // ...
 "/photos/your-new-photo.jpg",
];

export const storyVideos = [
 "/photos/your-video.mp4",
];
```

Put new photos and videos in `public/photos/` and add their paths to the matching list. Only supplied media is used. The letter in `finalLetter` is your message, revealed paragraph by paragraph after opening the envelope.

### Birthday decorations

The birthday scene uses the cake and balloon illustrations from `src/resources/img/`, served from `public/decorations/` for Next.js.

### Optional music

The birthday wish and photo gallery play `public/song/birthday.mp3`. Opening the letter switches to `public/song/Finding Her(KoshalWorld.Com).mp3` and starts playback at 10 seconds. Use the story-song control to pause or resume either track. You can also use **Add a song** to choose a separate local audio file; it does not start until you press **Play song**.

## Existing Parcel version

The older template and its builder are still in the repository. The default `dev`, `build`, and `start` commands run the new Next.js experience. The previous Parcel commands remain available as `legacy:watch` and `legacy:build`.
