window.catalog = [
  {
    "id": "eclipse",
    "preview": "assets/Flavor-Pop.mp4",
    "poster": "assets/Flavor-Pop.jpg",
    "title": "Eclipse Flavor Pop",
    "type": "Product Showcase",
    "intro": "틴이 열리는 순간, 과즙과 캔디가 화면 가득 퍼집니다. 스크롤하거나 제품을 눌러 세 가지 맛을 만나보세요.",
    "tags": [
      "GSAP",
      "스크롤 전환",
      "패럴랙스",
      "반응형"
    ],
    "demo": "assets/Eclipse-Flavor-Pop.html",
    "kit": "assets/Eclipse-Kit.zip",
    "shots": [
      [
        "수박",
        "Watermelon"
      ],
      [
        "복숭아",
        "Peach"
      ],
      [
        "페퍼민트",
        "Peppermint"
      ]
    ],
    "refs": [
      [
        "Concept",
        "최종 디자인 시안",
        "수박맛의 색감과 레이아웃, 타이포그래피 기준입니다. Higgsfield Nano Banana 3로 제작했습니다."
      ],
      [
        "Product",
        "실물 패키지",
        "첨부한 제품 사진입니다. 여섯 종류 중 수박, 복숭아, 페퍼민트 세 가지를 사용합니다."
      ]
    ],
    "prompt": "Build Eclipse Flavor Pop, a responsive, single-screen English microsite for three flavors of Eclipse mints. Deliver a working self-contained HTML file with embedded images, fonts and GSAP.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nUse the final mockup for the burst, arched headline and tin angle. Sample packaging from the product photo. Match each finished scene to the respective frame below. Keep fruit near the edges, the pack centered at 40% of the desktop width and the controls inside the bottom 15%.\n\nArt direction — http://127.0.0.1:8774/assets/Concept.png\nPackaging — http://127.0.0.1:8774/assets/Product.png\nWatermelon — http://127.0.0.1:8774/assets/Watermelon.png\nPeach — http://127.0.0.1:8774/assets/Peach.png\nPeppermint — http://127.0.0.1:8774/assets/Peppermint.png\nMotion reference — http://127.0.0.1:8774/assets/Flavor-Pop.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nUse Concept.png as the art direction and Product.png for the thin rectangular sliding tin, branding and package colors. Separate the supplied layers into backdrop, lettering, fruit, leaves, tablets, splash, tin, inner tray and mascot. In peach.png and peppermint.png, isolate the top package from the objects below. Keep navigation and buttons in HTML. If a layer is missing, create an independent asset with Higgsfield Nano Banana 3 if available, or use SVG and CSS. Ask before using paid generation.\n\nCompose a full-viewport 16:9 campaign. Place the eclipse logo at upper left, Flavors and Our Story in the center, and a muted sound toggle at right. Start on a coral radial burst with large arched cream WATERMELON lettering and deep dimensional shadows. Float the tin at a 12-degree angle, reveal the silver tray of pink tablets on the right, and place the waving mascot above the left edge. Surround it with juice, fruit, tablets and mint leaves at different depths. Below, show a 01 / 03 counter, one sentence, arrows, three clickable pack thumbnails, a white selection ring and a handwritten “Pick a flavor” cue. Omit checkout.\n\n01 WATERMELON — Coral red, juicy wedges and a smiling watermelon. “Juicy watermelon with a cool mint finish.”\n02 PEACH — Warm orange, peach slices, leaves and a peach mascot. “Soft, sun-ripened peach with a kiss of mint.”\n03 PEPPERMINT — Ice blue, crystals, mint leaves and an ice mascot. “A crisp peppermint rush with an icy finish.”\n\nUse GSAP power2.inOut and sine.inOut. Shrink and fade the previous scene over 0.25 seconds. Settle and open the new tin over 0.6 seconds. Expand the splash and stagger rotating ingredients outward over 0.8 to 1 second. Reveal the mascot and copy last. Continue gentle floating and pointer parallax.\n\nAdvance one flavor per wheel or trackpad gesture, loop both ways, support arrow keys, thumbnail clicks and horizontal or vertical swipes. Replay on tin click. Clear interrupted timelines and suspend scene changes while menus are open. Support keyboard focus and reduced motion. At mobile widths make the tin about 70% of the viewport width. Test all scenes at 1280 by 720 and 390 by 844, including offline playback."
  },
  {
    "id": "cosmetic-website",
    "title": "PLAIN",
    "type": "Beauty & Skincare",
    "intro": "투명한 세럼 위로 흰 글자가 떠오릅니다. 스크롤하면 화면이 둥글게 줄어들고 브랜드 이야기와 제품이 이어집니다.",
    "tags": [
      "뷰티",
      "화장품",
      "Next.js",
      "GSAP",
      "Lenis"
    ],
    "prompt": "Build PLAIN, a Korean skincare website for PDRN Hyaluron Serum 150+. Use Next.js, Tailwind, GSAP ScrollTrigger and Lenis. Export a static site under /cosmetic-website/. Write the body copy in Korean with short English display headings.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nMatch the pale ivory lighting, silver highlights and soft shadows. Keep the bottle at the focal point, with a near-white geometric headline spanning most of the image. Preserve the clear space above the bottle. Use a dark translucent card with a white product inset.\n\nOpening frame — http://127.0.0.1:8774/assets/cosmetic-website.jpg\nScroll composition — http://127.0.0.1:8774/assets/cosmetic-website-detail.jpg\nHero film — http://127.0.0.1:8774/cosmetic-website/video/hero.mp4\nHero fallback — http://127.0.0.1:8774/cosmetic-website/video/hero-poster.jpg\nProduct card — http://127.0.0.1:8774/cosmetic-website/images/product-packshot.webp\nIngredient macro — http://127.0.0.1:8774/cosmetic-website/images/ingredient-ha-droplets.webp\nEditorial portrait — http://127.0.0.1:8774/cosmetic-website/images/model-holding.webp\nMotion reference — http://127.0.0.1:8774/assets/cosmetic-website.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nOpen with the muted looping serum film covering the viewport. Preserve the bottle and translucent, iridescent textures. Set a widely spaced black PLAIN wordmark at top left, compact navigation in the center and a white purchase pill on the right. Reveal the oversized white headline “Nothing more. / Just what / your skin needs.” line by line. Place a translucent product card with a pack shot, product name and arrow in the free space, keeping the bottle visible at smaller widths.\n\nAs the page scrolls, inset the film with rounded corners and compress navigation into a floating dark capsule. Transition to warm ivory. Reveal the Korean brand statement by progressively darkening the letters. Stagger editorial photographs at varied depths, animate supporting numbers only when visible, then reveal the footer like a curtain. Keep scrolling reversible. Use the supplied product facts only.\n\nConnect the teaser to a product page with a gallery and accessible FAQ accordion. Provide distinct story and ingredient pages, working internal navigation and a compact mobile menu. Avoid invented clinical claims and simulated payments.\n\nUse the supplied screenshots as visual references and reuse the bundled media. Keep text, navigation and controls interactive. Deliver a runnable project with setup instructions. Test at 1440 by 900 and 390 by 844. Support keyboard navigation, visible focus, reduced motion and static fallbacks for unavailable media.",
    "preview": "assets/cosmetic-website.mp4",
    "poster": "assets/cosmetic-website.jpg",
    "kit": "assets/cosmetic-website.zip",
    "demo": "cosmetic-website/",
    "shots": [],
    "refs": [
      [
        "assets/cosmetic-website.jpg",
        "첫 화면",
        "PLAIN의 레이아웃과 색감"
      ],
      [
        "assets/cosmetic-website-detail.jpg",
        "스크롤 장면",
        "스크롤에 따라 채워지는 브랜드 문구"
      ]
    ]
  },
  {
    "id": "soft-arch",
    "title": "Soft Arch",
    "type": "Furniture Design",
    "intro": "둥근 라운지 체어와 글자가 서로 다른 깊이에서 움직입니다. 소재를 가까이 보고 색상을 바꿔보세요.",
    "tags": [
      "가구",
      "인테리어",
      "GSAP",
      "ScrollSmoother"
    ],
    "prompt": "Create Soft Arch, an editorial single-page furniture site for a sculptural lounge chair, using HTML, CSS, JavaScript and the included GSAP plugins. Use a warm plaster, cream and oak palette, black sans serif typography and generous negative space. Keep the narrative in Korean with English section labels.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nPlace a cream boucle chair on rough limestone in warm diagonal light. Let the top of its back overlap the lower edge of the black wordmark. Keep a narrow rail of three square thumbnails near the right edge. Use the same crop for both video passes.\n\nOpening frame — http://127.0.0.1:8774/assets/soft-arch.jpg\nScroll composition — http://127.0.0.1:8774/assets/soft-arch-detail.jpg\nRoom film — http://127.0.0.1:8774/soft-arch/video/hero.mp4\nForeground cutout mask — http://127.0.0.1:8774/soft-arch/images/hero-mask.png\nChair — http://127.0.0.1:8774/soft-arch/images/hero-chair.webp\nFabric closeup — http://127.0.0.1:8774/soft-arch/images/detail-boucle.jpg\nCream — http://127.0.0.1:8774/soft-arch/images/studio-cream.jpg\nBeige — http://127.0.0.1:8774/soft-arch/images/studio-beige.jpg\nGray — http://127.0.0.1:8774/soft-arch/images/studio-gray.jpg\nMotion reference — http://127.0.0.1:8774/assets/soft-arch.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nFill the first viewport with a sunlit looping chair film. Place the enormous lowercase “soft arch” title behind the chair and in front of the room. Use synchronized video layers with the supplied foreground mask, matching their crop and playback time across resizes. Add a slim top row of section anchors for Design, Details, Colors, Specs and Process. Place a Talk With Me pill and short caption at bottom left and three material or chair thumbnails on the right. Highlight the active thumbnail and let each change the focal view.\n\nUse ScrollSmoother and ScrollTrigger for a measured transition into an editorial introduction with an inline chair cutout. Reveal lines with SplitText, animate a three-column fact row and alternate wide interiors with close views of the fabric and continuous curved form. Provide clickable color swatches that update the preview and selected label, a readable specification section, process imagery and a back-to-top action. Keep contact details and measurements configurable. Reflow into a single column on phones and keep native touch scrolling.\n\nUse the supplied screenshots as visual references and reuse the bundled media. Keep text, navigation and controls interactive. Deliver a runnable project with setup instructions. Test at 1440 by 900 and 390 by 844. Support keyboard navigation, visible focus, reduced motion and static fallbacks for unavailable media.",
    "preview": "assets/soft-arch.mp4",
    "poster": "assets/soft-arch.jpg",
    "kit": "assets/soft-arch.zip",
    "demo": "soft-arch/",
    "shots": [],
    "refs": [
      [
        "assets/soft-arch.jpg",
        "첫 화면",
        "Soft Arch의 레이아웃과 색감"
      ],
      [
        "assets/soft-arch-detail.jpg",
        "스크롤 장면",
        "인라인 제품 사진과 사양 영역"
      ]
    ]
  },
  {
    "id": "akka",
    "title": "akka.zip",
    "type": "Creative Tools",
    "intro": "레퍼런스 이미지 사이를 마우스와 스크롤로 탐색해 보세요. 허브 체험판에서는 로그인과 AI 분류 기능을 사용할 수 없습니다.",
    "tags": [
      "레퍼런스",
      "아카",
      "Three.js",
      "React",
      "GSAP"
    ],
    "prompt": "Build the interactive landing page for akka.zip, a visual reference archive. Use Vite, React, TypeScript, Three.js and GSAP. Create a warm paper-colored canvas with black editorial serif typography and vivid lime accents. Include a dark theme and a Korean and English language switch.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nCenter a high-contrast serif headline across roughly 65% of the frame. Float a loose field of portrait and landscape cards around it. Rotate them by up to 12 degrees, fading distant planes into warm ivory. Use lime #ccfa45 for the primary action. Use these separate images as texture planes.\n\nOpening frame — http://127.0.0.1:8774/assets/akka.jpg\nScroll composition — http://127.0.0.1:8774/assets/akka-detail.jpg\nPoster — http://127.0.0.1:8774/akka/assets/poster-swiss-Cgdnd4NO.jpg\nTypography — http://127.0.0.1:8774/akka/assets/type-variable-BYDDEvjT.jpg\nPackaging — http://127.0.0.1:8774/akka/assets/package-coffee-oIBa9KhR.jpg\nDesign — http://127.0.0.1:8774/akka/assets/landing-editorial-BqcSGPkg.jpg\nIdentity — http://127.0.0.1:8774/akka/assets/branding-hotel-CI8JjXFf.jpg\nColor — http://127.0.0.1:8774/akka/assets/color-gradient-Cz35V1jp.jpg\nMotion reference — http://127.0.0.1:8774/assets/akka.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nPosition the akka.zip wordmark at top left, links for introduction, how it works, features and FAQ across the top, and language, theme, login and start actions on the right. Center the headline “That image from earlier, where did it go?” on two lines. Animate its letters into place, then fade in the description and two rounded actions. Use a pale center fade to keep the text readable. Include a small live reference caption near the bottom.\n\nPopulate the scene with the bundled poster, graphic and photography thumbnails on planes at different depths and slight rotations. Keep the center open. Ease the camera toward the pointer, bring hovered work forward and let scrolling travel through the archive as the headline recedes. Animate information sheets from the navigation and provide clear close controls. Restore focus and camera position on dismissal. Preserve theme and locale preferences.\n\nLimit pixel density and plane count on phones. Pause rendering on hidden tabs, dispose of textures on unmount and supply a static collage if WebGL is unavailable. Deliver a front-end demo without credentials. Explain when authentication or AI tagging needs a backend and do not send uploaded files to external services.\n\nUse the supplied screenshots as visual references and reuse the bundled media. Keep text, navigation and controls interactive. Deliver a runnable project with setup instructions. Test at 1440 by 900 and 390 by 844. Support keyboard navigation, visible focus, reduced motion and static fallbacks for unavailable media.",
    "preview": "assets/akka.mp4",
    "poster": "assets/akka.jpg",
    "kit": "assets/akka.zip",
    "demo": "akka/",
    "shots": [],
    "refs": [
      [
        "assets/akka.jpg",
        "첫 화면",
        "akka.zip의 레이아웃과 색감"
      ],
      [
        "assets/akka-detail.jpg",
        "스크롤 장면",
        "깊이감 있게 배치한 이미지 아카이브"
      ]
    ]
  }
];
