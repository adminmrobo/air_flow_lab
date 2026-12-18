# 표지 지시문 — 2편 공기 중의 움직임 (연구실 식구판, GPT 이미지 API)

작업 꾸러미 `air_flow_lab_GPT작업_표지_2장.zip`의 원본입니다. 실행·검수 방법은 GPT 지침서를 따릅니다.

| 키 | 쓰는 곳 | 참고 그림 |
|---|---|---|
| cover_01 | 2편 표지 (기본) | 1편 표지(화풍), 주판봇·박사·하루·시아·모아(얼굴만)·초파리·X1~X3 픽셀 기본 그림 |
| cover_02 | 2편 대체 표지 (아이소메트릭 지도) | 1편 표지(화풍), 주판봇·박사·하루·시아·모아(얼굴만)·초파리·X1~X3 픽셀 기본 그림 |

- 1편 표지(실내·지구본·레이더 매트)와 겹치지 않게 2편은 옥상·하늘·풍동·소용돌이로 잡았습니다.
- cover_01은 참고 영상 「실속한 날개 뒤 소용돌이 속도 지도」, cover_02는 「아이소메트릭 공부 지도」를 픽셀아트로 옮긴 판입니다.
- 모아 기본 그림의 체크 나비넥타이가 학교 옷처럼 따라오지 않도록 얼굴·머리만 자른 참고 그림을 쓰고, 의상 줄에 "NO bow tie"를 적었습니다.
- 받은 그림은 WebP 1600×900으로 바꿔 `assets/img/cover_01.webp`에 넣으면 목차 페이지가 자동으로 표지를 띄우고 "표지 그림 준비 중" 표시를 숨깁니다.

## cover_01 — 2편 표지 (기본)

대체 글: 연구실 옥상 풍동에서 날개 뒤로 떨어져 나온 소용돌이에 주판봇의 드론이 휘말려 빙글빙글 돌고, 초파리는 같은 소용돌이를 미끄럼틀처럼 타며 놀리는 픽셀아트 표지. 하루·시아·모아는 주판봇 편, 박사와 X1~X3는 초파리 편에서 지켜본다.

```
Website top cover illustration, wide 16:9.
Art style (required): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2-3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look. Match the attached series cover's pixel style and each attached character reference's colors and features exactly.
Place: the rooftop of a bright research lab under a clear blue daytime sky with a few pixel clouds, a striped windsock on a pole, a low rooftop railing. Episode 2 of the series: the chase moves outdoors into moving air.
Center-left: a long glass wind-tunnel box lies across the rooftop. Inside it, a dark wing cross-section is tilted steeply nose-up. The air around it is painted as a pixel speed map: a bright yellow band of fast air hugging the top-front of the wing, calm cyan air elsewhere, and a dark navy region of slow air behind the wing where round swirling vortices peel off one after another, alternating top and bottom, and drift downstream out of the tunnel. Short white pixel streak lines show the airflow direction. A single clean force arrow made of pixels points up and slightly back from the wing, with a thin vertical and a thin horizontal pixel arrow at its base (no labels).
Comedic action: one of those swirling vortices has escaped the tunnel and caught the robot's small four-rotor quadcopter drone, which spins wildly in it; the robot stands on its treads gripping a toy remote controller, screen eyes drawn as dizzy spirals, steam puffs above its head.
Upper right: the fruit fly researcher glides calmly along the same swirl, riding it like a gentle slide, doing an easy loop with a teasing face and a dotted motion trail.
Team robot (left side, near the tunnel):
Haru holds a thin smoke wand at the tunnel inlet releasing white smoke lines, eyes wide in surprise, other hand pointing at the runaway drone.
Sia calmly holds a small handheld propeller wind meter up into the breeze, unbothered.
Moa holds a clipboard to her chest, her ash-beige hair blowing sideways in the wind, reaching up with one hand to catch the spinning drone, comic tears.
Team fly (right side):
The Doctor stands with arms crossed beside a small paper pinwheel on a stand, nodding knowingly, lab coat flapping in the wind.
X1, X2, X3 sit in a row on top of the windsock pole, waving tiny pom-poms and cheering for the fruit fly.
Characters (keep these fixed features):
Robot (main): boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, a wooden abacus panel on its chest, gray segmented arms, two small tank treads (reference: jupanbot_pixel_base).
Doctor: adult man in his thirties, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie (reference: doc_pixel_base).
Haru, lab assistant, woman in her twenties: long pink hair with two round buns and one navy streak down the middle of the bangs, blue eyes, white lab coat over a lavender hoodie, jeans (reference: haru_pixel_base).
Sia, intern, woman in her twenties: long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid-style lab dress with a large gray bow at the collar, long white frilled apron (reference: sia_pixel_base).
Moa, intern, woman in her twenties: long ash-beige wavy hair, white frilled headband with a white ribbon over her LEFT ear, amber-brown eyes, camel knit cardigan over a plain white blouse with a simple round collar and NO bow tie, white frilled apron, long black skirt (reference: moa_pixel_face, face and hair only; do not copy any bow tie).
Fruit fly researcher: anthropomorphic fruit fly, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings (reference: fruitfly_pixel_base).
X1, X2, X3: three small solid dark navy-black silhouette mascots with a thin purple rim light, white dot eyes and pink blush pixels; X1 has a pink ribbon and ponytail, X2 a beret and teal glasses glint, X3 cat-like ears and a hood with yellow bells (reference: x1_x2_x3_pixel).
Composition: keep every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); keep the bottom-left corner plain, bright and simple sky or rooftop; different from the series' first cover (that was indoors with a globe and radar mat, so no globe and no radar rings here).
Mood: slapstick comedy, friendly rivalry, nobody gets hurt.
Background: bright, light sky blue and white, high contrast and clean.
No weapons, no cigarettes, no alcohol, no blood, no real brands.
All characters are adults (women in their twenties unless stated) with adult faces and adult proportions of about 7 heads tall (horizontally longer eyes, a defined nose); never childlike.
Broadcast-safe, general TV level: natural adult body shapes, fitted everyday clothing and swimwear (one-piece or bikini) in pool or beach scenes are fine, in any pose or camera angle; no nudity, no underwear or lingerie, no see-through clothing, nothing explicit.
No school uniforms or school clothing.
Not resembling any real person or famous character; no text, letters, numbers or logos in the image.
```

## cover_02 — 2편 대체 표지 (아이소메트릭 지도)

대체 글: 여섯 장을 여섯 개의 떠 있는 바닥판으로 그린 아이소메트릭 픽셀 지도. 주판봇과 하루·시아·모아가 점선 길을 따라 걷고, 마지막 하늘 바닥판에서 초파리·박사·X1~X3가 기다린다.

```
Website top cover illustration, wide 16:9. Alternative cover drawn as an isometric map diorama.
Art style (required): 16-bit RPG style pixel art with clearly visible square pixels, limited palette, bold dark outline, 2-3 tone shading, small highlights; no smooth gradients, no painterly, vector, watercolor or 3D look. Match the attached series cover's pixel style and each attached character reference's colors and features exactly.
Layout: a clean white background with a faint light-gray isometric grid. Six small square isometric floor tiles float in a zig-zag route from the upper left to the lower right, joined by a dotted blue path, like a learning route map. Each tile carries one tiny pixel prop:
tile one: a workbench with drone parts, four propellers and a small motor;
tile two: a dark round cylinder post with a wavy wake of alternating red and teal swirls behind it;
tile three: a mini glass wind tunnel with a steeply tilted wing and round dark-blue vortices peeling off behind it;
tile four: a turntable with a small drone on it and a curved arrow showing rotation;
tile five: a small retro computer with a glowing grid of dots connected by lines;
tile six: an open sky platform with small clouds and a windsock.
Characters walk the path like a game party: the robot leads at the front between tile three and tile four, holding a toy remote with its small quadcopter drone hovering above it; Haru, Sia and Moa follow behind on the path, Haru pointing ahead, Sia reading a small handheld wind meter, Moa carrying a clipboard; the completed tiles behind them have a small blue check-shaped pixel sparkle hovering above (a simple shape, not a letter).
At the last tile (sky platform) the fruit fly researcher hovers with a teasing face, and the Doctor waits there with arms crossed beside X1, X2, X3, who wave tiny pom-poms.
Characters (keep these fixed features):
Robot (main): boxy beige retro CRT-monitor robot, dark green screen face with mint pixel eyes, short antenna topped with a red-brown abacus bead, a wooden abacus panel on its chest, gray segmented arms, two small tank treads (reference: jupanbot_pixel_base).
Doctor: adult man in his thirties, thin teal rectangular glasses, spiky black hair with one white streak, small ponytail at the back, white lab coat over black vest and tie (reference: doc_pixel_base).
Haru, lab assistant, woman in her twenties: long pink hair with two round buns and one navy streak down the middle of the bangs, blue eyes, white lab coat over a lavender hoodie, jeans (reference: haru_pixel_base).
Sia, intern, woman in her twenties: long straight jet-black hair with side-swept bangs, no headdress, gray eyes, small silver drop earrings, charcoal-black long-sleeved maid-style lab dress with a large gray bow at the collar, long white frilled apron (reference: sia_pixel_base).
Moa, intern, woman in her twenties: long ash-beige wavy hair, white frilled headband with a white ribbon over her LEFT ear, amber-brown eyes, camel knit cardigan over a plain white blouse with a simple round collar and NO bow tie, white frilled apron, long black skirt (reference: moa_pixel_face, face and hair only; do not copy any bow tie).
Fruit fly researcher: anthropomorphic fruit fly, black body, big red compound eyes, blue helmet with a gold stripe and pink and blue cables, white lab coat over a black vest, black gloves, transparent wings (reference: fruitfly_pixel_base).
X1, X2, X3: three small solid dark navy-black silhouette mascots with a thin purple rim light, white dot eyes and pink blush pixels; X1 has a pink ribbon and ponytail, X2 a beret and teal glasses glint, X3 cat-like ears and a hood with yellow bells (reference: x1_x2_x3_pixel).
Composition: keep every face and hand inside the central safe area (12% margin left and right, 10% top, 18% bottom); keep the bottom-left corner plain and white.
Mood: cheerful adventure map, friendly rivalry.
No weapons, no cigarettes, no alcohol, no blood, no real brands.
All characters are adults (women in their twenties unless stated) with adult faces and adult proportions of about 7 heads tall (horizontally longer eyes, a defined nose); never childlike.
Broadcast-safe, general TV level: natural adult body shapes, fitted everyday clothing and swimwear (one-piece or bikini) in pool or beach scenes are fine, in any pose or camera angle; no nudity, no underwear or lingerie, no see-through clothing, nothing explicit.
No school uniforms or school clothing.
Not resembling any real person or famous character; no text, letters, numbers or logos in the image.
```
