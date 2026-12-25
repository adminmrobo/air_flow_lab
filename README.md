**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# air_flow_lab · 공기 흐름 연구실

**주판봇의 초파리 추적 대작전 3편 — 공기 중의 움직임**

같은 공기인데, 초파리에게는 끈적하고 주판봇의 드론에게는 가볍게 흩어집니다.
글보다 3D 장면·좌표·도식·애니메이션·게임으로 공기 중의 움직임을 보여 주고, 공변미분과 AI를 차례로 잇습니다.

글 · 안상선 ((주)M-Robo 대표) · 연구실 해설 스킬 ai-lab-explainer-plain 1.6 형식

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/air_flow_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/air_flow_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/air_flow_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/air_flow_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/air_flow_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/air_flow_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/air_flow_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 페이지

목차와 모든 장 맨 위에 16비트 픽셀아트 표지(`assets/cover_00~06.webp`, 1600×900)가 있습니다. 지시문은 `docs/COVER_PROMPTS_air_flow_lab.md`, 원본 PNG(1672×941)는 `docs/cover_originals/`.

| 파일 | 장 | 움직이는 것 |
|---|---|---|
| `index.html` | 목차 | 표지 자리(cover_01), 아이소메트릭 공부 지도(읽은 장 표시), 소용돌이 배너, 장 카드, 등장인물 |
| `ch01.html` | 1장 주판봇, 드론을 만들다 | 모터 네 개 3D 드론(x·y·z 좌표), 위에서 본 모터 도식, 추력 막대, 공기 상자 밀도 애니메이션과 그래프 |
| `ch02.html` | 2장 공기는 끈적한가? | 원기둥 뒤 3D 입자 흐름, 흐름 숫자 지도, 소용돌이 맞히기 게임, 대결 |
| `ch03.html` | 3장 날개가 지는 순간 | 연기 줄 2D 풍동, 받음각-양력 그래프, 실속 뒤 소용돌이 속도 색 지도와 힘 화살표 셋·시간 그래프, 압력 중심 이동과 돌리는 크기(휜·대칭 날개), 날개 이름표, 양력 계산 미터 |
| `ch04.html` | 4장 돌면서 보면 바람이 바뀐다 | 위에서 본 좌표 평면의 회전 드론, 읽은 변화·회전 보정·진짜 변화 막대, 시간 그래프, 원 비행 |
| `ch05.html` | 5장 AI가 공기를 배운다 | 세 가지 자세함(RANS·LES·DNS) 비교와 계산 격자, 신경망 실시간 학습과 오차 그래프 |
| `ch06.html` | 6장 추적전 2라운드 · 실전 연습장 | 바람 속 3D 추격 시뮬레이터, 조종 방식 세 가지, 위에서 본 지도, 기록표, 미션 자동 판정 |

| `app.html` | 응용편 공기 저항 줄이기 | 트럭 뒷문 예측 투표·동력 v³, 썰매 선수 자세 속도 색 지도 |
| `loop.html` | 부록 고리를 돌면 안쪽이 보인다 | 스토크스 정리: 둘레 합 = 안쪽 소용돌이 합, 날개 순환 → 힘(쿠타–주콥스키), 지구본 평행이동(1편 곡률) |

모든 장에 연구실 식구 말풍선(픽셀아트 캐릭터 팩), 미션, 확인 퀴즈, AI 판단 코너가 있습니다.

## 폴더

- `assets/` 공통 스타일(`lab.css`), 스크립트(`lab.js`), 캐릭터 그림 일부(`sprites.js`)
- `src/` 페이지 원본. `python3 build.py`로 공통 머리(`src/_head.txt`)를 붙여 맨 위 폴더의 HTML을 만듭니다.
- `docs/plan.md` 기획안과 참고 영상 배치표
- `docs/COVER_02_air_flow.md` 표지 지시문(GPT 이미지 API, 연구실 식구판)

장면은 설명을 위해 단순하게 만든 모형이며 실제 유체 계산 결과가 아닙니다.
캐릭터 이름·설정·그림 저작권은 안상선에게 있습니다.

관련 시리즈: 1편 [covariant_chase_lab](https://github.com/adminmrobo/covariant_chase_lab)

---

<a id="en"></a>

# air_flow_lab · Air Flow Lab

**AbaBot's Fruit Fly Chase Big Operation Part 3 — Motion in the Air**

The same air is sticky to a fruit fly but light and scattering for AbaBot's drone.
Rather than text, it shows motion in the air with 3D scenes, coordinates, diagrams, animations, and games, then links covariant derivatives and AI in turn.

Written by Ahn Sangsun (CEO, M-Robo Inc.) · Lab explainer skill ai-lab-explainer-plain 1.6 format

## Language

This series is available in the original Korean and in six foreign-language editions.

- How to choose: pick from the 🌐 language selector at the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: on your first visit to the Korean page, if the browser language is a supported one, it moves you to that language edition. Opening a translated address keeps you there.
- Appending `?lang=en` (for example) to the address opens that language directly.
- Language edition files are named `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/air_flow_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/air_flow_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/air_flow_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/air_flow_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/air_flow_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/air_flow_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/air_flow_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Pages

The table of contents and every chapter have a 16-bit pixel-art cover at the top (`assets/cover_00~06.webp`, 1600×900). Prompts are in `docs/COVER_PROMPTS_air_flow_lab.md`; original PNGs (1672×941) are in `docs/cover_originals/`.

| Files | Chapter | What moves |
|---|---|---|
| `index.html` | Table of contents | Cover slot (cover_01), isometric study map (read-chapter marks), eddy banner, chapter cards, cast |
| `ch01.html` | Ch. 1 AbaBot builds a drone | 3D drone with four motors (x·y·z coordinates), top-down motor diagram, thrust bars, air box density animation and graph |
| `ch02.html` | Ch. 2 Is air sticky? | 3D particle flow behind a cylinder, flow-number map, eddy-guessing game, duel |
| `ch03.html` | Ch. 3 The moment a wing gives way | 2D smoke-line wind tunnel, angle-of-attack vs. lift graph, color map of wake vortex speed behind a stalled wing with force arrows, sets and time graph, center-of-pressure shift and turning moment (cambered and symmetric wings), wing labels, lift calculation meter |
| `ch04.html` | Ch. 4 Seen while turning, the wind changes | Rotating drone on a top-down coordinate plane, observed change / rotation correction / true change bars, time graph, circular flight |
| `ch05.html` | Ch. 5 AI learns the air | Comparison of three levels of detail (RANS·LES·DNS) and computational grid, real-time neural network learning and error graph |
| `ch06.html` | Ch. 6 Chase Round 2 · Practice Arena | 3D chase simulator in wind, three control methods, top-down map, log, automatic mission judging |

| `app.html` | Applied: Reducing air drag | Truck tailgate prediction vote · power v³, luge athlete posture color map |
| `loop.html` | Appendix: Going around a loop reveals the inside | Stokes' theorem: sum around the perimeter = sum of inner eddies, wing circulation → force (Kutta–Joukowski), globe parallel transport (Part 1 curvature) |

Every chapter has lab-cast speech bubbles (pixel-art character pack), missions, check quizzes, and an AI judgment section.

## Folders

- `assets/` shared style (`lab.css`), script (`lab.js`), some character art (`sprites.js`)
- `src/` page sources. Running `python3 build.py` attaches the common head (`src/_head.txt`) and builds the HTML in the top folder.
- `docs/plan.md` planning document and reference video layout table
- `docs/COVER_02_air_flow.md` cover instructions (GPT image API, lab-cast version)

Scenes are simplified models for explanation and are not actual fluid calculation results.
Character names, settings, and art copyright belong to Ahn Sangsun.

Related series: Part 1 [covariant_chase_lab](https://github.com/adminmrobo/covariant_chase_lab)

---

<a id="zh"></a>

# air_flow_lab · 空气流动实验室

**算盘宝的初蝇追踪大作战第3篇 — 空气中的运动**

同样的空气，对果蝇来说是黏的，对算盘宝的无人机来说却轻轻散开。
用3D场景、坐标、示意图、动画和游戏来展示空气中的运动，并依次连接协变微分与AI。

文：安相善（M-Robo 社长）· 实验室讲解技能 ai-lab-explainer-plain 1.6 格式

## 语言

本系列提供韩文原版及六种外文版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次访问韩文页面时，若浏览器语言为支持的语言，则会切换到对应语言版本。通过译文地址访问时则直接打开。
- 在地址末尾加上 `?lang=en` 等即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/air_flow_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/air_flow_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/air_flow_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/air_flow_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/air_flow_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/air_flow_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/air_flow_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 页面

目录和每一章顶部都有16位像素风封面（`assets/cover_00~06.webp`，1600×900）。插图提示词见 `docs/COVER_PROMPTS_air_flow_lab.md`，原始PNG（1672×941）见 `docs/cover_originals/`。

| 文件 | 章节 | 会动的内容 |
|---|---|---|
| `index.html` | 目录 | 封面位置（cover_01）、等距学习地图（标记已读章节）、漩涡横幅、章节卡片、角色介绍 |
| `ch01.html` | 第1章 算盘宝，制作无人机 | 四电机3D无人机（x·y·z坐标）、俯视电机示意图、推力条、空气盒子密度动画及图表 |
| `ch02.html` | 第2章 空气黏不黏？ | 圆柱后方的3D粒子流、流动数字地图、猜漩涡游戏、对决 |
| `ch03.html` | 第3章 机翼失速的瞬间 | 烟线2D风洞、攻角–升力图、失速后方涡速度色图与力矢量的三集与时间图、压力中心移动与旋转力矩（弯曲与对称机翼）、机翼名牌、升力计算仪 |
| `ch04.html` | 第4章 旋转着看，风会变 | 在俯视坐标平面上旋转的无人机、读取变化·旋转修正·真实变化条、时间图、圆周飞行 |
| `ch05.html` | 第5章 AI学习空气 | 三种精细程度（RANS·LES·DNS）对比与计算网格、神经网络实时学习与误差图 |
| `ch06.html` | 第6章 追踪战第2回合 · 实战练习场 | 风中3D追逐模拟器、三种控制方式、俯视地图、记录表、任务自动判定 |

| `app.html` | 应用篇 减少空气阻力 | 卡车后门预测投票·动力 v³、雪橇选手姿势速度色图 |
| `loop.html` | 附录 绕环路就能看见内部 | 斯托克斯定理：沿线总和 = 内部漩涡总和，机翼环流 → 力（库塔–茹科夫斯基），地球仪平行移动（第1篇曲率） |

每一章都有实验室成员的对话气泡（像素角色包）、任务、确认测验和AI判断环节。

## 文件夹

- `assets/` 共用样式（`lab.css`）、脚本（`lab.js`）、部分角色图（`sprites.js`）
- `src/` 为页面源文件。运行 `python3 build.py` 会加上共用头部（`src/_head.txt`），生成顶层文件夹的HTML。
- `docs/plan.md` 策划案及参考视频布局表
- `docs/COVER_02_air_flow.md` 封面提示词（GPT图像API，实验室成员版）

场景为便于说明而简化的模型，并非真实的流体计算结果。
角色名称、设定及插图的版权归安相善所有。

相关系列：第1篇 [covariant_chase_lab](https://github.com/adminmrobo/covariant_chase_lab)

---

<a id="ja"></a>

# air_flow_lab · 空気の流れ研究室

**アバボットのショウジョウバエ追跡大作戦 3編 — 空気中の動き**

同じ空気でも、ショウジョウバエにはねばねばし、アバボットのドローンには軽く散らばります。
文章より3Dの場面・座標・図・アニメーション・ゲームで空気中の動きを見せ、共変微分とAIを順につなぎます。

文 · アン・サンソン（(株)M-Robo 代表） · 研究室解説スキル ai-lab-explainer-plain 1.6 形式

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語の場合にその言語版へ移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの最後に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/air_flow_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/air_flow_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/air_flow_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/air_flow_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/air_flow_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/air_flow_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/air_flow_lab/index.vi.html) |
<!-- /i18n:langtable -->

## ページ

目次とすべての章の一番上に、16ビットのピクセルアート表紙（`assets/cover_00~06.webp`、1600×900）があります。指示文は `docs/COVER_PROMPTS_air_flow_lab.md`、原本PNG（1672×941）は `docs/cover_originals/` です。

| ファイル | 章 | 動くもの |
|---|---|---|
| `index.html` | 目次 | 表紙の場所（cover_01）、アイソメトリックの学習マップ（読んだ章の表示）、渦のバナー、章カード、登場人物 |
| `ch01.html` | 1章 アバボット、ドローンを作る | モーター四つの3Dドローン（x·y·z座標）、上から見たモーターの図、推力のバー、空気の箱の密度アニメーションとグラフ |
| `ch02.html` | 2章 空気はねばねばしている？ | 円柱の後ろの3D粒子の流れ、流れの数字の地図、渦当てゲーム、対決 |
| `ch03.html` | 3章 翼が崩れる瞬間 | 煙の線の2D風洞、迎え角-揚力のグラフ、失速後の渦の速度の色地図と力の矢印の時間グラフ、圧力中心の移動と回す大きさ（曲がった・対称の翼）、翼の名札、揚力の計算メーター |
| `ch04.html` | 4章 回りながら見ると風が変わる | 上から見た座標平面の回転するドローン、読んだ変化・回転補正・本当の変化のバー、時間グラフ、円の飛行 |
| `ch05.html` | 5章 AIが空気を学ぶ | 三つの精細度（RANS·LES·DNS）の比較と計算格子、ニューラルネットワークのリアルタイム学習と誤差グラフ |
| `ch06.html` | 6章 追跡戦 2ラウンド · 実戦練習場 | 風の中の3D追跡シミュレーター、操縦方式三つ、上から見た地図、記録表、ミッションの自動判定 |

| `app.html` | 応用編 空気抵抗を減らす | トラックの後ろの扉の予測投票・動力 v³、そり選手の姿勢の速度の色地図 |
| `loop.html` | 付録 輪を回ると内側が見える | ストークスの定理：周の合計 = 内側の渦の合計、翼の循環 → 力（クッタ–ジューコフスキー）、地球儀の平行移動（1編の曲がり） |

すべての章に研究室の仲間の吹き出し（ピクセルアートのキャラクターパック）、ミッション、確認クイズ、AI判断コーナーがあります。

## フォルダ

- `assets/` 共通スタイル（`lab.css`）、スクリプト（`lab.js`）、キャラクター絵の一部（`sprites.js`）
- `src/` ページの原本。`python3 build.py` で共通のヘッド（`src/_head.txt`）を付けて、一番上のフォルダのHTMLを作ります。
- `docs/plan.md` 企画案と参考動画の配置表
- `docs/COVER_02_air_flow.md` 表紙の指示文（GPT画像API、研究室の仲間版）

場面は説明のために単純化したモデルで、実際の流体計算の結果ではありません。
キャラクター名・設定・絵の著作権はアン・サンソンにあります。

関連シリーズ：1編 [covariant_chase_lab](https://github.com/adminmrobo/covariant_chase_lab)

---

<a id="uz"></a>

# air_flow_lab · Havo oqimi laboratoriyasi

**AbaBot meva pashshasini quvish 3-qism — Havodagi harakat**

Havo bir xil, lekin meva pashshaga yopishqoq, AbaBot dronga esa yengil sochilib ketadi.
Matndan ko‘ra 3D sahna, koordinata, sxema, animatsiya va o‘yin orqali havodagi harakatni ko‘rsatadi, kovariant differensial va AI ni birin-ketin bog‘laydi.

Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · tadqiqot laboratoriyasi tushuntirish skilli ai-lab-explainer-plain 1.6 formati

## Til

Bu seriya koreys asl nusxasi va 6 ta xorijiy tilda ko‘rish mumkin.

- Tanlash: yuqori menyudagi 🌐 til tanlash ro‘yxatidan yoki o‘ng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o‘tish: koreyscha sahifaga birinchi marta kirganda, brauzer tili qo‘llab-quvvatlanadigan bo‘lsa, o‘sha tildagi nusxaga o‘tiladi. Tarjima manzili orqali kirsangiz, o‘sha holda ochiladi.
- Manzil oxiriga `?lang=en` kabi qo‘shsangiz, o‘sha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` ko‘rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/air_flow_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/air_flow_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/air_flow_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/air_flow_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/air_flow_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/air_flow_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/air_flow_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Sahifalar

Mundarija va har bir bobning tepasida 16-bit piksel-art muqova (`assets/cover_00~06.webp`, 1600×900) bor. Ko‘rsatma `docs/COVER_PROMPTS_air_flow_lab.md`da, asl PNG (1672×941) `docs/cover_originals/`da.

| Fayllar | Bob | Harakatlanadigan narsa |
|---|---|---|
| `index.html` | Mundarija | Muqova o‘rni (cover_01), izometrik o‘quv xaritasi (o‘qilgan boblar belgisi), girdobli banner, bob kartochkalari, qahramonlar |
| `ch01.html` | 1-bob AbaBot, dronni yasaydi | To‘rt motorli 3D dron (x·y·z koordinata), yuqoridan motor sxemasi, tortish tayog‘i, havo qutisi zichlik animatsiyasi va grafigi |
| `ch02.html` | 2-bob Havo yopishqoqmi? | Silindr ortidagi 3D zarracha oqimi, oqim raqamlari xaritasi, girdobni topish o‘yini, bahs |
| `ch03.html` | 3-bob Qanot qachon yo‘qoladi | Tutun chizig‘i 2D tunnel, hujum burchagi–ko‘tarish grafigi, turg‘unlikdan keyingi girdob tezligining rangli xaritasi va kuch o‘qlari, vaqt grafigi, bosim markazining siljishi va aylantiruvchi kattalik (egilgan va simmetrik qanot), qanot yorliqlari, ko‘tarish hisoblagichi |
| `ch04.html` | 4-bob Aylanib qarasang shamol o‘zgaradi | Tepadan koordinata tekisligida aylanuvchi dron, o‘qilgan o‘zgarish·aylanish tuzatmasi·haqiqiy o‘zgarish tayoqchalari, vaqt grafigi, aylana uchish |
| `ch05.html` | 5-bob AI havoni o‘rganadi | Uch xil aniqlik (RANS·LES·DNS) solishtiruvi va hisoblash to‘ri, neyron tarmoqning jonli o‘rganishi va xato grafigi |
| `ch06.html` | 6-bob Quvish 2-raund · amaliy mashg‘ulot | Shamolda 3D quvish simulyatori, uch boshqaruv usuli, tepadan xarita, natijalar jadvali, vazifalarni avtomatik baholash |

| `app.html` | Amaliy qism havo qarshiligini kamaytirish | Yuk mashinasi orqa eshigi bashorat ovozi·quvvat v³, chana sportchisi holatining tezlik rangli xaritasi |
| `loop.html` | Ilova halqani aylansang ichki qism ko‘rinadi | Stokes teoremasi: aylanma yig‘indi = ichki girdoblar yig‘indisi, qanot sirkulyatsiyasi → kuch (Kutta–Joukowski), globusda parallel ko‘chirish (1-qism egriligi) |

Har bobda laboratoriya a’zolarining nutq pufakchalari (piksel-art personajlar to‘plami), vazifalar, tekshiruv savollari va AI hukm bo‘limi bor.

## Papkalar

- `assets/` umumiy uslub (`lab.css`), skriptlar (`lab.js`), personaj rasmlarining bir qismi (`sprites.js`)
- `src/` sahifa manbalari. `python3 build.py` umumiy boshni (`src/_head.txt`) qo‘shib, eng yuqori papkadagi HTML larni yaratadi.
- `docs/plan.md` reja va havolali videolar joylashuvi jadvali
- `docs/COVER_02_air_flow.md` muqova ko‘rsatmasi (GPT tasvir API, laboratoriya a’zolari varianti)

Sahnalar tushuntirish uchun sodda qilingan modellar, haqiqiy suyuqlik hisobi natijasi emas.
Personaj nomlari, sozlamalari va rasm mualliflik huquqi Ahn Sangsunga tegishli.

Bog‘liq seriya: 1-qism [covariant_chase_lab](https://github.com/adminmrobo/covariant_chase_lab)

---

<a id="ru"></a>

# air_flow_lab · Лаборатория воздушного потока

**Охота на муху АбаБота · Часть 3 — Движение в воздухе**

Воздух один и тот же, но для дрозофилы он вязкий, а для дрона легко рассеивается.
Вместо текста — 3D-сцены, координаты, схемы, анимации и игры показывают движение в воздухе, а ковариантная производная и ИИ связываются друг с другом шаг за шагом.

Текст · Ahn Sangsun (генеральный директор M-Robo) · формат навыка ai-lab-explainer-plain 1.6

## Язык

Эта серия доступна на корейском оригинале и на шести переводах.

- Как выбрать: в верхнем меню — список 🌐 языков, или баннер 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом входе на корейскую страницу, если язык браузера поддерживается, открывается переведённая версия. Если вы зашли по адресу перевода, он откроется как есть.
- Добавьте в конец адреса `?lang=en` (или другой код) — и откроется нужный язык.
- Файлы переводов называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Файл | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/air_flow_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/air_flow_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/air_flow_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/air_flow_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/air_flow_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/air_flow_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/air_flow_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Страница

В верхней части оглавления и каждой главы — пиксельная обложка в 16 бит (`assets/cover_00~06.webp`, 1600×900). Промпты — в `docs/COVER_PROMPTS_air_flow_lab.md`, исходные PNG (1672×941) — в `docs/cover_originals/`.

| Файлы | Глава | Что движется |
|---|---|---|
| `index.html` | Оглавление | Место обложки (cover_01), изометрическая карта обучения (отметки прочитанного), баннер с вихрем, карточки глав, персонажи |
| `ch01.html` | Глава 1 АбаБот собирает дрон | 3D-дрон с четырьмя моторами (координаты x·y·z), схема моторов сверху, полоса тяги, анимация плотности воздуха и график |
| `ch02.html` | Глава 2 Густой ли воздух? | 3D-частицы потока за цилиндром, карта чисел течения, игра «угадай вихрь», дуэль |
| `ch03.html` | Глава 3 Момент, когда крыло падает | 2D-аэротруба с дымовыми линиями, график «угол атаки — подъёмная сила», цветовая карта скорости вихря за срывающимся крылом, графики сил и времени, смещение центра давления и момент (изогнутое и симметричное крыло), подписи частей крыла, калькулятор подъёмной силы |
| `ch04.html` | Глава 4 При вращении ветер меняется | Дрон, вращающийся в координатах сверху, полоски «наблюдаемое изменение · поправка на поворот · истинное изменение», графики по времени, полёт по кругу |
| `ch05.html` | Глава 5 ИИ учится аэродинамике | Сравнение трёх степеней детальности (RANS·LES·DNS) и расчётная сетка, обучение нейросети в реальном времени и график ошибки |
| `ch06.html` | Глава 6 · Полигон · Бой 2 | Трёхмерный тренажёр погони на ветру, три способа управления, карта сверху, таблица записей, автоматическая проверка миссий |

| `app.html` | Приложение · Снижение сопротивления воздуха | Голосование по предсказанию для задней двери грузовика · мощность v³, цветовая карта положения конькобежца |
| `loop.html` | Приложение · Обойти петлю — увидишь внутренность | Теорема Стокса: сумма по петле = сумма внутренних вихрей, циркуляция крыла → сила (Кутта–Жуковский), перенос на глобусе (кривизна части 1) |

В каждой главе есть персонажи лаборатории (пиксельный набор персонажей), миссии, проверочный тест и раздел «Суждение ИИ».

## Папки

- `assets/` — общий стиль (`lab.css`), скрипт (`lab.js`), часть спрайтов персонажей (`sprites.js`)
- `src/` — исходники страниц. `python3 build.py` вставляет общую шапку (`src/_head.txt`) и создаёт HTML в корневой папке.
- `docs/plan.md` — план и таблица размещения источников
- `docs/COVER_02_air_flow.md` — промпт обложки (GPT Image API, вариант с персонажами лаборатории)

Сцены — упрощённые поясняющие модели, а не результаты реального расчёта течения.
Имена, настройки и права на рисунки персонажей принадлежат Ahn Sangsun.

Связанная серия: часть 1 [covariant_chase_lab](https://github.com/adminmrobo/covariant_chase_lab)

---

<a id="vi"></a>

# air_flow_lab · Phòng thí nghiệm dòng khí

**Chuyến săn ruồi giấm của AbaBot phần 3 — Chuyển động trong không khí**

Cùng một không khí, nhưng với ruồi giấm thì dính, còn với drone của AbaBot thì tản ra nhẹ.
Thay vì chỉ có chữ, bài dùng cảnh 3D, tọa độ, sơ đồ, hoạt hình và trò chơi để cho thấy chuyển động trong không khí, rồi nối lần lượt với đạo hàm hiệp biến và AI.

Bài viết · Ahn Sangsun (Giám đốc M-Robo) · định dạng kỹ năng giải thích phòng thí nghiệm ai-lab-explainer-plain 1.6

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch.

- Cách chọn: chọn trong hộp 🌐 ngôn ngữ trên menu đầu trang hoặc biểu tượng 🌐 phía dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì giữ nguyên.
- Thêm `?lang=en` vào cuối địa chỉ để mở thẳng ngôn ngữ đó.
- Tệp bản dịch có dạng `tên.mã_ngôn_ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/air_flow_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/air_flow_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/air_flow_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/air_flow_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/air_flow_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/air_flow_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/air_flow_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Trang

Trên đầu mục lục và mọi chương có ảnh bìa pixel-art 16 bit (`assets/cover_00~06.webp`, 1600×900). Chỉ dẫn ảnh bìa là `docs/COVER_PROMPTS_air_flow_lab.md`, bản PNG gốc (1672×941) ở `docs/cover_originals/`.

| Tệp | Chương | Thứ chuyển động |
|---|---|---|
| `index.html` | Mục lục | Chỗ ảnh bìa (cover_01), bản đồ học isometric (đánh dấu chương đã đọc), banner dòng xoáy, thẻ chương, nhân vật |
| `ch01.html` | Chương 1 AbaBot, chế tạo drone | Drone 3D bốn động cơ (tọa độ x·y·z), sơ đồ động cơ nhìn từ trên, thanh lực đẩy, hoạt hình và đồ thị mật độ trong hộp không khí |
| `ch02.html` | Chương 2 Không khí có dính không? | Dòng hạt 3D sau trụ, bản đồ số dòng chảy, trò đoán xoáy, đấu |
| `ch03.html` | Chương 3 Khoảnh khắc cánh rơi | Hầm gió 2D có khói, đồ thị góc tấn–lực nâng, bản đồ màu xoáy sau cánh thất tốc và mũi tên lực, đồ thị ba trục và thời gian, dịch chuyển tâm áp và kích thước lật (cánh cong và đối xứng), nhãn tên cánh, đồng hồ tính lực nâng |
| `ch04.html` | Chương 4 Nhìn lúc quay thì gió đổi | Drone quay trên mặt phẳng tọa độ nhìn từ trên, thanh thay đổi đọc được·hiệu chỉnh quay·thay đổi thật, đồ thị theo thời gian, bay tròn |
| `ch05.html` | Chương 5 AI học về không khí | So sánh ba mức chi tiết (RANS·LES·DNS) và lưới tính toán, học thời gian thực của mạng nơ-ron và đồ thị sai số |
| `ch06.html` | Chương 6 Vòng đua truy đuổi 2 · Bãi thực hành | Mô phỏng truy đuổi 3D trong gió, ba cách điều khiển, bản đồ nhìn từ trên, bảng ghi, chấm nhiệm vụ tự động |

| `app.html` | Ứng dụng Giảm lực cản không khí | Bình chọn dự đoán cửa sau xe tải·công suất v³, bản đồ màu tư thế vận động viên trượt tuyết |
| `loop.html` | Phụ lục Quay vòng để thấy phần bên trong | Định lý Stokes: tổng dòng vòng = tổng xoáy bên trong, tuần hoàn cánh → lực (Kutta–Joukowski), dịch chuyển song song quả địa cầu (độ cong phần 1) |

Mọi chương đều có bong bóng thoại của thành viên phòng thí nghiệm (bộ nhân vật pixel-art), nhiệm vụ, câu hỏi kiểm tra và mục phán đoán AI.

## Thư mục

- `assets/` kiểu chung (`lab.css`), script (`lab.js`), một phần hình nhân vật (`sprites.js`)
- `src/` nguồn trang. Chạy `python3 build.py` để ghép phần đầu chung (`src/_head.txt`) và tạo HTML ở thư mục gốc.
- `docs/plan.md` kế hoạch và bảng bố trí video tham khảo
- `docs/COVER_02_air_flow.md` chỉ dẫn ảnh bìa (API ảnh GPT, bản có thành viên phòng thí nghiệm)

Các cảnh là mô hình đơn giản để giải thích, không phải kết quả tính toán dòng chảy thật.
Tên, thiết lập và bản quyền hình nhân vật thuộc về Ahn Sangsun.

Loạt bài liên quan: phần 1 [covariant_chase_lab](https://github.com/adminmrobo/covariant_chase_lab)
