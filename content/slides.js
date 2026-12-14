/* ═══════════════════════════════════════════════════════════════════════════
   장표 내용 — 「뇌와 AI」 (2026-12-14, 용산). 초안 4.
   11월 수업 장표(v3.1)에서 골라 순서를 다시 짰다. 청중에 연구자가 섞여 있다고 보고 구성했다.
   내용을 고칠 때는 이 파일만 고치면 된다. 고친 뒤 브라우저를 새로고침한다. 초안 3은 이전판/ 에 있다.
   ═══════════════════════════════════════════════════════════════════════════ */
window.DECK = {
  "meta": {
    "version": "yongsan-16",
    "deckPage": "index.html",
    "reviewPage": "review.html",
    "title": "뇌와 AI",
    "lang": "ko",
    "source": "v3.1 (2026-11-19 수업)에서 재구성",
    "onePoint": true
  },
  "sections": [
    {
      "title": "측정",
      "lead": "베르거 · 알파파 · EEG와 fMRI"
    },
    {
      "title": "인터페이스",
      "lead": "비달(1973) · BCI 구조 · P300 · 침습형과 뉴럴링크 · 이미지 복원"
    },
    {
      "title": "브레인아트",
      "lead": "1965–2024"
    },
    {
      "title": "In silico Brain",
      "lead": "커넥톰 · 파운데이션 모델(기반 모형)"
    },
    {
      "title": "Mnemosyne",
      "lead": "이진준 · 2026"
    },
    {
      "title": "세션 2 · 수업 작업",
      "lead": "김ㅇㅇ · 박ㅇㅇ · 손ㅇㅇ"
    },
    {
      "title": "부록",
      "lead": ""
    }
  ],
  "slides": [
    {
      "id": "R01",
      "layout": "split",
      "tone": "paper",
      "mediaOnly": true,
      "short": "RRM 계보 타임라인 (1945–2026)",
      "title": "RRM 계보 타임라인",
      "images": [
        {
          "src": "assets/img/r01-rrm-timeline.png",
          "w": 1920,
          "h": 792,
          "credit": "TX Creative AI Lab · RRM(재귀적 재편 모델) 계보, 2026, KAIST"
        }
      ]
    },
    {
      "id": "R02",
      "layout": "split",
      "tone": "paper",
      "mediaOnly": true,
      "short": "Recursive Reconfiguration Model (RRM)",
      "title": "Recursive Reconfiguration Model (RRM)",
      "images": [
        {
          "src": "assets/img/r02-rrm-model.png",
          "w": 1760,
          "h": 1944,
          "bg": "#fff",
          "credit": "Jinjoon Lee (2026), Recursive Reconfiguration Model (RRM)"
        }
      ]
    },
    {
      "id": "cover",
      "layout": "cover",
      "short": "표지",
      "label": "2026.12.14 | 용산",
      "title": "뇌와 AI",
      "credits": [
        "최도요 | 아트앤테크놀로지센터 선임연구원",
        "TX Creative AI Lab (이진준 교수님 연구실)"
      ],
      "notes": "오늘 이야기는 뇌와 AI입니다. 먼저 뇌를 어떻게 재고 읽어 왔는지 보고, 그 신호로 기계를 움직이는 BCI 기술과 브레인아트 작품을 거쳐, 뇌를 컴퓨터로 계산하는 연구와 수업 작업 사례까지 차례로 말씀드리겠습니다.\n\n저는 이진준 교수님 연구실 TX Creative AI Lab에서 뇌 신호를 쓰는 작품 제작에 연구원으로 참여하고 있습니다."
    },
    {
      "id": "O01",
      "layout": "image",
      "kind": "art",
      "tone": "dark",
      "short": "초파리의 뇌 (영상)",
      "kicker": "FlyWire 신경 연결 지도(커넥톰) · 2024",
      "title": "초파리의 뇌",
      "caption": "신경세포(뉴런) 약 14만 개",
      "images": [
        {
          "src": "assets/img/w-connectome.jpg",
          "w": 1920,
          "h": 1080,
          "credit": "시각화 TX Lab · 데이터 FlyWire 커넥톰 v783 (Dorkenwald et al. 2024; Schlegel et al. 2024), 뉴런 골격 10,888개 · 몸 모형 flybody (Vaxenburg et al. 2025) · 머리 안의 뇌 위치는 개념적 배치",
          "caption": "가운데 노랑: 나침반 뉴런(EPG) · 양쪽 청록: 시각엽",
          "alt": "초파리 뇌의 뉴런 골격. 가운데 노란 부분과 양쪽 청록색 부분",
          "video": "assets/video/w-connectome.mp4",
          "mediaLabel": "영상 (20초)"
        }
      ],
      "caution": [
        "화면에 그려진 것은 뉴런 골격 10,888개다. 14만 개 전부가 아니다",
        "머리 안에서 뇌가 놓인 자리는 개념적으로 배치한 것이다"
      ],
      "notes": "먼저 짧은 영상부터 보시겠습니다.\n\n보시는 건 초파리입니다. 몸에서 머리로 들어가면 뇌가 나오는데, 이 모습은 현미경 사진이 아닙니다. 2024년에 초파리 뇌 신경세포 약 14만 개의 연결 지도가 공개됐는데, 그중 1만여 개를 컴퓨터로 시각화한 장면입니다.\n\n오늘 이야기는 결국 이 초파리 지도로 돌아옵니다. 이 지도를 컴퓨터 안에서 계산해 소리로 옮긴 작품을 후반에 소개하고, 그에 앞서 우리가 뇌를 어떻게 이해하고 다뤄 왔는지부터 보겠습니다."
    },
    {
      "id": "S01",
      "layout": "split",
      "kind": "history",
      "short": "릴케 「원초적 소리」(1919)",
      "mediaW": 0.65,
      "mediaDir": "row",
      "kicker": "라이너 마리아 릴케",
      "year": "1919",
      "title": "Ur-Geräusch (원초적 소리)",
      "images": [
        {
          "src": "assets/img/s01-rilke-portrait.jpg",
          "w": 375,
          "h": 600,
          "maxUp": 0.9,
          "grow": 1,
          "credit": "Wikimedia Commons (1900), Public domain",
          "caption": "라이너 마리아 릴케",
          "alt": "라이너 마리아 릴케 초상 사진 (1900)"
        },
        {
          "src": "assets/img/s01-rilke-sketch.jpg",
          "w": 1129,
          "h": 1600,
          "grow": 1.05,
          "credit": "Rainer Maria Rilke, 1919. Schweizerische Nationalbibliothek (e-manuscripta.ch), Public Domain Mark",
          "caption": "친필 스케치: 축음기·두개골·관상봉합",
          "alt": "「Urgeräusch」 스케치: 축음기, 두개골, 관상봉합"
        },
        {
          "src": "assets/img/s01-kittler-kranznaht.png",
          "w": 473,
          "h": 543,
          "grow": 1,
          "credit": "Friedrich Kittler, Grammophon Film Typewriter (1986), p. 71",
          "caption": "관상봉합(Kranznaht) 위치 도판",
          "alt": "두개골 위에서 본 관상봉합 모식도 (Kranznaht von stp nach stp)"
        }
      ],
      "caution": [
        "릴케는 실제로 해 보지 않았다. “릴케가 해골을 재생했다”고 말하지 않기",
        "축음기는 에디슨 제품이 아니라 물리 교사와 만든 원통식. ‘원초적 소리’는 표준 역어가 아니므로 원어 Ur-Geräusch를 함께 말하기"
      ],
      "notes": "1919년 여름, 릴케는 스위스 산골 소글리오에서 짧은 산문 「원초적 소리」, 원어로 Ur-Geräusch를 씁니다. 소년 시절 물리 선생님이 축음기를 만들어 학생들 목소리를 밀랍 원통에 새기고 다시 들려주던 장면을 기억합니다. 오래 남은 것은 소리보다 원통에 파인 홈이었다고 합니다.\n\n15년쯤 뒤 파리 시절, 그는 해골 하나를 구해 밤마다 촛불 아래 들여다봅니다. 그러다 이마뼈와 마루뼈 사이의 관상봉합이 그 밀랍 홈과 닮았다는 걸 알아챕니다. 그래서 묻습니다. 소리를 기록한 적 없는 이 선 위에 바늘을 올리면 어떤 소리가 날까. 릴케는 실제로 해 보지는 않았습니다. 생각실험으로만 남겼습니다.\n\n오늘 볼 것은 두개골 바깥의 선 대신 그 안에서 나오는 전기 신호를 읽어 소리와 이미지로 바꾸려는 시도들입니다."
    },
    {
      "id": "S14",
      "layout": "split",
      "kind": "art",
      "tone": "dark",
      "short": "Mermikides 「Primal Sound」(2011)",
      "mediaW": 0.5,
      "kicker": "밀턴 메르미키데스 · 2011",
      "title": "Primal Sound",
      "links": [
        {
          "label": "Primal Sound 전곡",
          "url": "https://miltonmermikides.bandcamp.com/track/primal-sound",
          "kind": "audio",
          "note": "Bandcamp · 약 15분"
        }
      ],
      "images": [
        {
          "src": "assets/img/s14-suture.jpg",
          "w": 435,
          "h": 413,
          "credit": "Milton Mermikides, Primal Sound; 사진 ©2004 Angela Palmer",
          "caption": "재료가 된 관상봉합",
          "alt": "「Primal Sound」의 재료가 된 관상봉합"
        }
      ],
      "caution": [
        "‘100년 뒤’가 아니라 92년 뒤",
        "처음 받은 글의 작가 이름(Stefan Müller)은 확인되지 않아 쓰지 않는다"
      ],
      "notes": "릴케의 생각실험을 실제 작품으로 옮긴 사례입니다. 영국 작곡가이자 연구자 밀턴 메르미키데스의 「Primal Sound」(2011)로, 작곡가 본인이 릴케의 1919년 Ur-Geräusch에서 영감을 받았다고 밝혔습니다.\n\n릴케가 축음기 바늘로 홈을 그대로 긁는 물리적 소리(오디피케이션)를 상상했다면, 메르미키데스는 관상봉합의 형태 데이터를 음정과 리듬에 대응시켜 실제 곡으로 작곡(소니피케이션)했습니다."
    },
    {
      "id": "S03",
      "layout": "sequence",
      "kind": "concept",
      "short": "뇌 은유",
      "title": "시대의 기계로 본 뇌",
      "steps": [
        {
          "when": "19세기 중반",
          "label": "전신",
          "image": {
            "src": "assets/img/s03-telegraph-poles.jpg",
            "w": 496,
            "h": 618,
            "credit": "미국 캔자스주 프랫(Pratt), 1911년경 (강사 제공 · 원출처 미확인)",
            "caption": "사진은 1911년경의 다선 전주",
            "alt": "수십 줄의 가공선이 걸린 전신주·전화주"
          }
        },
        {
          "when": "19세기 말",
          "label": "전화 교환대",
          "image": {
            "src": "assets/img/s03-switchboard.jpg",
            "w": 1600,
            "h": 1271,
            "credit": "U.S. National Archives (86-WWT-28-3), 1940년대",
            "caption": "사진은 1940년대의 교환대",
            "alt": "전화 교환대와 교환원들"
          }
        },
        {
          "when": "20세기",
          "label": "컴퓨터",
          "image": {
            "src": "assets/img/s03-eniac.jpg",
            "w": 1340,
            "h": 1024,
            "credit": "U.S. Army Photo, Ballistic Research Laboratory, c. 1947–55",
            "alt": "ENIAC을 배선으로 프로그래밍하는 모습"
          }
        },
        {
          "when": "오늘날",
          "label": "신경망 · AI",
          "image": {
            "src": "assets/img/s03-neural-net.svg",
            "w": 800,
            "h": 560,
            "credit": "직접 그린 도식",
            "alt": "층으로 이어진 인공 신경망 도식"
          },
          "text": "이것도 하나의 **은유**"
        }
      ],
      "caution": [
        "헬름홀츠는 전신, 교환대 비유는 19세기 말 이후(베르그송 등). 섞지 않기",
        "‘배선도(wiring diagram)’를 신경계에 쓴 이른 예는 1922년 트롤랜드",
        "화면에서는 뺐지만, 코브의 계보는 1630년대 데카르트의 수력 장치(정원의 움직이는 조각상)에서 시작한다"
      ],
      "notes": "사람들은 뇌를 늘 그 시대의 최신 기계에 빗대 왔습니다. 과학사가 매튜 코브는 『The Idea of the Brain』(2020)에서 뇌를 이해하는 역사가 곧 은유의 역사였다고 말합니다. 전신이 깔린 19세기에는 신경이 전신줄이 됐습니다. 헬름홀츠는 1863년, 전신줄 끝에 무엇을 다느냐에 따라 전보를 치기도 하고 종을 울리기도 하듯 신경도 마찬가지라고 했습니다.\n\n전화 교환대가 나오자 베르그송은 뇌를 일종의 중앙 전화국이라 불렀습니다. 지금 우리는 뇌를 컴퓨터, 배선도, 신경망으로 부릅니다. 코브는 은유가 통찰을 주지만 생각을 묶어 두기도 한다고 봅니다.\n\n지금 우리는 뇌를 AI에 빗대고, AI로 뇌를 연구합니다. 오늘 제목이 뇌와 AI인 것도 그래서입니다. 이것도 하나의 은유라는 점을 기억해 두고 시작하겠습니다."
    },
    {
      "id": "S17",
      "layout": "split",
      "kind": "concept",
      "short": "뇌 = 나: 브레인후드",
      "imgSide": "left",
      "kicker": "페르난도 비달 · 2009",
      "title": "브레인후드",
      "points": [
        "personhood가 ‘사람이라는 조건’이라면 **brainhood**는 ‘뇌라는 조건’",
        "이 생각은 신경과학의 결과라기보다, 신경과학을 **밀어붙인 전제**였다"
      ],
      "images": [
        {
          "src": "assets/img/s17-being-brains.jpg",
          "w": 1066,
          "h": 1600,
          "credit": "Fernando Vidal & Francisco Ortega, Being Brains, Fordham University Press, 2017",
          "alt": "Being Brains 표지"
        },
        {
          "src": "assets/img/s17-fmri-nimh.jpg",
          "w": 763,
          "h": 500,
          "credit": "National Institute of Mental Health, Public domain",
          "caption": "‘뇌 = 나’의 대표 이미지가 된 fMRI 활성 지도",
          "alt": "‘뇌 = 나’의 대표 이미지가 된 fMRI 활성 지도",
          "maxUp": 1
        }
      ],
      "mediaDir": "row",
      "mediaW": 0.5,
      "notes": "뇌를 무엇에 빗대든, 그 밑에는 더 큰 전제가 하나 깔려 있습니다. 뇌가 곧 나라는 전제입니다. 과학사가 페르난도 비달은 이 전제에 '브레인후드'라는 이름을 붙였습니다. personhood, 즉 사람됨이 한 인격체로 존재하는 조건이라면 brainhood는 뇌로 존재하는 조건이라는 뜻입니다. 비달은 이 생각이 fMRI 같은 기술이 나온 뒤에 생긴 것이 아니라 그보다 먼저 있었고 오히려 신경과학 연구를 밀어붙였다고 강조합니다.\n\n1994년 프랜시스 크릭은 '당신의 기쁨과 슬픔, 기억과 야망, 정체감과 자유의지는 사실 신경세포 집합체의 행동에 불과하다'고 썼는데, 이것이 그런 신경환원주의를 대표하는 문장입니다."
    },
    {
      "id": "sec-measure",
      "layout": "section",
      "short": "측정",
      "title": "측정",
      "lead": "베르거 · 알파파 · EEG와 fMRI",
      "notes": "첫 묶음은 측정입니다. 사람의 첫 뇌파 기록, 알파파, 뇌파의 대역을 보고 EEG와 fMRI의 차이를 정리합니다.",
      "section": 0
    },
    {
      "id": "S19",
      "layout": "split",
      "section": 0,
      "kind": "history",
      "short": "베르거, 첫 뇌파 기록",
      "imgSide": "left",
      "mediaW": 0.52,
      "kicker": "한스 베르거",
      "year": "1924",
      "title": "사람의 첫 뇌파 기록",
      "images": [
        {
          "src": "assets/img/s19-berger.jpg",
          "w": 1440,
          "h": 810,
          "credit": "Apic/Getty Images (Science News 2021 게재)",
          "alt": "책상에 앉은 한스 베르거"
        }
      ],
      "caution": [
        "낙마 사고는 ‘젊은 시절(1890년대 초)’로. 전보는 누이가 아니라 누이가 설득한 아버지가 보냈다",
        "첫 기록 대상은 ‘두개골 결손이 있는 환자’까지만(이름·나이는 자료마다 다름)",
        "나치 시절 유전보건법정 참여 사실도 함께",
        "노트에서 뺀 내용: 베르거는 나치 시절 강제 불임 판결을 내린 유전보건법정에 참여했다"
      ],
      "notes": "뇌의 전기 활동을 두개골 밖에서 처음 기록한 사람은 텔레파시를 찾던 의사였습니다. 두피에서 뇌의 전기 활동을 읽는 방법을 EEG, 뇌전도라고 합니다. 한스 베르거는 젊은 시절 군사 훈련 중 말에서 떨어져 포차에 깔릴 뻔했는데, 그날 멀리 있던 누이가 불길한 예감에 아버지를 졸라 안부 전보를 보냈습니다. 베르거는 이 일을 평생 '자발적 텔레파시'로 믿었고, 생각이 물리적 에너지로 전달된다면 측정할 수 있을 거라 보고 의학으로 진로를 바꿉니다.\n\n1924년 7월 6일, 두개골 결손이 있는 환자에게서 처음으로 사람의 뇌파를 기록합니다. 자기 결과를 의심해 5년이나 발표를 미뤘고, 1929년 논문에서 '알파파'와 '베타파'라는 이름을 붙였습니다. 텔레파시의 증거는 끝내 찾지 못했지만, 그 부산물이 오늘날 뇌와 기계를 잇는 기술의 기본 신호가 되었습니다."
    },
    {
      "id": "N15",
      "layout": "split",
      "section": 0,
      "kind": "concept",
      "short": "알파파",
      "mediaW": 0.56,
      "kicker": "8–13 Hz",
      "title": "알파파",
      "images": [
        {
          "src": "assets/img/s19-berger-1929-fig.jpg",
          "w": 680,
          "h": 438,
          "credit": "Hans Berger, Arch. Psychiat. Nervenkr. 87:527 (1929). Public domain",
          "caption": "1929년 논문의 EEG 기록",
          "alt": "1929년 논문의 EEG 기록"
        }
      ],
      "mediaDir": "row",
      "widget": "alpha",
      "widgetIn": "media",
      "notes": "베르거가 처음 이름 붙인 리듬이 알파파입니다. 눈을 감고 편안히 쉴 때 나타나고, 눈을 뜨면 사라집니다. 초당 열 번쯤 오르내리는 리듬입니다.\n\n아래 도식에서 D 키를 누르면 눈을 떴을 때 알파파가 사라지는 모습을 보여 줄 수 있습니다(설명용 신호입니다).\n\n뒤에 나올 예술가들이 가장 먼저 쓴 리듬이 이 알파파입니다. 알파파는 뒤통수 쪽, 후두부에서 가장 크게 잡힙니다. 눈을 뜨면 알파파가 줄어드는 현상을 베르거의 이름을 따서 베르거 효과, 또는 알파 차단이라고 부릅니다. EEG 전극이 잘 붙었는지 확인할 때 눈을 감았다 떠 보게 하는 것이 이 현상을 쓰는 것입니다.",
      "caution": [
        "용어는 ‘베르거 블록’이 아니라 베르거 효과(Berger effect) 또는 알파 차단(alpha blocking)"
      ]
    },
    {
      "id": "N03",
      "layout": "sequence",
      "kind": "concept",
      "short": "뇌파의 다섯 대역",
      "arrows": false,
      "title": "뇌파의 다섯 대역",
      "steps": [
        {
          "when": "0.5–4 Hz",
          "label": "델타 δ",
          "text": "깊은 수면",
          "image": {
            "src": "assets/img/v2-band-delta.svg",
            "w": 600,
            "h": 300,
            "credit": "직접 그린 도식",
            "alt": "delta 대역의 파형 도식"
          }
        },
        {
          "when": "4–8 Hz",
          "label": "세타 θ",
          "text": "졸음, 명상, 기억",
          "image": {
            "src": "assets/img/v2-band-theta.svg",
            "w": 600,
            "h": 300,
            "credit": "직접 그린 도식",
            "alt": "theta 대역의 파형 도식"
          }
        },
        {
          "when": "8–13 Hz",
          "label": "알파 α",
          "text": "눈 감고 이완한 각성",
          "image": {
            "src": "assets/img/v2-band-alpha.svg",
            "w": 600,
            "h": 300,
            "credit": "직접 그린 도식",
            "alt": "alpha 대역의 파형 도식"
          }
        },
        {
          "when": "13–30 Hz",
          "label": "베타 β",
          "text": "각성, 집중, 긴장",
          "image": {
            "src": "assets/img/v2-band-beta.svg",
            "w": 600,
            "h": 300,
            "credit": "직접 그린 도식",
            "alt": "beta 대역의 파형 도식"
          }
        },
        {
          "when": "30 Hz~",
          "label": "감마 γ",
          "text": "고차 인지",
          "image": {
            "src": "assets/img/v2-band-gamma.svg",
            "w": 600,
            "h": 300,
            "credit": "직접 그린 도식",
            "alt": "gamma 대역의 파형 도식"
          }
        }
      ],
      "caution": [
        "‘알파 = 평온’ 식으로 단정하지 않기. 같은 대역도 과제와 부위에 따라 의미가 달라진다",
        "델타·세타라는 이름은 베르거가 아니라 뒤에 붙은 것(S19 조사)"
      ],
      "notes": "주파수에 따라 뇌파를 다섯 대역으로 나눕니다.\n\n가장 느린 델타는 깊은 잠에서, 세타는 졸리거나 명상할 때, 그리고 기억을 떠올릴 때 두드러집니다. 알파는 눈을 감고 편안히 깨어 있을 때 뒤통수 쪽에서 커지고, 눈을 뜨거나 무언가에 집중하면 줄어듭니다. 이것을 알파 차단이라고 합니다. 베타는 깨어서 집중하거나 긴장할 때, 감마는 여러 정보를 묶는 고차 인지와 관련해 이야기됩니다. 다만 감마는 신호가 아주 작아서 근육이 움직이는 잡음과 구분하기 어렵습니다.\n\n초기 예술가들이 알파를 고른 것은 크고, 잘 잡히고, 눈을 감는 것만으로 켜고 끌 수 있기 때문입니다.\n\n이 표는 사전이 아닙니다. 알파가 나온다고 평온한 것이 아니고, 베타가 나온다고 집중한 것이 아닙니다. 대역의 의미는 과제와 부위에 따라 달라집니다.\n\n다음은 EEG와 fMRI의 차이입니다.",
      "section": 0
    },
    {
      "id": "S21",
      "layout": "compare",
      "section": 0,
      "kind": "concept",
      "short": "EEG와 fMRI",
      "rowLabelW": 200,
      "title": "EEG와 fMRI",
      "columns": [
        {
          "head": "EEG",
          "sub": "뇌전도 · 두피의 전극",
          "image": {
            "src": "assets/img/s21-eeg-cap.jpg",
            "w": 1600,
            "h": 1067,
            "credit": "사진: Chris Hope, CC BY 2.0 (Wikimedia Commons)",
            "alt": "EEG 캡을 쓴 사람",
            "fit": "cover"
          }
        },
        {
          "head": "fMRI",
          "sub": "기능적 자기공명영상 · 스캐너",
          "image": {
            "src": "assets/img/s21-mri-philips.jpg",
            "w": 1600,
            "h": 1459,
            "credit": "사진: Jan Ainali, CC BY 3.0 (Wikimedia Commons)",
            "pos": "50% 47%",
            "alt": "MRI 스캐너",
            "fit": "cover"
          }
        }
      ],
      "rows": [
        {
          "label": "시간",
          "cells": [
            "빠름",
            "느림"
          ]
        },
        {
          "label": "공간",
          "cells": [
            "흐림",
            "선명함"
          ]
        }
      ],
      "notes": "지금까지 본 장치는 모두 EEG, 즉 두피에서 전기를 읽는 방식이었습니다. 뇌 영상 뉴스에 자주 나오는 fMRI는 전기가 아니라 피의 흐름을 봅니다. 뇌의 어느 부위가 일을 하면 산소를 실은 피가 몰려오는데, 그 변화를 자기장으로 잡아내는 거죠. 그래서 fMRI는 1 mm 수준으로 '어디'를 정확히 짚지만, 혈류 반응이 자극 후 5~6초 뒤에야 정점에 이르기 때문에 '언제'는 흐릿합니다.\n\nEEG는 정반대입니다. 밀리초 단위로 빠르지만 두개골을 지나며 신호가 퍼져 위치는 센티미터 단위로 뭉개집니다. 이 차이 때문에 그 자리에서 바로 반응해야 하는 음악이나 게임은 대부분 EEG를 쓰고, 이미지 복원 같은 정밀한 해독은 fMRI를 씁니다. 두 가지 모두 뒤에서 나옵니다.",
      "big": true,
      "images": [
        {
          "src": "assets/img/s21-eeg-data.png",
          "w": 940,
          "h": 544,
          "credit": "BlackRock, CC BY-SA 4.0 (Wikimedia Commons)",
          "caption": "EEG: 시간축 위 전기 파형",
          "alt": "10채널 뇌파 파형 기록"
        },
        {
          "src": "assets/img/s21-fmri-data.jpg",
          "w": 709,
          "h": 442,
          "credit": "NIH, Public domain (Wikimedia Commons)",
          "caption": "fMRI: 뇌 단면 혈류 지도",
          "alt": "뇌 단면 위에 표시된 fMRI 혈류 활성 영역"
        }
      ]
    },
    {
      "id": "sec-bci",
      "layout": "section",
      "short": "인터페이스",
      "title": "인터페이스",
      "lead": "비달(1973) · BCI 구조 · P300 · 침습형과 뉴럴링크 · 이미지 복원",
      "notes": "둘째 묶음은 이 신호를 쓰는 기술입니다. 뇌-컴퓨터 인터페이스, 줄여서 BCI라고 합니다. 뇌 신호를 읽어 기계에 명령으로 전달하는 기술입니다.",
      "section": 1
    },
    {
      "id": "S29",
      "layout": "split",
      "section": 1,
      "kind": "history",
      "short": "비달, Brain-Computer Interface (1973)",
      "kicker": "자크 J. 비달 · UCLA",
      "year": "1973",
      "title": "Brain-Computer Interface",
      "points": [
        "뇌의 전기신호를 사람과 컴퓨터 사이의 **정보 운반자**로 쓸 수 있을까?"
      ],
      "caution": [
        "‘비달이 BCI라는 말을 만들었다’보다 ‘비달의 논문에서 처음 쓰였다’. 서문의 표현은 “The Brain Computer Interface project”",
        "브레인후드의 페르난도 비달과 다른 사람"
      ],
      "notes": "뇌-컴퓨터 인터페이스, 줄여서 BCI라는 말은 1973년 UCLA의 자크 비달이 쓴 논문 「Toward Direct Brain-Computer Communication」에서 시작됩니다. 비달은 논문 서두에서 이렇게 묻습니다. 관찰 가능한 뇌의 전기신호를 사람과 컴퓨터의 대화에, 나아가 의수나 '우주선' 같은 외부 장치를 조종하는 데 쓸 수 있을까? '머지않았다'고 답하며, 컴퓨터가 결국 '뇌의 진정한 보철적 연장'이 될 것이라고 썼습니다.\n\n4년 뒤 1977년 논문에서는 실제로 해냈습니다. 피험자가 깜빡이는 무늬를 보는 동안 생기는 뇌 반응을 컴퓨터가 실시간으로 분류해, 화면 속 미로를 빠져나가게 했습니다. 다음은 이 구상이 오늘날 어떤 구조로 정리되었는지입니다.",
      "quote": {
        "text": "“Can these observable electrical brain signals be put to work as carriers of information in man-computer communication or for the purpose of controlling such external apparatus as prosthetic devices or spaceships?”",
        "by": "Jacques J. Vidal, 「Toward Direct Brain-Computer Communication」, 1973"
      }
    },
    {
      "id": "S30",
      "layout": "sequence",
      "section": 1,
      "kind": "concept",
      "short": "BCI 기본 구조",
      "numbered": true,
      "hero": [
        {
          "src": "assets/img/s30-krol-loop.png",
          "w": 1600,
          "h": 400,
          "credit": "Laurens R. Krol, 2021, CC0 (Wikimedia Commons)",
          "caption": "자극 → 신호 → 특징 → 분류 → 명령",
          "alt": "자극 → 신호 → 특징 → 분류 → 명령",
          "bg": "#fff"
        }
      ],
      "title": "BCI의 기본 구조",
      "steps": [
        {
          "label": "신호 획득"
        },
        {
          "label": "전처리"
        },
        {
          "label": "특징 추출"
        },
        {
          "label": "분류 · 번역"
        },
        {
          "label": "출력"
        }
      ],
      "loop": "피드백",
      "caution": [
        "Wolpaw 계열 문헌은 보통 ‘획득 → 신호 처리(특징 추출 + 번역) → 출력 → 피드백’으로 묶는다. 전처리를 따로 두는 것은 교과서식 정리"
      ],
      "notes": "어떤 BCI든 골격은 같습니다. 먼저 전극으로 뇌 신호를 받고, 잡음과 눈 깜빡임·근육 신호 같은 가짜 신호를 걸러 냅니다. 그다음 사용자의 의도를 반영하는 특징, 예를 들어 특정 주파수의 세기나 특정 시점의 파형을 뽑아 분류기로 '왼쪽', '이 글자' 같은 명령으로 번역합니다. 마지막 고리는 피드백입니다. Wolpaw 연구진은 2002년 리뷰 논문에서 사용자와 BCI가 처음에도, 그리고 계속해서 서로 적응해야 안정적으로 작동한다고 강조했습니다. 사람이 기계를 배우고 기계도 사람을 배웁니다.\n\n전극이 뇌에 가까울수록 신호는 선명해지지만 감염과 조직 손상 위험이 커집니다. 그래서 일상에서 쓰는 장치와 예술 작품은 대부분 두피에 붙이는 EEG를 씁니다."
    },
    {
      "id": "S31",
      "layout": "split",
      "section": 1,
      "kind": "research",
      "short": "P300 스펠러",
      "mediaW": 0.5,
      "kicker": "Farwell & Donchin · 1988",
      "title": "P300 스펠러",
      "points": [
        "**P300**: 기다리던 자극 뒤 약 300ms의 파형",
        "6×6 글자판 · 행과 열의 **교차점**",
        "분당 약 2.3글자"
      ],
      "images": [
        {
          "src": "assets/img/s31-speller-screen.jpg",
          "w": 850,
          "h": 801,
          "credit": "Pan J. et al., Front. Hum. Neurosci. 16:1077717 (2022), Fig. 3, CC BY 4.0",
          "caption": "6×6 스펠러 화면",
          "alt": "6×6 스펠러 화면"
        },
        {
          "src": "assets/img/s31-erp-components.jpg",
          "w": 1280,
          "h": 1042,
          "credit": "Choms / Mononomic, CC BY-SA 3.0 (Wikimedia Commons)",
          "caption": "사건관련전위의 성분들과 P3",
          "alt": "사건관련전위의 성분들과 P3"
        }
      ],
      "mediaDir": "row",
      "widget": "p300",
      "widgetIn": "media",
      "caution": [
        "2014년 메타분석: ALS 환자에게서의 실제 효과는 아직 기대에 못 미친다",
        "시연의 깜빡임이 불편한 청중이 있으면 바로 멈추기(D)"
      ],
      "notes": "P300은 1965년 Sutton 등이 Science에 보고한 뇌파 성분입니다. 다음에 소리가 올지 빛이 올지 모르는 상황에서 기다리던 자극이 오면, 약 300밀리초 뒤에 큰 파형이 나타납니다. 1988년 Farwell과 Donchin은 이 반응을 타자기로 바꿨습니다. 6×6 행렬의 행과 열을 무작위로 번쩍일 때, 내가 쓰고 싶은 글자가 든 줄이 켜지는 순간에만 P300이 뜨고 컴퓨터는 그 교차점의 글자를 고릅니다.\n\n사실 뇌에서 특정 글자를 직접 읽어 내는 게 아니라, “내가 기다리던 게 방금 떴다”는 놀람·주의 반응을 역이용한 것입니다. 한 번 번쩍일 땐 신호가 약해 여러 번 반복 평균을 내느라 당시 속도가 분당 2.3글자에 그쳤고, 눈으로 글자를 똑바로 쳐다봐야 신호가 잘 잡혀서 2014년 메타분석에서도 시선 조절이 어려운 중증 ALS 환자에게는 기대만큼 효과가 나지 않는다는 한계가 지적됩니다.\n\n오른쪽 아래 시연을 한번 돌려보면, 표적 글자 P가 든 행과 열이 켜질 때만 300ms 부근에 봉우리가 쌓이는 모습을 확인할 수 있습니다."
    },
    {
      "id": "S36",
      "layout": "sequence",
      "section": 1,
      "kind": "research",
      "short": "침습형 최근 사례",
      "title": "침습형(뇌 이식) BCI 사례",
      "steps": [
        {
          "when": "2006 · 2012",
          "label": "BrainGate",
          "text": "생각으로 커서 조작 · 로봇팔로 스스로 커피 마시기",
          "image": {
            "src": "assets/img/s36-braingate-2012.jpg",
            "w": 1000,
            "h": 711,
            "credit": "BrainGate2 / Brown University (영상 스틸); Hochberg et al., Nature 485:372 (2012)",
            "alt": "로봇팔로 커피를 마시는 참가자"
          }
        },
        {
          "when": "2023",
          "label": "말 해독",
          "text": "말하려는 뇌 신호를 문장 · 목소리 · 아바타로 변환",
          "image": {
            "src": "assets/img/s36-speech-ucsf-2023.jpg",
            "w": 1600,
            "h": 900,
            "credit": "사진: Noah Berger / UCSF; Metzger et al., Nature 620:1037 (2023)",
            "alt": "화면 속 아바타가 뇌 신호로 만든 문장을 말한다"
          }
        },
        {
          "when": "2024",
          "label": "Neuralink",
          "text": "1월 첫 이식 · 3월 첫 참가자, 생각으로 체스 두기",
          "image": {
            "src": "assets/img/s36-neuralink-2024.jpg",
            "w": 1024,
            "h": 581,
            "credit": "Neuralink 라이브 방송 화면 (2024-03-20), BreakingNews.ie 게재",
            "alt": "라이브 방송에서 이야기하는 첫 참가자"
          }
        }
      ],
      "footnote": "2025년 루게릭병(ALS) 환자, 뇌 신호 목소리로 짧은 멜로디 가창 / Neuralink는 자체 발표, 나머지는 동료 심사 논문",
      "links": [
        {
          "label": "Neuralink 진행 보고",
          "url": "https://neuralink.com/updates/prime-study-progress-update-user-experience/",
          "kind": "web",
          "note": "회사 공식"
        }
      ],
      "caution": [
        "뉴럴링크 첫 이식은 1월 28일(발표 29일), 환자 공개는 3월 20일",
        "참가자 수, 전극 실 후퇴 비율 같은 수치는 재확인 전에는 말하지 않기"
      ],
      "notes": "이제 두개골 안으로 들어가 보겠습니다. 2006년 BrainGate 연구에서 척수손상으로 사지가 마비된 매슈 네이글은 운동피질에 미세전극 배열을 이식받고, 생각만으로 커서를 움직였습니다. 2012년에는 뇌간 뇌졸중으로 마비된 두 사람이 로봇팔을 조종했고, 그중 캐시 허친슨은 로봇팔로 병에 든 커피를 스스로 마셨습니다.\n\n2023년에는 말 디코딩 논문 두 편이 Nature에 나란히 실렸습니다. 스탠퍼드 팀은 ALS 환자의 발화 시도를 분당 62단어로, UCSF 팀은 뇌 표면 전극으로 분당 78단어를 해독하고 환자의 옛 목소리와 얼굴 아바타까지 되살렸습니다. 2024년 1월에는 뉴럴링크가 첫 인체 이식을 했고, 3월 첫 환자 놀런드 아보가 생각으로 체스를 두는 모습을 생중계로 공개했습니다. 다만 몇 주 뒤 전극 실 일부가 뇌에서 빠져나오는 문제가 보고되었습니다.\n\n가장 최근인 2025년 Nature 논문에서는 ALS 환자가 뇌 신호로 합성한 목소리의 억양을 실시간으로 바꾸고 짧은 멜로디를 노래했습니다.\n\n다음 장에서는 뉴럴링크가 최근 공개한 로봇팔 제어 데이터를 조금 더 자세히 보겠습니다."
    },
    {
      "id": "S36b",
      "layout": "sequence",
      "section": 1,
      "kind": "research",
      "tone": "dark",
      "short": "Neuralink 로봇팔 (2026.12)",
      "kicker": "Neuralink · CONVOY 연구 · 2026.12",
      "title": "Neuralink 로봇팔: 디코딩에서 제어까지",
      "steps": [
        {
          "when": "실시간 디코딩",
          "label": "신경 발화 → 7축 명령",
          "text": "15 ms 단위 스파이크를 X·Y·Z 이동, 회전(Roll·Pitch·Yaw), 집기로 변환",
          "image": {
            "src": "assets/img/s36b-neuralink-decoding.gif",
            "w": 760,
            "h": 516,
            "credit": "Neuralink, 「Robotic Arm Embodiment to Restore Physical Autonomy」(2026-12-08)",
            "alt": "운동피질 신경 활동에서 디코더를 거쳐 7자유도 속도·명령이 나오는 실시간 화면"
          }
        },
        {
          "when": "실제 움직임",
          "label": "7자유도 로봇팔 제어",
          "text": "모드 전환 없이 이동·회전·집기를 동시에 조합해 동작",
          "image": {
            "src": "assets/img/s36b-neuralink-arm.gif",
            "w": 760,
            "h": 469,
            "credit": "Neuralink, 「Robotic Arm Embodiment to Restore Physical Autonomy」(2026-12-08)",
            "alt": "생각만으로 7자유도 로봇팔을 움직여 물건을 입가로 가져오는 장면"
          }
        }
      ],
      "footnote": "회사 자체 공개 보고(2026-12-08, 동료 심사 논문 아님) · 왼쪽: 원격측정 실시간 디코딩, 오른쪽: 복합 보정(compound calibration) 적용 제어",
      "links": [
        {
          "label": "Neuralink 로봇팔 보고",
          "url": "https://neuralink.com/updates/robotic-arm-embodiment/",
          "kind": "web",
          "note": "2026-12-08"
        }
      ],
      "caution": [
        "동료 심사 논문이 아니라 회사 자체 공개 글(2026년 12월 8일)이다",
        "참가자 수나 임상 승인 범위 등 구체 수치는 발표 전 원문 재확인"
      ],
      "notes": "뉴럴링크가 2026년 12월에 공개한 로봇팔 제어 사례입니다. 앞 장에서 본 커서 움직임은 가로·세로 두 축만 해독하면 됐지만, 로봇팔을 실제 공간에서 움직이려면 위치(X·Y·Z)와 손목 회전 세 축, 집게까지 일곱 개 자유도를 한꺼번에 읽어야 합니다.\n\n왼쪽은 실제 기록 화면입니다. 운동피질에서 15밀리초 간격으로 모은 신경 발화 신호를 디코더가 일곱 갈래 속도와 명령으로 실시간 변환합니다. 오른쪽은 그 신호로 로봇팔을 움직이는 모습입니다. 이동 모드와 회전 모드를 번갈아 바꾸지 않고 여러 움직임을 동시에 조합합니다.\n\n다만 이 자료도 동료 심사를 거친 논문이 아니라 회사가 공개한 개발 보고라는 점은 구분해서 보아야 합니다.\n\n여기까지가 뇌 속에 전극을 넣는 쪽입니다. 다음은 전극을 넣지 않고 fMRI와 AI로 뇌를 읽는 쪽입니다."
    },
    {
      "id": "S27",
      "layout": "sequence",
      "section": 1,
      "kind": "research",
      "short": "fMRI로 본 이미지 복원",
      "title": "fMRI 이미지 복원",
      "steps": [
        {
          "when": "2008",
          "label": "미야와키 · 가미타니",
          "text": "10×10 흑백 패턴과 글자 ‘neuron’을 복원",
          "image": {
            "src": "assets/img/s27-miyawaki-2008.jpg",
            "w": 1600,
            "h": 838,
            "credit": "Miyawaki et al., Neuron 60:915–929 (2008), Fig. 2A",
            "alt": "제시한 패턴과 복원한 패턴"
          }
        },
        {
          "when": "2011",
          "label": "니시모토 · 갤런트",
          "text": "영화 예고편을 보는 뇌에서 흐릿한 동영상을 재구성",
          "image": {
            "src": "assets/img/s27-nishimoto-2011.jpg",
            "w": 640,
            "h": 360,
            "credit": "Nishimoto et al., Current Biology 21:1641 (2011) / Gallant Lab, UC Berkeley",
            "alt": "본 영상과 복원한 영상"
          }
        },
        {
          "when": "2023",
          "label": "다카기 · 니시모토",
          "text": "생성 AI(Stable Diffusion)로 사진에 가까운 이미지를 복원",
          "image": {
            "src": "assets/img/s27-takagi-2023.jpg",
            "w": 1600,
            "h": 466,
            "credit": "Takagi & Nishimoto, CVPR 2023 (프로젝트 페이지)",
            "alt": "본 사진과 복원한 사진"
          }
        }
      ],
      "footnote": "1인 수십 시간 스캔 데이터 기반 개인 맞춤 학습 / ‘본 것’의 복원일 뿐, **마음 읽기 아님**(저자 FAQ)",
      "links": [
        {
          "label": "2011 복원 영상",
          "url": "https://www.youtube.com/watch?v=nsjDnYxJ0bo",
          "kind": "video",
          "note": "Gallant Lab"
        }
      ],
      "caution": [
        "2011년 복원은 유튜브 클립 100개를 합친 것. 뇌에서 픽셀을 직접 그려낸 것이 아니다",
        "‘추가 학습 없이’는 Stable Diffusion을 미세조정하지 않았다는 뜻. 피험자별 디코더는 학습한다"
      ],
      "notes": "전극을 넣지 않고도 뇌를 꽤 깊이 읽을 수 있습니다. 여기서 AI가 등장합니다.\n\n2008년 일본 ATR의 미야와키와 가미타니 팀은 사람이 본 10×10 칸짜리 흑백 패턴을 fMRI 신호만으로 되살렸습니다. 학습에 쓰지 않은 글자 'neuron'까지 복원했죠. 2011년 버클리의 니시모토와 갤런트는 영화 예고편을 보는 뇌에서 동영상을 재구성했습니다. 유튜브 영상에서 비슷한 장면을 골라 섞는 방식이라 흐릿하지만, 느린 혈류 신호로 움직임을 잡았습니다.\n\n2023년 그 니시모토의 팀은 생성 AI인 Stable Diffusion을 가져와, 따로 학습시키지 않고도 사진에 가까운 이미지를 복원했습니다. 모델은 한 사람이 수십 시간 스캐너에 누워 만든 데이터로 그 사람만을 위해 학습되고, 다른 사람에게 그대로 쓸 수 없습니다. 저자들도 이것이 '마음 읽기'가 아니라고 분명히 말합니다.\n\n최근 학계에서도 “요즘 진짜 다 되는 거 아냐?” 하는 기대만큼 비판이 많습니다. MRI에서 픽셀 하나하나를 정밀하게 읽어 낸 게 아니라, 뇌에서는 거친 의미와 구도만 뽑고 나머지 선명한 디테일은 생성 AI가 이미 외우고 있는 사진 지식으로 그려 메운 셈이기 때문입니다. 결국 학습에 쓴 사진 범주 안에서 그럴듯하게 맞춰 줄 뿐, AI의 그림 실력을 뇌 해독 능력으로 착각하면 안 된다는 지적이 나옵니다.\n\n그래도 뇌 데이터가 가장 민감한 개인정보라는 경고는 있습니다."
    },
    {
      "id": "sec-art",
      "layout": "section",
      "short": "브레인아트",
      "title": "브레인아트",
      "lead": "1965–2024",
      "notes": "셋째 묶음은 예술입니다. 용어를 먼저 정리하고, 초기 작품과 최근 작품을 본 뒤 제가 제작에 참여한 작품을 소개합니다.",
      "section": 2
    },
    {
      "id": "N05",
      "layout": "compare",
      "kind": "concept",
      "short": "브레인아트란",
      "rowLabelW": 230,
      "kicker": "Brain Art",
      "title": "브레인아트: 뇌 활동을 주제로 하는 예술",
      "columns": [
        {
          "head": "뇌를 그리는 예술",
          "sub": "뇌 = 모티프",
          "image": {
            "src": "assets/img/s13-cajal-purkinje.jpg",
            "w": 1125,
            "h": 1600,
            "credit": "Santiago Ramón y Cajal, c. 1900. Instituto Cajal (CSIC), Public domain",
            "alt": "카할이 그린 사람 소뇌의 푸르키니에 뉴런",
            "fit": "cover",
            "pos": "50% 30%"
          }
        },
        {
          "head": "신경미학",
          "sub": "뇌 = 연구 대상",
          "image": {
            "src": "assets/img/s17-fmri-nimh.jpg",
            "w": 763,
            "h": 500,
            "credit": "National Institute of Mental Health, Public domain",
            "alt": "fMRI 활성 지도",
            "fit": "cover"
          }
        },
        {
          "head": "브레인아트",
          "sub": "뇌 = 재료이자 매체",
          "image": {
            "src": "assets/img/s24-lucier-2010.jpg",
            "w": 899,
            "h": 1600,
            "credit": "사진: Pablo Sanz Almoguera, CC BY-SA 2.0 (Wikimedia Commons)",
            "alt": "리허설 중인 루시어, 헤이그 2010",
            "fit": "cover"
          }
        }
      ],
      "rows": [
        {
          "label": "뇌 신호",
          "cells": [
            "쓰지 않음",
            "분석",
            "작품 안에서 작동"
          ]
        }
      ],
      "caution": [
        "강사의 석사 연구를 바탕으로 넣은 장표. 연도·서지는 원문과 한 번 대조할 것",
        "첫 칸의 그림은 골지 염색법으로 본 뉴런을 카할이 그린 것이다. 골지 본인의 그림이 아니다"
      ],
      "notes": "용어를 하나 정리합니다. 브레인아트입니다. 뇌파 예술, 뉴로아트라고도 부릅니다.\n\n뇌를 다루는 예술이 다 브레인아트는 아닙니다. 뇌의 모습을 그리거나 신경과학 지식을 은유로 쓰는 작업이 있습니다. 카할의 드로잉이나 그레그 던의 작업이 그렇습니다. 여기서 뇌는 모티프입니다.\n\n신경미학도 다릅니다. 신경미학은 사람이 예술을 볼 때 뇌가 어떻게 반응하는지를 연구합니다. 뇌는 연구 대상이고, 목적은 예술 경험을 과학적으로 이해하는 것입니다.\n\n브레인아트는 뇌의 활동 자체를 작품의 재료이자 매체로 씁니다. 뇌 신호를 실시간으로 읽어 소리나 이미지로 바꾸고, 그 신호가 작품 안에서 실제로 작동합니다.\n\n초기에는 이 구분이 뚜렷하지 않았습니다. 작가들은 뇌파를 심박이나 호흡 같은 다른 생체 신호와 섞어 썼고, 그래서 당시에는 바이오피드백 예술의 한 갈래로 불렸습니다. 뇌파를 정말 뇌의 신호로 다루게 되는 것은 BCI 기술이 발전한 뒤입니다.",
      "section": 2,
      "big": true
    },
    {
      "id": "S24",
      "layout": "split",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "Lucier, Music for Solo Performer (1965)",
      "imgSide": "left",
      "mediaW": 0.52,
      "kicker": "앨빈 루시어",
      "year": "1965",
      "title": "Music for Solo Performer",
      "points": [
        "‘아무것도 하지 않아야’ 소리가 남"
      ],
      "links": [
        {
          "label": "공연 영상",
          "url": "https://www.youtube.com/watch?v=bIPU2ynqy2Y",
          "kind": "video",
          "note": "YouTube · 비공식 업로드"
        },
        {
          "label": "공식 음원",
          "url": "https://alvinlucierlovely.bandcamp.com/album/music-for-solo-performer-sferics",
          "kind": "audio",
          "note": "Lovely Music"
        }
      ],
      "images": [
        {
          "src": "assets/img/s24-lucier-2010.jpg",
          "w": 899,
          "h": 1600,
          "credit": "사진: Pablo Sanz Almoguera, CC BY-SA 2.0 (Wikimedia Commons)",
          "caption": "리허설 중인 루시어, 헤이그 2010",
          "alt": "리허설 중인 루시어, 헤이그 2010"
        },
        {
          "src": "assets/img/s24-lucier-empac-2009.jpg",
          "w": 1600,
          "h": 900,
          "credit": "EMPAC / Rensselaer Polytechnic Institute, 2009",
          "caption": "EMPAC 공연(2009): 연주자 주변의 타악기",
          "alt": "EMPAC 공연(2009): 연주자 주변의 타악기"
        }
      ],
      "mediaDir": "row",
      "caution": [
        "‘최초의 뇌파 음악’ = ‘뇌파로 직접 소리를 만든 최초의 음악 작품’이라는 뜻(흔한 평가). 소리로 들은 첫 기록은 1934년",
        "기술 지원자는 Edmond Dewan(Edward 아님)"
      ],
      "notes": "첫 작품은 1965년에 나왔습니다. BCI라는 말이 나오기 8년 전입니다. 1965년 5월 5일, 브랜다이스 대학 미술관. 작곡가 앨빈 루시어는 두 층 사이 계단참에 앉아 머리에 전극을 붙이고 눈을 감았습니다. 그의 알파파는 증폭되어 미술관 곳곳 16개의 스피커로 보내졌고, 스피커 위에 얹힌 팀파니와 징, 베이스드럼이 그 진동으로 울렸습니다. 존 케이지는 40분 동안 앰프 볼륨을 이리저리 올리고 내리며 소리가 나는 악기를 바꿨습니다.\n\n연주자가 '아무것도 하지 않아야' 소리가 납니다. 알파파는 생각을 멈추고 쉬어야 나오니까요. 기술적인 도움은 근처 공군 연구소에서 뇌파를 연구하던 물리학자 에드먼드 듀언이 줬습니다."
    },
    {
      "id": "A02",
      "layout": "split",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "Nina Sobell, BrainWave Drawings (1973–1974)",
      "mediaW": 0.56,
      "mediaDir": "col",
      "kicker": "니나 소벨 × 마이클 트리비치 · 1973–1974",
      "title": "BrainWave Drawings",
      "points": [
        "두 사람의 EEG를 오실로스코프 **X·Y축**에 각각 연결해 리사주 도형 생성",
        "폐쇄회로(CCTV) 화면 속 **두 사람의 얼굴 위**에 실시간 뇌파 그림을 중첩",
        "루시어(1인)를 넘어 **2인 뇌파 동기화 예술**의 가장 이른 출발점"
      ],
      "images": [
        {
          "src": "assets/img/art-sobell-1973.gif",
          "w": 480,
          "h": 270,
          "maxUp": 2.2,
          "grow": 3,
          "credit": "Nina Sobell, Interactive EEG Video Drawings (Getty Museum 2008 재연 기록)",
          "caption": "실시간 참가자 · CCTV 얼굴 중첩 · 2채널 뇌파 파형",
          "alt": "두 참가자의 뇌파가 실시간으로 화면 위 도형과 파형으로 그려지는 모습"
        },
        {
          "src": "assets/img/art-sobell-1973.jpg",
          "w": 1400,
          "h": 1023,
          "grow": 2,
          "credit": "Nina Sobell, BrainWave Drawings (1973–1974 CRT 아카이브 스틸)",
          "caption": "1973–1974년 세풀베다 VA 연구실 실험 당시 CRT 화면 기록",
          "alt": "1970년대 CRT 모니터 위 두 얼굴과 하얀 뇌파 리사주 궤적"
        }
      ],
      "links": [
        {
          "label": "작가 아카이브 (ninasobell.com)",
          "url": "https://www.ninasobell.com/history_brainwavedrawings.html",
          "kind": "web"
        },
        {
          "label": "Vimeo 기록 영상",
          "url": "https://vimeo.com/236756830",
          "kind": "video"
        }
      ],
      "notes": "루시어가 혼자 알파파로 북을 울렸다면, 1973년 니나 소벨은 두 사람의 뇌파를 한 화면에 만났습니다. 시스템 엔지니어 마이클 트리비치와 구상하고, 1974년 세풀베다 VA 신경심리학 연구실의 협조로 구현했습니다.\n\n한 사람의 뇌파를 오실로스코프 가로축(X)에, 다른 사람의 뇌파를 세로축(Y)에 걸었습니다. 두 사람의 리듬이 맞물리면 화면에 둥근 리사주 도형이 그려지고, 그 도형을 CCTV로 찍은 두 사람의 얼굴 위에 실시간으로 겹쳤습니다. 바로 뒤에서 볼 〈Mutual Gaze〉보다 거의 40년 앞선 2인 뇌파 동기화 작업입니다."
    },
    {
      "id": "S37",
      "layout": "image",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "Dikker × Abramović, Mutual Gaze (2011)",
      "kicker": "마리나 아브라모비치 × 수잰 디커 × 마티아스 오스트릭 · 2011",
      "title": "Measuring the Magic of Mutual Gaze",
      "links": [
        {
          "label": "작품 소개 · Suzanne Dikker",
          "url": "https://www.suzannedikker.net/art-science-education#measuringthemagicofmutualgaze",
          "kind": "web"
        },
        {
          "label": "기록 영상 (YouTube)",
          "url": "https://www.youtube.com/watch?v=Ut9oPo8sLJw",
          "kind": "video"
        }
      ],
      "images": [
        {
          "src": "assets/img/s37-mutual-gaze-video.jpg",
          "w": 1280,
          "h": 720,
          "credit": "Marina Abramović, Measuring the Magic of Mutual Gaze · 영상: Laboratoria Art&Science Foundation (Vimeo), 2012년 모스크바 상연 기록",
          "alt": "Measuring the Magic of Mutual Gaze 기록 영상의 한 장면",
          "embed": "https://www.youtube.com/embed/Ut9oPo8sLJw"
        }
      ],
      "caution": [
        "『Mutual Wave Machine』은 아브라모비치가 아니라 디커·오스트릭의 작품",
        "2017년 교실 연구는 이 작품의 데이터가 아닌 별도 연구",
        "30분(Mutual Gaze)과 10분(MWM 논문)은 서로 다른 작품의 프로토콜",
        "영상은 인터넷이 있어야 나온다. 전체 14분이라 일부만 본다"
      ],
      "notes": "이번에는 마리나 아브라모비치가 신경과학자 수잰 디커, 미디어 아티스트 마티아스 오스트릭과 함께 만든 〈Measuring the Magic of Mutual Gaze〉입니다.\n\n관객 두 명은 EEG 헤드셋을 쓰고 30분 동안 말없이 서로를 바라봅니다. 두 사람의 뇌파가 같은 박자로 흔들리면 화면 속 두 뇌 모형 사이에 빛이 이어집니다. 관객은 기계를 조종하려고 애쓰는 게 아니라, 장치가 두 사람 사이의 상태를 읽어 되돌려 보여 줍니다.",
      "caption": "뇌파 동기화 → 두 뇌 모형 사이의 빛"
    },
    {
      "id": "S37b",
      "layout": "image",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "Abramović, The Artist Is Present (2010)",
      "kicker": "마리나 아브라모비치 · MoMA · 2010",
      "title": "The Artist Is Present",
      "caption": "석 달간 말없이 마주 앉은 눈맞춤 — 앞선 《Mutual Gaze》의 출발점",
      "images": [
        {
          "src": "assets/img/s37b-abramovic-2010.gif",
          "w": 320,
          "h": 162,
          "maxUp": 3.5,
          "credit": "Marina Abramović, The Artist Is Present, 2010 (MoMA 기록 영상 일부)",
          "alt": "탁자를 사이에 두고 울라이와 말없이 눈을 맞추는 마리나 아브라모비치"
        }
      ],
      "notes": "이 작업의 직접적인 출발점이 바로 1년 전, 2010년 뉴욕 MoMA에서 열린 마리나 아브라모비치의 퍼포먼스 〈The Artist Is Present〉입니다.\n\n아브라모비치는 석 달 가까이 매일 미술관 의자에 앉아 관객과 말없이 눈만 맞췄고, 특히 옛 동료 울라이가 맞은편에 앉았던 장면이 널리 알려져 있습니다. 이때는 뇌파 장치가 없었지만, 이 침묵의 마주 봄에서 두 사람 사이에 실제로 무슨 일이 일어났는지를 EEG로 재 보려 한 것이 앞선 〈Mutual Gaze〉였습니다."
    },
    {
      "id": "A04",
      "layout": "split",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "Lisa Park, Eunoia (2013)",
      "mediaW": 0.56,
      "mediaDir": "col",
      "kicker": "리사 박 · 2013",
      "title": "Eunoia",
      "points": [
        "NeuroSky EEG 신호를 스피커 **소리·진동**으로 바꿔 다섯 물그릇을 흔듦",
        "루시어의 ‘스피커 진동’을 **물의 파동(싸이매틱스)**과 명상적 통제로 확장",
        "2014년 후속작 〈Eunoia II〉는 스피노자 『에티카』의 48감정·48수반으로 확대"
      ],
      "images": [
        {
          "src": "assets/img/a04-eunoia.gif",
          "w": 640,
          "h": 360,
          "maxUp": 2.0,
          "grow": 3,
          "credit": "Lisa Park, Eunoia, 2013 · vimeo.com/65175792 발췌",
          "caption": "뇌파 음향 진동으로 스피커 위 물그릇에 일어나는 파동",
          "alt": "스피커 위 검은 물그릇에서 물방울이 진동하며 튀어 오르는 장면"
        },
        {
          "src": "assets/img/a04-eunoia.jpg",
          "w": 2500,
          "h": 1408,
          "grow": 2,
          "credit": "Lisa Park, Eunoia, 2013. © Lisa Park (thelisapark.com)",
          "caption": "다섯 수반 가운데에 앉아 EEG 헤드셋을 쓰고 명상하는 작가",
          "alt": "물이 담긴 접시 다섯 개 가운데에 앉은 작가를 위에서 본 모습",
          "embed": "https://player.vimeo.com/video/65175792",
          "mediaLabel": "전체 기록 영상 (Vimeo)"
        }
      ],
      "links": [
        {
          "label": "작품 페이지 (thelisapark.com)",
          "url": "https://www.thelisapark.com/work/eunoia",
          "kind": "web"
        },
        {
          "label": "Vimeo에서 보기",
          "url": "https://vimeo.com/65175792",
          "kind": "video"
        }
      ],
      "caution": [
        "영상 재생은 인터넷 연결 필요 (Vimeo 65175792)",
        "후속작 Eunoia II(2014)는 48개 수반 · Emotiv EPOC 사용"
      ],
      "notes": "리사 박의 2013년 NYU ITP 석사 논문 퍼포먼스 〈Eunoia〉입니다. 그리스어로 ‘아름다운 생각’이라는 뜻입니다.\n\n물이 담긴 알루미늄 접시 다섯 개 아래마다 스피커가 하나씩 놓여 있습니다. 작가가 가운데 앉아 EEG 헤드셋을 쓰고 다섯 감정을 떠올리면 뇌파가 소리와 진동으로 바뀌어 물결을 일으킵니다. 루시어의 스피커 진동 계보를 잇되, 목표는 파동을 키우는 것이 아니라 마음을 가라앉혀 물과 소리를 완전히 멈추는 것입니다."
    },
    {
      "id": "A05",
      "layout": "split",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "Lancel / Maat, E.E.G. KISS (2014–)",
      "mediaW": 0.56,
      "mediaDir": "row",
      "kicker": "카렌 란셀 & 헤르멘 마트 · 2014–",
      "title": "E.E.G. KISS",
      "points": [
        "키스하는 두 사람의 EEG를 실시간 **원형 바닥 투사**와 사운드(STEIM)로 공유",
        "측정된 파형은 DB에 저장되고 고유한 **‘키스 데이터 초상’**으로 출력",
        "“온라인으로 키스할 수 있는가?” — 친밀감의 데이터화와 소유권·프라이버시 질문"
      ],
      "images": [
        {
          "src": "assets/img/art-eegkiss.gif",
          "w": 640,
          "h": 360,
          "maxUp": 1.8,
          "grow": 3,
          "credit": "EEG Kiss, Katowice European City of Science 2024 기록 영상 발췌",
          "caption": "EEG 헤드셋 착용 키스 퍼포먼스와 실시간 원형 뇌파 모니터",
          "alt": "뇌파 헤드셋을 쓴 연인의 키스와 원형 뇌파 시각화 화면"
        },
        {
          "src": "assets/img/art-eegkiss-still.jpg",
          "w": 1200,
          "h": 1248,
          "grow": 2,
          "credit": "사진: Anna van Kooij, Frascati Theatres Amsterdam (2016) · lancelmaat.nl",
          "caption": "2016년 〈The End of Privacy〉 페스티벌 설치 전경",
          "alt": "의자에 앉아 키스하는 두 사람 주변 바닥에 초록색 원형 뇌파가 투사된 모습"
        }
      ],
      "links": [
        {
          "label": "작품 페이지 (lancelmaat.nl)",
          "url": "https://www.lancelmaat.nl/work/e.e.g-kiss/",
          "kind": "web"
        },
        {
          "label": "Vimeo 기록 영상",
          "url": "https://vimeo.com/161021203",
          "kind": "video"
        }
      ],
      "notes": "네덜란드 듀오 카렌 란셀과 헤르멘 마트의 〈E.E.G. KISS〉입니다. 앞의 〈Mutual Gaze〉가 눈맞춤의 뇌파 동조를 재려 했다면, 이 작업은 가장 사적인 신체 접촉인 키스를 공적인 데이터 무대로 끌어냅니다.\n\nEEG 헤드셋을 쓴 두 사람이 키스하면 뇌파가 바닥의 원형 투사와 소리로 퍼지고, 그 기록은 데이터베이스에 쌓여 인쇄물로 남습니다. 작가들은 이 뇌 데이터가 누구의 소유이며, 감정이 데이터로 거래되는 시대에 프라이버시가 어디까지 남는지 묻습니다."
    },
    {
      "id": "A06",
      "layout": "split",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "Maurice Benayoun, Value of Values (2019–)",
      "mediaW": 0.56,
      "mediaDir": "col",
      "kicker": "모리스 베나윤 · 클라인 · 멘도사 · 바리에르 · 2019–",
      "title": "Value of Values (VoV)",
      "points": [
        "사랑·자유·존중 등 **42가지 인간 가치**를 떠올릴 때의 EEG로 3D 형태 실시간 조형",
        "생성된 3D 조각을 블록체인 **NFT(VoV 토큰)**로 발행해 지갑 간 거래·교환",
        "평화(PEACE)와 돈(MONEY)을 맞바꾸며 **추상 가치의 물질화·시장화**를 풍자"
      ],
      "images": [
        {
          "src": "assets/img/art-benayoun-vov.jpg",
          "w": 2000,
          "h": 1000,
          "grow": 2,
          "credit": "Ars Electronica 2020 설치 전경 © Maurice Benayoun (ars.electronica.art)",
          "caption": "EEG 체어에서 가치를 조형하는 관객(‘Brain Workers’) · RESPECT · OPENNESS",
          "alt": "전시장 의자에 앉아 EEG 헤드셋을 쓴 관객들 위로 거대한 3D 가치 조각이 투사된 모습"
        },
        {
          "src": "assets/img/art-benayoun-vov.gif",
          "w": 480,
          "h": 478,
          "maxUp": 2.0,
          "grow": 3,
          "credit": "Maurice Benayoun, Neuro-Design 3D Morphogenesis Loop · benayoun.com",
          "caption": "뇌파 실시간 입력으로 형태가 빚어지는 3D 가치 조각",
          "alt": "검은 배경 위에서 뇌파에 따라 빛나며 변형되는 3D 조각 형태"
        }
      ],
      "links": [
        {
          "label": "프로젝트 사이트 (vov.art)",
          "url": "https://vov.art/",
          "kind": "web"
        },
        {
          "label": "ISEA2019 광주 기록 (benayoun.com)",
          "url": "https://benayoun.com/2019/06/24/value-of-values-at-isea2019-gwangju/",
          "kind": "web"
        }
      ],
      "caution": [
        "홍콩시립대 SCM Neuro-Design Lab 협업(Tobias Klein, Nicolás Mendoza, Jean-Baptiste Barrière)",
        "2019년 ISEA2019 광주(아트센터 나비 기획) 초청 전시"
      ],
      "notes": "모리스 베나윤(MoBen)이 토비아스 클라인, 니콜라스 멘도사 등과 함께 만든 〈Value of Values〉입니다. 2019년 ISEA 광주에서도 선보였던 작업입니다.\n\n관객(‘Brain Worker’)이 의자에 앉아 EEG 헤드셋을 쓰고 사랑·자유·존중·권력 같은 42가지 인간 가치 중 하나를 생각하면 뇌파가 실시간으로 3D 조각 형태를 빚습니다. 흥미로운 점은 그다음입니다. 이 뇌파 조각을 블록체인 NFT로 발행해서 ‘평화’를 팔아 ‘돈’과 맞바꾸고 시세를 매깁니다. 내면의 가치와 뇌 신호까지 시장 자산으로 바뀌는 현실을 정면으로 드러냅니다."
    },
    {
      "id": "N13",
      "layout": "image",
      "kind": "concept",
      "short": "죽은 연어의 뇌",
      "title": "죽은 연어의 뇌",
      "images": [
        {
          "src": "assets/img/n13-dead-salmon-crop.jpg",
          "w": 1215,
          "h": 662,
          "credit": "Bennett, Baird, Miller & Wolford, HBM 2009 포스터 (그림 부분만 잘라 씀)",
          "alt": "‘죽은 연어’ fMRI: 통계 보정을 하지 않으면 죽은 연어의 뇌에서도 ‘활성’이 나온다"
        }
      ],
      "caution": [
        "강사의 석사 연구를 바탕으로 넣은 장표. 연도·서지는 원문과 한 번 대조할 것",
        "Anton Nijholt, David R. Gruber의 서지와 연도 확인 필요",
        "셋째 줄은 두 입장을 잇는 정리 문장"
      ],
      "notes": "브레인아트를 뇌 신호를 감각으로 옮겨 사람의 내적 과정을 드러내는 새로운 인터랙션 예술로 볼 수도 있습니다.\n\n데이비드 그루버는 다른 쪽을 봅니다. 브레인아트가 과학의 객관성과 예술의 주관성 사이에서 균형을 잡으려다, 뇌를 지나치게 이상화하거나 단순화한다고 봅니다. 뇌 활동을 작가가 자의적으로 해석한다는 비판입니다.\n\n이것은 브레인아트뿐 아니라 뇌과학 자체에서도 조심해야 할 문제입니다.\n\n화면의 그림을 보겠습니다. 2009년의 유명한 학회 포스터입니다. 죽은 연어를 fMRI에 넣고 사람 사진을 보여 줬더니, 통계 보정을 하지 않은 분석에서는 연어의 뇌에 활성이 찍혔습니다. 뇌 이미지는 그럴듯해 보이는 것만으로 설득력을 갖습니다.\n\n브레인아트도 같은 위험을 집니다. 알파파가 커졌다고 화면에 \"평온\"이라고 쓰는 순간, 신호와 마음 사이에 있던 해석이 사라진 것처럼 보입니다. 좋은 작품은 이 틈을 숨기지 않고 오히려 드러냅니다.",
      "section": 2,
      "tone": "dark",
      "revealTitle": true
    },
    {
      "id": "H01",
      "layout": "image",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "이진준, Happy New Year, 2024",
      "kicker": "이진준 Jinjoon Lee · On Air Garden Series · 2024",
      "title": "Happy New Year",
      "caption": "EEG 헤드밴드를 쓰고 관람",
      "images": [
        {
          "src": "assets/img/w-hny-still-745.jpg",
          "w": 1920,
          "h": 1080,
          "credit": "이진준, Happy New Year, 2024. 영상 스틸 © Jinjoon Lee",
          "alt": "바다 위의 섬. 자유의 여신상과 관람차, 여러 층의 칸으로 나뉜 구조물",
          "video": "assets/video/w-hny-excerpt.mp4",
          "mediaLabel": "작품 영상 (끝부분 90초)"
        }
      ],
      "caution": [
        "작가는 이진준. 강사는 EEG 시스템 일부를 맡은 연구원으로 소개할 것",
        "연작과 gardenetics 설명의 출처: Choi, Kim & Lee (Leonardo 투고 원고, 심사 중)"
      ],
      "notes": "이제 제가 제작에 참여한 작품을 소개합니다. 이진준 작가의 2024년 작품 〈Happy New Year〉이고, 저는 EEG 시스템을 맡은 연구원으로 참여했습니다.\n\n바다 위에 가상의 섬이 떠 있고 자유의 여신상과 관람차, 여러 층의 칸으로 나뉜 구조물이 보입니다. 게임 엔진으로 만든 영상이고 관객은 EEG 헤드밴드를 쓰고 관람합니다.\n\n불교의 삼독인 탐욕·성냄·어리석음 가운데 ‘어리석음’을 다룬 연작 중 하나로, 방콕 Gallery VER 단체전에서 전시했습니다. 카메라가 구조물을 지나 멀어지며 섬 전체가 드러나는 영상 끝부분을 잠시 보겠습니다."
    },
    {
      "id": "H04",
      "layout": "sequence",
      "section": 2,
      "kind": "art",
      "tone": "dark",
      "short": "관람 과정",
      "numbered": true,
      "kicker": "이진준 · Happy New Year",
      "title": "관람 과정",
      "steps": [
        {
          "label": "EEG 착용",
          "image": {
            "src": "assets/img/w-hny-view1.jpg",
            "w": 561,
            "h": 585,
            "credit": "사진 leejinjoon.com © Jinjoon Lee",
            "alt": "관객에게 헤드밴드를 씌워 주는 모습"
          }
        },
        {
          "label": "함께 관람",
          "image": {
            "src": "assets/img/w-hny-install.jpg",
            "w": 2048,
            "h": 1536,
            "credit": "설치 전경, Gallery VER, Bangkok © Jinjoon Lee",
            "alt": "어두운 방에서 두 관객이 큰 화면을 보는 설치 전경"
          }
        },
        {
          "label": "불꽃",
          "image": {
            "src": "assets/img/w-hny-still-700.jpg",
            "w": 1920,
            "h": 1080,
            "credit": "이진준, Happy New Year, 2024. 영상 스틸 © Jinjoon Lee",
            "alt": "섬 전체가 보이는 화면"
          }
        }
      ],
      "notes": "관객은 EEG 헤드밴드를 쓰고 어두운 방에서 다른 관객과 함께 큰 화면을 봅니다.\n\n관객 중 한 명이라도 이완 상태에 들어가면 화면에 불꽃이 터지고 소리와 진동이 함께 나옵니다. 여기서 이완은 알파파와 베타파의 비율로 계산한 지표일 뿐, 마음을 그대로 읽은 것은 아닙니다.\n\n관객은 이완하면 불꽃이 터진다는 규칙은 알지만, 정작 그 불꽃이 누구의 뇌파에서 나왔는지는 알 수 없습니다. 신호를 합친 뒤 출처를 기록하지 않기 때문입니다. 다섯 명이 총을 쏠 때 한 자루에 공포탄을 넣어 누가 쐈는지 모르게 만드는 총살 집행대처럼, 책임이 집단에 흩어지는 구조를 닮았습니다."
    },
    {
      "id": "sec-ai",
      "layout": "section",
      "short": "In silico Brain",
      "title": "In silico Brain",
      "lead": "커넥톰 · 파운데이션 모델(기반 모형)",
      "notes": "지금까지는 살아 있는 뇌를 직접 재는 이야기였다면, 이제는 뇌를 재지 않고 컴퓨터 안에서 계산하는 쪽을 보겠습니다. 여기서 AI가 본격적으로 등장합니다.",
      "section": 3
    },
    {
      "id": "I01",
      "layout": "split",
      "section": 3,
      "kind": "concept",
      "short": "in vivo · in vitro · in silico",
      "mediaW": 0.46,
      "title": "in silico",
      "points": [
        "**in vivo** · 살아 있는 개체",
        "**in vitro** · 몸 밖 배양",
        "**in silico** · 컴퓨터 계산"
      ],
      "images": [
        {
          "src": "assets/img/w-flywire-skeleton.jpg",
          "w": 2133,
          "h": 1200,
          "credit": "시각화 TX Lab · 데이터 FlyWire 커넥톰 v783 (Dorkenwald et al. 2024; Schlegel et al. 2024) · 뉴런 골격 10,888개",
          "alt": "초파리 뇌 커넥톰의 뉴런 골격 시각화"
        }
      ],
      "caution": [
        "강사가 만든 발표 자료 「Brain in silico」(2026-11)에서 옮긴 장표"
      ],
      "notes": "용어를 정리합니다. 생물학에서는 연구 방식을 세 가지로 나눠 부릅니다.\n\nin vivo는 살아 있는 개체에서 직접 재는 방식입니다. 앞에서 본 EEG와 fMRI가 여기에 속합니다. in vitro는 세포나 조직을 몸 밖에서 배양해 관찰하는 방식입니다. in silico는 컴퓨터 안에서 계산하는 방식이고, 반도체 재료인 실리콘에서 온 말입니다.\n\n일기예보를 떠올리면 쉽습니다. 기상청 컴퓨터 안에 진짜 구름은 없습니다. 기온과 습도와 바람을 숫자로 넣고, 그 숫자가 시간이 지나면 어떻게 바뀌는지 계산합니다. 진짜 하늘에 태풍을 불러 볼 수는 없지만, 모형 안에서는 조건을 바꿔 가며 몇 번이든 돌려 볼 수 있습니다.\n\nBrain in silico도 같은 생각입니다. 뇌를 컴퓨터에 모형으로 옮겨 놓고, 실험을 그 모형에 대신 해 봅니다. 같은 자극을 몇 번이든 똑같이 넣을 수 있고, 모든 단위의 활동을 한꺼번에 기록할 수 있고, 조건 하나만 바꿔서 다시 돌릴 수 있습니다. 다만 모형이 실제 뇌와 얼마나 맞는지는 실제 측정과 비교해서 확인해야 합니다.\n\n오른쪽 그림은 처음에 본 초파리의 뇌입니다. 신경세포를 하나하나 그린 것입니다. 사진이 아니라, 공개된 연결 지도 데이터를 컴퓨터로 그린 그림입니다."
    },
    {
      "id": "K01",
      "layout": "sequence",
      "section": 3,
      "kind": "research",
      "short": "뇌 지도의 크기",
      "arrows": true,
      "kicker": "신경 연결 지도",
      "title": "커넥톰",
      "steps": [
        {
          "when": "1986",
          "label": "예쁜꼬마선충",
          "text": "302개",
          "image": {
            "src": "assets/img/y-worm.jpg",
            "w": 1920,
            "h": 632,
            "credit": "Zeynep F. Altun (wormatlas.org), CC BY-SA 2.5 (Wikimedia Commons)",
            "alt": "예쁜꼬마선충 성체의 현미경 사진"
          }
        },
        {
          "when": "2024",
          "label": "초파리",
          "text": "약 14만 개",
          "image": {
            "src": "assets/img/y-flybrain.jpg",
            "w": 1920,
            "h": 1080,
            "credit": "시각화 TX Lab · 데이터 FlyWire 커넥톰 v783 (Dorkenwald et al. 2024; Schlegel et al. 2024)",
            "alt": "초파리 뇌 커넥톰"
          }
        },
        {
          "when": "2025",
          "label": "쥐 시각피질",
          "text": "1㎣",
          "image": {
            "src": "assets/img/y-mousecell.jpg",
            "w": 1075,
            "h": 838,
            "credit": "Quorumetrix, CC BY-SA 4.0 (Wikimedia Commons)",
            "alt": "쥐 시각피질의 피라미드 세포 하나와 그 시냅스"
          }
        },
        {
          "when": "미완성",
          "label": "사람",
          "text": "약 860억 개",
          "image": {
            "src": "assets/img/b01-lobes-a.jpg",
            "w": 2250,
            "h": 1350,
            "credit": "Blausen.com staff (2014), “Medical gallery of Blausen Medical 2014”, WikiJournal of Medicine 1(2). CC BY 3.0",
            "alt": "옆에서 본 뇌. 네 엽을 색으로 구분한 입체 그림"
          }
        }
      ],
      "caution": [
        "쥐 1㎣ 지도는 MICrONS 컨소시엄(Nature 640, 2025-04). 세포 수는 자료마다 달라 화면에 적지 않았다. 시냅스 약 5억 개라는 수치는 발표 전에 다시 확인할 것",
        "선충 302개는 자웅동체 성체 기준(White 외, 1986)",
        "초파리 수치는 FlyWire(2024)의 뇌 기준 약 14만 개"
      ],
      "notes": "컴퓨터 안에 뇌를 만드는 길은 둘입니다. 첫째는 신경세포가 서로 어떻게 이어져 있는지 적은 지도, 커넥톰에서 출발하는 길입니다. 둘째는 뇌를 잰 기록으로 AI를 학습시키는 길입니다. 먼저 첫째 길입니다.\n\n1986년에 예쁜꼬마선충의 신경세포 302개가 서로 어떻게 이어져 있는지가 처음으로 다 그려졌습니다. 손으로 전자현미경 사진을 따라 그린 지도였습니다. 그다음 큰 걸음이 2024년의 초파리, 약 14만 개입니다. 거기까지 38년이 걸렸습니다.\n\n2025년에는 쥐의 시각피질 지도가 나왔습니다. 모래알만 한 1세제곱밀리미터 조각입니다. 이 연구는 쥐가 영상을 보는 동안의 활동을 먼저 기록하고 같은 조각의 배선을 그렸습니다. 그래서 지도와 활동 기록이 함께 있습니다.\n\n사람의 뇌는 신경세포가 약 860억 개입니다. 전체 지도는 아직 없습니다. 그래서 사람의 뇌는 둘째 길, 측정 기록으로 AI를 학습시키는 쪽이 먼저 가고 있습니다."
    },
    {
      "id": "I05",
      "layout": "split",
      "section": 3,
      "kind": "concept",
      "short": "TRIBE v2",
      "mediaW": 0.56,
      "kicker": "Meta FAIR · 2026",
      "title": "TRIBE v2",
      "points": [
        "영상 · 소리 · 글 → fMRI 반응 예측"
      ],
      "images": [
        {
          "src": "assets/img/i05-tribe-fig1.png",
          "w": 1929,
          "h": 1165,
          "bg": "#fff",
          "credit": "d’Ascoli et al., “A foundation model of vision, audition, and language for in-silico neuroscience”, arXiv:2605.04326 (2026), Fig. 1",
          "alt": "TRIBE v2의 개요: 영상·소리·글을 세 AI 모델과 Transformer에 넣어 뇌 활동을 예측하고, 실제 fMRI와 비교한다"
        }
      ],
      "caution": [
        "‘1,000시간 · 720명’은 학습과 시험을 합친 수다. 학습은 451.6시간 · 25명, 시험은 666.1시간 · 695명 (논문 Table 1). Meta 발표문은 ‘500시간 이상 · 700명 이상’이라고 적었다",
        "예측은 ‘평균적인 사람’의 반응이다. 개인의 생각을 읽는 기술이 아님"
      ],
      "notes": "둘째 길에서 요즘 가장 많이 들리는 말이 뇌 파운데이션 모델입니다. 언어 AI처럼 많은 뇌 기록으로 미리 학습해 두고 여러 용도에 쓰는 큰 모형입니다. 최근 AI 학회 NeurIPS에서도 fMRI, EEG, MEG를 한 모형에 통합하는 연구가 발표됐습니다.\n\nTRIBE v2는 Meta가 2026년에 공개한 모델로, 영상·소리·글을 넣으면 사람이 그것을 보고 들을 때의 fMRI 반응을 예측합니다. 사람을 MRI에 눕히지 않고도 뇌 반응 지도를 예측하는 셈입니다. 실험해 보니 얼굴 그림에는 얼굴 영역이, 장소나 글자에도 해당 부위가 반응했습니다.\n\n다만 세 가지 한계가 분명합니다. 예측하는 것은 개인이 아닌 평균적인 반응이라 한 사람의 생각을 읽는 기술이 아니고, fMRI 기반이라 느린 신호만 다루며, 가만히 보고 듣는 상태만 다루지 실제 행동하는 뇌는 다루지 못합니다."
    },
    {
      "id": "sec-fly",
      "layout": "section",
      "section": 4,
      "short": "Mnemosyne",
      "title": "Mnemosyne",
      "lead": "이진준 · 2026",
      "notes": "계산한 뇌로 만든 작품 Mnemosyne입니다. 뇌 모형의 두 길 가운데 첫째 길, 연결 지도에서 출발하는 쪽을 씁니다."
    },
    {
      "id": "M01",
      "layout": "image",
      "section": 4,
      "kind": "art",
      "tone": "dark",
      "short": "이진준, Mnemosyne No. 3–6, 2026",
      "kicker": "이진준 Jinjoon Lee · The Sacred Mountain · 2026",
      "title": "Mnemosyne No. 3–6",
      "caption": "그리스 신화 속 기억의 여신",
      "images": [
        {
          "src": "assets/img/w-mn-title.jpg",
          "w": 1921,
          "h": 690,
          "credit": "이진준, Mnemosyne, 2026. Installation view © Jinjoon Lee",
          "alt": "초록 벽 앞, 받침대 위에 놓인 그을린 유목"
        }
      ],
      "caution": [
        "작가는 이진준. 강사는 소리 생성 과정에 참여한 연구원으로 소개할 것"
      ],
      "notes": "이진준 작가의 2026년 작업 〈Mnemosyne〉입니다. 그리스 신화의 기억의 여신 이름이고, 저는 소리를 만드는 과정에 연구원으로 참여했습니다.\n\n태국에서 수집해 그을린 유목 네 점을 받침대에 올리고, 그 안의 모니터와 스피커로 신경 모형의 활동 영상과 소리를 내보냅니다. 방콕 Gallery VER 개인전 《The Sacred Mountain》에서 57일 동안 전시했고, 이 57일이라는 숫자는 마지막 실험에서 다시 나옵니다.\n\n네 점이 각각 어떤 악기와 연결되는지 먼저 보겠습니다."
    },
    {
      "id": "M03",
      "layout": "image",
      "section": 4,
      "kind": "art",
      "tone": "dark",
      "short": "유목 네 점과 악기",
      "kicker": "이진준 · Mnemosyne",
      "title": "유목 네 점과 악기",
      "caption": "No. 3 범종 · No. 4 운판 · No. 5 법고 · No. 6 목어",
      "images": [
        {
          "src": "assets/img/w-mn-four.jpg",
          "w": 1752,
          "h": 568,
          "credit": "Mnemosyne No. 3, 4, 5, 6, 2026 © Julian Jinjoon Lee · leejinjoon.com",
          "alt": "받침대 위의 유목 네 점"
        }
      ],
      "notes": "네 점에는 각각 제목과 대표 악기가 있습니다. 악기는 모두 사찰의 사물입니다.\n\nNo. 3 What the Earth Hears는 범종, No. 4 A Cloud That Rings는 운판, No. 5 Thunder for the Four-Legged는 법고, No. 6 The Fish That Never Sleeps는 목어입니다.\n\n유목마다 120초 길이의 소리가 반복되고, 전시장에서는 네 소리가 동시에 겹쳐 들립니다. 유목마다 중심 악기가 달라서 겹쳐도 구분해서 들을 수 있습니다."
    },
    {
      "id": "M05",
      "layout": "image",
      "section": 4,
      "kind": "research",
      "tone": "dark",
      "short": "초파리 커넥톰",
      "kicker": "Mnemosyne",
      "title": "초파리 커넥톰",
      "caption": "노랑 나침반 뉴런(EPG) · 청록 시각엽",
      "images": [
        {
          "src": "assets/img/y-connectome-labels.png",
          "w": 1920,
          "h": 1080,
          "credit": "시각화 TX Lab · 데이터 FlyWire 커넥톰 v783 (Dorkenwald et al. 2024; Schlegel et al. 2024), 뉴런 골격 10,888개 · 몸 모형 flybody (Vaxenburg et al. 2025) · 머리 안의 뇌 위치는 개념적 배치",
          "alt": "초파리 뇌 커넥톰. 가운데 노란 EPG 세포와 양쪽 청록색 시각엽이 표시되어 있다"
        }
      ],
      "caution": [
        "커넥톰에는 경험(학습 · 기억)이 들어 있지 않다",
        "머리 안에서 뇌가 놓인 자리는 개념적으로 배치한 것이다"
      ],
      "notes": "초파리는 성체 곤충 가운데 처음으로 뇌 전체의 신경 연결 지도, 커넥톰이 완성된 동물입니다. AI가 연결을 추적하고 연구자들이 검수했습니다.\n\n화면은 처음에 본 영상의 마지막 장면입니다. 가운데 노란 부분과 양쪽 청록색 부분이 작품에 쓴 두 모형과 관련된 부위입니다. 노란 쪽은 방향을 잡는 데 관여하는 세포들, 흔히 나침반 뉴런이라 부르는 EPG이고 청록색 쪽은 눈으로 들어온 정보를 처리하는 시각 영역입니다.\n\n작품에서는 실제 초파리에게 영상을 보여 주고 뇌 신호를 재지 않았습니다. 생물학 연구를 바탕으로 만든 계산 모형에 영상을 넣었습니다.\n\n커넥톰은 연결 지도입니다. 살아 있는 초파리는 배우고 기억하지만 지도에는 그 경험이 들어 있지 않습니다."
    },
    {
      "id": "M06",
      "layout": "split",
      "section": 4,
      "kind": "research",
      "short": "영상에서 소리까지",
      "kicker": "Mnemosyne",
      "title": "처리 과정",
      "notes": "이 계산 모형에서 소리가 나오기까지의 전체 과정입니다.\n\n입력은 유목을 표현한 영상입니다. 같은 영상을 두 모형에 각각 넣습니다. 위쪽이 중앙복합체 모형, 아래쪽이 FlyVis 시각 모형입니다. 두 모형은 따로 실행하고, 아래 결과가 위로 들어가지 않습니다.\n\n위 경로에서는 EPG 세포 16개의 발화 횟수와 합계, 17개 값이 나옵니다. 발화는 신경세포가 신호를 한 번 내는 것이고, EPG는 이 모형 세포 가운데 한 종류의 이름입니다. 아래 경로에서는 Mi15 활동을 영상의 가로 4, 세로 2 구역으로 평균한 8개 값이 나옵니다. 0.1초마다 25개 숫자가 한 줄씩 기록됩니다.\n\n신경 모형 계산은 미리 해 두고, 저장한 기록을 소리 프로그램 Max에서 재생해 소리를 만듭니다. 그래서 실시간이 아닙니다. Happy New Year와 다른 점입니다.",
      "mediaW": 0.62,
      "images": [
        {
          "src": "assets/img/w-mn-pipeline.jpg",
          "w": 1182,
          "h": 672,
          "credit": "Video-to-Sound Processing with Connectome-Based Fruit Fly Models © 2026 Julian Jinjoon Lee · 표시용으로 색 반전",
          "alt": "입력 영상에서 두 신경 모형, 활동 기록, 소리 매핑까지의 흐름도"
        }
      ],
      "points": [
        "영상 → 두 모형의 계산 → 기록 → 소리"
      ]
    },
    {
      "id": "M07",
      "layout": "split",
      "section": 4,
      "kind": "research",
      "short": "두 가지 신경 모형",
      "kicker": "Mnemosyne",
      "title": "두 신경 모형",
      "images": [
        {
          "src": "assets/img/w-mi15.jpg",
          "w": 1920,
          "h": 1080,
          "credit": "FlyVis · Mi15, 네 유목의 시야 반응 · TX Lab · 뇌 형태 JFRC2, Virtual Fly Brain (CC BY-SA 4.0)",
          "alt": "위: 뇌 형태 속 medulla의 위치. 아래: 네 유목에 대한 Mi15 활동 패널",
          "video": "assets/video/w-mi15.mp4",
          "mediaLabel": "Mi15 활동 (60초)",
          "caption": "시각 모형(FlyVis) · 세포(Mi15)의 활동 / 아래 네 칸이 네 유목"
        }
      ],
      "caution": [
        "Mi15는 세포 유형의 이름. 세포가 15개라는 뜻이 아니다",
        "EPG 값을 영상의 실제 방향으로 해석하지 않는다"
      ],
      "notes": "두 모형을 하나씩 보겠습니다. 위쪽 중앙복합체 모형은 곤충 뇌에서 방향 유지에 관여하는 회로를 단순화한 발화 신경망으로, Stentiford 등이 공개한 모델입니다. 109개 세포를 1밀리초 단위로 계산해 EPG 16개의 발화를 세지만, 이 작업에서 그 숫자를 영상의 실제 방향으로 해석하지는 않습니다.\n\n아래쪽 FlyVis는 초파리 시각계를 모형화한 공개 사전 학습 모델이고, Mi15는 시각엽(medulla)에 속하는 세포 유형의 이름입니다.\n\n보시는 화면이 Mi15의 활동이고, 아래 네 패널이 네 유목의 영상 영역별 반응입니다. 유목마다 움직임이 달라 발화 패턴도 다르게 나타납니다.",
      "mediaW": 0.6
    },
    {
      "id": "M08",
      "layout": "sequence",
      "section": 4,
      "kind": "art",
      "tone": "dark",
      "short": "데이터와 악기의 연결 규칙",
      "arrows": false,
      "kicker": "Mnemosyne",
      "title": "데이터와 악기의 연결 규칙",
      "steps": [
        {
          "when": "범종",
          "label": "급상승"
        },
        {
          "when": "운판",
          "label": "정지"
        },
        {
          "when": "법고",
          "label": "흔들림"
        },
        {
          "when": "목어",
          "label": "도약"
        },
        {
          "when": "대금",
          "label": "선율"
        }
      ],
      "notes": "이 두 모형에서 나온 숫자를 악기에 연결하는 규칙입니다. 작품에서는 어떤 변화에 어떤 악기를 연결할지 정해 두었습니다.\n\n범종은 FlyVis 활동량 순위가 6초 사이에 크게 오를 때 울립니다. 운판은 EPG에서 가장 활발한 칸이 한 자리에 8초 이상 머물 때, 법고는 그 칸이 옆으로 갔다가 곧바로 돌아올 때, 목어는 0.8초 안에 두 칸 이상 건너뛸 때 울립니다. 대금은 네 유목이 한 음씩 주고받습니다.\n\n소리 재료는 대금, 범종, 운판, 법고, 목어의 녹음입니다. 울리는 시점은 데이터가 정하고, 120초 동안 몇 번 울릴지는 참고 음원의 빈도에 맞춰 문턱값을 조정해 정한 것입니다. 같은 기록을 재생하면 매번 같은 시점에 같은 소리가 납니다."
    },
    {
      "id": "M11",
      "layout": "split",
      "section": 4,
      "kind": "research",
      "short": "첫날 · 57일째",
      "mediaDir": "row",
      "kicker": "57일 반복 실험",
      "title": "57일 반복 실험의 변화",
      "images": [
        {
          "src": "assets/img/w-mn-spectrum.jpg",
          "w": 1920,
          "h": 1080,
          "credit": "네 유목 합본 120초의 주파수 분석 · 사운드 제작 Max/MSP · TX Lab",
          "caption": "위 첫날 · 가운데 57일째 · 아래 차이",
          "alt": "두 음원의 주파수 분석 그림",
          "audio": "assets/audio/w-mn-compare.mp3",
          "mediaLabel": "첫날 20초 → 57일째 20초"
        }
      ],
      "caution": [
        "두 시점만 비교한 것. 57일 동안 어떻게 변해 갔는지는 이 자료로 알 수 없다",
        "청취 평가는 따로 하지 않았다. 음량 차이 약 −0.11 dB"
      ],
      "notes": "전시가 끝난 뒤 재미있는 계산 실험을 하나 했습니다. 초파리의 수명이 보통 50일 안팎이고 전시 기간이 57일이었기 때문에, 그 57일 동안 모형이 같은 2분짜리 유목 영상을 쉬지 않고 본다면 어떻게 되는지 회로를 초기화하지 않고 41,040번을 돌려 봤습니다.\n\n결과를 소리로 직접 비교해 보겠습니다. 첫날의 출력과 57일째 마지막 2분의 값을 같은 규칙으로 소리로 옮겨 이어서 들려 드리겠습니다.\n\n전체 음량 차이는 약 −0.11 dB로 거의 같지만, 악기가 울리는 시점과 음역이 조금씩 달라졌습니다. 다만 이것은 회로의 상태가 다음 반복에 이어진 결과일 뿐, 초파리가 새로 학습하거나 기억·노화를 겪었다고 해석하지는 않습니다.",
      "mediaOnly": true
    },
    {
      "id": "sec-session2",
      "layout": "section",
      "section": 5,
      "short": "세션 2 · 수업 작업",
      "title": "세션 2 · 수업 작업 사례",
      "lead": "3주간의 발전 과정 — 김ㅇㅇ(A) · 박ㅇㅇ(B) · 손ㅇㅇ(C)",
      "notes": "세션 2에서는 이번 학기 수업에서 세 학생이 ‘뇌와 AI’라는 주제에서 출발해 3주 동안 각자 어떤 질문을 세우고 작업을 발전시켰는지 차례로 보겠습니다.\n\n앞에서 다룬 기초 뇌파 설명은 건너뛰고, 각자의 문제의식과 구현 방식이 어떻게 다듬어졌는지 중심으로 짚어 보겠습니다."
    },
    {
      "id": "ST_A1",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "tone": "dark",
      "short": "A1 · 김ㅇㅇ 1주차 구상",
      "mediaW": 0.56,
      "kicker": "A · 김ㅇㅇ · 1주차 출발점",
      "title": "잠들지 않는 AI vs 평생 24.4년 자는 인간",
      "points": [
        "“잠을 안 자도 되니까 인간보다 낫다”는 AI 담론에 대한 역질문",
        "1주차 구상: CAP·PhysioNet 수면 EEG(735.7시간)를 **GRU+MLP**로 학습해 각성도 예측",
        "전환: 수면 뇌파를 흉내 내기보다 **신경망 자체가 잠드는 원리**로 방향 이동"
      ],
      "images": [
        {
          "src": "assets/img/st_a1_w1.png",
          "w": 3585,
          "h": 1386,
          "credit": "김ㅇㅇ, Creative AI (brain 1주차), 2026-11-26",
          "caption": "1주차 초기 구상: 수면 뇌파 데이터셋 기반 각성도 학습 구조",
          "alt": "수면 뇌파 입력에서 GRU와 MLP로 각성도를 출력하는 1주차 도식"
        }
      ],
      "notes": "첫 번째는 김ㅇㅇ 학생의 작업입니다. 출발점은 아주 단순한 질문이었습니다. 요즘 AI를 인간보다 낫다고 말할 때 ‘잠을 자지 않아도 된다’는 말을 흔히 듭니다. 한국인 기대수명을 기준으로 계산하면 사람은 평생 약 24년을 잠으로 보냅니다.\n\n1주차에는 이 질문을 실제 수면 뇌파 데이터로 풀려 했습니다. 공개 수면 뇌파 735시간을 모아서 다음 뇌파와 잠의 깊이, 각성도를 예측하는 모델을 짜는 계획이었습니다. 그런데 작업을 발전시키면서 중요한 질문을 만납니다. 실제 수면 뇌파를 흉내 내는 것과, 계산 체계 자체가 ‘잠든다’는 것은 다르지 않을까. 여기서 2주차의 방향 전환이 일어납니다."
    },
    {
      "id": "ST_A2",
      "layout": "sequence",
      "section": 5,
      "kind": "concept",
      "short": "A2 · 신경망 연구 속 ‘잠’",
      "kicker": "A · 김ㅇㅇ · 2주차 문헌 탐구",
      "title": "신경망 연구사 안에서 찾은 ‘잠’의 세 조건",
      "steps": [
        {
          "when": "1983",
          "label": "홉필드 탈학습",
          "text": "REM 수면처럼 가짜 기억을 지워 기억 안정화"
        },
        {
          "when": "1995",
          "label": "깨어남-잠",
          "text": "힌턴·다얀·프레이·닐 · 생성과 인식을 번갈아 학습"
        },
        {
          "when": "2013",
          "label": "VAE",
          "text": "외부 입력 없이 잠재 변수에서 이미지를 생성"
        },
        {
          "when": "2022",
          "label": "꿈과 망각",
          "text": "수면 같은 비지도 재생으로 파국적 망각 완화"
        }
      ],
      "footnote": "세 가지 공통 조건: ① 바깥 입력과 단절(오프라인) · ② 내부 자발 활동 · ③ 학습 규칙의 반전",
      "notes": "2주차에는 아예 인공신경망 연구 역사를 뒤져, 컴퓨터 과학자들이 ‘잠’과 ‘꿈’을 어떻게 계산으로 정의해 왔는지 계보를 정리했습니다.\n\n1983년 홉필드의 탈학습에서 1995년 힌턴의 깨어남-잠 알고리즘, 2013년 변분 오토인코더, 2022년 파국적 망각을 줄이는 수면 재생 연구까지 이어집니다. 김ㅇㅇ 학생은 이 연구들에서 세 가지 공통 조건을 뽑아냅니다. 외부 입력을 끊는 것, 안에서 자발적인 잡음이나 신호가 도는 것, 그리고 학습 부호를 뒤집는 것입니다. 이 기준이 그대로 작업의 뼈대가 됩니다."
    },
    {
      "id": "ST_A3",
      "layout": "split",
      "section": 5,
      "kind": "research",
      "tone": "dark",
      "short": "A3 · AI-Free 탈학습 모델",
      "mediaW": 0.56,
      "kicker": "A · 김ㅇㅇ · 3주차 AI-Free 재구성",
      "title": "탈학습(Unlearning): 왜 잠이 가짜 기억을 지우는가",
      "points": [
        "같은 격자에 그림 여러 장을 겹쳐 저장하면 서로 엉킨 **가짜 기억**이 함께 생김",
        "**각성** 때는 외부 그림을 보며 연결을 강화하고, **잠** 때는 랜덤에서 떠올린 ‘꿈’의 연결을 약화",
        "진짜·가짜를 안 가리고 똑같이 깎지만, **약하게 엉킨 가짜 기억이 먼저 사라짐** (과하면 진짜도 소멸)"
      ],
      "images": [
        {
          "src": "assets/img/st_a3_dream.png",
          "w": 3547,
          "h": 1596,
          "credit": "김ㅇㅇ, Creative AI (brain 3주차), 2026-12-10",
          "caption": "각성(외부 패턴으로 연결 강화) vs 잠(무작위에서 떠올린 꿈의 연결 약화)",
          "alt": "홉필드 네트워크의 각성과 잠 탈학습 원리 도식"
        }
      ],
      "notes": "3주차 최종 발표에서 김ㅇㅇ 학생은 AI 도움 없이(‘AI-Free’) 이 탈학습 원리가 실제로 왜 작동하는지 수식과 그림으로 직접 풀어서 정리했습니다.\n\n핵심은 간단합니다. 격자 하나에 그림 여러 장을 겹쳐 기억시키면, 두 그림이 어설프게 섞인 ‘가짜 기억’이 함께 생깁니다. 그래서 잠을 잡니다. 깨어 있을 때는 바깥 그림을 보며 연결을 강하게(+) 만들지만, 잠들면 바깥 입력을 끊고 무작위 잡음에서 출발해 어떤 ‘꿈’의 그림에 멈춘 뒤 그 연결을 반대로 살짝 약하게(-) 깎아 냅니다.\n\n컴퓨터는 그게 진짜 기억인지 가짜 기억인지 모릅니다. 그냥 똑같이 조금씩 지웁니다. 그런데 진짜 기억은 원래 튼튼해서 버티고, 어설프게 엉켜 있던 가짜 기억은 연결이 약해서 가장 먼저 무너져 사라집니다. 다만 깨우지 않고 계속 잠만 재우면 나중엔 진짜 기억까지 다 깎여서 아무것도 남지 않는 상태가 됩니다."
    },
    {
      "id": "ST_A4",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "tone": "dark",
      "short": "A4 · 최종 「Unlearned Sleep」",
      "mediaW": 0.56,
      "kicker": "A · 김ㅇㅇ · 최종 작품 구조",
      "title": "Unlearned Sleep: 관객이 깨우지 않으면 코마에 빠진다",
      "points": [
        "64×64 픽셀 기억 저장 → 잡음에서 수렴(**꿈**) → 다시 잠드는 순환",
        "관객의 자극이 기계를 깨우고, **깨어 있는 동안 본 새 이미지**가 다음 꿈에 섞임",
        "Refik Anadol 「Unsupervised」(실시간 입력 반영)와 달리 **오프라인 내부 수렴**을 시각화"
      ],
      "images": [
        {
          "src": "assets/img/st_a_unlearned.png",
          "w": 3800,
          "h": 1732,
          "credit": "김ㅇㅇ, Creative AI (brain 3주차), 2026-12-10",
          "caption": "탈학습된 잠 3단계 순환 구조",
          "alt": "Unlearned Sleep 3단계 작동 구조"
        }
      ],
      "notes": "최종 작업 「Unlearned Sleep」의 구조입니다. 64×64 흑백 픽셀로 기억을 저장한 신경망이 잠에 들면 무작위 잡음에서 시작해 픽셀을 하나씩 바꾸며 꿈의 상태로 수렴합니다.\n\n여기서 관객의 역할이 생깁니다. 관객의 자극이 잠든 기계를 깨우면, 기계는 깨어 있는 동안 새로 본 이미지를 기억에 섞어 다음 잠에서 또 다른 꿈을 꿉니다. 반대로 관객이 아무도 깨우지 않으면, 탈학습을 반복하다 모든 기억이 지워진 영원한 잠, 코마 상태에 빠집니다. 뇌파 데이터를 한 줄도 쓰지 않고 신경망의 수면 원리만으로 인간과 기계의 잠을 엮어 낸 사례입니다."
    },
    {
      "id": "ST_B1",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "short": "B1 · 박ㅇㅇ 질문과 은유",
      "mediaW": 0.5,
      "kicker": "B · 박ㅇㅇ · 1~2주차 서사 확장",
      "title": "BRAIN BBQ: 왜 욕망을 ‘고기’로 굽는가",
      "points": [
        "AI가 욕망을 예측해 주는 시대, **“무언가를 원한다는 것”**의 가치 질문 (스피노자)",
        "보이지 않고 사라지는 뇌 신호 → **열에너지** → **고기**의 색·질감·수분 변화로 고정",
        "한 번 익은 고기는 돌아가지 않는 **비가역성과 누적**의 매체"
      ],
      "images": [
        {
          "src": "assets/img/st_b1_meat.jpg",
          "w": 1097,
          "h": 382,
          "credit": "박ㅇㅇ, BRAIN BBQ (4주차), 2026-12-10",
          "caption": "변환 이전(생고기)과 변환 이후(열로 기록된 물질 변화)",
          "alt": "굽기 전 생고기와 구워진 스테이크 비교"
        }
      ],
      "notes": "두 번째는 박ㅇㅇ 학생의 「BRAIN BBQ: 사랑의 온도, 성취의 온도」입니다. 김ㅇㅇ 학생이 뇌파 데이터 없이 원리로 갔다면, 박ㅇㅇ 학생은 정반대로 실제 공개 뇌파 데이터를 집요하게 정량화해 고기라는 거친 물질로 옮깁니다.\n\n1주차에서 도파민과 두 감정의 대비로 출발해, 2·3주차에 스피노자의 욕망 철학을 얹으며 질문을 다듬었습니다. 뇌파는 나타나자마자 사라지지만, 그 신호를 열로 바꾸어 고기를 구우면 색과 질감, 수분이 변하며 되돌릴 수 없는 물리적 흔적으로 남는다는 발상입니다."
    },
    {
      "id": "ST_B2",
      "layout": "compare",
      "section": 5,
      "kind": "research",
      "short": "B2 · 두 가지 EEG 데이터셋",
      "kicker": "B · 박ㅇㅇ · 3주차 데이터 설계",
      "rowLabelW": 210,
      "title": "사랑(14ch) vs 성취(32ch): 서로 다른 두 데이터의 충돌",
      "columns": [
        {
          "head": "사랑 (Love)",
          "sub": "EMOTIV EPOC X"
        },
        {
          "head": "성취 (Achievement)",
          "sub": "actiCHamp"
        }
      ],
      "rows": [
        {
          "label": "실험 자극",
          "cells": [
            "연애 감정 유발 영상 시청 (연속 과제)",
            "수행 후 성공 피드백 시점 (사건 과제)"
          ]
        },
        {
          "label": "채널 · 속도",
          "cells": [
            "14채널 · 128/256 Hz",
            "32채널 · 1,000 Hz"
          ]
        },
        {
          "label": "문제점",
          "cells": [
            "장비·채널 수·시간 해상도가 달라 직접 비교 불가",
            "분석 창과 주파수 기준을 하나로 통일해야 함"
          ]
        }
      ],
      "footnote": "최종 4주차 발표에서 사랑 12명 · 성취 12명(총 24명) 실제 EEG 데이터를 공통 기준으로 재가공",
      "notes": "실제 구현 단계에서 가장 큰 난관은 데이터였습니다. 사랑 감정은 14채널 무선 헤드셋(EMOTIV)으로 연속 영상을 보며 잰 공개 데이터이고, 성취 감정은 32채널 연구용 장비(actiCHamp)로 1,000Hz 속도로 잰 사건 기반 데이터였습니다.\n\n장비도 다르고 채널 수도 다르고 시간 단위도 다릅니다. 박ㅇㅇ 학생은 이 둘을 대충 붙여 쓰지 않고, 공통 기준을 세워 하나의 제어 지표로 맞추는 파이프라인을 8단계로 직접 짰습니다."
    },
    {
      "id": "ST_B3",
      "layout": "split",
      "section": 5,
      "kind": "research",
      "short": "B3 · EEG 통일 파이프라인 & NHI",
      "mediaW": 0.52,
      "kicker": "B · 박ㅇㅇ · 3주차 실제 데이터 처리",
      "title": "공통 12채널·256Hz 통일 → 1,092개 NHI 산출",
      "points": [
        "① 공통 **12채널** 추출 → ② **256 Hz** 통일 → ③ **1초 창** 분할",
        "④ 보상 관련 **Theta(4–8 Hz)** · **High-Beta(20–30 Hz)** 필터링",
        "⑤ 개인별 정규화로 고유 변동 패턴을 보존해 열 제어값 **NHI(0~100)** 생성"
      ],
      "images": [
        {
          "src": "assets/img/st_b_nhi.png",
          "w": 904,
          "h": 536,
          "credit": "박ㅇㅇ, BRAIN BBQ (4주차), 2026-12-10",
          "caption": "사랑 12명 · 성취 12명 실제 EEG에서 추출한 24개 NHI 곡선",
          "alt": "사랑 12명과 성취 12명의 개인별 NHI 변화 그래프"
        }
      ],
      "notes": "통일 절차는 이렇습니다. 두 데이터셋이 겹치는 12개 채널만 골라내고, 1,000Hz 성취 데이터는 안티앨리어싱 필터를 거쳐 256Hz로 맞췄습니다. 시간 기준은 피드백 간격인 1초 단위로 통일했습니다.\n\n그다음 보상 평가와 관련된 세타파와 긍정적 보상 반응에 관련된 하이베타 대역을 뽑고, 사람마다 뇌파 절대 크기가 다르므로 개인별 정규화를 적용해 0에서 100 사이의 Neural Heat Index, 총 1,092개의 실제 열 제어값을 얻었습니다."
    },
    {
      "id": "ST_B4",
      "layout": "split",
      "section": 5,
      "kind": "research",
      "short": "B4 · 열 관성 시뮬레이션",
      "mediaW": 0.52,
      "kicker": "B · 박ㅇㅇ · 3주차 시뮬레이션 발견",
      "title": "총열량은 비슷해도 굽히는 시간 곡선은 4.3배 다르다",
      "points": [
        "실제 발열체의 **열 관성(thermal inertia)**을 반영해 10분 가열 반응 모의실험",
        "성취 A03(누적 34.8) vs A06(누적 36.1): 총량은 비슷해도 고온 지속 시간 **49초 vs 210초**",
        "최종 밝기·온도 숫자가 아니라 **시간에 따른 가열 리듬**이 서로 다른 물질 흔적을 만듦"
      ],
      "images": [
        {
          "src": "assets/img/st_b4_sim.png",
          "w": 803,
          "h": 405,
          "credit": "박ㅇㅇ, BRAIN BBQ (4주차), 2026-12-10",
          "caption": "사랑 6명 · 성취 6명 열 반응 곡선과 A03·A06 지속 시간 차이",
          "alt": "열 관성 시뮬레이션 곡선 및 고온 지속 시간 비교"
        }
      ],
      "notes": "흥미로운 발견이 여기서 나왔습니다. 가열 요청값은 1초마다 뛰지만 실제 그릴은 천천히 달궈지고 천천히 식기 때문에 열 관성 모형을 넣어 10분간 시뮬레이션을 돌렸습니다.\n\n그랬더니 성취 집단의 두 참가자 A03과 A06을 비교했을 때, 누적 열 지표는 34.8과 36.1로 거의 같은데, 높은 열을 유지한 시간은 49초와 210초로 4.3배 차이가 났습니다. 결국 고기의 겉과 속을 다르게 익히는 것은 총량의 크기가 아니라 개인마다 다른 시간적 변화 패턴이라는 결론에 도달했습니다."
    },
    {
      "id": "ST_B5",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "tone": "dark",
      "short": "B5 · 12인 만찬 설치와 과제",
      "mediaW": 0.54,
      "mediaDir": "row",
      "kicker": "B · 박ㅇㅇ · 퍼포먼스 설치 & 남은 과제",
      "title": "〈The Table of Desire〉: 12인 식탁과 다음 단계",
      "points": [
        "12인 참가자 + 12개 그릴 + 2명 부처 퍼포머 · 30분 의식(Charles Kaisin 레퍼런스)",
        "각자의 뇌파 패턴으로 익은 고기를 공유하며 욕망의 차이를 물리적으로 대면",
        "**남은 과제:** 모의실험 열 곡선을 실제 히터·고기 물성 실험으로 옮기는 검증"
      ],
      "images": [
        {
          "src": "assets/img/st_b_table.jpg",
          "w": 1072,
          "h": 603,
          "grow": 2,
          "credit": "박ㅇㅇ, BRAIN BBQ (4주차), 2026-12-10",
          "caption": "12인 만찬 설치 개념 이미지",
          "alt": "12인 만찬 식탁 설치 렌더링"
        },
        {
          "src": "assets/img/st_b5_plan.png",
          "w": 458,
          "h": 602,
          "grow": 1,
          "credit": "박ㅇㅇ, BRAIN BBQ (4주차), 2026-12-10",
          "caption": "식탁·그릴·퍼포머 배치도",
          "alt": "12인 식탁 공간 배치 개념도"
        }
      ],
      "notes": "최종적으로 12명이 한 식탁에 앉아 각자의 그릴 위에서 서로 다른 속도로 익어 가는 고기를 마주하는 만찬 퍼포먼스로 정리했습니다.\n\n박ㅇㅇ 학생 스스로도 정확히 짚고 있듯, 아직 시뮬레이션 단계이고 실제 발열체에 NHI 신호를 물려 고기가 의도대로 다르게 익는지 물리 실험을 해 보는 것이 다음 과제입니다. 앞부분의 Mnemosyne처럼 데이터 전처리와 변환 규칙, 그리고 시뮬레이션의 한계를 투명하게 정리한 작업입니다.",
      "caution": [
        "12인 식탁·부처 퍼포머는 실제로 연 행사가 아니라 3·4주차에 설계한 퍼포먼스 구상이다(실제 완료 범위는 12인분 열 시뮬레이션까지)"
      ]
    },
    {
      "id": "ST_B6",
      "layout": "compare",
      "section": 5,
      "kind": "concept",
      "short": "B6 · AI 협업: 수용과 거부",
      "rowLabelW": 200,
      "kicker": "B · 박ㅇㅇ · AI 협업과 비판적 판단",
      "title": "AI 제안 중 무엇을 수용하고 무엇을 거부했는가",
      "columns": [
        {
          "head": "수용 (Accepted)",
          "sub": "문제의식·근거에 부합"
        },
        {
          "head": "거부 (Rejected)",
          "sub": "기준 미달 · 방향 불일치"
        }
      ],
      "rows": [
        {
          "label": "철학·주제",
          "cells": [
            "라캉 타자·욕망 이론 · 사랑 vs 성취 대비",
            "자기 주도성 해석 · 인간-AI 단순 비교 · 뇌 묘사 AI 아트"
          ]
        },
        {
          "label": "데이터",
          "cells": [
            "공개 EEG 활용 · Theta/High-Beta 선정 · 개인별 패턴",
            "AI 생성 가상 EEG · 흥분도 단독 축 · 절대치 비교"
          ]
        },
        {
          "label": "구현·도식",
          "cells": [
            "Neural Heat Index + 열 관성 시뮬레이션",
            "추상·반복 구성 · 장식적 그래디언트 도식"
          ]
        }
      ],
      "footnote": "1·3·4주 차 AI COLLABORATION 기록 — AI는 개념 결정자가 아닌 연구·데이터 협업 도구",
      "notes": "박ㅇㅇ 학생은 1주 차부터 최종 4주 차까지 AI와 나눈 질문, 수용한 것과 거절한 것을 표로 상세히 남겼습니다.\n\n철학적으로는 라캉의 타자·욕망 이론을 받아들여 타인의 욕망을 통해 내 욕망을 돌아보는 관점으로 발전시켰지만, ‘자기 주도성·통제’ 중심의 해석이나 AI와 인간의 단순 비교, 뇌를 겉모습만 묘사하는 AI 아트는 거절했습니다.\n\n데이터 쪽에서도 AI가 만들어 준 가상 EEG 이미지나 흥분도 하나만으로 비교하는 제안을 기각하고, 실제 공개 EEG에서 선행 연구 근거가 있는 Theta와 High-Beta, 그리고 개인별 변화 패턴과 열 관성 모델을 채택했습니다. 시각화에서도 장식적인 그래디언트를 빼고 선·면 중심 도식으로 직접 고쳤습니다."
    },
    {
      "id": "ST_C1",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "tone": "dark",
      "short": "C1 · 손ㅇㅇ 출발점과 풍자",
      "mediaW": 0.52,
      "mediaDir": "col",
      "kicker": "C · 손ㅇㅇ · 1~2주차 발전 과정",
      "title": "게르마늄 뇌파썬캡: ‘휴식 강박’과 웰니스 상술",
      "points": [
        "1주차 〈일요일의 시지프〉(고도를 기다리며·뽕짝) → 2주차 **홈쇼핑 효도 상품 패러디**로 구체화",
        "“가만히 쉬면 불안하고 주말마저 **본전(12만 원)**을 뽑으려는” 한국식 휴식 강박 풍자",
        "2주차 업데이트에서 **‘뽕’과 박찬욱 《어쩔수가없다》** 레퍼런스를 보강해 미학 정립"
      ],
      "images": [
        {
          "src": "assets/img/st_c1_homeshopping.png",
          "w": 960,
          "h": 540,
          "grow": 1,
          "credit": "손ㅇㅇ, 중간발표 업데이트 (2주차), 2026-12-03",
          "caption": "도입부 TV 홈쇼핑 광고: “69,900원 뇌파썬캡”",
          "alt": "노란 썬캡을 쓴 홈쇼핑 호스트 패러디 화면"
        },
        {
          "src": "assets/img/st_c1_room.png",
          "w": 1280,
          "h": 800,
          "grow": 1,
          "credit": "손ㅇㅇ, 최종 프로토타입(HTML), 2026-12-10",
          "caption": "102호 방 안에서 홈쇼핑을 보며 출조를 결심하는 갑수",
          "alt": "방 안 TV에서 홈쇼핑 광고가 나오는 게임 시작 화면"
        }
      ],
      "notes": "세 번째는 손ㅇㅇ 학생의 「게르마늄 혈행개선 입질폭발 뇌파썬캡」입니다. 앞의 두 작업과 결이 완전히 다른 비판적 디자인, B급 아케이드 게임입니다.\n\n1주차에는 사무엘 베케트의 〈고도를 기다리며〉와 낚시를 엮은 구상으로 시작했는데, 2주차에 들어오며 게르마늄 팔찌와 뇌파 헤드셋을 합친 가짜 홈쇼핑 효도 상품 ‘뇌파썬캡’으로 구체화됐습니다. 69,900원짜리 썬캡을 사고 뱃삯까지 12만 원을 썼으니 쉬러 가서도 본전을 뽑아야 한다는 한국인의 휴식 강박과, 뇌파 웰니스 기기의 과장된 상술을 함께 풍자합니다."
    },
    {
      "id": "ST_C2",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "tone": "dark",
      "short": "C2 · 132초 4스테이지 구조",
      "mediaW": 0.54,
      "mediaDir": "col",
      "kicker": "C · 손ㅇㅇ · 3주차 게임 시퀀스",
      "title": "휴식에서 3.3배속 광기까지: 132초 출조 리믹스",
      "points": [
        "휴게소 4레인 리듬(32s) → 1차 낚시(30s) → 찜질방 불가마(25s) → **3.3배속 앵콜 낚시(45s)**",
        "6대 낚싯대 멀티태스킹 · 가속되는 〈Bang Bus〉 음원으로 **쉴 틈 없는 압박감** 구현",
        "2주차 150초 프로토타입을 3주차에 **4스테이지 132초**로 압축·고도화"
      ],
      "images": [
        {
          "src": "assets/img/st_c2_seq.png",
          "w": 1718,
          "h": 787,
          "grow": 1,
          "credit": "손ㅇㅇ, 최종 발표 (3주차), 2026-12-10",
          "caption": "132초 전체 시퀀스와 단계별 속도·압박 배율 상승",
          "alt": "도입부부터 4스테이지, 3.3배속 종선 절단까지 시퀀스 도표"
        },
        {
          "src": "assets/img/st_c_game.png",
          "w": 1082,
          "h": 640,
          "grow": 1,
          "credit": "손ㅇㅇ, 게르마늄 뇌파썬캡 (최종), 2026",
          "caption": "축생도 갯바위 6대 동시 낚시 + 생체 전류 게이지",
          "alt": "갯바위 6대 낚시 게임플레이 화면"
        }
      ],
      "notes": "게임 구조는 132초 안에 쉼 없는 노동을 몰아넣는 방식으로 설계됐습니다. 도입부 홈쇼핑과 108시간 고속도로 주행을 거쳐 휴게소 리듬 게임으로 들어가고, 축생도 갯바위에서 낚싯대 여섯 대를 동시에 봅니다.\n\n찜질방에서 잠깐 기싸움을 벌인 뒤 마지막 4스테이지에서는 전날과 같은 낚시를 3.3배속으로 몰아붙입니다. 쉴수록 더 바빠지고, 음악과 속도가 가속되면서 플레이어는 말 그대로 쉬러 와서 과로하게 됩니다."
    },
    {
      "id": "ST_C3",
      "layout": "split",
      "section": 5,
      "kind": "research",
      "short": "C3 · 하이브리드 BCI 설계",
      "mediaW": 0.52,
      "kicker": "C · 손ㅇㅇ · Muse 2 + BrainFlow",
      "title": "역할 분리: 조작은 키보드, 뇌파는 효율 배율만",
      "points": [
        "실시간 EEG로 직접 조작하면 잡음 때문에 게임이 망가지는 문제를 **역할 분리**로 해결",
        "Muse 2(4ch) → BrainFlow(18초 보정) → 알파/베타 비율이 **효율 배율(×0.75~×2.00)**만 제어",
        "신호 이탈·포화나 장비 미연결 시 **×1.05 고정 폴백**으로 현장 시연 안정성 확보"
      ],
      "images": [
        {
          "src": "assets/img/st_c_muse.png",
          "w": 1860,
          "h": 1095,
          "credit": "손ㅇㅇ, 최종 발표 (3주차), 2026-12-10",
          "caption": "베타 우세(긴장 ×0.75) vs 알파 우세(이완 ×2.00) 실시간 배율 곡선",
          "alt": "Muse 2 알파 베타 비율과 실시간 효율 배율 그래프"
        }
      ],
      "notes": "기술적으로 아주 영리한 선택이 3주차 최종본에 들어갔습니다. 실제 Muse 2 뇌파 헤드셋과 BrainFlow를 연동했는데, 뇌파로 직접 낚싯대를 움직이게 하지 않고 역할을 나눴습니다.\n\n정확한 타이밍 조작은 키보드가 맡고, 뇌파의 알파·베타 비율은 점수와 어획 효율 배율(0.75배에서 2.00배)만 흔듭니다. 역설적이게도 긴장해서 베타파가 높으면 효율이 떨어지고, 내려놓고 이완해 알파파가 나와야 효율이 오릅니다. 장치가 끊기면 1.05배로 자동 전환돼 시연도 멈추지 않습니다."
    },
    {
      "id": "ST_C4",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "tone": "dark",
      "short": "C4 · 이중 결말과 풍자",
      "mediaW": 0.56,
      "mediaDir": "col",
      "kicker": "C · 손ㅇㅇ · 결말 구조",
      "title": "“끝내주게 쉬셨네요!” 직후 날아오는 적자 영수증",
      "points": [
        "1차 화면: 알파·베타·깜빡임을 집계한 **“한국인의 쉼 뇌파 보고서”** (실측/시뮬 자동 표기)",
        "직전 피날레에서 복귀 종선에 줄이 걸려 **낚싯대 6대 전량 유실(-120만 원)**",
        "2차 화면: 아무리 잘해도 **모든 판이 대규모 적자**로 끝나는 정산 영수증"
      ],
      "images": [
        {
          "src": "assets/img/st_c4_ending.png",
          "w": 1718,
          "h": 787,
          "grow": 3,
          "credit": "손ㅇㅇ, 최종 발표 (3주차), 2026-12-10",
          "caption": "이중 결말: 뇌파 보고서 칭찬 직후 이어지는 적자 정산 영수증",
          "alt": "뇌파 보고서와 적자 확정 영수증 비교 화면"
        },
        {
          "src": "assets/img/st_c4_lost.png",
          "w": 1280,
          "h": 560,
          "grow": 2,
          "credit": "손ㅇㅇ, 중간발표 업데이트 (2주차), 2026-12-03",
          "caption": "피날레: 복귀하는 종선에 낚싯대 6대가 끌려가는 장면",
          "alt": "배에 낚싯대 여섯 대가 전부 끌려가는 게임 화면"
        }
      ],
      "notes": "결말이 펀치라인입니다. 132초가 끝나기 직전 돌아오는 종선에 낚싯대 여섯 대가 전부 걸려 바다로 끌려갑니다. 그러고 나서 먼저 뜨는 화면은 “끝내주게 쉬셨네요!”라는 뇌파 보고서입니다. Muse 2 실측인지 키보드 시뮬레이션인지까지 자동으로 찍어 줍니다.\n\n그런데 ‘영수증 보기’를 누르면 뱃삯 12만 원에 낚싯대 배상금 120만 원이 붙어 모든 판이 대규모 적자로 끝납니다. 뇌파 데이터로 ‘완벽한 휴식’을 측정했다는 말과 실제 삶의 손실 사이의 간격을 정확히 겨냥합니다."
    },
    {
      "id": "ST_C4b",
      "layout": "compare",
      "section": 5,
      "kind": "concept",
      "tone": "dark",
      "short": "C4b · AI 협업과 기획 전환",
      "rowLabelW": 200,
      "kicker": "C · 손ㅇㅇ · AI 대화 진화 & 제작 선택",
      "title": "AI와 무엇을 논의하고 무엇을 바꿨는가",
      "columns": [
        {
          "head": "수용 · 활용",
          "sub": "기획 확장 및 시청각 구현"
        },
        {
          "head": "폐기 · 자체 결정",
          "sub": "핵심 메커니즘 전환"
        }
      ],
      "rows": [
        {
          "label": "서사·기획",
          "cells": [
            "〈고도를 기다리며〉·힐링게임 밈·게르마늄 썬캡 설정",
            "초기 ‘타인 뇌파 빙의’ 구상 폐기 → 본인 뇌파 오독으로 전환"
          ]
        },
        {
          "label": "조작·BCI",
          "cells": [
            "BrainFlow·Muse 2 비율을 실시간 효율 배율로 연결",
            "뇌파 직접 조작 배제 → 키보드 조작 + ×1.05 폴백 설계"
          ]
        },
        {
          "label": "시청각",
          "cells": [
            "홈쇼핑 입모양·음성·나레이션 TTS · 3D/캔버스 구현",
            "4스테이지 아케이드 템포·적자 영수증 결말 직접 설계"
          ]
        }
      ],
      "footnote": "1주 차 ‘AI와의 대화를 통한 기획 진화’ + 2·3주 차 발표 노트 기반 (별도 수용·거부 표는 미수록)",
      "notes": "손ㅇㅇ 학생은 박ㅇㅇ 학생처럼 2·3주 차에 별도의 수용·거부 목록표를 싣지는 않았지만, 1주 차 구상발표의 AI 협업 타임라인과 이후 제작 과정에서 뚜렷한 선택이 보입니다.\n\n1주 차에서는 AI와의 대화를 거치며 베케트의 〈고도를 기다리며〉와 동물의 숲 같은 힐링 게임 밈을 한국식 다대편성 낚시와 게르마늄 썬캡 세계관으로 엮어 냈습니다. 반면 처음에 떠올렸던 ‘타인의 뇌파에 빙의한다’는 설정은 버리고, 주인공 갑수 본인의 뇌파를 기기가 엉터리로 오독하는 방향으로 바꿨습니다.\n\n구현 단계에서는 홈쇼핑 영상의 입모양·음성 합성과 나레이션 TTS, 웹 프로토타입 제작에 AI를 적극 활용하면서도, 실제 조작은 잡음이 많은 뇌파에 그대로 맡기지 않고 키보드와 뇌파 배율을 분리하는 안정적인 구조로 직접 설계했습니다."
    },
    {
      "id": "ST_C5",
      "layout": "split",
      "section": 5,
      "kind": "art",
      "tone": "dark",
      "short": "C5 · HTML 실행 및 시연",
      "mediaW": 0.56,
      "kicker": "C · 손ㅇㅇ · 웹 실행 프로토타입",
      "title": "라이브 시연: 단일 HTML로 바로 실행하는 아케이드",
      "points": [
        "단일 파일(brainart-standalone.html)로 **오프라인 즉시 실행**",
        "발표 시연용으로 **사우나 생략 · 휴게소(12s)·1차(14s)·앵콜(18s)** 단축 적용",
        "조작: Space/Enter(넘기기·챔질) · D/F/J/K(휴게소) · W/S/C(낚시) · R(재시작)"
      ],
      "images": [
        {
          "src": "assets/img/st_c5_demo.png",
          "w": 1718,
          "h": 777,
          "credit": "손ㅇㅇ, 최종 발표 (3주차), 2026-12-10",
          "caption": "원본 발표 자료의 라이브 시연 플로우 (링크된 파일은 2분 이내 단축 시연판)",
          "alt": "단축키 0부터 4, 9, R 및 라이브 시연 플로우 안내"
        }
      ],
      "links": [
        {
          "label": "게임 실행하기 (2분 단축 시연판)",
          "url": "assets/demo/brainart-standalone.html",
          "kind": "web",
          "note": "사우나 제외 · 전 과정 ~1분"
        }
      ],
      "notes": "마지막으로 이 작업은 단일 HTML 파일로 묶여 있어 인터넷 없이도 브라우저에서 바로 돌아갑니다. 발표장에서 바로 시연해 볼 수 있게 사우나를 빼고 각 스테이지를 12~18초로 압축한 버전으로 준비했습니다. Space나 Enter로 도입부를 넘기고, 휴게소에서는 D·F·J·K, 낚시에서는 Space(챔질)·W(릴)·S(냉각)·C(카운터)로 조작합니다.\n\n이렇게 세 학생의 작업을 나란히 놓고 보면, 뇌파 없이 신경망 원리로 접근한 작업, 실제 공개 EEG 데이터를 물질적 흔적으로 번역한 작업, 그리고 실시간 헤드셋을 사회 풍자 게임으로 엮은 작업까지 세 갈래가 분명하게 보입니다. 발표는 여기서 마치겠습니다. 감사합니다."
    },
    {
      "id": "refs",
      "layout": "refs",
      "short": "참고 문헌",
      "title": "참고 문헌",
      "footnote": "슬라이드별 대표 문헌 1건씩 / 이미지 출처는 각 슬라이드 내 표기",
      "notes": "참고 문헌입니다. 장표마다 대표 문헌 한 건씩 정리했습니다."
    },
    {
      "id": "sec-apx",
      "layout": "section",
      "short": "부록",
      "title": "부록",
      "lead": "",
      "notes": "질문이 나오면 꺼낼 장표입니다. 본편에서 뺀 장표가 묶음 순서대로 들어 있습니다.",
      "section": 6
    },
    {
      "id": "O03",
      "layout": "sequence",
      "kind": "concept",
      "short": "오늘의 순서",
      "title": "오늘의 순서",
      "steps": [
        {
          "when": "1924 · 베르거",
          "label": "측정"
        },
        {
          "when": "1965 · 루시어",
          "label": "예술"
        },
        {
          "when": "1973 · 비달",
          "label": "인터페이스"
        },
        {
          "when": "오늘",
          "label": "계산 · AI"
        }
      ],
      "caution": [
        "‘예술이 과학에 영향을 줬다’가 아니라 ‘예술이 앞섰다’까지만. 루시어는 물리학자 듀언의 도움을 받았다"
      ],
      "notes": "오늘 순서입니다. 1924년에 사람의 뇌파가 처음 기록됩니다. 1965년에 그 뇌파로 음악을 만든 사람이 나옵니다. 1973년에는 뇌와 컴퓨터를 잇는다는 말이 논문에 처음 나옵니다. 예술이 기술 용어보다 8년 먼저였습니다.\n\n설명은 재는 법, 쓰는 법, 작품 순서로 하겠습니다. 용어를 먼저 알아야 작품을 볼 때 쓸 수 있어서입니다. 마지막이 오늘날의 계산하는 뇌, AI입니다.",
      "section": 6
    },
    {
      "id": "B01",
      "layout": "image",
      "section": 6,
      "kind": "concept",
      "tone": "paper",
      "short": "대뇌피질의 네 엽",
      "title": "대뇌피질의 네 엽",
      "caption": "전두엽 · 두정엽 · 측두엽 · 후두엽",
      "images": [
        {
          "src": "assets/img/b01-lobes-a.jpg",
          "w": 2250,
          "h": 1350,
          "credit": "Blausen.com staff (2014), “Medical gallery of Blausen Medical 2014”, WikiJournal of Medicine 1(2). CC BY 3.0",
          "alt": "옆에서 본 뇌. 네 엽을 색으로 구분한 입체 그림",
          "bg": "#fff"
        }
      ],
      "caution": [
        "‘뉴런 1000억 개’는 직접 센 값이 아니다. 측정값은 약 860억(Azevedo 외, 2009)",
        "그림의 Olfactory bulb(후각 망울)는 엽이 아니다",
        "엽별 기능은 교과서 수준의 요약이다. ‘전두엽 = 판단’ 식으로 일대일로 단정하지 않기"
      ],
      "notes": "대뇌를 옆에서 보면 네 개의 엽으로 나눕니다. 앞쪽 전두엽, 정수리 쪽 두정엽, 옆쪽 측두엽, 뒤쪽 후두엽입니다. 기능이 아니라 큰 주름, 곧 중심고랑과 외측고랑을 기준으로 나눈 구분입니다.\n\n대략 맡는 일은 이렇습니다. 전두엽은 계획과 판단, 그리고 몸을 움직이는 일입니다. 운동피질이 전두엽 맨 뒤쪽에 있습니다. 두정엽은 촉각 같은 몸의 감각과 공간을 파악하는 일입니다. 측두엽은 듣는 일, 말을 이해하는 일, 기억입니다. 후두엽은 보는 일입니다. 한 엽이 한 가지 일만 하는 것은 아니고, 대부분의 일에 여러 영역이 함께 씁니다.\n\n사람 뇌의 뉴런은 약 860억 개이고, 그 가운데 피질에 있는 것은 약 19%입니다. 머리 밖에서 뇌를 재는 장치들은 주로 이 피질 표층의 활동을 봅니다.\n\n뒤에서 알파파가 커진다고 할 때의 뒤통수가 후두엽입니다. 시각을 처리하는 곳입니다."
    },
    {
      "id": "S06",
      "layout": "split",
      "section": 6,
      "kind": "history",
      "short": "골상학",
      "imgSide": "left",
      "kicker": "프란츠 요제프 갈 (1758–1828)",
      "title": "골상학: 맞는 질문, 틀린 방법",
      "points": [
        "갈: 뇌는 마음의 기관이고, 능력마다 뇌에 자리가 있다",
        "그 자리가 크면 **두개골이 튀어나온다**고 믿었다 → 틀렸다",
        "‘기능은 피질의 특정 부위에 있다’는 질문은 살아남아 브로카(1861)로 이어진다"
      ],
      "footnote": "‘phrenology’는 갈이 지은 이름이 아니다. 1815년 T. I. M. 포스터가 만들고 슈푸르츠하임이 퍼뜨렸다.",
      "images": [
        {
          "src": "assets/img/s06-fowler-head.jpg",
          "w": 1181,
          "h": 1600,
          "credit": "Wellcome Collection (L0002360), CC BY 4.0",
          "caption": "L. N. Fowler의 도자기 골상학 두상 — 갈의 체계가 아닌 후대 대중 골상학",
          "alt": "L. N. Fowler의 도자기 골상학 두상 — 갈의 체계가 아닌 후대 대중 골상학"
        },
        {
          "src": "assets/img/s06-chart-1862.jpg",
          "w": 1093,
          "h": 1600,
          "credit": "Library of Congress, 1862. Public domain",
          "caption": "골상학 도표 석판화, 1862",
          "alt": "골상학 도표 석판화, 1862"
        }
      ],
      "mediaDir": "row",
      "caution": [
        "번호 붙은 골상학 두상은 갈의 원래 체계가 아니라 Fowler 형제 계열의 후대 산물"
      ],
      "notes": "19세기 초 빈의 의사 프란츠 요제프 갈은 아주 현대적으로 들리는 주장을 했습니다. 뇌가 마음의 기관이고, 마음은 여러 독립된 능력으로 이루어져 있으며, 각 능력은 뇌의 서로 다른 자리에 있다는 것이죠. 문제는 그다음 단계였습니다. 어떤 능력이 발달하면 그 자리의 뇌가 커지고, 그래서 두개골이 튀어나온다고 본 겁니다. 그래서 머리를 손으로 더듬어 성격을 읽는 '골상학'이 생겼습니다.\n\n재미있는 점은 갈 자신은 'phrenology'라는 말을 좋아하지 않았다는 것입니다. 그는 자기 이론을 '기관학(organology)'이나 '두개론(Schädellehre)'이라고 불렀고, 'phrenology'는 1815년 영국 의사 포스터가 만든 말을 제자 슈푸르츠하임이 널리 퍼뜨린 것입니다. 2018년 옥스퍼드 연구진은 UK Biobank의 MRI 수천 건으로 두피 곡률과 생활 특성의 관계를 실제로 검증했는데, 골상학의 기본 주장을 뒷받침하는 근거는 하나도 나오지 않았습니다.\n\n그럼에도 '기능이 피질의 특정 부위에 있다'는 질문 자체는 살아남았고, 40여 년 뒤 브로카가 그 질문에 처음으로 제대로 된 증거를 내놓습니다."
    },
    {
      "id": "S07",
      "layout": "split",
      "section": 6,
      "kind": "history",
      "short": "브로카, ‘탄’이라고만 말한 남자",
      "mediaW": 0.5,
      "kicker": "폴 브로카 · 파리 비세트르 병원",
      "year": "1861",
      "title": "‘탄’이라고만 말한 환자",
      "images": [
        {
          "src": "assets/img/s07-leborgne-brain.jpg",
          "w": 1280,
          "h": 1600,
          "credit": "사진: Selbymay, 2021, CC BY-SA 4.0 (Wikimedia Commons)",
          "caption": "르보른의 뇌, 소르본 대학 소장 표본",
          "alt": "르보른의 뇌, 소르본 대학 소장 표본"
        },
        {
          "src": "assets/img/s07-brodmann.jpg",
          "w": 1600,
          "h": 948,
          "credit": "OpenStax, Anatomy & Physiology (2016), Fig. 13.7, CC BY 4.0",
          "caption": "1909년 브로드만 지도 위의 주요 영역",
          "alt": "브로드만 1909년 지도 위의 주요 영역"
        }
      ],
      "caution": [
        "르보른의 뇌는 ‘뒤퓌트랑 박물관 전시 중’이 아니다(박물관은 2016년 폐관, 소르본 대학 소장)",
        "사인(매독 등)은 확정된 것이 아니므로 말하지 않기"
      ],
      "notes": "1861년 4월 11일, 파리 비세트르 병원의 외과의 폴 브로카는 다리 괴저로 일반 병동에 옮겨진 50세 환자를 봅니다. 이 환자는 21년 동안 병원에 있었고, 무슨 질문을 받아도 'tan'이라는 한 음절만 반복했습니다. 그래서 병원에서는 그를 '탄'이라고 불렀죠. 그는 엿새 뒤인 4월 17일 오전 11시에 숨졌고, 브로카는 부검에서 왼쪽 전두엽 아래쪽의 손상을 확인합니다.\n\n13년 뒤 독일의 26세 의사 베르니케는 반대 유형, 즉 말은 술술 하지만 남의 말을 이해하지 못하는 환자들을 왼쪽 측두엽 손상과 연결합니다."
    },
    {
      "id": "S08",
      "layout": "image",
      "section": 6,
      "kind": "history",
      "short": "펜필드의 호문쿨루스",
      "kicker": "와일더 펜필드 · 1937 · 1950",
      "title": "호문쿨루스",
      "images": [
        {
          "src": "assets/img/b02-homunculus-a.jpg",
          "w": 3390,
          "h": 1900,
          "credit": "Penfield & Rasmussen, The Cerebral Cortex of Man (Macmillan, 1950). Schott (1993), J Neurol Neurosurg Psychiatry 56:329–333, Fig. 2에서 재수록",
          "alt": "피질 단면을 따라 그린 감각(왼쪽)과 운동(오른쪽) 호문쿨루스",
          "bg": "#fff"
        }
      ],
      "caution": [
        "‘펜필드가 그렸다’가 아니라 구상은 펜필드, 그림은 캔틀리(Mrs H. P. Cantlie). ‘호텐스’라는 이름과 맥길 의학 일러스트레이터라는 설명은 보도자료에서만 확인했다"
      ],
      "notes": "피질의 어느 자리가 몸의 어느 부분을 맡는지 그린 지도입니다. 몬트리올의 신경외과 의사 와일더 펜필드는 뇌전증 수술 때 환자를 깨워 둔 채 피질의 여러 지점을 약한 전류로 자극하고 반응을 기록했습니다. 그 결과를 1937년 논문에서 작은 사람, 호문쿨루스로 그렸습니다. 그림은 일러스트레이터 캔틀리가 그렸습니다. 화면의 그림은 1950년 책에 실린 것입니다. 피질의 단면을 따라 왼쪽에 감각, 오른쪽에 운동을 나눠 그렸습니다.\n\n손, 입술, 혀가 큰 것은 그 부위를 맡는 피질 면적이 넓어서입니다.\n\n뒤에서 생각으로 로봇팔을 움직이는 기술이 나옵니다. 그때 전극을 어디에 둘지 정하는 근거가 이 지도입니다.",
      "tone": "paper",
      "caption": "피질 위의 몸 지도"
    },
    {
      "id": "B03",
      "layout": "image",
      "section": 6,
      "kind": "concept",
      "tone": "paper",
      "short": "방추상 얼굴 영역 (FFA)",
      "kicker": "캔위셔 · 맥더못 · 천 · 1997",
      "title": "방추상 얼굴 영역 (FFA)",
      "caption": "얼굴 > 사물 · 15명 중 12명",
      "images": [
        {
          "src": "assets/img/b03-ffa.jpg",
          "w": 1759,
          "h": 1461,
          "credit": "Kanwisher, McDermott & Chun (1997), J Neurosci 17(11):4302–4311, Fig. 1–2. © 1997 Society for Neuroscience",
          "alt": "얼굴을 볼 때 더 활성화되는 방추회 영역의 fMRI 그림과 열두 명의 결과",
          "bg": "#fff"
        }
      ],
      "caution": [
        "이 영역이 얼굴 전용인지는 논쟁이 있다. Gauthier 등(1999, 2000)은 얼굴이 아니라 숙련된 대상 구분에 반응한다고 본다",
        "좌우 쏠림은 사람마다 다르다. 논문은 대부분 오른쪽 방추회에서 나왔다고 적는다"
      ],
      "notes": "피질의 한 영역이 한 가지 일에 특히 반응하는 예입니다. 1997년 낸시 캔위셔 연구진은 fMRI로 사람들에게 얼굴 사진과 사물 사진을 번갈아 보여 줬습니다. 15명 가운데 12명에서, 측두엽 아래쪽 방추회의 한 영역이 사물보다 얼굴을 볼 때 더 크게 활성화됐습니다. 이 영역에 fusiform face area, FFA라는 이름을 붙였습니다. 대부분 오른쪽 반구에서 나왔습니다.\n\n이 근처가 손상되면 얼굴을 알아보지 못하는 안면실인증이 생길 수 있습니다.\n\n이 영역이 얼굴 전용인지, 익숙한 대상을 세밀하게 구분할 때 쓰이는 곳인지는 지금도 논쟁이 있습니다. 이 얼굴 영역은 뒤에서 AI 뇌 모형을 볼 때 다시 나옵니다."
    },
    {
      "id": "B04",
      "layout": "split",
      "section": 6,
      "kind": "concept",
      "short": "V1 이후의 시각 영역",
      "kicker": "Felleman · Van Essen · 1991",
      "title": "V1 이후의 시각 영역",
      "images": [
        {
          "src": "assets/img/b04-visual-cortices.png",
          "w": 725,
          "h": 592,
          "credit": "강사 제공 이미지. 원출처 확인 못 함",
          "caption": "사람 · 시각 영역의 위치",
          "alt": "사람 뇌 옆모습과 안쪽 단면에 V1, V2, V3, V4, V5 등 시각 영역을 색으로 표시한 그림",
          "bg": "#fff",
          "maxUp": 1,
          "grow": 1.25
        },
        {
          "src": "assets/img/b04-visual-hierarchy-hc.jpg",
          "w": 1875,
          "h": 2195,
          "credit": "Felleman & Van Essen (1991), Cerebral Cortex 1(1):1–47, Fig. 4 (스캔본의 대비를 높임)",
          "alt": "원숭이 시각 영역들의 위계와 연결을 그린 도식",
          "bg": "#fff",
          "caption": "마카크 원숭이 · 영역 사이의 연결",
          "grow": 1
        }
      ],
      "caution": [
        "오른쪽 그림은 사람이 아니라 마카크 원숭이의 시각 영역이다",
        "보고된 연결은 305개이고, 그림에 그려진 선은 187개다(그림 설명)",
        "원 논문 그림은 색이 있지만 구한 스캔은 흑백이다",
        "그림 맨 아래 RGC가 망막, LGN이 시상의 중계 지점, 그 위 V1이 일차 시각피질, 맨 위 HC가 해마",
        "왼쪽 그림의 원출처를 확인하지 못했다. 영역 옆의 기능 설명(V4 색과 형태, V5 움직임 등)은 단순화한 것"
      ],
      "notes": "시각 정보가 뇌로 들어간 뒤의 길입니다. 왼쪽 그림은 사람의 뇌입니다. 눈에서 들어온 신호는 시상의 LGN을 거쳐 뒤통수의 일차 시각피질 V1에 닿습니다. 그 둘레로 V2, V3, V4, V5 같은 영역이 이어집니다. 움직임, 형태, 색처럼 맡는 일이 조금씩 다르다고 알려져 있습니다.\n\nV1은 시작점입니다. 오른쪽 그림은 1991년 펠먼과 밴 에센이 마카크 원숭이의 시각 영역을 정리한 것입니다. 맨 아래가 망막과 LGN, 그 위가 V1이고, 위로 올라가며 영역이 갈라집니다. 시각과 관련된 영역이 32개이고, 그 사이에 보고된 연결이 305개입니다. 가능한 연결의 31%입니다. 대부분 양방향입니다. 피질 안에서만 10단계이고, 망막에서 맨 위 해마까지 치면 14단계입니다.\n\n본다는 일 하나에 이만큼의 영역이 얽혀 있습니다. 한 영역이 한 가지 일을 한다는 그림만으로는 부족하다는 뜻입니다.",
      "mediaW": 0.76,
      "mediaDir": "row",
      "points": [
        "영역 32개 · 연결 305개"
      ]
    },
    {
      "id": "S13",
      "layout": "image",
      "section": 6,
      "kind": "history",
      "tone": "paper",
      "short": "카할의 뉴런",
      "kicker": "산티아고 라몬 이 카할 · 1900년경",
      "title": "카할의 뉴런",
      "images": [
        {
          "src": "assets/img/s13-cajal-purkinje.jpg",
          "w": 1125,
          "h": 1600,
          "credit": "Santiago Ramón y Cajal, c. 1900. Instituto Cajal (CSIC), Public domain",
          "alt": "카할, 사람 소뇌의 푸르키니에 뉴런",
          "bg": "#fff"
        }
      ],
      "caution": [
        "골지 염색은 ‘1873년 발명’으로 단정하지 말고 ‘1870년대’"
      ],
      "notes": "뉴런이 나무처럼 생겼다는 것을 우리는 어떻게 알게 됐을까요? 이탈리아의 카밀로 골지가 개발한 '검은 반응'이라는 질산은 염색법 덕분입니다. 이 염색은 신기하게도 조직 속 뉴런 중 일부만 골라 통째로 까맣게 물들여서, 가지 하나하나까지 보이게 해 줍니다. 스페인의 산티아고 라몬 이 카할은 원래 화가가 되고 싶었던 사람인데, 이 염색으로 본 것을 수천 장의 정밀한 그림으로 남겼습니다.\n\n그리고 그 그림을 근거로 뉴런은 서로 이어진 그물이 아니라 각각 떨어진 독립 단위라고 주장합니다. 이것이 뉴런설입니다. 1906년 두 사람은 노벨상을 함께 받는데, 골지는 수상 강연 첫 문장에서 '나는 언제나 뉴런설에 반대해 왔다'고 말합니다. 같은 상을 받은 두 사람이 정반대의 주장을 한 셈이죠. 결국 시간은 카할 편이었습니다.",
      "caption": "사람 소뇌의 푸르키니에 뉴런"
    },
    {
      "id": "S09",
      "layout": "split",
      "section": 6,
      "kind": "history",
      "short": "갈바니, 동물 전기",
      "mediaW": 0.54,
      "kicker": "루이지 갈바니",
      "year": "1791",
      "title": "동물 전기",
      "images": [
        {
          "src": "assets/img/s09-galvani-tab1.jpg",
          "w": 1600,
          "h": 1150,
          "credit": "Luigi Galvani, De viribus electricitatis in motu musculari, 1791, Tab. I. Public domain",
          "caption": "1791년 논문의 첫 그림",
          "alt": "1791년 논문의 첫 도판: 기전기와 개구리 다리 실험대"
        }
      ],
      "caution": [
        "‘1791년에 발견’이 아니라 1780년부터 실험, 1791년은 발표한 해",
        "‘볼타가 이기고 갈바니가 틀렸다’는 단순화 피하기"
      ],
      "notes": "몸이 전기를 쓴다는 사실부터 봅니다. 1780년대 볼로냐의 해부학자 루이지 갈바니는 개구리 다리를 가지고 실험하다가, 멀리 있는 정전기 발생기에서 불꽃이 튈 때 해부된 개구리 다리가 움찔하는 것을 봅니다. 실험은 1780년부터 10년 넘게 이어졌고, 1791년 근육과 신경 속에 고유한 '동물 전기'가 있다는 논문을 발표합니다."
    },
    {
      "id": "S10",
      "layout": "image",
      "section": 6,
      "kind": "history",
      "tone": "paper",
      "short": "알디니의 시체 실험 (1803)",
      "kicker": "조반니 알디니 · 1803",
      "title": "시체에 흘린 전기",
      "caption": "1804년 책의 그림",
      "images": [
        {
          "src": "assets/img/s10-aldini-1804.jpg",
          "w": 1600,
          "h": 1250,
          "credit": "Giovanni Aldini, Essai théorique et expérimental sur le galvanisme, 1804. Wellcome Collection, CC BY 4.0",
          "alt": "시신과 잘린 머리에 전지를 연결하는 실험을 그린 동판화",
          "bg": "#fff"
        }
      ],
      "caution": [
        "런던 실험은 1803년 1월이다. ‘1810년대’가 아니다",
        "화면의 도판은 1804년 책에 실린 것이다. 1803년 런던 실험 장면을 그린 그림이라고 말하지 않기",
        "메리 셸리가 이 실험을 직접 봤다는 증거는 없다(당시 다섯 살). 『프랑켄슈타인』 초판은 1818년이고, ‘갈바니즘’이라는 말은 1831년판 서문에 나온다",
        "실험 장소는 ‘뉴게이트 안’이 아니라 근처의 집"
      ],
      "notes": "갈바니가 죽은 뒤, 조카 조반니 알디니가 동물 전기를 알리는 순회 시연에 나섭니다. 가장 유명한 것이 1803년 1월 런던의 실험입니다. 교수형을 당한 조지 포스터의 시신에 외과 의사들 앞에서 전지를 연결했습니다. 알디니 자신의 기록에 따르면 입과 귀에 전극을 대자 턱이 떨리고, 주변 근육이 뒤틀리고, 왼쪽 눈이 떠졌습니다. 구경꾼 가운데 일부는 시신이 되살아나는 줄 알았다고 합니다.\n\n화면은 알디니가 1804년에 낸 책의 도판입니다.\n\n메리 셸리의 『프랑켄슈타인』이 1818년에 나옵니다. 셸리는 1831년판 서문에서, 시체를 되살릴 수 있을지도 모른다는 생각에 갈바니즘이 징후를 보여 주었다고 썼습니다. 셸리가 이 실험을 직접 봤다는 증거는 없습니다."
    },
    {
      "id": "S11",
      "layout": "split",
      "section": 6,
      "kind": "concept",
      "short": "뉴런 · 활동전위 · 시냅스",
      "mediaW": 0.5,
      "title": "뉴런 · 활동전위 · 시냅스",
      "points": [
        "가지돌기(입력) → 세포체 → 축삭(출력)",
        "**활동전위**: 1ms 남짓 지나가는 전압 스파이크",
        "**시냅스**: 신경전달물질이 다음 뉴런에 작은 전압 변화를 만든다",
        "EEG가 주로 재는 것은 스파이크가 아니라, 느린 시냅스 전류의 합"
      ],
      "images": [
        {
          "src": "assets/img/s11-neuron.jpg",
          "w": 1600,
          "h": 1032,
          "credit": "BruceBlaus / Blausen Medical, CC BY 3.0",
          "alt": "다극 뉴런 구조 도식",
          "grow": 3
        },
        {
          "src": "assets/img/s11-action-potential.svg",
          "w": 491,
          "h": 485,
          "credit": "Chris 73, Diberri, tiZom, CC BY-SA 3.0 (Wikimedia Commons)",
          "caption": "활동전위의 시간 경과",
          "alt": "활동전위의 시간 경과",
          "grow": 2,
          "bg": "#fff",
          "maxUp": 0.8
        }
      ],
      "mediaDir": "col",
      "notes": "갈바니가 본 '동물 전기'의 정체를 수식으로 설명한 것은 1952년 영국의 호지킨과 헉슬리입니다. 오징어의 굵은 축삭에 전극을 넣고, 막을 통과하는 나트륨과 칼륨 이온의 흐름이 활동전위라는 짧은 전압 스파이크를 만든다는 것을 보였고, 이 연구로 1963년 노벨상을 받습니다. 뉴런은 가지돌기로 신호를 받고, 세포체에서 합치고, 축삭으로 스파이크를 내보냅니다.\n\n축삭 끝인 시냅스에서는 전기가 화학으로 바뀌어 신경전달물질이 방출되고, 받는 쪽 뉴런에 시냅스후 전위라는 작은 전압 변화가 생깁니다. 두피 EEG가 주로 재는 것은 빠른 스파이크가 아니라 이 느리고 넓게 퍼지는 시냅스 전류의 합입니다."
    },
    {
      "id": "S20",
      "layout": "split",
      "section": 6,
      "kind": "history",
      "short": "에이드리언·매슈스, 확성기로 들은 뇌파",
      "mediaW": 0.5,
      "kicker": "에이드리언 · 매슈스",
      "year": "1934",
      "title": "확성기로 들은 뇌파",
      "images": [
        {
          "src": "assets/img/s20-berger-rhythm-fig.jpg",
          "w": 1474,
          "h": 1600,
          "credit": "Adrian & Matthews, 'The Berger rhythm', Brain 57:355–385 (1934), Fig. 1–2 (스캔: Backyard Brains)",
          "caption": "Shut: 눈 감음 · Open: 눈 뜸",
          "alt": "눈을 감으면(Shut) 나타나고 뜨면(Open) 사라지는 리듬"
        }
      ],
      "mediaDir": "row",
      "caution": [
        "시연은 1935년이 아니라 1934년 5월 12일",
        "‘최초의 뇌파 음악’이 아니라 ‘뇌파를 소리로 들은 최초 기록’"
      ],
      "notes": "베르거의 발견은 독일에서 거의 무시당했습니다. 이를 뒤집은 사람이 1932년 노벨상을 받은 케임브리지의 생리학자 에드거 에이드리언과 동료 브라이언 매슈스입니다. 두 사람은 1934년 베르거의 실험을 재현했고, 그해 5월 12일 생리학회 모임에서 공개 시연을 하며 공을 베르거에게 돌렸습니다. 같은 해 논문 「The Berger rhythm」에 이런 문장이 있습니다.\n\n리듬이 초당 10회밖에 안 되지만, 나팔형 확성기를 쓰면 '보는 것뿐 아니라 들을 수도 있어 편리하다'는 겁니다. 실제로 둘 중 한 명은 어두운 방에서 자기 머리의 리듬을 확성기로 들으면서 눈을 떴다 감았다 했고, 눈을 뜨는 순간 소리가 멎는 걸 들었습니다. 데이터를 소리로 바꿔 듣는 것을 소니피케이션(sonification)이라고 합니다. 과학 도구로서의 소니피케이션이 뇌파 연구의 첫해부터 있었습니다.\n\n이 소리는 뒤에서 볼 루시어의 작품에 다시 나옵니다. 다음은 뇌를 재는 두 가지 장치입니다."
    },
    {
      "id": "S12",
      "layout": "split",
      "section": 6,
      "kind": "concept",
      "short": "왜 측정이 되나",
      "mediaW": 0.47,
      "title": "EEG와 fMRI의 측정 원리",
      "points": [
        "**EEG** — 피질의 피라미드 뉴런이 표면에 수직으로 나란히 서 있어, 함께 활동하면 전류가 더해진다",
        "그래도 꽤 넓은 피질이 동시에 움직여야 두피에서 잡힌다",
        "**fMRI** — 뉴런이 아니라 혈류와 산소의 변화를 잰다. 몇 초 늦다"
      ],
      "images": [
        {
          "src": "assets/img/s12-hagen-fig1.jpg",
          "w": 738,
          "h": 528,
          "credit": "Hagen, Næss, Ness & Einevoll, Front. Neuroinform. 12:92 (2018), Fig. 1, CC BY 4.0",
          "caption": "두피·두개골·피질 단면과 전극의 위치",
          "alt": "두피·두개골·피질 단면과 전극의 위치",
          "grow": 3
        },
        {
          "src": "assets/img/s12-hagen-fig2.jpg",
          "w": 959,
          "h": 701,
          "credit": "Hagen et al. (2018), Fig. 2, CC BY 4.0",
          "caption": "피라미드 뉴런의 전류 쌍극자와 두피 EEG",
          "alt": "피라미드 뉴런의 전류 쌍극자와 두피 EEG",
          "grow": 2.4
        }
      ],
      "mediaDir": "col",
      "caution": [
        "‘뉴런 수만 개면 잡힌다’는 과소 추정. 전극 하나가 보는 조직에는 대략 1천만~10억 개의 뉴런",
        "‘EEG는 발화(스파이크)를 잰다’, ‘fMRI는 뉴런 활동을 직접 찍는다’는 둘 다 흔한 오해"
      ],
      "notes": "뉴런 하나가 내는 전기는 너무 작아서 두개골 밖에서는 절대 보이지 않습니다. 그런데도 EEG가 되는 이유는 피질의 구조 때문입니다. 피질의 피라미드 뉴런은 긴 가지돌기를 표면 쪽으로 뻗은 채 나무처럼 나란히 서 있습니다. 그래서 이 뉴런들이 동시에 시냅스 입력을 받으면, 각각의 작은 전류가 같은 방향으로 더해집니다. 반대로 빠른 스파이크는 시간이 조금만 어긋나도 서로 상쇄되기 쉬워서, 두피 EEG는 주로 느린 시냅스 전류의 합을 봅니다.\n\n뇌전증 환자에게 두피 전극과 뇌 안 전극을 동시에 붙인 연구에서는 피질 면적 10 cm² 이상이 함께 활동한 경우의 90%가 두피에 잡혔고, 6 cm² 미만은 한 번도 잡히지 않았습니다. 전극 하나가 듣는 조직에는 대략 천만에서 십억 개의 뉴런이 있다는 추정도 있습니다.\n\nfMRI는 전혀 다른 원리입니다. 뉴런이 일하면 몇 초 뒤 그 부위로 산소가 많은 피가 몰리고, fMRI는 그 변화를 잽니다. 그러니 EEG는 빠르지만 흐릿하고, fMRI는 선명하지만 느립니다. BCI가 무엇을 골라 쓰는지는 이 차이에서 결정됩니다."
    },
    {
      "id": "S28",
      "layout": "image",
      "section": 6,
      "kind": "image",
      "short": "재스퍼의 연하장 (1938)",
      "kicker": "허버트 재스퍼 → 한스 베르거",
      "title": "1938년의 연하장: 뇌파로 보낸 인사",
      "caption": "“wishing you a pleasant Yuletide…”",
      "images": [
        {
          "src": "assets/img/s28-jasper-1938.jpg",
          "w": 1096,
          "h": 478,
          "credit": "Wolpaw & Wolpaw (2012), Brain–Computer Interfaces: Principles and Practice (OUP), p. 3, Fig. 1.1. © Photo Deutsches Museum, Munich",
          "alt": "머리에서 나온 뇌파 선이 손글씨 인사말로 이어지는 그림",
          "maxUp": 1
        }
      ],
      "caution": [
        "책 페이지 스캔에서 그림만 잘라 확대한 것이라 해상도가 낮다"
      ],
      "notes": "BCI 이야기를 연하장 한 장으로 시작합니다.\n\n1938년, 젊은 북미 신경과학자 허버트 재스퍼가 한스 베르거에게 연말 인사를 보냅니다. 그림을 보면 머리에서 나온 뇌파 선이 그대로 글씨가 됩니다. \"wishing you a pleasant Yuletide\", 즐거운 성탄을 빈다는 인사말입니다.\n\n1938년 독일 정부가 베르거의 실험실을 닫고 그를 은퇴시켰습니다. 연구가 막 국제적으로 인정받기 시작한 때였습니다.\n\n월포 부부는 2012년 BCI 교과서 첫 쪽에 이 그림을 싣고, 이것이 지금 우리가 뇌-컴퓨터 인터페이스라고 부르는 것을 일찍이 그려 보인 그림이라고 소개합니다. 뇌파가 소통의 수단이 될 수 있다는 상상입니다.\n\n이 상상에 이름이 붙는 것은 35년 뒤입니다. 1973년 UCLA의 자크 비달이 논문에서 뇌-컴퓨터 인터페이스, BCI라는 말을 처음 씁니다."
    },
    {
      "id": "B05",
      "layout": "image",
      "section": 6,
      "kind": "concept",
      "tone": "paper",
      "short": "색이 처리되는 경로",
      "title": "색이 처리되는 경로",
      "caption": "망막 → LGN → V1 → V2 → V4",
      "images": [
        {
          "src": "assets/img/b05-color-pathway.png",
          "w": 1325,
          "h": 1228,
          "credit": "강사 제공 이미지. 원출처 확인 못 함",
          "alt": "눈의 망막에서 LGN, V1, V2, V4로 이어지는 경로와 단계마다 처리되는 색 정보를 그린 도식",
          "bg": "#fff"
        }
      ],
      "caution": [
        "이 그림의 원출처를 확인하지 못했다. 망막에 전극 배열(Electrode array)이 그려져 있어, 망막 전기 자극으로 색을 전달하는 연구의 그림으로 보인다",
        "단계별 설명은 그림에 적힌 말(Chromatic opponency, Chromatic contrast, Hue, Color constancy)을 옮긴 것이다"
      ],
      "notes": "시각 가운데 색 하나만 따라가 본 그림입니다. 빛이 눈으로 들어와 망막에 닿습니다. 망막의 원뿔세포 세 종류가 서로 다른 파장에 반응합니다. 그림의 A입니다.\n\n신호는 시상의 LGN으로 갑니다. 여기서는 빨강 대 초록, 파랑 대 노랑처럼 맞서는 쌍으로 색을 나눕니다. 그림의 B와 E입니다. 그다음이 뒤통수의 V1이고, 색의 대비를 처리합니다. V2에서 색상이 갈리고, V4는 조명이 바뀌어도 같은 색으로 보이게 하는 색 항상성과 이어집니다.\n\n그림 왼쪽 망막에는 전극 배열이 그려져 있습니다. 망막을 전기로 자극해 시각을 전달하려는 장치입니다. 뇌에서 신호를 읽는 것과 반대 방향의 인터페이스입니다.\n\n색 하나에도 이만큼의 단계가 있습니다. 다음 장은 V1 이후의 영역 전체입니다."
    },
    {
      "id": "S35",
      "layout": "compare",
      "section": 6,
      "kind": "concept",
      "short": "BCI의 세 패러다임",
      "rowLabelW": 230,
      "title": "BCI의 세 패러다임",
      "columns": [
        {
          "head": "능동형",
          "sub": "active"
        },
        {
          "head": "반응형",
          "sub": "reactive"
        },
        {
          "head": "수동형",
          "sub": "passive"
        }
      ],
      "rows": [
        {
          "label": "사용자가 하는 일",
          "cells": [
            "움직임 상상",
            "깜빡이는 자극 응시",
            "없음"
          ]
        }
      ],
      "notes": "BCI는 사용자가 신호를 어떻게 만드는가에 따라 세 갈래로 나눕니다. 손을 움직이는 상상처럼 내가 스스로 뇌 활동을 만들어 내면 능동형입니다. 깜빡이는 글자나 빛 같은 바깥 자극이 뇌 반응을 일으키고 나는 어디에 주의를 둘지만 정하면 반응형입니다. 깜빡이는 글자판을 바라보며 글자를 고르는 뇌파 타자기가 여기에 속합니다. 베를린 공대의 Zander와 Kothe는 여기에 세 번째, 수동형을 더했습니다. 사용자가 무언가를 조종하려 하지 않아도, 지금 집중하고 있는지, 놀랐는지, 지쳤는지 같은 상태를 읽어 컴퓨터가 알아서 반응을 바꾸는 것이지요.\n\n이 세 갈래는 뒤에서 작품을 볼 때 다시 씁니다."
    },
    {
      "id": "S15",
      "layout": "split",
      "section": 6,
      "kind": "concept",
      "short": "뉴로하이프",
      "mediaW": 0.44,
      "title": "뉴로하이프",
      "points": [
        "**뉴로마케팅**",
        "**뉴로에스테틱스**",
        "**Neuralink**"
      ],
      "footnote": "공통점: 실제 연구 성과와 마케팅 언어 사이의 간격.",
      "images": [
        {
          "src": "assets/img/s15-mindwave.jpg",
          "w": 1600,
          "h": 900,
          "credit": "사진: I G (Flickr), 2015, CC BY 2.0",
          "caption": "소비자용 EEG 헤드셋 NeuroSky MindWave",
          "alt": "소비자용 EEG 헤드셋 NeuroSky MindWave",
          "grow": 2
        },
        {
          "src": "assets/img/s15-neuralink-robot.jpg",
          "w": 1200,
          "h": 1600,
          "credit": "사진: Leijurv, 2020-08-28, CC BY-SA 4.0 (Wikimedia Commons)",
          "caption": "뉴럴링크 수술 로봇(2020년 공개 행사)",
          "alt": "뉴럴링크 수술 로봇(2020년 공개 행사)",
          "grow": 3
        }
      ],
      "mediaDir": "col",
      "caution": [
        "뉴로에스테틱스를 ‘1999년에 처음 썼다’고 단정하지 않기",
        "뉴럴링크의 최신 환자 수는 강의 전에 따로 확인"
      ],
      "notes": "'뇌가 곧 나'라는 믿음이 시장으로 가면 뉴로하이프가 됩니다. 뉴로마케팅은 fMRI로 소비자가 진짜 원하는 것을 읽겠다고 내세웠습니다. 행동경제학자 댄 아리엘리와 신경과학자 그레고리 번스는 2010년 『Nature Reviews Neuroscience』 리뷰에서 이 분야의 가능성과 과장을 함께 정리했습니다. 예술 쪽에서는 시각신경과학자 세미르 제키가 '뉴로에스테틱스'라는 말을 만들고 미술을 시각 뇌의 원리로 설명하려 했습니다.\n\n그리고 뉴럴링크가 있습니다. 2024년 1월 첫 이식 수술을 했고, 3월에는 사지마비 환자 놀런드 아보가 생각만으로 커서를 움직여 체스를 두는 장면이 생중계됐습니다. 실제 성과는 분명히 있지만, 그 성과를 둘러싼 말이 성과보다 훨씬 크게 부풀려지곤 합니다."
    },
    {
      "id": "H09",
      "layout": "split",
      "section": 6,
      "kind": "concept",
      "short": "공포탄 한 자루",
      "kicker": "이진준 · Happy New Year",
      "title": "Firing Squad",
      "notes": "신호를 합치고 출처를 기록하지 않는 이 구조는 총살 집행대 이야기와 닮았습니다. 다섯 명이 총을 쏘는데 한 자루에는 공포탄이 들어 있고 누가 그 총을 받았는지 아무도 모릅니다. 각자 자기는 죽이지 않았을 수도 있다고 생각할 수 있어서 책임이 집단에 흩어집니다. 목격자가 많을수록 아무도 나서지 않는 방관자 효과와 같은 구조입니다. 화면으로 재난을 보는 상황도 비슷합니다.\n\n왜 하필 불꽃인지도 여기에 이어집니다. 불꽃은 화약에서 나왔고 축제의 상징이면서 동시에 폭발입니다. 작품의 소리도 불꽃놀이 소리가 아니라 먼 폭발음을 썼습니다. 관객들은 처음에 총소리나 대포 소리로 들었고 화면의 불꽃을 본 뒤에야 불꽃 소리로 받아들였다고 했습니다.",
      "tone": "dark",
      "quote": {
        "text": "“Five men with rifles, four of them loaded with bullets and one loaded with powder, neither of the men [knowing] who [has] the blank gun.”",
        "ko": "소총을 든 다섯 사람. 네 자루에는 실탄이, 한 자루에는 화약만 들어 있다. 누가 공포탄 총을 들었는지는 아무도 모른다.",
        "by": "Cutler (2002), Cleveland State Law Review 50"
      },
      "caution": [
        "인용문은 Happy New Year 논문(Leonardo 투고 원고, 심사 중)이 Cutler(2002)에서 옮긴 것. 대괄호는 논문의 표기 그대로"
      ]
    },
    {
      "id": "H07",
      "layout": "split",
      "section": 6,
      "kind": "research",
      "short": "불꽃 발생 논리",
      "mediaW": 0.5,
      "kicker": "이진준 · Happy New Year",
      "title": "불꽃 발생 논리",
      "images": [
        {
          "src": "assets/img/w-hny-logic.png",
          "w": 2048,
          "h": 1965,
          "credit": "Fig. 6, Choi, Kim & Lee (under review)",
          "alt": "위: OR 논리 도식. 아래: 두 참여자의 알파/베타 비율과 문턱, 불꽃 발생 시점",
          "bg": "#fff"
        }
      ],
      "caution": [
        "문턱값은 6인 파일럿으로 정했다(논문)",
        "불꽃의 이중성: 논문 ‘The Diffusion of Responsibility’ 절. 기원 연대 같은 세부는 말하지 않아도 된다"
      ],
      "notes": "이 신호를 불꽃으로 바꾸는 논리입니다. OR 조건, 곧 하나라도 해당하면 되는 조건입니다.\n\n참여자 중 한 명이라도 알파/베타 비율이 문턱을 넘으면 불꽃이 터집니다. 아래 그래프의 두 선이 두 참여자이고 점선이 문턱입니다. 어느 쪽이 넘어도 위쪽에 같은 불꽃 표시가 찍힙니다.\n\n불꽃의 위치, 크기, 모양은 정해진 범위 안에서 무작위로 정합니다. 신호는 제어 단계에서 합쳐지고 출처는 기록하지 않습니다.\n\n작품의 소리는 불꽃놀이 소리 대신 먼 폭탄 소리, 폭발음으로 분류된 샘플을 썼고, 공진 스피커를 나무 가벽 아래에 붙여 벽이 떨리게 했습니다. 관객들은 처음에 총소리나 대포 소리로 들었고, 화면의 불꽃을 본 뒤에야 불꽃 소리로 받아들였다고 했습니다.\n\n왜 불꽃인지도 논문에 적혀 있습니다. 불꽃은 화약에서 나왔고, 축제의 상징이면서 동시에 폭발입니다. 파괴의 원리를 보는 즐거움으로 바꾼 것이어서, 축하와 폭력이 함께 있습니다.",
      "links": [
        {
          "label": "작품 영상",
          "url": "https://vimeo.com/939433147",
          "kind": "video"
        }
      ]
    },
    {
      "id": "S41",
      "layout": "question",
      "section": 6,
      "kind": "concept",
      "short": "내 뇌파는 누구의 것인가",
      "kicker": "뉴로권리",
      "title": "내 뇌파는 누구의 것인가",
      "notes": "첫 질문은 소유의 문제입니다.\n\n칠레는 2021년 헌법에 뇌 활동과 그로부터 나오는 정보를 보호한다는 단락을 넣었습니다. 2023년 칠레 대법원은 EEG 헤드셋 회사에 한 사람의 뇌 데이터를 지우라고 명령했습니다. 뇌 데이터를 누가 어떻게 다뤄야 하는지를 법으로 물었습니다. 같은 질문을 예술에 던져 볼 수 있습니다. Mutual Wave Machine이라는 작품에서는 관객 수천 명의 뇌파가 작품의 재료이자 논문의 데이터가 되었습니다. 관객의 뇌파로 만들어진 소리와 빛은 누구의 것일까요? 관객일까요, 작가일까요, 장치를 만든 회사일까요?\n\n뇌파 예술 작품에 참여한다는 것은 가장 민감한 개인정보를 내어 주는 일이기도 합니다. 여러분이 관객이라면 어디까지 내어 주시겠습니까?",
      "caution": [
        "조문에 ‘뉴로권리’라는 단어는 없다",
        "Emotiv 판결을 ‘판매 금지’라고 단정하지 않기"
      ]
    },
    {
      "id": "I02",
      "layout": "compare",
      "section": 6,
      "kind": "concept",
      "short": "뇌 모형의 두 가지 접근",
      "rowLabelW": 200,
      "title": "뇌 모형의 두 접근",
      "columns": [
        {
          "head": "구조 기반",
          "sub": "구조에서 출발"
        },
        {
          "head": "데이터 기반",
          "sub": "데이터에서 출발"
        }
      ],
      "rows": [
        {
          "label": "출발점",
          "cells": [
            "커넥톰 (연결 지도)",
            "자극과 반응의 측정 기록"
          ]
        },
        {
          "label": "대상",
          "cells": [
            "초파리 뇌",
            "사람 뇌 (fMRI)"
          ]
        }
      ],
      "caution": [
        "강사가 만든 발표 자료 「Brain in silico」(2026-11)에서 옮긴 장표. 수치와 서지는 그 자료에 적힌 대로",
        "서지: Dorkenwald et al., Nature (2024) · Shiu et al., Nature (2024) · Lappalainen et al., Nature (2024) · d’Ascoli et al., arXiv (2026)"
      ],
      "notes": "컴퓨터 안에 뇌를 만드는 길은 둘입니다.\n\n첫째는 구조에서 출발하는 방법입니다. 신경세포가 서로 어떻게 연결되어 있는지 적은 지도, 커넥톰을 먼저 만들고, 세포 하나하나의 작동 규칙을 수식으로 넣어 계산합니다. 2024년에 성체 초파리 뇌 전체의 커넥톰이 공개됐고, 같은 해에 이 지도로 뇌 전체를 계산하는 모형이 나왔습니다. 세포 단위로 왜 그런 반응이 나오는지 따져 볼 수 있다는 것이 장점입니다. 한계는 지도가 있어야 한다는 것인데, 지도가 완성된 뇌는 아직 작습니다. 신경세포가 302개인 예쁜꼬마선충과 약 14만 개인 초파리는 있지만, 약 860억 개인 사람은 전체 지도가 없습니다.\n\n둘째는 데이터에서 출발하는 방법입니다. 배선은 몰라도, 자극을 줬을 때 뇌가 어떻게 반응했는지 잰 기록은 많이 쌓여 있습니다. 이 기록으로 AI를 학습시켜 새로운 자극에 대한 뇌 반응을 예측하게 합니다. Meta가 2026년에 공개한 TRIBE v2가 최근 사례입니다. 사람 뇌 전체를 다루지만, 뇌 안에서 실제로 어떤 과정이 일어나는지는 알려 주지 않습니다.\n\n둘째 길의 사례인 TRIBE v2를 한 장 보겠습니다."
    },
    {
      "id": "K02",
      "layout": "sequence",
      "section": 6,
      "kind": "research",
      "short": "뇌 파운데이션 모델",
      "arrows": false,
      "kicker": "둘째 길 · 측정 기록으로 학습한 AI",
      "title": "뇌 파운데이션 모델",
      "steps": [
        {
          "when": "사람 · fMRI",
          "label": "TRIBE v2",
          "text": "Meta · 영상 · 소리 · 글에 대한 뇌 반응 예측"
        },
        {
          "when": "쥐 · 신경세포 기록",
          "label": "OmniMouse",
          "text": "쥐 73마리 · 신경세포 230만 개 이상"
        },
        {
          "when": "사람 · fMRI + EEG + MEG",
          "label": "Brain-OF",
          "text": "공개 데이터 37종 · 32,278명 (NeurIPS 2026)"
        }
      ],
      "footnote": "언어 AI처럼 **많은 기록으로 미리 학습**해 두고 여러 용도에 쓰는 큰 모형.",
      "caution": [
        "OmniMouse 수치와 투자 규모(수천만 달러, Meta 1,500만 달러 · 15,000시간)는 The Transmitter 기사(2026-11-11)를 정리한 자료에서 왔다. 원문과 대조하지 못했다",
        "Brain-OF 수치는 저자들이 공개한 모델 카드 기준(표본 587만 개). 논문 본문과 대조하지 못했다",
        "NeurIPS 2026에서 본 포스터가 이 모형들인지는 확인하지 못했다. 다른 사례가 있으면 바꿔 넣을 것"
      ],
      "notes": "둘째 길에서 요즘 가장 많이 들리는 말이 뇌 파운데이션 모델입니다.\n\nChatGPT 같은 언어 AI는 문법 규칙을 넣어 줘서 똑똑해진 것이 아닙니다. 엄청나게 많은 글을 읽히고 모형을 크게 만들었더니 좋아졌습니다. 이런 모형을 파운데이션 모델이라고 합니다. 큰 데이터로 미리 학습해 두고 여러 용도에 가져다 씁니다. 뇌 파운데이션 모델은 같은 방법을 뇌에 씁니다. 글 대신 뇌 기록을 잔뜩 넣습니다.\n\n올해 여러 곳에서 이런 모형이 나왔습니다. Meta의 TRIBE v2는 사람의 fMRI로 학습했습니다. OmniMouse는 쥐 73마리의 신경세포 230만 개 이상의 기록으로 학습했습니다. 이달 열린 AI 학회 NeurIPS에는 fMRI, EEG, MEG를 한 모형에 함께 넣은 Brain-OF가 발표됐습니다. 3만 2천여 명의 기록을 모았습니다. 뇌 전체를, 여러 종류의 데이터를 다 넣어서 하나의 모형으로 만들겠다는 흐름입니다.\n\n돈도 들어가고 있습니다. 한 과학 매체는 이 분야에 수천만 달러가 들어갔다고 전합니다. 그 가운데 TRIBE v2를 한 장 보겠습니다."
    },
    {
      "id": "W50",
      "layout": "sequence",
      "section": 6,
      "kind": "research",
      "short": "왜 초파리인가",
      "arrows": false,
      "kicker": "신경세포 수 ÷ 세포 유형 수",
      "title": "왜 초파리인가",
      "steps": [
        {
          "label": "약 50 : 1",
          "text": "초파리 · 배선이 거의 정해진 대로"
        },
        {
          "label": "약 2,000 : 1",
          "text": "쥐의 뇌 · 살면서 만들어지는 배선"
        }
      ],
      "caution": [
        "레고 설명서 비유는 논문에 없는, 덧붙인 예시다",
        "수치는 Monaco, Brunton & Mineault (2026)의 대담에서"
      ],
      "notes": "왜 하필 초파리일까요. 초파리와 사람을 비교할 때 흥미로운 숫자가 하나 나옵니다. 신경세포 수를 세포 유형 수로 나눈 값입니다. 초파리는 약 50 대 1이고, 쥐의 뇌는 약 2,000 대 1입니다.\n\n레고 설명서로 생각해 보겠습니다. 부품 종류가 100가지이고 부품이 200개라면 설명서가 부품 하나하나의 자리를 다 정해 줄 수 있습니다. 부품이 20만 개라면 설명서는 이 종류는 대충 이 근처라고만 말해 줄 수 있고, 나머지는 조립하면서 정해집니다.\n\n초파리는 앞쪽입니다. 배선이 거의 정해진 대로 만들어져서 한 마리의 지도가 다른 초파리에도 대체로 통합니다. 연결 지도에서 출발하는 방법이 가장 잘 통하는 동물이라는 데 연구자들도 대체로 동의합니다."
    },
    {
      "id": "M10",
      "layout": "sequence",
      "section": 6,
      "kind": "research",
      "short": "57일 반복 실험",
      "arrows": false,
      "kicker": "전시 이후의 실험",
      "title": "57일 반복 실험",
      "steps": [
        {
          "label": "약 50일",
          "text": "초파리의 수명"
        },
        {
          "label": "57일",
          "text": "전시 기간"
        },
        {
          "label": "41,040회",
          "text": "2분 영상 반복 횟수"
        },
        {
          "label": "0회",
          "text": "회로 초기화 횟수"
        }
      ],
      "caution": [
        "이 실험을 초파리의 학습·기억·노화로 설명하지 않는다. 모형은 새로 학습하지 않는다"
      ],
      "notes": "전시 이후에 이어서 한 실험입니다.\n\n초파리는 보통 50일쯤 삽니다. 전시 기간은 57일입니다. 그래서 초파리 한 마리의 일생에 해당하는 시간 동안 모형이 같은 2분짜리 유목 영상을 쉬지 않고 본다면 어떻게 되는지 계산해 봤습니다.\n\n영상은 2분마다 첫 장면으로 돌아갑니다. 회로의 상태는 되돌리지 않고, 직전 반응이 남긴 상태에서 다음 반복을 시작합니다. 57일이면 41,040회입니다.\n\n알고 싶었던 것은 같은 장면에 대한 반응이 그대로 반복되는지, 달라지는지였습니다.\n\n이 실험을 초파리의 학습, 기억, 노화로 설명하면 안 됩니다. 모형은 새로 학습하지 않고, 반복 사이에 이어지는 것은 회로의 상태뿐입니다. 57일도 모형 안의 시간입니다. 결과를 보겠습니다."
    },
    {
      "id": "I04",
      "layout": "sequence",
      "section": 6,
      "kind": "concept",
      "short": "모형을 작품에 쓸 때",
      "numbered": true,
      "arrows": false,
      "kicker": "in silico brain",
      "title": "계산한 뇌를 작품에 쓸 때",
      "steps": [
        {
          "label": "측정이 아닌 계산",
          "text": "모형 출력은 실측이 아닌 계산값"
        },
        {
          "label": "그럴듯함 ≠ 증거",
          "text": "모형 출력과 제작자 개입 구분"
        },
        {
          "label": "포함과 제외 명시",
          "text": "사용 모형과 빠진 요소 공개 (몸 · 학습 · 분자 수준)"
        }
      ],
      "footnote": "뇌 반응 예측 모형이 곧 뇌의 이해인지에 대해서는 신경과학계 내에서도 이견 존재",
      "caution": [
        "세 항목은 논문 내용이 아니라 강사가 정리한 것(「Brain in silico」 자료의 ‘제작에서의 유의점’)",
        "참고: Monaco, Brunton & Mineault, J. Neurosci. 46(45), 2026; N. Mesa, The Transmitter, 2026-11-11"
      ],
      "notes": "이렇게 계산한 뇌를 작품의 재료로 쓸 때 밝혀 둘 것을 세 가지로 정리했습니다. 논문에는 없는 내용으로 제가 작업하면서 정리했습니다.\n\n첫째, 모형의 출력은 뇌를 잰 값이 아니라 계산한 값입니다.\n\n둘째, 출력이 그럴듯하다고 해서 그 안의 뇌 모형이 실제로 일을 한다고 볼 수는 없습니다. 예쁜꼬마선충의 커넥톰을 초파리 몸에 연결해도 따로 학습된 부분이 걷게 만든 사례가 그 예입니다. 이 작품의 소리도 많은 부분이 저희가 정한 규칙에서 옵니다. 어떤 변화에 어떤 악기를 연결할지, 얼마나 크게 울릴지 같은 것입니다. 그래서 결과물의 어느 부분이 모형에서 왔고 어느 부분이 제작자가 정한 것인지 나눠서 말해야 합니다.\n\n셋째, 어떤 모형을 썼는지, 그 안에 무엇이 들어 있고 무엇이 빠져 있는지 밝혀야 합니다. 이 작품에 쓴 모형에는 몸도, 학습도, 분자 수준도 없습니다.\n\n그래서 초파리의 뇌가 이 소리를 만들었다고 말하지 않습니다. 초파리 커넥톰에 기반한 두 계산 모형에 유목의 영상을 넣었고 그 활동 기록을 정해 둔 규칙에 따라 소리로 옮겼다고 말합니다. 길지만 이쪽이 정확합니다."
    },
    {
      "id": "M11v",
      "layout": "split",
      "section": 6,
      "kind": "research",
      "short": "EPG 비교 영상",
      "mediaDir": "row",
      "kicker": "57일 반복 실험",
      "title": "첫 회차와 41,040번째 회차",
      "images": [
        {
          "src": "assets/img/w-epg.jpg",
          "w": 1920,
          "h": 1080,
          "credit": "EPG 모형 세포 16개의 0.1초당 발화 횟수 · TX Lab",
          "caption": "네 열이 네 유목. 밝기는 발화량",
          "alt": "네 유목의 EPG 활동을 원형으로 그린 그림. 위 줄 첫 회차, 아래 줄 마지막 회차",
          "video": "assets/video/w-epg.mp4",
          "mediaLabel": "비교 영상 (60초)"
        }
      ],
      "caution": [
        "두 시점만 비교한 것. 57일 동안 어떻게 변해 갔는지는 이 자료로 알 수 없다",
        "청취 평가는 따로 하지 않았다. 음량 차이 약 −0.11 dB"
      ],
      "notes": "이 실험의 결과입니다. 네 열이 네 유목이고, 위 줄의 원이 첫 회차, 아래 줄이 57일째 마지막 회차입니다. 같은 장면의 같은 순간을 위아래로 비교합니다.\n\n원은 EPG 세포 16개를 시계 방향으로 배열한 것이고, 밝을수록 그 0.1초 동안 발화가 많습니다. 같은 영상을 다시 넣어도 이어진 회로 상태에 따라 발화하는 세포와 시점이 달라질 수 있고, 달라진 정도는 유목마다 다릅니다.\n\n최종 출력이 소리라서, 숫자가 달라진 만큼 소리도 달라지는지 확인했습니다. 57일째 마지막 2분의 값을 같은 설정에 넣어 소리를 다시 만들었습니다. 전체 음량 차이는 약 −0.11 dB로 거의 같습니다. 달라진 것은 악기가 울리는 시점과 음역입니다.\n\n첫날, 57일째 순서로 20초씩 들려 드립니다. 이 비교는 처음과 끝 두 시점만 본 것이고, 청취 평가는 따로 하지 않았습니다.",
      "mediaOnly": true
    }
  ]
};
