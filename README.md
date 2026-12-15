# Luna Pet Hotel

Ժամանակակից և լիովին responsive կենդանիների հյուրանոցի կայք՝ React + Vite-ով։

## Աշխատեցնել

```bash
npm install
npm run dev
```

Այնուհետև բացիր terminal-ում երևացող հասցեն (սովորաբար `http://localhost:5173`)։

## Հիմնական հնարավորություններ

- Հայերեն, անգլերեն և ռուսերեն լեզուներ
- Ընտրված լեզվի պահպանում `localStorage`-ում
- Light/Dark mode՝ CSS variables-ով
- Responsive hamburger menu
- Scroll animation-ներ
- Hero նկարի mouse-parallax և 3D depth effect
- Սենյակների ու ծառայությունների responsive 3D tilt քարտեր
- Cinematic 3D gallery և կենդանի ոսկեգույն spotlight
- Luxury marquee, scroll progress և փայլող CTA կոճակներ
- Light mode-ի cream–honey–sage և dark mode-ի chocolate–gold gradient համակարգ
- Animated gradient border-ներ, glass card-եր և mesh-light background
- Interactive cinematic Luna Experience՝ փոխվող տեսարաններով և live-stage effect-ով
- Hero 3D portal, աստղային մասնիկներ և floating photo-update card
- Reviews carousel
- Validation-ով booking form և success message
- Իրական hosted booking API, availability calendar և եզակի booking համար
- Գնի ավտոմատ հաշվարկ՝ գիշերներ, սենյակ և հավելյալ ծառայություններ
- Room details modal-ներ և ամբողջական gallery lightbox
- FAQ, Google Maps, Privacy Policy և Terms էջեր
- Առաջին կողմի analytics events և SEO structured data
- WebP-ով օպտիմիզացված նկարներ և lazy loading
- Semantic HTML և ճիշտ `alt` տեքստեր

## Կառուցվածք

```text
Luna-Pet-Hotel/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── hero/
│       │   └── hero-cocker.webp
│       ├── about/
│       │   └── about-suite.webp
│       ├── rooms/
│       │   ├── cozy-room.webp
│       │   ├── deluxe-suite.webp
│       │   └── vip-suite.webp
│       ├── gallery/
│       │   ├── cocker.webp
│       │   ├── dogs-playing.webp
│       │   ├── cat-room.webp
│       │   ├── grooming.webp
│       │   ├── hotel-room.webp
│       │   └── playground.webp
│       └── reviews/
│           ├── owner-1.webp
│           ├── owner-2.webp
│           └── owner-3.webp
├── src/
│   ├── components/
│   │   ├── About/
│   │   ├── Booking/
│   │   ├── Footer/
│   │   ├── Experience/
│   │   ├── FAQ/
│   │   ├── Gallery/
│   │   ├── Header/
│   │   ├── Hero/
│   │   ├── Icon/
│   │   ├── ContactMap/
│   │   ├── Legal/
│   │   ├── Logo/
│   │   ├── LunaApp/
│   │   ├── Reviews/
│   │   ├── Rooms/
│   │   ├── Schedule/
│   │   ├── Signature/
│   │   └── Services/
│   ├── data/
│   │   └── translations.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

Բոլոր component-ները բաժանված են առանձին folder-ների՝ իրենց `.jsx` և `.css` ֆայլերով։
