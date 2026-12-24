window.catalog = [
  {
    "id": "beomy-bear",
    "title": "Beomy Bear",
    "name": {
      "ko": "3D 곰 캐릭터 웹사이트",
      "en": "3D Bear Character Website"
    },
    "category": "character",
    "keywords": "북극곰 동물 마스코트 인형 마우스 커서 시선 polar bear animal mascot cursor",
    "intro": "마우스를 움직이면 비니를 쓴 곰이 고개를 돌려 따라봅니다. 스크롤하면 섹션마다 자리를 옮기고, 하늘색 화면이 밤하늘로 바뀝니다.",
    "tags": [
      "곰",
      "마우스 반응",
      "스크롤",
      "GSAP ScrollSmoother",
      "React"
    ],
    "prompt": "Build Beomy Bot, a one-page website where a small robot turns its head to follow the pointer and travels with the visitor from section to section. The robot must feel like one continuous character, not a video that restarts. Use plain HTML, CSS and JavaScript with GSAP, ScrollTrigger, ScrollSmoother and SplitText. No framework and no bundler. Write the interface in English.\n\nVISUAL REFERENCES\nOpen these links before coding and download the media into the project.\n\nOpening view — https://beomy.ai/assets/beomy-bot.jpg\nLeft, front and right poses — https://beomy.ai/assets/beomy-bot-gaze.jpg\nGuide section — https://beomy.ai/assets/beomy-bot-guide.jpg\nClosing section — https://beomy.ai/assets/beomy-bot-outro.jpg\nSource clip of the head turn — https://beomy.ai/assets/beomy-bear-turn.mp4\nFinished page in motion — https://beomy.ai/assets/beomy-bear.mp4\nLive site — https://beomy.ai/beomy-bot/\nComplete source files — https://beomy.ai/assets/beomy-bot.zip\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. To use your own character, make a five-second clip on a plain black background with a locked camera, in which the head turns from the left, through the front, to the right.\n\nSTEP 1. Turn the clip into transparent frames\nDo not scrub the video element. Extract the frames in which the head really turns (36 to 88 of the supplied clip) and save them as 53 cropped WebP images of 736 by 860 with transparency. Remove only the black that connects to the edge of the picture, so the black visor stays solid. Also clear the small pockets between the antennas and the head. Correct the dark fringe on the outline, or it will show on a light page. Draw the frames on one canvas.\n\nSTEP 2. Match direction, not time\nThe head does not turn at a constant speed. Measure the horizontal center of the visor in every frame and keep the values in an array. Convert the pointer position into a visor position, then find the frame that matches. The left edge of the window is the first frame, the robot's own position is the front pose, and the right edge is the last frame. Ease toward the target so the head never jumps. The robot blinks as it passes the front, so if the pointer stops there, settle on the nearest frame with open eyes.\n\nSTEP 3. Set the page\nUse Raleway, 900 for headings and 500 for text. Ink is #0d0f10, the page is #e3e8eb and the single accent is #b84e00. Place a soft grey glow behind the robot in the first screen and let it fade out before the section ends, so no line shows between sections.\nOpening: heading and button on the left, large robot on the right.\nAbout: the robot moves to the left and looks at the text on the right.\nGuide: a pinned scene with the robot in the center and four steps around it. The robot turns to the step that is active.\nClosing: a near-black section where the robot rises large from the bottom edge.\n\nSTEP 4. Move one robot through every section\nPut an invisible slot in each section that marks the robot's place and size. On every frame, read the two nearest slots and blend between them according to scroll. Finish the sideways movement early, so the robot clears the next heading before it arrives. Fade in the centered headings only after the robot has moved out of the way. Layer the page as background, robot, then text.\nScrolling makes the robot look at the content of the current section. Moving the pointer makes it follow the pointer again.\n\nSTEP 5. Smooth the scroll\nCreate ScrollSmoother with smooth set to 1.2. Keep the robot inside the smoothed content, position it after ScrollSmoother updates in the same frame, and pin the guide with ScrollTrigger. On touch devices keep native scrolling, a fixed robot and a sticky guide. Send menu links through smoother.scrollTo.\n\nSTEP 6. Add small reactions with GSAP\nReveal headings line by line from behind a mask, with room below the baseline so letters like g and p are not cut. Let the robot float slowly while its shadow shrinks and grows. Lean it a few degrees toward the direction of travel. Nod when the guide step changes. Hop with a bounce when the robot is clicked. Pull buttons slightly toward the pointer and press them on click.\n\nSTEP 7. Finish\nOn narrow screens, stack the text and the robot, and show one guide step at a time. Test at 1440 by 810 and 375 by 812 with a mouse, a keyboard and touch. Keep visible focus, hide the canvas from screen readers, and turn off smoothing, reveals and hops when reduced motion is requested. Show the front pose first, then load the other frames. Deliver a runnable project with setup instructions.",
    "preview": "assets/beomy-bear.mp4",
    "poster": "assets/beomy-bear.jpg",
    "kit": "assets/beomy-bear.zip",
    "demo": "beomy-bear/",
    "shots": [],
    "refs": [
      [
        "assets/beomy-bear.jpg",
        "첫 화면",
        "왼쪽에는 둥글고 굵은 제목, 오른쪽에는 마우스를 따라보는 곰"
      ],
      [
        "assets/beomy-bear-gaze.jpg",
        "시선 세 방향",
        "영상에서 하늘 배경을 지우고 뽑은 왼쪽, 정면, 오른쪽 프레임"
      ],
      [
        "assets/beomy-bear-guide.jpg",
        "단계 안내",
        "가운데 선 곰이 지금 단계 쪽으로 고개를 돌립니다"
      ],
      [
        "assets/beomy-bear-outro.jpg",
        "마지막 장면",
        "밤하늘 아래에서 크게 올라오는 곰"
      ]
    ]
  },
  {
    "id": "beomy-bot",
    "title": "Beomy Bot",
    "name": {
      "ko": "3D 로봇 캐릭터 웹사이트",
      "en": "3D Robot Character Website"
    },
    "category": "character",
    "keywords": "마스코트 AI 인공지능 마우스 커서 시선 mascot cursor",
    "intro": "마우스를 움직이면 로봇이 고개를 돌려 따라봅니다. 스크롤하면 섹션마다 자리를 옮기며 페이지를 안내합니다.",
    "tags": [
      "로봇",
      "마우스 반응",
      "스크롤",
      "GSAP ScrollSmoother",
      "캔버스"
    ],
    "prompt": "Build Beomy Bot, a one-page website where a small robot turns its head to follow the pointer and travels with the visitor from section to section. The robot must feel like one continuous character, not a video that restarts. Use plain HTML, CSS and JavaScript with GSAP, ScrollTrigger, ScrollSmoother and SplitText. No framework and no bundler. Write the interface in English.\n\nVISUAL REFERENCES\nOpen these links before coding and download the media into the project.\n\nOpening view — https://beomy.ai/assets/beomy-bot.jpg\nLeft, front and right poses — https://beomy.ai/assets/beomy-bot-gaze.jpg\nGuide section — https://beomy.ai/assets/beomy-bot-guide.jpg\nClosing section — https://beomy.ai/assets/beomy-bot-outro.jpg\nSource clip of the head turn — https://beomy.ai/assets/beomy-bot-turn.mp4\nFinished page in motion — https://beomy.ai/assets/beomy-bot.mp4\nLive site — https://beomy.ai/beomy-bot/\nComplete source files — https://beomy.ai/assets/beomy-bot.zip\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. To use your own character, make a five-second clip on a plain black background with a locked camera, in which the head turns from the left, through the front, to the right.\n\nSTEP 1. Turn the clip into transparent frames\nDo not scrub the video element. Extract the frames in which the head really turns (36 to 88 of the supplied clip) and save them as 53 cropped WebP images of 736 by 860 with transparency. Remove only the black that connects to the edge of the picture, so the black visor stays solid. Also clear the small pockets between the antennas and the head. Correct the dark fringe on the outline, or it will show on a light page. Draw the frames on one canvas.\n\nSTEP 2. Match direction, not time\nThe head does not turn at a constant speed. Measure the horizontal center of the visor in every frame and keep the values in an array. Convert the pointer position into a visor position, then find the frame that matches. The left edge of the window is the first frame, the robot's own position is the front pose, and the right edge is the last frame. Ease toward the target so the head never jumps. The robot blinks as it passes the front, so if the pointer stops there, settle on the nearest frame with open eyes.\n\nSTEP 3. Set the page\nUse Raleway, 900 for headings and 500 for text. Ink is #0d0f10, the page is #e3e8eb and the single accent is #b84e00. Place a soft grey glow behind the robot in the first screen and let it fade out before the section ends, so no line shows between sections.\nOpening: heading and button on the left, large robot on the right.\nAbout: the robot moves to the left and looks at the text on the right.\nGuide: a pinned scene with the robot in the center and four steps around it. The robot turns to the step that is active.\nClosing: a near-black section where the robot rises large from the bottom edge.\n\nSTEP 4. Move one robot through every section\nPut an invisible slot in each section that marks the robot's place and size. On every frame, read the two nearest slots and blend between them according to scroll. Finish the sideways movement early, so the robot clears the next heading before it arrives. Fade in the centered headings only after the robot has moved out of the way. Layer the page as background, robot, then text.\nScrolling makes the robot look at the content of the current section. Moving the pointer makes it follow the pointer again.\n\nSTEP 5. Smooth the scroll\nCreate ScrollSmoother with smooth set to 1.2. Keep the robot inside the smoothed content, position it after ScrollSmoother updates in the same frame, and pin the guide with ScrollTrigger. On touch devices keep native scrolling, a fixed robot and a sticky guide. Send menu links through smoother.scrollTo.\n\nSTEP 6. Add small reactions with GSAP\nReveal headings line by line from behind a mask, with room below the baseline so letters like g and p are not cut. Let the robot float slowly while its shadow shrinks and grows. Lean it a few degrees toward the direction of travel. Nod when the guide step changes. Hop with a bounce when the robot is clicked. Pull buttons slightly toward the pointer and press them on click.\n\nSTEP 7. Finish\nOn narrow screens, stack the text and the robot, and show one guide step at a time. Test at 1440 by 810 and 375 by 812 with a mouse, a keyboard and touch. Keep visible focus, hide the canvas from screen readers, and turn off smoothing, reveals and hops when reduced motion is requested. Show the front pose first, then load the other frames. Deliver a runnable project with setup instructions.",
    "preview": "assets/beomy-bot.mp4",
    "poster": "assets/beomy-bot.jpg",
    "kit": "assets/beomy-bot.zip",
    "demo": "beomy-bot/",
    "shots": [],
    "refs": [
      [
        "assets/beomy-bot.jpg",
        "첫 화면",
        "왼쪽에는 굵은 제목, 오른쪽에는 마우스를 따라보는 로봇"
      ],
      [
        "assets/beomy-bot-gaze.jpg",
        "시선 세 방향",
        "영상에서 배경을 지우고 뽑은 왼쪽, 정면, 오른쪽 프레임"
      ],
      [
        "assets/beomy-bot-guide.jpg",
        "단계 안내",
        "가운데 선 로봇이 지금 단계 쪽으로 고개를 돌립니다"
      ],
      [
        "assets/beomy-bot-outro.jpg",
        "마지막 장면",
        "어두운 배경 아래에서 크게 올라오는 로봇"
      ]
    ]
  },
  {
    "id": "house-tour",
    "title": "House Tour",
    "name": {
      "ko": "3D 주택 투어 웹사이트",
      "en": "3D House Tour Website"
    },
    "category": "space",
    "keywords": "집 부동산 건축 인테리어 평면도 모델하우스 home real estate architecture interior",
    "intro": "스크롤하면 이층집 안으로 걸어 들어갑니다. 조명과 문을 직접 켜고 열어 보고, 같은 집을 평면도로도 볼 수 있습니다.",
    "tags": [
      "3D 투어",
      "주택",
      "Three.js",
      "평면도",
      "스크롤"
    ],
    "prompt": "Build House Tour, a two-story house that people walk through by scrolling. Visitors switch lights, open doors and flip to a floor plan that always matches the 3D view. It must look like a photographed home in late afternoon sun, not like a 3D viewer. Use three.js with plain HTML, CSS and JavaScript, no bundler. Write the interface in Korean.\n\nVISUAL REFERENCES\nOpen every link before coding and keep them open while you work. The notes say what to take from each one, so you can still build the house if a link does not open.\n\n1. Living room light (video) — https://www.pinterest.com/pin/1099652434081570968/\nA slow walk through a lived-in home. Take the daylight that falls across the room, the grey fabric sofa with soft seams, white walls, black ceiling spots, the wood floor and the dark kitchen front. Match the eye-level camera.\n\n2. Stairs and open height (video) — https://www.pinterest.com/pin/1039557526858262454/\nA living room open to the upper floor. Take the warm wooden stairs, the glass railing, the slatted wood screen, the plants, and the visible weave and creases of the charcoal cushions.\n\n3. Angular pickup — https://www.pinterest.com/pin/766315692829771961/\nTake the single-peak roofline, flat steel panels, thin light bar, dark angular wheel arches and chunky tires. Add real steel reflections, panel gaps and glass so it does not look low-poly.\n\n4. Electric sedan — https://www.pinterest.com/pin/304907837300982216/\nTake the smooth arched roof, short nose without a grille, slim headlights and flush sides. Give it glossy paint and dark glass.\n\n5. More interiors for mood — https://www.pinterest.com/search/pins/?q=3d%20interior\n\n6. Original blueprint (video) — https://x.com/Solvaix/status/2135464430284464411\nThe floor plan this house follows. The measurements are written out below, so the video is optional.\n\nFINISHED EXAMPLE\nLive house — https://beomy.ai/house-tour/\nOpening view — https://beomy.ai/assets/house-tour.jpg\nFloor plan — https://beomy.ai/assets/house-tour-plan.jpg\nWalkthrough video — https://beomy.ai/assets/house-tour.mp4\nExact walls, windows, doors and lamps as data — https://beomy.ai/house-tour/src/plan.js\nComplete source files — https://beomy.ai/assets/house-tour.zip\n\nThe pins and the blueprint belong to their creators: use them for direction only, and do not copy their pictures, footage or logos into the site. Before publishing or building a real house, use a floor plan that you have the right to use.\n\nFLOOR PLAN\nUnits are feet. x runs east, y runs north, and the front door faces south. Each room is given as its inside corners, southwest to northeast. Leave the gaps between rooms as walls, about 0.37 ft inside and 0.54 ft outside. First-floor ceilings are 10.1 ft high. The second floor starts at 11.3 ft and its ceiling is at 20.4 ft. The great room and the stairs are open to the upper ceiling.\n\nFirst floor\nPrimary bedroom: (0.5, 28) to (20, 47.5)\nPrimary bath: (0.5, 16.6) to (15.2, 27.6)\nVestibule: (15.6, 16.6) to (20, 27.6)\nWalk-in closet: (0.5, 10.5) to (20, 16.2) + (4.5, 8.5) to (15.5, 10.5)\nGreat room: (20.5, 23) to (44, 41.5) + (23.5, 41.5) to (40.5, 43.5)\nBreakfast: (44, 23) to (53.6, 41.5)\nKitchen: (53.6, 23) to (67.5, 41.5)\nHall: (20.5, 18) to (34, 22.6)\nCloset: (20.5, 15.6) to (27, 17.6)\nCoat closet: (27.4, 15.6) to (33.5, 17.6)\nStudy: (20.5, 0.5) to (33.5, 15.2)\nFoyer: (34, 2.5) to (44, 23)\nPowder room: (44.4, 17.6) to (49.6, 22.6)\nLinen closet: (50, 17.6) to (53, 22.6)\nHall: (44, 13.3) to (53, 17.2)\nStairs, 18 risers of 7.55 in: (44.4, 2.5) to (53, 13.3)\nButler's pantry: (53.5, 17.6) to (60.2, 22.6)\nPantry: (60.6, 17.6) to (67.5, 22.6)\nDining room: (53.5, 0.5) to (67.5, 17.2)\nStorage: (68, 30.4) to (75, 37.5)\nLaundry: (75.3, 30.4) to (87.5, 37.5)\nMudroom: (68, 22.5) to (81, 30)\nMechanical: (81.3, 22.5) to (87.5, 30)\nThree-car garage: (68.5, -5.5) to (87.5, 0) + (68, 0) to (88, 22) + (88, -1.5) to (101.5, 21.5)\nSecond floor (traced from a blurry source)\nBedroom 2: (20.5, 0.5) to (33.5, 14.8)\nBath 2: (20.5, 15.2) to (27.3, 22.6)\nCloset: (27.7, 15.2) to (33.5, 22.6)\nLoft: (34, 2.5) to (44, 22.8)\nHall: (44, 13.3) to (53, 17.2) + (44, 17.2) to (48, 23)\nStudy loft and balcony: (44, 23) to (48, 28.2) + (44, 28.2) to (51.7, 41.5)\nAir handler: (48.4, 23) to (51.7, 28.2)\nLaundry: (48.4, 17.6) to (53, 22.6)\nBedroom 4: (52.1, 28.6) to (67.5, 41.5)\nCloset: (52.1, 23) to (58.8, 28.2)\nBath 4: (59.2, 23) to (67.5, 28.2)\nBath 3: (53.5, 17.6) to (60.2, 22.6) + (60.6, 17.6) to (67.5, 22.6)\nBedroom 3: (53.5, 0.5) to (67.5, 12.8) + (53.5, 12.8) to (59.9, 17.2)\nCloset: (60.3, 13.2) to (67.5, 17.2)\n\nMain openings: double front door at x 36 to 42 on the south wall of the foyer. Glass doors at x 26 to 38 on the north wall of the great room and x 45.5 to 53.5 beside the breakfast table. Glass double door between foyer and study. Garage doors at x 70 to 86 and x 90.5 to 99.5 facing south. Triple windows in the study, dining room, bedrooms and above the great room doors. Take the remaining openings from plan.js. If it does not open, place them sensibly and list what you guessed.\n\nSTEP 1. One source of truth\nPut rooms, walls, windows, doors, lights and furniture positions in a single data file, in feet. The 3D model, the floor plan, collision checks and the camera path all read from it. Keep door and light states in one store, so a switch pressed in either view changes both.\n\nSTEP 2. Model it with real edges\nGenerate the geometry in code. Bevel edges that catch light, sink dark gaps behind cabinet fronts and give sofas, duvets and curtains soft curves. Lay fireplace stones in mixed sizes. Add a wicker pendant, a stone island, books, vases and plants. Model the cars from their own profiles, without logos.\n\nSTEP 3. Write the materials as shaders\nCreate oak planks, linen, plaster, marble, carpet, shingles, siding, stone and brushed steel procedurally at real scale. Vary color and roughness from board to board. Keep white walls below 85 percent reflectance and saturation low.\n\nSTEP 4. Bake the light, but keep it switchable\nWrite a small offline path tracer in Node. For every vertex, store sky light, sun bounce and each lamp separately, and note which door the light passes through. The page adds these layers again whenever a lamp, a door or the sun changes. Draw direct sun with a real-time shadow map so window bars fall across the floor. Move samples that are buried inside furniture out to the surface, or dark blotches appear.\n\nSTEP 5. Render it like a photo\nAdd a box-projected reflection probe for the current room with a crossfade between rooms, and a mirrored render for polished floors. Render in HDR with multisampling, then apply automatic exposure, light bloom, AgX tone mapping, a soft vignette and fine grain. Smooth bright window edges, but leave foliage out of that filter or leaves smear.\n\nSTEP 6. Grow the garden\nBuild trees by branching from trunk to limb to twig, then attach small cards of drawn leaves. Shade them by depth inside the crown and let light through from behind. Draw grass blades only near the camera and wrap them as it moves. Project tree shadows onto the lawn as one texture. Skip trees outside the view and thin the leaves in reflections.\n\nSTEP 7. Direct the scroll\nFollow one continuous path: exterior, garage, foyer, study, bedroom, patio, living room, kitchen, garage, dining room, stairs, loft, bedrooms and a last look from the balcony. Never pass through a wall. Stop at a closed door and offer a button that opens it. Jump between rooms with a short fade. Let visitors drag to look around. Show the room name, its size and its switches at the bottom.\n\nSTEP 8. Finish\nAdd a sun switch that turns afternoon into evening. In the plan, tapping a room toggles its light and tapping a door opens it. Test at 1440 by 810 and 375 by 812 with a mouse, a keyboard and touch. Keep visible focus and labels for screen readers, and respect reduced motion. Lower the resolution on slow devices. Show true loading progress and a clear message on failure. Deliver a runnable project with setup instructions, and serve it over HTTP because the files cannot be loaded from disk.",
    "preview": "assets/house-tour.mp4",
    "poster": "assets/house-tour.jpg",
    "kit": "assets/house-tour.zip",
    "demo": "house-tour/",
    "shots": [],
    "refs": [
      [
        "https://x.com/Solvaix/status/2135464430284464411",
        "설계도 원본",
        "이 집의 방 배치와 치수를 가져온 설계도 영상입니다. Solvaix가 X에 올린 게시물입니다."
      ],
      [
        "https://www.pinterest.com/pin/1099652434081570968/",
        "거실의 빛과 소재",
        "창으로 드는 햇빛, 회색 패브릭 소파, 검은 천장 조명과 나무 바닥을 참고했습니다. (영상)"
      ],
      [
        "https://www.pinterest.com/pin/1039557526858262454/",
        "계단과 이층 높이의 공간",
        "나무 계단과 유리 난간, 위층까지 트인 거실과 쿠션의 질감을 참고했습니다. (영상)"
      ],
      [
        "https://www.pinterest.com/pin/766315692829771961/",
        "각진 픽업트럭",
        "차고에 있는 스테인리스 픽업의 형태 기준입니다."
      ],
      [
        "https://www.pinterest.com/pin/304907837300982216/",
        "전기 세단",
        "둥근 지붕선과 매끈한 차체를 참고해 세단을 다시 모델링했습니다."
      ]
    ]
  },
  {
    "id": "rabbit-rest",
    "title": "Rabbit Rest Cafe",
    "name": {
      "ko": "3D 카페 매장 웹사이트",
      "en": "3D Cafe Store Website"
    },
    "category": "space",
    "keywords": "커피 토끼 가상 매장 인테리어 음식점 coffee shop rabbit restaurant",
    "intro": "문을 열고 들어가 카페를 걸어 다녀 보세요. 메뉴를 고르고, 조명을 켜고, 숨은 토끼 다섯 마리를 찾을 수 있습니다.",
    "tags": [
      "3D 매장",
      "카페",
      "Three.js",
      "Blender",
      "가상 투어"
    ],
    "prompt": "Build Rabbit Rest Cafe, a small Japanese-style cafe that people can walk through in the browser. It is a promotional 3D shop: visitors open the sliding door, stroll around, tap things, order from the menu and hunt for hidden rabbits. It must look like a photographed room, not like a game. Use three.js with plain HTML, CSS and JavaScript, and Blender for the lighting. Write the interface in Korean.\n\nVISUAL REFERENCES\nOpen all four pins before coding and keep them open while you work. The notes say what to take from each one, so you can still build the shop if a pin does not open.\n\n1. The shop — https://www.pinterest.com/pin/819444094743113557/\nOne image with the storefront, the interior and a dimensioned floor plan. Follow its layout, proportions, signs and materials: light oak, pale plaster, a deep canopy with vertical slats, a round lit rabbit sign, a split curtain over a sliding door, bamboo and stones on the left, a wide window with a bench on the right, warm evening light.\n\n2. Pastries and shelves (video) — https://www.pinterest.com/pin/631278072810512473/\nA morning in a bakery. Take the glossy layered pastries on trays, the glass case, the dark wood shelves with paper bags, bread and ceramic cups, and the soft daylight.\n\n3. Seating and glow (video) — https://www.pinterest.com/pin/1004162048164446284/\nA slow interior reel. Take the hidden light that washes down cream walls, the leaves in front of it, the glowing round shapes, the wooden wall bench with tables and light chairs, and the framed menu board with neat rows.\n\n4. Espresso bar (video) — https://www.pinterest.com/pin/936045103798405460/\nClose shots of a coffee bar. Take the brushed steel with sharp reflections, the stacked paper cups, the grinder full of beans, the small plant on the counter and the light strip that glows along the floor under the counter.\n\nFINISHED EXAMPLE\nLive shop — https://beomy.ai/rabbit-rest/\nOpening view — https://beomy.ai/assets/rabbit-rest.jpg\nWalkthrough video — https://beomy.ai/assets/rabbit-rest.mp4\nComplete source files — https://beomy.ai/assets/rabbit-rest.zip\n\nFREE MATERIALS AND MODELS (Poly Haven, CC0)\nLight oak — https://polyhaven.com/a/oak_veneer_01\nOak for ceiling, tint darker for walnut — https://polyhaven.com/a/oak_veneer_05\nFloor planks — https://polyhaven.com/a/laminate_floor_02\nInterior plaster — https://polyhaven.com/a/beige_wall_001\nExterior plaster — https://polyhaven.com/a/plastered_wall\nGranite and paving — https://polyhaven.com/a/granular_concrete\nAsphalt — https://polyhaven.com/a/clean_asphalt\nLinen for cushions — https://polyhaven.com/a/rough_linen\nPlush for the rabbit — https://polyhaven.com/a/curly_teddy_natural\nCroissant — https://polyhaven.com/a/croissant\nCarrot cake — https://polyhaven.com/a/carrot_cake\nStrawberry chocolate cake — https://polyhaven.com/a/strawberry_chocolate_cake\nWooden board — https://polyhaven.com/a/wooden_cutting_board\nVase 1 — https://polyhaven.com/a/ceramic_vase_01\nVase 2 — https://polyhaven.com/a/ceramic_vase_04\nPotted plant 1 — https://polyhaven.com/a/potted_plant_02\nPotted plant 2 — https://polyhaven.com/a/potted_plant_04\nIndoor tree — https://polyhaven.com/a/pachira_aquatica_01\nFern — https://polyhaven.com/a/fern_02\nGarden boulder — https://polyhaven.com/a/namaqualand_boulder_05\nStreet behind the window — https://polyhaven.com/a/urban_street_01\n\nDownload what you need into the project. The pins belong to their creators: use them for direction only, and do not copy their pictures, footage or brand names into the site. Before publishing a real shop, replace the name, logo and characters with your own.\n\nSTEP 1. Plan the shop in meters\nStorefront about 9.6 m wide with a deep wooden canopy, a vertical slat band and a sign. Below it: a plaster wall with a round lit sign and bamboo, a two-panel sliding door behind a short split curtain, a vertical sign, a wide window with slats, a bench, a floor lamp and a potted tree. Inside: an L-shaped counter with a rounded corner and wooden slats, a glass display case, an espresso machine, open shelves, a framed menu, a wall bench with tables and chairs, two paper pendant lamps, a record player and a shelf of goods. Eye height is 1.55 m.\n\nSTEP 2. Model it with real edges\nBevel every edge that can catch light, 2 to 6 mm on furniture. Give the curtain, the cushions and the paper lamps real folds and sag. Nothing should be a bare box. Use the scanned models listed above for croissants, cakes, plants, vases, the board and the boulder. Repeat them with small changes in rotation and scale.\n\nSTEP 3. Dress it in photographed materials\nUse the photo textures listed above at real scale with their normal and roughness maps. Run the grain along the length of every board and shift it from board to board. Keep white surfaces below 80 percent reflectance and keep the saturation low.\n\nSTEP 4. Bake the light in Blender Cycles\nDo not light the scene in real time. Unwrap it into two 4K atlases, one for the building and one for the furniture, and store the light for small organic objects per vertex. Bake diffuse light without color in three separate sets: evening, pendant lamps only, and day. Then the page can add them together, so lamps switch on and off and evening fades into day. Evening uses warm downlights, a light strip under the counter, lit signs and a dim blue sky. Day uses low sun through the window with leaf shadows. Denoise the maps, then fill the empty texels around each island. Any face thinner than a texel must read the light of the wide face next to it, or black specks appear on rounded edges.\n\nSTEP 5. Render it in three.js\nMultiply the baked light with the photo materials in the standard physical material. Add reflections from two environment probes, one box-projected inside the room and one outside, so glass, steel and stone mirror their surroundings. Use AgX tone mapping, different exposure inside and outside with a slow adaptation at the door, very light bloom, a soft vignette and fine grain. Place a real street photo behind the window. Store the geometry in compact integers, show true loading progress and serve smaller light maps to phones.\n\nSTEP 6. Let people explore\nWalk with WASD, the arrow keys, a click on the floor or a thumb stick on phones, and drag to look. Add a floor plan and shortcuts for the storefront, counter, display case, menu, seats and goods. Use collision and path finding so nobody walks through furniture. Mark things that react with a small white dot. The door slides open with a chime, lamps switch, the espresso machine pours, the record player plays music, chairs let you sit, desserts open their card and the clerk serves the finished order on a tray. Hide five small porcelain rabbits and show a coupon when all are found. Offer an evening and day switch.\n\nSTEP 7. Finish\nKeep the shop name, menu, prices, opening hours and coupon in one block at the top of the script and label sample content clearly. Orders are a demo without payment. Test at 1440 by 810 and 375 by 812 with a mouse, a keyboard and touch. Keep visible focus and labels for screen readers, and respect reduced motion. Aim for less than 10 ms per frame on a laptop. Show a clear message if WebGL is unavailable. Deliver a runnable project with setup instructions, and serve it over HTTP because the files cannot be loaded from disk.",
    "preview": "assets/rabbit-rest.mp4",
    "poster": "assets/rabbit-rest.jpg",
    "kit": "assets/rabbit-rest.zip",
    "demo": "rabbit-rest/",
    "shots": [],
    "refs": [
      [
        "https://www.pinterest.com/pin/819444094743113557/",
        "매장 원본",
        "외관과 실내, 평면도가 한 장에 담긴 사진. 이 매장의 구조와 간판, 소재의 기준입니다."
      ],
      [
        "https://www.pinterest.com/pin/631278072810512473/",
        "빵과 진열",
        "쇼케이스의 빵, 짙은 원목 선반, 종이 봉투와 도자기 컵을 참고했습니다."
      ],
      [
        "https://www.pinterest.com/pin/1004162048164446284/",
        "좌석과 간접 조명",
        "벽을 타고 번지는 빛, 식물, 원목 벤치와 테이블을 참고했습니다."
      ],
      [
        "https://www.pinterest.com/pin/936045103798405460/",
        "커피머신과 카운터",
        "스테인리스의 반사, 종이컵, 그라인더와 카운터 아래 조명을 참고했습니다."
      ]
    ]
  },
  {
    "id": "mythos",
    "title": "MYTHOS",
    "name": {
      "ko": "그리스 신화 스크롤 영상 웹사이트",
      "en": "Greek Myth Scroll Film Website"
    },
    "category": "film",
    "keywords": "오디세우스 아테네 학당 바다 배 명화 역사 시네마틱 odysseus fresco painting sea cinematic",
    "intro": "라파엘로의 〈아테네 학당〉에서 두 철학자 사이를 지나 거친 바다로 들어갑니다. 스크롤로 오디세우스의 배를 고향 이타카까지 이끌어 보세요.",
    "tags": [
      "오디세우스",
      "스크롤 영상",
      "프레스코화",
      "Muse Video 2.0",
      "GSAP ScrollSmoother"
    ],
    "prompt": "Create MYTHOS, an English interactive exhibition titled The Return of Odysseus. Build a single responsive page with HTML, CSS and JavaScript. Make the viewer travel through Raphael’s School of Athens and into Homer’s Odyssey by scrolling.\n\nREFERENCE MATERIAL\nOpening screen — https://beomy.ai/assets/mythos.jpg\nSource painting — https://beomy.ai/assets/mythos-raphael.png\nBeyond the arch — https://beomy.ai/assets/mythos-arch.jpg\nThe tempest — https://beomy.ai/assets/mythos-storm.jpg\nIthaca — https://beomy.ai/assets/mythos-ithaca.jpg\nScroll preview — https://beomy.ai/assets/mythos.mp4\nFull widescreen film — https://beomy.ai/mythos/voyage.mp4\n\nUse the supplied film for the website. For a new film, use the source painting alone as the image reference in Higgsfield Muse Video 2.0, 16:9, 15 seconds, with the original generation prompt below.\n\nMUSE VIDEO 2.0 PROMPT\n\nA 15-second widescreen moving fresco. Every frame looks unmistakably like the attached Raphael School of Athens wall painting, even the last. One continuous painted world. Animate the fresco itself. Never turn into filmed reality. Imagine Raphael painted the Odyssey on the adjoining wall in 1510. The same fine dark umber drawing, delicate tempera-like hatching, pastel ochre and faded lapis, pale pink flesh, warm limestone ground, matte granular dry plaster visible on everything. Broad simple painted folds, idealized classical proportions, flat diffuse shadow. \n0–4 seconds: Begin with the supplied fresco exactly, extending the architecture and clusters of robed philosophers outward on both sides to fill 16:9. Central Plato and Aristotle gesture as people converse. Track forward into the painted perspective between them.\n4–8: Glide under the painted arches, the last arch frames a painted ancient Greek vessel. Press through the arch until the seascape fills the frame. The sea is a decorative pattern of curling blue-green brushstrokes with scalloped ivory outlines, stylized spirals of foam like a Renaissance maritime fresco. The waves rise in rhythmic bands, the painted ship pitches.\n8–12: Show Odysseus clearly in the middle of the frame aboard the ship, medium wide tableau. Draw him exactly like the bearded painted philosophers at the beginning, antique rose drapery and ochre tunic, simplified facial features, bare arms, in profile. He leans with both hands against the long steering oar as a great curling painted wave rises. Keep him a small full length figure within a painted composition. \n12–15: The wave subsides, reveal a miniature rocky Ithaca with cypresses and little ochre houses in the center distance under a flat golden sky. Hold a wide fresco tableau with ship and island. \nStrictly traditional painted animation throughout. No photographic detail, no real water, spray simulation, lens effects, glossy highlights, live actors, facial closeups, 3D rendering, writing, borders or cuts. Audio of crowd murmuring receding into wind, creaking wood, waves and a quiet lyre.\n\nWEBSITE IMPLEMENTATION\n\nUse the video as a full-viewport background with object-fit cover. Darken the left and bottom edges with translucent gradients. Place an ivory MYTHOS wordmark with a gold sun and waves at top left and a Chapters menu at top right. Use a large Baskerville heading with the second line in warm gold italics. Pair it with a small uppercase chapter label, a thin rule and two lines of narrative. Keep the center of the painting visible.\n\nDrive the film from GSAP ScrollSmoother and ScrollTrigger using about 510 viewport heights of scroll distance within a 610svh section. Smooth for 0.85 seconds on desktop and 0.28 on touch. Respect reduced motion. Map the visible scroll position to the 15-second timeline in both directions. Encode with frequent keyframes for seeking. For portrait displays, shift the crop from center toward the helmsman, then back to the island.\n\nI. The School of Athens, 0–3.1s. The Return of Odysseus. Begin with a story told among the scholars.\nII. The Passage, 3.1–8s. Beyond the Arch. Let the sound of the sea replace the voices.\nIII. The Tempest, 8–12.1s. Against the Tide. Place the title low so the viewer sees Odysseus steering.\nIV. Homecoming, 12.1–15s. At Last, Ithaca. Hold on the hills he remembers.\n\nInclude four numbered chapter links at right, a scroll cue, timecode, play/pause with sound, and a thin progress bar. Scrolling should interrupt playback. After the last frame, release the film and show a dark, readable HTML essay about Raphael’s composition, the idea of homecoming in the Odyssey, and this imagined passage between them. Include links to the Vatican Museums and Book I of the Odyssey, accessible navigation and a back-to-top control.",
    "preview": "assets/mythos.mp4?v=2",
    "poster": "assets/mythos.jpg",
    "kit": "assets/mythos.zip",
    "demo": "mythos/",
    "shots": [],
    "refs": [
      [
        "assets/mythos.jpg",
        "첫 화면",
        "첫 장면의 영문 제목과 어두운 그라데이션"
      ],
      [
        "assets/mythos-raphael.png",
        "원화 자료",
        "라파엘로의 〈아테네 학당〉 일부. Muse 2에 사용한 유일한 참조 이미지입니다."
      ],
      [
        "assets/mythos-arch.jpg",
        "아치 너머",
        "아치 안에 나타나는 배와 바다"
      ],
      [
        "assets/mythos-storm.jpg",
        "폭풍",
        "붓선으로 그린 파도와 키를 잡은 오디세우스"
      ],
      [
        "assets/mythos-ithaca.jpg",
        "이타카",
        "폭풍이 걷히고 드러난 고향"
      ]
    ]
  },
  {
    "id": "discourse",
    "title": "Discourse",
    "name": {
      "ko": "유화 스크롤 영상 웹사이트",
      "en": "Oil Painting Scroll Film Website"
    },
    "category": "film",
    "keywords": "그림 명화 방송 스튜디오 토론 시네마틱 painting broadcast studio cinematic",
    "intro": "한 폭의 유화에서 시작해 스크롤하면 카메라가 뒤로 빠집니다. 그림인 줄 알았던 장면이 생방송 스튜디오로 드러납니다.",
    "tags": [
      "시네마틱",
      "스크롤 영상",
      "Muse Video 2.0",
      "크로마키",
      "WebGL"
    ],
    "prompt": "Build Discourse, a cinematic one-page English website for a live roundtable about books. The page opens as a living Baroque oil painting. Scrolling plays one unbroken 30-second shot that pulls back until the painting turns out to be a live internet broadcast, with cameras, crew and producers in a vast dark studio. Use plain HTML, CSS and JavaScript with no libraries.\n\nVisual references\nOpen these links before coding. Match the composition, the warm chiaroscuro and the palette of umber black, ivory, crimson, teal and old gold. Download the media into the project.\n\nOpening frame — https://beomy.ai/assets/discourse.jpg\nScroll composition — https://beomy.ai/assets/discourse-detail.jpg\nGreen screen plate — https://beomy.ai/assets/discourse-plate.jpg\nStudio keyframe — https://beomy.ai/assets/discourse-studio.jpg\nFinal far keyframe — https://beomy.ai/assets/discourse-far.jpg\nHero loop on green — https://beomy.ai/discourse/assets/table-key.mp4\nPull-back film — https://beomy.ai/discourse/assets/film.mp4\nEmpty wall — https://beomy.ai/discourse/assets/wall.webp\nMotion reference — https://beomy.ai/assets/discourse.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. To make your own version, start from one painting of people around a table and run steps 1 to 4 with GPT Image 2.6 and Muse Video 2.0 on Higgsfield. Ask before using paid generation. To rebuild this one, reuse the supplied media and go to step 5.\n\nSTEP 1. Green screen plate (GPT Image 2.6, 16:9, 2K, reference: your hero painting)\nEdit this image. Replace the entire background with one perfectly flat, uniform, evenly lit chroma key green, exactly #00FF00: the dark wall, the window, the window frame and the light on the wall all become that green, with no gradient, shadow, texture or vignette. Also make the dark empty area underneath and in front of the table edge the same flat green, so the table front edge is cleanly cut out. Remove all text and the gold underline completely. Keep everything else exactly the same: all nine people, faces, expressions, hair, hands, poses, costumes and their positions, the books, the polished mahogany table top, the books held at far right, the framing, the warm directional painterly light and the oil paint texture. Crisp clean silhouettes around hair and clothing, no dark halo, no green spill or green reflection on people, books or table.\n\nSTEP 2. Hero loop (Muse Video 2.0, 8 seconds, 16:9, reference: the plate from step 1)\nThe reference image comes to life as a living oil painting. The first frame matches the reference exactly: same framing, same nine people in the same places, same faces, costumes, books and table, same Baroque oil paint texture and warm directional light. One single continuous shot, camera completely locked off on a tripod: no zoom, no pan, no cuts.\n\nThe background behind the people and below the table is a perfectly flat, uniform chroma key green screen (#00FF00) for the whole video. It never changes: no shadows, no gradient, no texture, no objects, no light on it, and no green reflections on the people or the table.\n\nSlow, natural, restrained movement, a quiet discussion around the table: the grey-bearded man in the red and teal robe speaks softly, turning his head slightly and lifting his right hand a little from a gesture, his left hand resting on the open book. The woman in the white headscarf answers with a small movement of her open palm. The old man with the white beard nods slowly. The man with dark curly hair listens and blinks. The woman with pearls in her hair gently turns a page corner. The two standing men lean and breathe, eyes following the speaker. Hands keep five natural fingers, faces stay consistent, everyone stays inside their silhouette area and nobody enters or leaves. At the end everyone settles back close to the opening pose.\n\nAudio: soft room tone, a page rustling, low indistinct murmuring, no music. No text, no subtitles, no logos.\n\nSTEP 3A. Studio keyframe (GPT Image 2.6, 16:9, 2K, reference: the hero scene)\nThe camera has pulled straight back from the scene in the reference, on the same axis, and reveals that it is a live internet broadcast being filmed in a dark soundstage. Same Baroque oil painting style, brush strokes, palette and warm chiaroscuro as the reference; everything modern is painted in that same style too.\n\nIn the centre, about 35 percent of the frame width, the same nine people sit and stand around the same mahogany table in the same positions and costumes, in front of the same umber wall with the lattice window at left. Now we see that the wall is only a free-standing painted set flat with raw timber braces at its edges, on a low wooden platform, and the window light comes from a big film lamp behind the window.\n\nIn front of the set, dark against its glow, seen from behind: three modern broadcast cameras on pedestals with their operators, aimed at the table, small red tally lights on; a boom operator holding a long pole microphone above the table; two softboxes on stands at left and right giving warm light. Nearest to us in the lower foreground, large dark silhouettes from behind: two producers with headsets seated at a control desk, one raising a hand to cue, in front of a row of glowing monitors that show the same table scene from different angles. Cables on the floor, a lighting truss with lamps overhead, deep umber darkness all around. Modern crew wear plain dark clothes.\n\nThe set is the brightest thing in the picture. Palette only umber black, amber, crimson, teal, old gold, ivory; no cold blue light. No text, letters, numbers or logos anywhere, monitors show pictures only.\n\nSTEP 3B. Final far keyframe (GPT Image 2.6, 16:9, 2K, reference: the image from step 3A)\nThe same place as the reference, but the camera has craned much further back and a little higher, on the same centre axis. An enormous dark soundstage like a cathedral: the glowing set with the nine people at the table is now small, about 12 percent of the frame width, slightly below the centre of the picture, a tiny warm lit painting in a vast darkness. Around it, tiny: the timber braces of the set flat, the two softboxes, the three cameras with their operators, the boom operator, and the control desk with its glowing monitors and the two producers seen from behind, all in the same layout as the reference. More crew members stand scattered and watching as small dark silhouettes with warm rims, long shadows running toward us over a polished dark floor that softly reflects the glow. High above, faint lighting trusses and catwalks disappear into black. Warm haze and dust in the light beams.\n\nThe upper 45 percent of the picture is calm, nearly black umber emptiness. Same Baroque oil painting style, brush strokes and palette as the reference: umber black, amber, crimson, teal, old gold; no cold blue. No text, letters, numbers or logos.\n\nSTEP 4. Pull-back film (Muse Video 2.0, video extend, 30 seconds, 16:9)\nBefore this step, composite the hero loop over the empty wall so the film continues from a finished picture. Attach that clip as Video 1, the studio keyframe as Image 1 and the far keyframe as Image 2.\n— REFERENCES —\n@Video 1: the scene to continue. Start exactly from its last frame: same nine people, faces, costumes, table, books, wall, light and paint texture.\n@Image 1: the broadcast studio around the scene, as the camera sees it at second 16. Layout, crew, cameras, control desk and monitors match it.\n@Image 2: the same studio from very far away, as the camera sees it in the last seconds. The final composition matches it.\n\n— TECHNICAL —\n30 seconds, 16:9. ONE unbroken take, no cuts, no dissolves, no fades. The only camera move is a single slow, perfectly smooth dolly straight backwards on the centre axis that never stops, never speeds up suddenly, never pans, and in the last third rises gently like a crane. The grey-bearded man in the red and teal robe stays on the vertical centre line of the frame the whole time and only gets smaller. Everything is a living Baroque oil painting from first to last frame: brush strokes stay on the surface, warm chiaroscuro, umber black, amber, crimson, teal and old gold. The modern equipment is painted in the same style and light. No cold blue light, no change of grade, no switch to photographic realism.\n\n— ACTION —\n0–4 s: the people at the table keep talking quietly. The camera starts to drift back. The table and the people get slightly smaller and dark floor appears below the table.\n4–9 s: the edges of the wall come into frame: it is only a painted set flat held up by raw timber braces on a low wooden platform. The window light turns out to be a big film lamp behind the lattice window. Two warm softboxes and a truss with lamps appear. A long boom microphone hangs in above the table, held by an operator at right.\n9–14 s: the camera passes back between three broadcast cameras on pedestals. Their operators in dark clothes and headsets slide into frame from left and right, seen from behind, small red tally lights glowing. The camera at the centre appears from below.\n14–20 s: the camera passes back over the control desk. The glowing monitors showing the table scene rise into frame from the bottom, then two producers with headsets, seen from behind as large dark silhouettes. The producer at left raises a hand and gives a cue. This moment matches @Image 1.\n20–30 s: the camera keeps pulling back and rises. The desk, the cameras and the set shrink together. More crew stand watching as dark silhouettes on a polished floor that reflects the glow. The studio is enormous. At the end the lit set is a tiny warm painting in the middle of a vast darkness, matching @Image 2, and the camera glides to an almost still hold in the last two seconds.\n\nEvery object that has appeared stays in its place relative to the set. People keep natural proportions and nobody walks in front of the lens.\n\n— SOUND —\nThe murmur of the conversation gets more distant, soft studio hum, a quiet headset voice, large empty room tone. No music.\n\nNo text, letters, numbers, subtitles or logos anywhere; monitors show pictures only.\n\nSTEP 5. Website\nPut a full-screen sticky stage inside one tall section. Its height is the running time of the film, about 0.32 screens of scroll per second, and the scroll position is the playhead. Encode the film as silent H.264 with a keyframe every 4 frames and no B-frames. Load it completely as a blob first so every frame can be reached at once. Ease the playhead toward the scroll target like a heavy dolly, and never start a new seek while one is running. Serve a smaller file on phones.\n\nIn the hero, remove the green from the loop in real time with a WebGL shader. Clean the green spill at the edges and keep the teal robe. Show the wall behind the people and set the headline “Every story begins at one table” between them. When scrolling starts, move the loop to the pose that matches the first frame of the film, then dissolve, so no face appears twice.\n\nSet the text directly on the picture in the Newsreader typeface, in warm ivory with thin gold underlines. Use no cards or boxes. Show three short lines during the film, one at a time: “The wall is made of wood and paint.”, “The silence has a microphone in it.” and “And someone, always, is counting you in.” End on the far shot with “There is an empty chair” and a “Take a seat” link. The menu jumps to the set, the crew, the seat and the About text.\n\nAfter the film, add a plain-text About section on the same dark background for search engines: what the show is, what happens in a discussion, who sits at the table, which books are read, how the broadcast is made and common questions. Use one h1, clear h2 and h3 headings, a title of about 60 characters, a description under 155 characters, a canonical link, Open Graph tags and WebSite structured data. Keep the contact address configurable.\n\nTest at 1440 by 810 and 375 by 812. Support keyboard focus and a pause control. With reduced motion, show the still painting and jump between a few fixed frames. Keep the still painting if WebGL is unavailable. Serve the site over HTTP with range requests, because the videos do not work when the file is opened from disk.",
    "preview": "assets/discourse.mp4",
    "poster": "assets/discourse.jpg",
    "kit": "assets/discourse.zip",
    "demo": "discourse/",
    "shots": [],
    "refs": [
      [
        "assets/discourse.jpg",
        "첫 화면",
        "크로마키 영상을 실시간으로 합성한 히어로"
      ],
      [
        "assets/discourse-detail.jpg",
        "스크롤 장면",
        "PD와 모니터가 드러나는 순간"
      ],
      [
        "assets/discourse-plate.jpg",
        "크로마키 원본",
        "GPT Image 2.6으로 배경을 초록으로 바꾼 이미지. 8초 영상의 기준입니다."
      ],
      [
        "assets/discourse-studio.jpg",
        "스튜디오 키프레임",
        "30초 영상 16초 지점의 기준 이미지"
      ],
      [
        "assets/discourse-far.jpg",
        "마지막 키프레임",
        "30초 영상 마지막 장면의 기준 이미지"
      ]
    ]
  },
  {
    "id": "eclipse",
    "preview": "assets/Flavor-Pop.mp4",
    "poster": "assets/Flavor-Pop.jpg",
    "title": "Eclipse Flavor Pop",
    "name": {
      "ko": "캔디 제품 소개 웹사이트",
      "en": "Candy Product Website"
    },
    "category": "product",
    "keywords": "사탕 민트 과일 식품 이클립스 음식 패키지 mint fruit food packaging",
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
    "prompt": "Build Eclipse Flavor Pop, a responsive, single-screen English microsite for three flavors of Eclipse mints. Deliver a working self-contained HTML file with embedded images, fonts and GSAP.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nUse the final mockup for the burst, arched headline and tin angle. Sample packaging from the product photo. Match each finished scene to the respective frame below. Keep fruit near the edges, the pack centered at 40% of the desktop width and the controls inside the bottom 15%.\n\nArt direction — https://beomy.ai/assets/Concept.png\nPackaging — https://beomy.ai/assets/Product.png\nWatermelon — https://beomy.ai/assets/Watermelon.png\nPeach — https://beomy.ai/assets/Peach.png\nPeppermint — https://beomy.ai/assets/Peppermint.png\nMotion reference — https://beomy.ai/assets/Flavor-Pop.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nUse Concept.png as the art direction and Product.png for the thin rectangular sliding tin, branding and package colors. Separate the supplied layers into backdrop, lettering, fruit, leaves, tablets, splash, tin, inner tray and mascot. In peach.png and peppermint.png, isolate the top package from the objects below. Keep navigation and buttons in HTML. If a layer is missing, create an independent asset with Higgsfield Nano Banana 3 if available, or use SVG and CSS. Ask before using paid generation.\n\nCompose a full-viewport 16:9 campaign. Place the eclipse logo at upper left, Flavors and Our Story in the center, and a muted sound toggle at right. Start on a coral radial burst with large arched cream WATERMELON lettering and deep dimensional shadows. Float the tin at a 12-degree angle, reveal the silver tray of pink tablets on the right, and place the waving mascot above the left edge. Surround it with juice, fruit, tablets and mint leaves at different depths. Below, show a 01 / 03 counter, one sentence, arrows, three clickable pack thumbnails, a white selection ring and a handwritten “Pick a flavor” cue. Omit checkout.\n\n01 WATERMELON — Coral red, juicy wedges and a smiling watermelon. “Juicy watermelon with a cool mint finish.”\n02 PEACH — Warm orange, peach slices, leaves and a peach mascot. “Soft, sun-ripened peach with a kiss of mint.”\n03 PEPPERMINT — Ice blue, crystals, mint leaves and an ice mascot. “A crisp peppermint rush with an icy finish.”\n\nUse GSAP power2.inOut and sine.inOut. Shrink and fade the previous scene over 0.25 seconds. Settle and open the new tin over 0.6 seconds. Expand the splash and stagger rotating ingredients outward over 0.8 to 1 second. Reveal the mascot and copy last. Continue gentle floating and pointer parallax.\n\nAdvance one flavor per wheel or trackpad gesture, loop both ways, support arrow keys, thumbnail clicks and horizontal or vertical swipes. Replay on tin click. Clear interrupted timelines and suspend scene changes while menus are open. Support keyboard focus and reduced motion. At mobile widths make the tin about 70% of the viewport width. Test all scenes at 1280 by 720 and 390 by 844, including offline playback."
  },
  {
    "id": "cosmetic-website",
    "title": "PLAIN",
    "name": {
      "ko": "스킨케어 화장품 브랜드 웹사이트",
      "en": "Skincare Brand Website"
    },
    "category": "product",
    "keywords": "뷰티 세럼 코스메틱 쇼핑몰 beauty serum cosmetics",
    "intro": "투명한 세럼 위로 흰 글자가 떠오릅니다. 스크롤하면 화면이 둥글게 줄어들고 브랜드 이야기와 제품이 이어집니다.",
    "tags": [
      "뷰티",
      "화장품",
      "Next.js",
      "GSAP",
      "Lenis"
    ],
    "prompt": "Build PLAIN, a Korean skincare website for PDRN Hyaluron Serum 150+. Use Next.js, Tailwind, GSAP ScrollTrigger and Lenis. Export a static site under /cosmetic-website/. Write the body copy in Korean with short English display headings.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nMatch the pale ivory lighting, silver highlights and soft shadows. Keep the bottle at the focal point, with a near-white geometric headline spanning most of the image. Preserve the clear space above the bottle. Use a dark translucent card with a white product inset.\n\nOpening frame — https://beomy.ai/assets/cosmetic-website.jpg\nScroll composition — https://beomy.ai/assets/cosmetic-website-detail.jpg\nHero film — https://beomy.ai/cosmetic-website/video/hero.mp4\nHero fallback — https://beomy.ai/cosmetic-website/video/hero-poster.jpg\nProduct card — https://beomy.ai/cosmetic-website/images/product-packshot.webp\nIngredient macro — https://beomy.ai/cosmetic-website/images/ingredient-ha-droplets.webp\nEditorial portrait — https://beomy.ai/cosmetic-website/images/model-holding.webp\nMotion reference — https://beomy.ai/assets/cosmetic-website.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nOpen with the muted looping serum film covering the viewport. Preserve the bottle and translucent, iridescent textures. Set a widely spaced black PLAIN wordmark at top left, compact navigation in the center and a white purchase pill on the right. Reveal the oversized white headline “Nothing more. / Just what / your skin needs.” line by line. Place a translucent product card with a pack shot, product name and arrow in the free space, keeping the bottle visible at smaller widths.\n\nAs the page scrolls, inset the film with rounded corners and compress navigation into a floating dark capsule. Transition to warm ivory. Reveal the Korean brand statement by progressively darkening the letters. Stagger editorial photographs at varied depths, animate supporting numbers only when visible, then reveal the footer like a curtain. Keep scrolling reversible. Use the supplied product facts only.\n\nConnect the teaser to a product page with a gallery and accessible FAQ accordion. Provide distinct story and ingredient pages, working internal navigation and a compact mobile menu. Avoid invented clinical claims and simulated payments.\n\nUse the supplied screenshots as visual references and reuse the bundled media. Keep text, navigation and controls interactive. Deliver a runnable project with setup instructions. Test at 1440 by 900 and 390 by 844. Support keyboard navigation, visible focus, reduced motion and static fallbacks for unavailable media.",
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
    "name": {
      "ko": "가구 브랜드 웹사이트",
      "en": "Furniture Brand Website"
    },
    "category": "product",
    "keywords": "의자 체어 소파 인테리어 쇼핑몰 chair sofa interior",
    "intro": "둥근 라운지 체어와 글자가 서로 다른 깊이에서 움직입니다. 소재를 가까이 보고 색상을 바꿔보세요.",
    "tags": [
      "가구",
      "인테리어",
      "GSAP",
      "ScrollSmoother"
    ],
    "prompt": "Create Soft Arch, an editorial single-page furniture site for a sculptural lounge chair, using HTML, CSS, JavaScript and the included GSAP plugins. Use a warm plaster, cream and oak palette, black sans serif typography and generous negative space. Keep the narrative in Korean with English section labels.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nPlace a cream boucle chair on rough limestone in warm diagonal light. Let the top of its back overlap the lower edge of the black wordmark. Keep a narrow rail of three square thumbnails near the right edge. Use the same crop for both video passes.\n\nOpening frame — https://beomy.ai/assets/soft-arch.jpg\nScroll composition — https://beomy.ai/assets/soft-arch-detail.jpg\nRoom film — https://beomy.ai/soft-arch/video/hero.mp4\nForeground cutout mask — https://beomy.ai/soft-arch/images/hero-mask.png\nChair — https://beomy.ai/soft-arch/images/hero-chair.webp\nFabric closeup — https://beomy.ai/soft-arch/images/detail-boucle.jpg\nCream — https://beomy.ai/soft-arch/images/studio-cream.jpg\nBeige — https://beomy.ai/soft-arch/images/studio-beige.jpg\nGray — https://beomy.ai/soft-arch/images/studio-gray.jpg\nMotion reference — https://beomy.ai/assets/soft-arch.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nFill the first viewport with a sunlit looping chair film. Place the enormous lowercase “soft arch” title behind the chair and in front of the room. Use synchronized video layers with the supplied foreground mask, matching their crop and playback time across resizes. Add a slim top row of section anchors for Design, Details, Colors, Specs and Process. Place a Talk With Me pill and short caption at bottom left and three material or chair thumbnails on the right. Highlight the active thumbnail and let each change the focal view.\n\nUse ScrollSmoother and ScrollTrigger for a measured transition into an editorial introduction with an inline chair cutout. Reveal lines with SplitText, animate a three-column fact row and alternate wide interiors with close views of the fabric and continuous curved form. Provide clickable color swatches that update the preview and selected label, a readable specification section, process imagery and a back-to-top action. Keep contact details and measurements configurable. Reflow into a single column on phones and keep native touch scrolling.\n\nUse the supplied screenshots as visual references and reuse the bundled media. Keep text, navigation and controls interactive. Deliver a runnable project with setup instructions. Test at 1440 by 900 and 390 by 844. Support keyboard navigation, visible focus, reduced motion and static fallbacks for unavailable media.",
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
    "name": {
      "ko": "이미지 레퍼런스 아카이브 웹사이트",
      "en": "Image Reference Archive Website"
    },
    "category": "archive",
    "keywords": "사진 갤러리 무드보드 자료실 검색 업로드 photo gallery moodboard library",
    "intro": "레퍼런스 이미지 사이를 마우스와 스크롤로 탐색해 보세요. 시작하기를 누르면 로그인 없이 아카이브 검색, 업로드, 분류 확인까지 전체 화면을 둘러볼 수 있습니다.",
    "tags": [
      "레퍼런스",
      "아카",
      "Three.js",
      "React",
      "GSAP"
    ],
    "prompt": "Build the interactive landing page for akka.zip, a visual reference archive. Use Vite, React, TypeScript, Three.js and GSAP. Create a warm paper-colored canvas with black editorial serif typography and vivid lime accents. Include a dark theme and a Korean and English language switch.\n\nVisual references\nOpen these links before coding. Use the images for composition, scale, colors and typography. Download individual media into the project and use the video preview to match pacing. Build real, responsive layers and controls instead of flattening a screenshot into the background.\nCenter a high-contrast serif headline across roughly 65% of the frame. Float a loose field of portrait and landscape cards around it. Rotate them by up to 12 degrees, fading distant planes into warm ivory. Use lime #ccfa45 for the primary action. Use these separate images as texture planes.\n\nOpening frame — https://beomy.ai/assets/akka.jpg\nScroll composition — https://beomy.ai/assets/akka-detail.jpg\nPoster — https://beomy.ai/akka/assets/poster-swiss-Cgdnd4NO.jpg\nTypography — https://beomy.ai/akka/assets/type-variable-BYDDEvjT.jpg\nPackaging — https://beomy.ai/akka/assets/package-coffee-oIBa9KhR.jpg\nDesign — https://beomy.ai/akka/assets/landing-editorial-BqcSGPkg.jpg\nIdentity — https://beomy.ai/akka/assets/branding-hotel-CI8JjXFf.jpg\nColor — https://beomy.ai/akka/assets/color-gradient-Cz35V1jp.jpg\nMotion reference — https://beomy.ai/assets/akka.mp4\n\nIf the URLs are inaccessible, look for matching filenames in the supplied files. Otherwise recreate the composition from the written directions with local assets, CSS and SVG. Never leave broken images.\n\nPosition the akka.zip wordmark at top left, links for introduction, how it works, features and FAQ across the top, and language, theme and start actions on the right. Center the headline “That image from earlier, where did it go?” on two lines. Animate its letters into place, then fade in the description and two rounded actions. Use a pale center fade to keep the text readable. Include a small live reference caption near the bottom.\n\nPopulate the scene with the bundled poster, graphic and photography thumbnails on planes at different depths and slight rotations. Keep the center open. Ease the camera toward the pointer, bring hovered work forward and let scrolling travel through the archive as the headline recedes. Animate information sheets from the navigation and provide clear close controls. Restore focus and camera position on dismissal. Preserve theme and locale preferences.\n\nLimit pixel density and plane count on phones. Pause rendering on hidden tabs, dispose of textures on unmount and supply a static collage if WebGL is unavailable. The start action opens the full app with no sign-in, database or backend. Fill an archive with the bundled images in nine folders, with search, type, color, tag and date filters, a slideshow, a detail view with palette and notes, an upload screen with a sample button and a review inbox for uncertain images. Keep all changes in memory and add a reset action. For a visitor’s own images, extract the palette in the browser and suggest folders by similar colors, label this clearly as a demo substitute for AI, and never send files to external services.\n\nUse the supplied screenshots as visual references and reuse the bundled media. Keep text, navigation and controls interactive. Deliver a runnable project with setup instructions. Test at 1440 by 900 and 390 by 844. Support keyboard navigation, visible focus, reduced motion and static fallbacks for unavailable media.",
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

// 작품 추가: name에 "무엇에 대한 웹사이트"인지 쓰고, category에 아래 id 하나를 넣습니다.
window.categories = [
  { id: 'character', ko: '캐릭터', en: 'Characters' },
  { id: 'space', ko: '3D 공간', en: '3D Spaces' },
  { id: 'film', ko: '스크롤 영상', en: 'Scroll Films' },
  { id: 'product', ko: '제품·브랜드', en: 'Products & Brands' },
  { id: 'archive', ko: '아카이브', en: 'Archives' }
];
for (const p of catalog) {
  const lang = typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'ko';
  const c = categories.find(c => c.id === p.category);
  p.work = p.title;
  p.title = p.name[lang];
  p.type = c[lang];
  p.findTitle = [p.name.ko, p.name.en, p.work].join(' ').toLowerCase();
  p.findMore = [c.ko, c.en, p.keywords, '홈페이지 웹디자인 homepage web design'].join(' ').toLowerCase();
}
// 단어를 나눠 모두 들어 있는 작품만 찾고, 제목에 맞는 작품을 먼저 보여 줍니다. 프롬프트 본문은 다른 결과가 없을 때만 찾습니다.
window.searchWorks = (list, text) => {
  const words = text.toLowerCase().replace(/[ㄱ-ㅎㅏ-ㅣ]/g, '').match(/[가-힣]+|[^\s가-힣]+/g) || [];
  if (!words.length) return text.trim() ? [] : list;
  const has = (s, w) => s.includes(w) || s.replaceAll(' ', '').includes(w);
  const found = list.map(p => {
    const more = p.findTitle + ' ' + p.findMore + ' ' + p.tags.join(' ').toLowerCase() + ' ' + p.intro.toLowerCase();
    return [p, words.every(w => has(more, w)), words.filter(w => has(p.findTitle, w)).length];
  }).filter(r => r[1]).sort((a, b) => b[2] - a[2]).map(r => r[0]);
  return found.length ? found : list.filter(p => words.every(w => p.prompt.toLowerCase().includes(w)));
};
