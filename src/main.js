import './style.css';

// Automatically load every .md file inside /data/ at build time
const mdModules = import.meta.glob('../data/*.md', {
  query: '?raw',
  import: 'default',
  eager: true
});

const INITIAL_MD_RECIPES = Object.entries(mdModules)
  .sort(([a], [b]) => a.localeCompare(b, 'ko'))
  .map(([filePath, raw]) => {
    const filename = filePath.split('/').pop() || 'recipe.md';
    const id = 'file-' + filename.replace(/\.md$/i, '');
    return { id, filename, raw: typeof raw === 'string' ? raw : '' };
  });

// =========================================================================
    // 1. 42-TAG MASTER DICTIONARY (6-COLOR SYSTEM + CULINARY POPUP GUIDES)
    // =========================================================================
    const COLOR_GROUPS = {
      gray: { name: '전처리 · 손질', badgeClass: 'tag-gray', dot: '#6B7280' },
      terracotta: { name: '고온 · 건열', badgeClass: 'tag-terracotta', dot: '#C2593F' },
      amber: { name: '기름 · 볶음 · 당화', badgeClass: 'tag-amber', dot: '#D97706' },
      sage: { name: '혼합 · 물성 · 유화', badgeClass: 'tag-sage', dot: '#4D7C5F' },
      burgundy: { name: '습열 · 농축', badgeClass: 'tag-burgundy', dot: '#7F1D3A' },
      navy: { name: '염지 · 시간 · 저온', badgeClass: 'tag-navy', dot: '#274060' }
    };

    const TAG_DICTIONARY = [
      // 회색: 전처리 · 손질 (8)
      {
        name: '썰기', group: 'gray', aliases: ['칼질', '커팅'],
        params: '형태(큐브·채·길이·어슷·편·웨지) · 크기(cm/mm)',
        desc: '재료의 익는 속도와 식감을 결정하는 기본 절단 공정입니다. 형태와 대략적인 크기(cm)를 함께 적어 균일하게 익힙니다.'
      },
      {
        name: '다지기(썰기)', group: 'gray', aliases: ['칼다지기', '다지기 썰기'],
        params: '입자 크기(굵게 / 곱게 / mm)',
        desc: '칼날로 잘게 썰어 세포벽 파괴를 최소화합니다. 으깬 것보다 향이 깔끔하고 타는 속도가 덜해 볶음·소프리토에 적합합니다.'
      },
      {
        name: '다지기(으깨기)', group: 'gray', aliases: ['으깨기', '다지기 으깨기', '간마늘'],
        params: '도구(칼면·절구·프레스)',
        desc: '세포를 물리적으로 터뜨려 마늘의 알리신 같은 향미 성분을 극대화합니다. 생양념, 드레싱, 마무리 향 강조에 쓰입니다.'
      },
      {
        name: '핏물빼기', group: 'gray', aliases: ['핏물 빼기'],
        params: '시간(필수) · 방식(찬물 교체 주기 / 키친타월)',
        desc: '육류·뼈의 미오글로빈과 잔여 혈액을 빼 잡내를 줄입니다. 물에 너무 오래 담그면 감칠맛도 빠지므로 시간을 반드시 지킵니다.'
      },
      {
        name: '껍질 제거', group: 'gray', aliases: ['껍질제거', '껍질 벗기기'],
        params: '방식(필러 / 데쳐서 벗기기 등, 선택)',
        desc: '질긴 식감이나 쓴맛을 줄이고 소스가 잘 배도록 껍질을 벗겨냅니다.'
      },
      {
        name: '껍질 유지', group: 'gray', aliases: ['껍질유지'],
        params: '세척 방식(굵은소금·브러시, 선택)',
        desc: '껍질의 향과 식감, 형태 유지력을 살립니다. 흙과 이물질만 깨끗이 세척해 그대로 사용합니다.'
      },
      {
        name: '세그먼트', group: 'gray', aliases: ['슈프림', '과육 분리', '세그먼팅'],
        params: '감귤류 종류 · 남은 즙 회수 여부',
        desc: '감귤류(오렌지·자몽·레몬 등)의 겉껍질과 흰 속껍질, 막을 모두 제거하고 과육 알맹이만 깔끔하게 발라내는 전처리 기법입니다. 남은 막을 짜서 주스로 활용할 수 있습니다.'
      },
      {
        name: '체치기', group: 'gray', aliases: ['체 치기'],
        params: '횟수 · 체 눈 크기(선택)',
        desc: '가루류의 덩어리를 풀고 공기를 혼입해 반죽 시 뭉침을 방지합니다.'
      },
      {
        name: '필터', group: 'gray', aliases: ['거르기', '면포 거르기'],
        params: '도구(고운 체 / 면포 / 커피필터)',
        desc: '육수, 소스, 향유의 건더기와 불순물을 걸러 맑고 매끈한 질감을 얻습니다.'
      },

      // 테라코타: 고온 · 건열 (5)
      {
        name: '시어링', group: 'terracotta', aliases: ['시어링 · 굽기', '시어'],
        params: '팬 예열 · 강불 · 겉면 갈색화 시간',
        desc: '고온의 팬에서 재료 겉면의 수분을 날리고 마이야르 반응(갈변)을 일으켜 복합적인 구운 풍미를 만드는 공정입니다.'
      },
      {
        name: '구이', group: 'terracotta', aliases: ['굽기', '그릴링', '직화', '오븐 굽기'],
        params: '열원(팬·그릴·직화·오븐) · 온도/불 세기 · 시간',
        desc: '건열로 재료 속까지 익히며 표면에 구운 향과 색을 입힙니다. 그릴 자국을 내는 그릴링과 오븐 베이킹을 열원 파라미터로 함께 표현합니다.'
      },
      {
        name: '훈연', group: 'terracotta', aliases: ['스모킹', '훈제'],
        params: '방식(열훈/냉훈) · 우드칩 · 시간',
        desc: '나무·찻잎 등의 연기로 재료에 훈향을 입힙니다.'
      },
      {
        name: '지짐 · 부치기', group: 'terracotta', aliases: ['지짐', '부치기', '전 부치기'],
        params: '불 세기 · 기름 양 · 앞뒤 시간',
        desc: '팬에 기름을 넉넉히 두르고 반죽이나 재료를 납작하게 펴서 겉은 바삭하고 속은 촉촉하게 익히는 한식 기법입니다.'
      },
      {
        name: '아로제', group: 'terracotta', aliases: ['버터 베이스팅', '베이스팅'],
        params: '중약불 · 버터/허브 끼얹기 시간',
        desc: '팬을 기울여 거품이 난 버터와 마늘·허브 향유를 숟가락으로 고기 윗면에 계속 끼얹으며 겉면 열전달과 풍미를 동시에 높이는 프렌치 기법입니다.'
      },

      // 앰버: 기름 · 볶음 · 당화 (4)
      {
        name: '향유 내기', group: 'amber', aliases: ['폭', '파기름', '기름향 내기', '인퓨징'],
        params: '약불/중불 · 시간 · 향신채 건짐 여부',
        desc: '기름에 파·마늘·생강·고추·허브 등의 지용성 향 성분을 먼저 녹여내는 범용 공정입니다. 타지 않게 온도 조절이 핵심입니다.'
      },
      {
        name: '소테', group: 'amber', aliases: ['볶기'],
        params: '중강불 · 적은 유지 · 시간',
        desc: '적은 양의 기름과 중강불로 재료를 빠르게 뒤적이며 수분이 고이지 않게 익히는 기법입니다. 팬이 과밀하지 않아야 찌지 않고 볶아집니다.'
      },
      {
        name: '수외', group: 'amber', aliases: ['수외(땀내기)', '땀내기'],
        params: '약불 · 뚜껑 선택 · 소금 한 꼬집',
        desc: '갈색(갈변)을 전혀 내지 않고 약불에서 천천히 채소의 수분과 단맛만 부드럽게 뽑아내는 프렌치 기법입니다.'
      },
      {
        name: '카라멜라이징', group: 'amber', aliases: ['캐러멜라이징', '양파 볶기'],
        params: '약불 · 시간(30~60분) · 목표 색상',
        desc: '양파 등의 천연 당분을 약불에서 장시간 천천히 갈변시켜 깊은 단맛과 감칠맛을 끌어냅니다.'
      },

      // 세이지 그린: 혼합 · 물성 · 유화 (6)
      {
        name: '섞기', group: 'sage', aliases: ['밍글링', '혼합', '섞기 · 밍글링'],
        params: '방치 시간(선택 — 밍글링 필요 시)',
        desc: '재료나 양념을 고르게 합칩니다. 샐러드·살사·양념장처럼 서로 맛이 어우러져야 할 때는 방치 시간(밍글링)을 함께 표기합니다.'
      },
      {
        name: '무치기', group: 'sage', aliases: ['버무리기'],
        params: '버무림 강도(살살 / 힘 있게)',
        desc: '데친 나물이나 생채소에 양념을 손으로 버무려 입히는 한식 기법입니다. 풋내가 나지 않게 강도를 조절합니다.'
      },
      {
        name: '반죽 · 치대기', group: 'sage', aliases: ['반죽', '치대기', '믹싱'],
        params: '탄성 단계(Lv.1~4) · 시간(선택)',
        desc: '가루와 수분을 결합하고 치대어 글루텐(또는 고기 결착)을 형성합니다. 아래 4단계 촉감 기준으로 목표 탄성을 맞춥니다.',
        extra: [
          '• Lv.1 뭉침: 날가루만 안 보이고 손에 뭉침 (스콘, 쿠키)',
          '• Lv.2 저탄성: 표면이 대충 매끈, 살짝 늘어나다 끊어짐 (포카치아, 수제비)',
          '• Lv.3 중탄성(80%): 얇게 늘어나 빛이 비치나 끝이 거칠게 찢어짐 (바게트, 피자)',
          '• Lv.4 고탄성(100%): 지문이 비치는 투명 막(윈도우페인), 누르면 천천히 복원 (식빵, 브리오슈)'
        ]
      },
      {
        name: '블렌딩 · 갈기', group: 'sage', aliases: ['블렌딩', '갈기', '유화', '퓨레'],
        params: '질감(유화 / 곱게 / 거칠게) · 도구(블렌더·믹서)',
        desc: '재료를 곱게 갈아 퓨레·수프로 만들거나, 기름과 수분을 고속 교반해 안정적으로 결합(유화)시킵니다.'
      },
      {
        name: '몽테', group: 'sage', aliases: ['몽테 오 뵈르'],
        params: '불 끄기(필수) · 차가운 버터 투입 · 팬 흔들기',
        desc: '불을 끈 따뜻한 소스에 차가운 큐브 버터를 조금씩 넣고 팬을 흔들어 유화시켜 윤기와 부드러운 농도를 더하는 프렌치 마무리 기법입니다.'
      },
      {
        name: '전분물 · 농도잡기', group: 'sage', aliases: ['전분물', '농도잡기', '물전분'],
        params: '전분:물 비율 · 약불/불 끄고 투입',
        desc: '물에 푼 전분을 국물이나 소스에 나눠 넣어 호화 작용으로 걸쭉한 점도와 윤기를 냅니다. 투입 직전 다시 저어 가라앉은 전분을 풀어줍니다.'
      },

      // 버건디: 습열 · 농축 (8)
      {
        name: '데치기', group: 'burgundy', aliases: ['블랜칭'],
        params: '시간 · 찬물 헹굼 여부',
        desc: '끓는 물에 짧게 익혀 색을 선명하게 살리고 풋내·떫은맛을 제거합니다. 필요 시 찬물에 바로 헹궈 잔열을 멈춥니다.'
      },
      {
        name: '삶기', group: 'burgundy', aliases: ['수육', '알 덴테', '면 삶기'],
        params: '시간 · 소금 농도(선택) · 뜸 들이기(선택)',
        desc: '건더기(고기, 면, 채소, 달걀)를 먹기 위해 넉넉한 물에서 익히는 공정입니다. 삶은 물은 보통 버립니다.'
      },
      {
        name: '끓이기', group: 'burgundy', aliases: ['고으기', '육수 내기'],
        params: '불 세기 · 시간 · 거품 제거 여부',
        desc: '국·찌개·육수처럼 국물 자체에 맛을 우러나게 하여 함께 먹는 조리법입니다.'
      },
      {
        name: '찜 · 찌기', group: 'burgundy', aliases: ['찜', '찌기', '스팀'],
        params: '불 세기 · 시간 · 뚜껑 여부',
        desc: '수증기나 아주 적은 국물로 재료의 수분과 모양을 유지하며 부드럽게 익힙니다.'
      },
      {
        name: '조림', group: 'burgundy', aliases: ['졸이기', '니모노', '조림 · 졸이기'],
        params: '불 세기 · 시간 · 뚜껑(오픈/일반/속뚜껑) · 마무리 목표',
        desc: '재료와 양념 국물을 함께 익혀 간을 배게 합니다. 한식형(오픈·윤기)과 일식 니모노형(속뚜껑·함침)을 파라미터로 구분합니다.',
        extra: [
          '• 한식 조림: 중강불 + 뚜껑 오픈 → 수분을 빠르게 날려 국물 자작하게 또는 윤기 코팅',
          '• 일식 조림(니모노): 약불 + 속뚜껑(오토시부타) → 적은 국물 순환 후 불 끄고 식히면서 속까지 간 침투(함침)'
        ]
      },
      {
        name: '디글레이징', group: 'burgundy', aliases: ['디글레이즈'],
        params: '액체(와인·스톡) · 바닥 퐁 긁어내기',
        desc: '시어링이나 볶기 후 팬 바닥에 눌어붙은 갈색 풍미 성분(퐁, Fond)에 와인·육수를 붓고 긁어내 소스의 베이스로 녹여냅니다.'
      },
      {
        name: '브레이징', group: 'burgundy', aliases: ['스튜잉', '브레이즈'],
        params: '오븐/냄비 온도 · 시간 · 뚜껑 닫고 · 잠김 정도',
        desc: '겉면을 시어링한 뒤 액체를 반쯤(또는 완전 잠김) 채우고 뚜껑을 덮어 저온에서 장시간 익혀 질긴 결합조직(콜라겐)을 젤라틴으로 바꿉니다.'
      },
      {
        name: '리덕션', group: 'burgundy', aliases: ['소스 졸이기', '농축'],
        params: '불 세기 · 목표 농도(1/2, 1/3 등)',
        desc: '재료 없이 와인·육수·소스 액체 자체의 수분을 증발시켜 맛과 점도를 농축합니다.'
      },

      // 네이비: 염지 · 시간 · 저온 (11)
      {
        name: '절이기', group: 'navy', aliases: ['염지', '소금 절임', '설탕 절임'],
        params: '주재료 대비 염도/당도(%) + g 연동 · 시간',
        desc: '소금이나 설탕의 삼투압으로 채소의 숨을 죽이거나 재료에 밑간을 들입니다. 주재료 무게가 바뀌면 %를 유지하며 g이 자동 환산됩니다.'
      },
      {
        name: '염수절임', group: 'navy', aliases: ['브라이닝', '웨트 브라이닝'],
        params: '물 양(g) + 소금·설탕(g, %) · 시간 · 냉장',
        desc: '일정 농도의 소금물(보통 물 대비 3~6%)에 육류·가금류를 담가 단백질 구조를 변형시켜 조리 시 수분 보유력과 속간을 높입니다.'
      },
      {
        name: '드라이 브라이닝', group: 'navy', aliases: ['드라이브라이닝', '건염지'],
        params: '주재료 대비 소금(g, %) · 시간 · 냉장 개방/밀폐',
        desc: '물 없이 표면에 소금(보통 1~1.5%)을 뿌려 냉장 보관합니다. 처음 빠져나온 수분이 소금을 녹여 다시 고기 속으로 재흡수되며, 개방 보관 시 겉면이 말라 시어링(마이야르)이 극대화됩니다.'
      },
      {
        name: '마리네이드', group: 'navy', aliases: ['재우기'],
        params: '시간 · 온도(냉장/상온)',
        desc: '오일·산(식초/레몬/와인)·향신료 혼합물에 재료를 재워 표면에 향을 입히고 약간의 연육 효과를 얻습니다.'
      },
      {
        name: '발효', group: 'navy', aliases: ['1차 발효', '2차 발효'],
        params: '기간/시간 · 온도/환경 · 목표 상태(예: 2배 팽창)',
        desc: '효모·유산균 등 미생물의 대사 작용으로 가스(팽창)와 산미·복합 향을 생성합니다.'
      },
      {
        name: '숙성', group: 'navy', aliases: ['에이징', '저온 숙성'],
        params: '기간 · 온도/환경(냉장 4°C / 김치냉장고 등)',
        desc: '자체 효소 작용과 수분·염분 평형을 통해 풍미를 안정화하고 육질이나 반죽의 질감을 부드럽게 합니다.'
      },
      {
        name: '휴지', group: 'navy', aliases: ['반죽 휴지', '벤치타임'],
        params: '시간 · 환경(상온 랩 / 냉장 밀폐)',
        desc: '치댄 반죽의 긴장된 글루텐 망을 이완시키고 수분이 가루 전체에 고르게 퍼지도록 기다려 성형이 쉬워지게 합니다.'
      },
      {
        name: '레스팅', group: 'navy', aliases: ['고기 레스팅'],
        params: '시간 · 보온 방식(실온 식힘망 / 호일 텐트 / 50°C 보온)',
        desc: '가열을 마친 고기를 바로 썰지 않고 두어 겉면의 높은 열이 중심으로 이동(캐리오버 쿠킹)하며 심부 온도가 평형을 이루고 근섬유가 이완되도록 합니다.'
      },
      {
        name: '포칭', group: 'navy', aliases: ['수란'],
        params: '액체 온도(70~85°C) · 시간',
        desc: '끓기 직전의 잔잔한 액체 속에서 달걀·생선·닭가슴살 같은 섬세한 재료를 부서지지 않고 촉촉하게 익힙니다.'
      },
      {
        name: '콩피', group: 'navy', aliases: ['컨피'],
        params: '기름 온도(80~100°C) · 시간 · 완전 잠김',
        desc: '재료를 기름에 완전히 잠기게 한 뒤 끓지 않는 저온에서 장시간 익혀 부드럽게 조리·보존하는 프렌치 기법입니다.'
      },
      {
        name: '수비드', group: 'navy', aliases: ['저온조리'],
        params: '수조 온도(°C) · 시간',
        desc: '진공 포장한 재료를 정밀 제어되는 저온 수조에서 목표 심부 온도까지 정확하고 균일하게 익힙니다.'
      }
    ];

    // Fast lookup map for tags and aliases
    function normalizeTagKey(str) {
      return (str || '').replace(/[\s·()\-]/g, '').toLowerCase();
    }
    const TAG_LOOKUP = new Map();
    TAG_DICTIONARY.forEach(t => {
      TAG_LOOKUP.set(normalizeTagKey(t.name), t);
      (t.aliases || []).forEach(a => TAG_LOOKUP.set(normalizeTagKey(a), t));
    });

    function findTagMeta(rawAction) {
      const key = normalizeTagKey(rawAction);
      if (TAG_LOOKUP.has(key)) return TAG_LOOKUP.get(key);
      // Partial match fallback
      for (const t of TAG_DICTIONARY) {
        const tk = normalizeTagKey(t.name);
        if (key.includes(tk) || tk.includes(key)) return t;
      }
      return {
        name: rawAction,
        group: 'gray',
        params: '자유 형식',
        desc: '사용자 정의 조리 단계입니다.'
      };
    }

    // =========================================================================
    // 2. SAMPLE data/*.md RECIPES
    // =========================================================================
    // INITIAL_MD_RECIPES loaded from ../data/*.md via Vite import.meta.glob above

    // =========================================================================
    // 3. MARKDOWN PARSER (data/*.md -> Structured Recipe Object)
    // =========================================================================
    function parseRecipeMarkdown(rawText, fallbackId, fallbackFilename) {
      const lines = (rawText || '').split(/\r?\n/);
      let title = '제목 없는 레시피';
      const tags = [];
      const steps = [];
      const memos = [];
      let ovenDefault = null;
      let currentStep = null;

      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line) continue;

        // # Title
        if (line.startsWith('# ')) {
          title = line.slice(2).trim() || title;
          continue;
        }

        // @오븐: 220°C · 컨벡션 · 예열 20분
        if (/^@오븐\s*:/.test(line)) {
          const body = line.replace(/^@오븐\s*:/, '').trim();
          const tMatch = body.match(/(\d+)\s*°?C?/i);
          const pMatch = body.match(/예열\s*(\d+)\s*분/);
          const mode = body.includes('스팀') ? '스팀' : (body.includes('상하열') ? '상하열' : '컨벡션');
          ovenDefault = {
            temp: tMatch ? parseInt(tMatch[1], 10) : 180,
            mode,
            preheat: pMatch ? parseInt(pMatch[1], 10) : 20
          };
          continue;
        }

        // @tag1 @tag2 or @태그: a, b
        if (line.startsWith('@')) {
          if (/^@태그\s*:/.test(line)) {
            line.replace(/^@태그\s*:/, '').split(/[,]/).forEach(t => {
              const cleaned = t.trim().replace(/^@/, '');
              if (cleaned) tags.push(cleaned);
            });
          } else {
            line.split(/\s+/).forEach(tok => {
              const cleaned = tok.replace(/^@/, '').trim();
              if (cleaned) tags.push(cleaned);
            });
          }
          continue;
        }

        // > Memo (attach to current step if inside a step, otherwise top-level recipe memo)
        if (line.startsWith('>')) {
          const memoText = line.replace(/^>\s*(메모\s*:\s*)?/, '').trim();
          if (memoText) {
            if (currentStep) {
              currentStep.memos.push(memoText);
            } else {
              memos.push(memoText);
            }
          }
          continue;
        }

        // [Action Tag] meta condition
        const stepMatch = line.match(/^\[([^\]]+)\]\s*(.*)$/);
        if (stepMatch) {
          currentStep = {
            action: stepMatch[1].trim(),
            meta: stepMatch[2].trim(),
            ingredients: [],
            memos: []
          };
          steps.push(currentStep);
          continue;
        }

        // - Ingredient line
        if (line.startsWith('- ') || line.startsWith('* ')) {
          const body = line.slice(2).trim();
          if (!currentStep) {
            currentStep = { action: '재료', meta: '', ingredients: [], memos: [] };
            steps.push(currentStep);
          }
          currentStep.ingredients.push(parseIngredientLine(body));
          continue;
        }
      }

      // Calculate base total weight (sum of scalable g/ml ingredients)
      let baseTotalGrams = 0;
      steps.forEach(st => {
        st.ingredients.forEach(ing => {
          if (ing.scalable && typeof ing.baseAmount === 'number') {
            baseTotalGrams += ing.baseAmount;
          }
        });
      });

      // Auto-detect oven temp from steps if @오븐 was not specified
      if (!ovenDefault) {
        for (const st of steps) {
          const m = (st.meta || '').match(/오븐\s*(\d+)\s*°?C/i);
          if (m) {
            ovenDefault = { temp: parseInt(m[1], 10), mode: '컨벡션', preheat: 20 };
            break;
          }
        }
      }

      const slug = title.replace(/[^\w가-힣]+/g, '-').replace(/^-|-$/g, '') || 'recipe';
      return {
        id: fallbackId || ('custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6)),
        filename: fallbackFilename || (slug + '.md'),
        title,
        tags,
        steps,
        memos,
        ovenDefault,
        baseTotalGrams: Math.round(baseTotalGrams * 10) / 10,
        raw: rawText
      };
    }

    function parseIngredientLine(body) {
      // Extract optional percentage like (1.5%) or (2%)
      let percent = null;
      let cleaned = body;
      const pctMatch = cleaned.match(/\(([\d.]+%)\)/);
      if (pctMatch) {
        percent = pctMatch[1];
        cleaned = cleaned.replace(pctMatch[0], '').trim();
      }

      // Match trailing number + g or ml (e.g., "소갈비 600g", "소금 7.5 g", "물 250ml")
      const qtyMatch = cleaned.match(/^(.*?)\s+([\d,.]+)\s*(g|ml)$/i);
      if (qtyMatch) {
        const name = qtyMatch[1].trim();
        const num = parseFloat(qtyMatch[2].replace(/,/g, ''));
        const unit = qtyMatch[3].toLowerCase();
        if (!isNaN(num) && num >= 0) {
          return {
            name,
            baseAmount: num,
            unit,
            percent,
            scalable: true
          };
        }
      }

      // Non-scalable fallback (e.g., "통깨 약간", "달걀 2개")
      const parts = cleaned.split(/\s+/);
      if (parts.length >= 2) {
        const last = parts.pop();
        return {
          name: parts.join(' '),
          fixedText: last,
          percent,
          scalable: false
        };
      }
      return {
        name: cleaned,
        fixedText: '',
        percent,
        scalable: false
      };
    }

    function formatGrams(val) {
      if (!isFinite(val) || val < 0) return '0';
      if (val === 0) return '0';
      const rounded = Math.round(val * 10) / 10;
      return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
    }

    // Extract time duration in seconds from meta text (e.g. "2시간 30분", "15분", "40초")
    function extractDurationSeconds(metaText) {
      if (!metaText) return null;
      let total = 0;
      const hrMatch = metaText.match(/(\d+)\s*시간/);
      const minMatch = metaText.match(/(\d+)\s*분/);
      const secMatch = metaText.match(/(\d+)\s*초/);
      if (hrMatch) total += parseInt(hrMatch[1], 10) * 3600;
      if (minMatch) total += parseInt(minMatch[1], 10) * 60;
      if (secMatch) total += parseInt(secMatch[1], 10);
      return total > 0 ? total : null;
    }

    function formatTimer(sec) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      const pad = n => String(n).padStart(2, '0');
      return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
    }

    function formatShortDuration(sec) {
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      if (h > 0 && m > 0) return `${h}시간 ${m}분`;
      if (h > 0) return `${h}시간`;
      if (m > 0) return `${m}분`;
      return `${s}초`;
    }

    // =========================================================================
    // 4. APPLICATION STATE & STORAGE
    // =========================================================================
    const STORAGE_KEY_RECIPES = 'cooklog_custom_recipes_v1';
    const STORAGE_KEY_CHECKS = 'cooklog_step_checks_v1';
    const STORAGE_KEY_CART = 'cooklog_active_cart_v1';
    const STORAGE_KEY_OVEN = 'cooklog_oven_settings_v1';
    const STORAGE_KEY_SCALES = 'cooklog_recipe_scales_v1';
    const STORAGE_KEY_OVERRIDES = 'cooklog_recipe_overrides_v1';

    function safeStorageGet(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    }
    function safeStorageSet(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (e) { /* ignore sandbox storage restrictions */ }
    }

    let state = {
      view: 'list', // 'list' | 'detail' | 'parser' | 'glossary'
      recipes: [],
      searchQuery: '',
      activeCategory: '전체',
      catExpanded: false,
      returnView: 'list',
      activeRecipeId: null,
      linkEnabled: true,
      scaleFactor: 1,
      // When linkEnabled is OFF, individual overrides keyed by "stepIdx-ingIdx"
      customOverrides: {},
      checkedSteps: safeStorageGet(STORAGE_KEY_CHECKS, {}),
      checkedPrep: {},
      allIngOpen: true,
      activeCart: safeStorageGet(STORAGE_KEY_CART, ['braised-short-ribs', 'sourdough-country-loaf']),
      ovenSettings: safeStorageGet(STORAGE_KEY_OVEN, {}),
      savedScales: safeStorageGet(STORAGE_KEY_SCALES, {}),
      savedOverrides: safeStorageGet(STORAGE_KEY_OVERRIDES, {}),
      ovenPanelOpen: false,
      glossaryColor: 'all',
      wakeLockSentinel: null,
      wakeLockActive: false,
      editingRecipeId: null
    };

    const OVEN_MODES = ['컨벡션', '상하열', '스팀'];

    function getRecipeOvenSetting(recipe) {
      if (!recipe) return { temp: 180, mode: '컨벡션', preheat: 20 };
      if (state.ovenSettings[recipe.id]) return state.ovenSettings[recipe.id];
      if (recipe.ovenDefault) return { ...recipe.ovenDefault };
      return { temp: 180, mode: '컨벡션', preheat: 20 };
    }

    function saveRecipeOvenSetting(recipeId, patch) {
      const recipe = state.recipes.find(r => r.id === recipeId);
      const cur = getRecipeOvenSetting(recipe);
      state.ovenSettings[recipeId] = { ...cur, ...patch };
      safeStorageSet(STORAGE_KEY_OVEN, state.ovenSettings);
    }

    function isInCart(recipeId) {
      return state.activeCart.includes(recipeId);
    }

    function toggleCart(recipeId) {
      if (isInCart(recipeId)) {
        state.activeCart = state.activeCart.filter(id => id !== recipeId);
      } else {
        state.activeCart.unshift(recipeId);
      }
      safeStorageSet(STORAGE_KEY_CART, state.activeCart);
      updateNavCartBadge();
    }

    function detectEquipment(recipe) {
      const gear = [];
      const add = label => { if (!gear.includes(label)) gear.push(label); };
      const allActions = recipe.steps.map(s => findTagMeta(s.action).name);
      const allMeta = recipe.steps.map(s => s.meta || '').join(' ');
      const tagStr = recipe.tags.join(' ');

      if (recipe.ovenDefault || state.ovenSettings[recipe.id] || tagStr.includes('오븐') || /오븐/.test(allMeta)) {
        add('오븐');
      }
      if (allActions.includes('수비드') || tagStr.includes('수비드')) {
        add('수비드');
      }
      const panActions = ['시어링', '소테', '아로제', '지짐 · 부치기', '수외', '카라멜라이징', '향유 내기'];
      if (allActions.some(a => panActions.includes(a)) || (allActions.includes('구이') && /팬/.test(allMeta))) {
        add('팬프라이');
      }
      if (allActions.includes('훈연')) {
        add('훈연');
      }
      if (gear.length === 0) {
        const potActions = ['조림', '끓이기', '삶기', '데치기', '브레이징', '포칭', '콩피', '찜 · 찌기'];
        if (allActions.some(a => potActions.includes(a))) add('냄비');
      }
      return gear;
    }

    function updateNavCartBadge() {
      const count = state.activeCart.filter(id => state.recipes.some(r => r.id === id)).length;
      const badge = document.getElementById('navActiveBadge');
      if (badge) {
        if (count > 0) {
          badge.textContent = String(count);
          badge.classList.remove('hidden');
        } else {
          badge.classList.add('hidden');
        }
      }
      const deskCount = document.getElementById('desktopActiveCount');
      if (deskCount) deskCount.textContent = String(count);
      const backCount = document.getElementById('desktopBackActiveCount');
      if (backCount) backCount.textContent = String(count);
    }

    function loadAllRecipes() {
      const savedCustom = safeStorageGet(STORAGE_KEY_RECIPES, []);
      const combined = [...INITIAL_MD_RECIPES];
      savedCustom.forEach(item => {
        const idx = combined.findIndex(r => r.id === item.id);
        if (idx >= 0) combined[idx] = item;
        else combined.unshift(item);
      });
      state.recipes = combined.map(item => parseRecipeMarkdown(item.raw, item.id, item.filename));
    }

    function persistCustomRecipe(rawText, existingId) {
      const parsed = parseRecipeMarkdown(rawText, existingId);
      const savedCustom = safeStorageGet(STORAGE_KEY_RECIPES, []);
      const entry = { id: parsed.id, filename: parsed.filename, raw: rawText };
      const idx = savedCustom.findIndex(r => r.id === entry.id);
      if (idx >= 0) savedCustom[idx] = entry;
      else savedCustom.unshift(entry);
      safeStorageSet(STORAGE_KEY_RECIPES, savedCustom);
      loadAllRecipes();
      return parsed.id;
    }

    // =========================================================================
    // 5. UI HELPERS (Toast, Modals, Timer, WakeLock)
    // =========================================================================
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
    }

    function openTagModal(rawAction) {
      const meta = findTagMeta(rawAction);
      const cg = COLOR_GROUPS[meta.group] || COLOR_GROUPS.gray;
      const badge = document.getElementById('modalTagBadge');
      badge.className = `inline-block text-xs font-bold px-3 py-1 rounded-full ${cg.badgeClass}`;
      badge.textContent = meta.name;
      document.getElementById('modalTagGroup').textContent = `${cg.name} 계열`;
      document.getElementById('modalTagDesc').textContent = meta.desc;
      document.getElementById('modalTagParams').textContent = meta.params || '자유 표기';

      const extraEl = document.getElementById('modalTagExtra');
      if (meta.extra && meta.extra.length > 0) {
        extraEl.innerHTML = meta.extra.map(line => `<div>${escapeHtml(line)}</div>`).join('');
        extraEl.classList.remove('hidden');
      } else {
        extraEl.classList.add('hidden');
      }
      document.getElementById('tagModal').classList.remove('hidden');
    }

    function closeTagModal() {
      document.getElementById('tagModal').classList.add('hidden');
    }

    function openRawModal(recipe) {
      document.getElementById('rawModalTitle').textContent = recipe.title;
      document.getElementById('rawModalPre').textContent = recipe.raw;
      document.getElementById('rawModal').classList.remove('hidden');
    }

    function closeRawModal() {
      document.getElementById('rawModal').classList.add('hidden');
    }

    function copyTextSafe(text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('클립보드에 복사되었습니다')).catch(() => fallbackCopy(text));
      } else {
        fallbackCopy(text);
      }
    }
    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast('클립보드에 복사되었습니다'); } catch (e) { showToast('복사에 실패했습니다'); }
      document.body.removeChild(ta);
    }

    function downloadMarkdownFile(filename, content) {
      const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename.endsWith('.md') ? filename : filename + '.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 500);
      showToast(`${a.download} 다운로드됨`);
    }

    // Multi-Timer Engine (Concurrent timers + Next Step preview)
    let activeTimers = [];
    let timerIntervalId = null;

    function buildNextStepPreview(recipe, stepIdx) {
      if (!recipe || !recipe.steps[stepIdx + 1]) return '마무리';
      const next = recipe.steps[stepIdx + 1];
      const firstIng = next.ingredients && next.ingredients[0] ? next.ingredients[0].name : '';
      return firstIng ? `${next.action} (${firstIng})` : next.action;
    }

    function formatTimerStatus(remaining) {
      if (remaining > 0) return formatTimer(remaining);
      return '+' + formatTimer(Math.abs(remaining));
    }

    let timerAudioCtx = null;

    function unlockTimerAudio() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!timerAudioCtx) timerAudioCtx = new AudioCtx();
        if (timerAudioCtx.state === 'suspended') timerAudioCtx.resume();
      } catch (e) { /* ignore audio unlock errors */ }
    }

    function playTimerAlarm() {
      try {
        if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 300]);
      } catch (e) {}
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!timerAudioCtx) timerAudioCtx = new AudioCtx();
        if (timerAudioCtx.state === 'suspended') timerAudioCtx.resume();
        const now = timerAudioCtx.currentTime;
        const notes = [880, 1046.5, 1318.5];
        notes.forEach((freq, idx) => {
          const osc = timerAudioCtx.createOscillator();
          const gain = timerAudioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.14);
          gain.gain.setValueAtTime(0.001, now + idx * 0.14);
          gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.14 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.14 + 0.13);
          osc.connect(gain);
          gain.connect(timerAudioCtx.destination);
          osc.start(now + idx * 0.14);
          osc.stop(now + idx * 0.14 + 0.14);
        });
      } catch (e) { /* ignore audio playback errors */ }
    }

    function ensureTimerLoop() {
      const anyRunning = activeTimers.some(t => t.running);
      if (anyRunning && !timerIntervalId) {
        timerIntervalId = setInterval(tickAllTimers, 1000);
      } else if (!anyRunning && timerIntervalId) {
        clearInterval(timerIntervalId);
        timerIntervalId = null;
      }
    }

    function startOrToggleStepTimer(recipe, stepIdx, seconds) {
      unlockTimerAudio();
      const id = `${recipe.id}:${stepIdx}`;
      const existing = activeTimers.find(t => t.id === id);
      if (existing) {
        if (existing.remaining <= 0) {
          removeTimerById(id);
          return;
        }
        existing.running = !existing.running;
      } else {
        const st = recipe.steps[stepIdx];
        const meta = findTagMeta(st.action);
        const cg = COLOR_GROUPS[meta.group] || COLOR_GROUPS.gray;
        activeTimers.push({
          id,
          recipeId: recipe.id,
          recipeTitle: recipe.title,
          stepIdx,
          action: st.action,
          dot: cg.dot,
          totalSec: seconds,
          remaining: seconds,
          running: true
        });
      }
      ensureTimerLoop();
      renderTimerDock();
      updateInlineStepTimerBadges();
      if (state.view === 'active' || state.view === 'list') renderActiveView();
    }

    function startOvenPreheatTimer(recipe, minutes, temp) {
      unlockTimerAudio();
      const id = `${recipe.id}:preheat`;
      const sec = Math.max(1, Math.round(minutes * 60));
      const existing = activeTimers.find(t => t.id === id);
      if (existing) {
        existing.remaining = sec;
        existing.running = true;
      } else {
        activeTimers.push({
          id,
          recipeId: recipe.id,
          recipeTitle: recipe.title,
          stepIdx: 0,
          action: `오븐 예열 ${temp}°C`,
          dot: '#C2593F',
          totalSec: sec,
          remaining: sec,
          running: true
        });
      }
      ensureTimerLoop();
      renderTimerDock();
    }

    function tickAllTimers() {
      let justFinished = [];
      let shouldAlarm = false;
      activeTimers.forEach(t => {
        if (t.running) {
          t.remaining -= 1;
          if (t.remaining === 0) {
            justFinished.push(`${t.recipeTitle} · ${t.action} 완료`);
            shouldAlarm = true;
          } else if (t.remaining < 0 && Math.abs(t.remaining) % 10 === 0) {
            shouldAlarm = true;
          }
        }
      });
      ensureTimerLoop();
      renderTimerDock();
      updateInlineStepTimerBadges();
      if (shouldAlarm) playTimerAlarm();
      if (justFinished.length > 0) {
        showToast(justFinished[0]);
      }
    }

    function toggleTimerById(id) {
      const t = activeTimers.find(x => x.id === id);
      if (!t) return;
      t.running = !t.running;
      ensureTimerLoop();
      renderTimerDock();
      updateInlineStepTimerBadges();
    }

    function removeTimerById(id) {
      activeTimers = activeTimers.filter(x => x.id !== id);
      ensureTimerLoop();
      renderTimerDock();
      updateInlineStepTimerBadges();
    }

    function jumpToNextStep(recipeId, nextStepIdx) {
      if (state.view !== 'detail' || state.activeRecipeId !== recipeId) {
        switchView('detail', recipeId);
      }
      if (nextStepIdx === null || nextStepIdx === undefined) return;
      const el = document.getElementById(`step-card-${nextStepIdx}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-stone-800');
        setTimeout(() => el.classList.remove('ring-2', 'ring-stone-800'), 1100);
      }
    }

    function renderTimerDock() {
      const dock = document.getElementById('timerDock');
      if (activeTimers.length === 0) {
        dock.classList.add('hidden');
        dock.innerHTML = '';
        return;
      }
      dock.classList.remove('hidden');
      const pauseSvg = '<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
      const playSvg = '<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
      const closeSvg = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>';
      const checkSvg = '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';

      dock.innerHTML = activeTimers.map(t => {
        const overtime = t.remaining <= 0;
        return `
          <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl shadow-lg border transition ${overtime ? 'bg-rose-600 text-white border-rose-500' : 'bg-stone-900/95 text-white border-stone-800'}">
            <button data-jump-recipe="${escapeHtml(t.recipeId)}" data-jump-step="${t.stepIdx !== null ? t.stepIdx : ''}" class="flex items-center gap-2 min-w-0 flex-1 text-left">
              <span class="w-2 h-2 rounded-full shrink-0" style="background:${overtime ? '#FFFFFF' : t.dot}"></span>
              <span class="min-w-0 truncate text-xs font-bold">${escapeHtml(t.recipeTitle)}</span>
              <span class="text-xs shrink-0 ${overtime ? 'text-rose-100' : 'text-stone-400'}">·</span>
              <span class="text-xs font-semibold shrink-0 ${overtime ? 'text-rose-100' : 'text-stone-300'}">${escapeHtml(t.action)}</span>
            </button>
            <div class="flex items-center gap-1.5 shrink-0">
              <span class="text-sm font-bold num-input ${overtime ? 'text-white' : (t.running ? 'text-amber-400' : 'text-stone-400')}">${formatTimerStatus(t.remaining)}</span>
              <button data-timer-toggle="${escapeHtml(t.id)}" class="w-7 h-7 rounded-lg flex items-center justify-center ${overtime ? 'bg-rose-800/70 text-white' : 'bg-stone-800 text-stone-200 hover:bg-stone-700'}" aria-label="일시정지 또는 재개">
                ${t.running ? pauseSvg : playSvg}
              </button>
              <button data-timer-remove="${escapeHtml(t.id)}" class="w-7 h-7 rounded-lg flex items-center justify-center ${overtime ? 'bg-white text-rose-700' : 'bg-stone-800 text-stone-400 hover:text-white'}" aria-label="타이머 종료">${overtime ? checkSvg : closeSvg}</button>
            </div>
          </div>
        `;
      }).join('');
    }

    function updateInlineStepTimerBadges() {
      document.querySelectorAll('[data-start-timer]').forEach(btn => {
        const si = parseInt(btn.getAttribute('data-step-idx'), 10);
        const sec = parseInt(btn.getAttribute('data-start-timer'), 10);
        const id = `${state.activeRecipeId}:${si}`;
        const active = activeTimers.find(t => t.id === id);
        const labelSpan = btn.querySelector('.timer-chip-label');
        if (!labelSpan) return;
        btn.classList.remove('bg-stone-900', 'text-amber-400', 'border-stone-900', 'bg-rose-600', 'text-white', 'border-rose-600', 'bg-amber-50', 'text-amber-900', 'border-amber-200');
        if (active && active.remaining <= 0) {
          labelSpan.textContent = formatTimerStatus(active.remaining);
          btn.classList.add('bg-rose-600', 'text-white', 'border-rose-600');
        } else if (active) {
          labelSpan.textContent = formatTimer(active.remaining);
          btn.classList.add('bg-stone-900', 'text-amber-400', 'border-stone-900');
        } else {
          labelSpan.textContent = formatShortDuration(sec);
          btn.classList.add('bg-amber-50', 'text-amber-900', 'border-amber-200');
        }
      });
    }

    // Screen Wake Lock
    async function toggleWakeLock() {
      if (state.wakeLockActive) {
        if (state.wakeLockSentinel) {
          try { await state.wakeLockSentinel.release(); } catch (e) {}
          state.wakeLockSentinel = null;
        }
        state.wakeLockActive = false;
        updateWakeLockUI();
        showToast('화면 유지 OFF');
        return;
      }
      if ('wakeLock' in navigator) {
        try {
          state.wakeLockSentinel = await navigator.wakeLock.request('screen');
          state.wakeLockActive = true;
          updateWakeLockUI();
          showToast('화면 유지 ON');
          return;
        } catch (e) { /* fallback */ }
      }
      state.wakeLockActive = true;
      updateWakeLockUI();
      showToast('화면 유지 ON');
    }
    function updateWakeLockUI() {
      const btn = document.getElementById('btnWakeLock');
      const dot = document.getElementById('wakeDot');
      if (state.wakeLockActive) {
        btn.classList.add('border-emerald-500', 'text-emerald-700', 'bg-emerald-50');
        btn.classList.remove('border-stone-300', 'text-stone-600', 'bg-white');
        dot.classList.add('bg-emerald-500');
        dot.classList.remove('bg-stone-300');
      } else {
        btn.classList.remove('border-emerald-500', 'text-emerald-700', 'bg-emerald-50');
        btn.classList.add('border-stone-300', 'text-stone-600', 'bg-white');
        dot.classList.remove('bg-emerald-500');
        dot.classList.add('bg-stone-300');
      }
    }

    function escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    // =========================================================================
    // 6. VIEW NAVIGATION & RENDERING
    // =========================================================================
    function switchView(viewName, recipeId) {
      const prevView = state.view;
      if (viewName === 'detail' && (prevView === 'list' || prevView === 'active')) {
        state.returnView = prevView;
      }
      state.view = viewName;
      if (recipeId !== undefined) {
        state.activeRecipeId = recipeId;
        state.scaleFactor = state.savedScales[recipeId] || 1;
        state.customOverrides = { ...(state.savedOverrides[recipeId] || {}) };
        state.linkEnabled = true;
        const r = state.recipes.find(x => x.id === recipeId);
        state.allIngOpen = true;
        state.ovenPanelOpen = Boolean(r && (r.ovenDefault || state.ovenSettings[recipeId] || r.tags.includes('베이킹') || r.tags.includes('오븐')));
      }

      const isWorkspace = (viewName === 'list' || viewName === 'detail');
      const viewListEl = document.getElementById('viewList');
      const listSidebarEl = document.getElementById('listSidebar');
      const rightPaneEl = document.getElementById('rightWorkspacePane');
      const desktopActiveWrapEl = document.getElementById('desktopActiveWrapper');
      const viewDetailEl = document.getElementById('viewDetail');

      viewListEl.classList.toggle('hidden', !isWorkspace);
      viewListEl.classList.toggle('p-4', viewName === 'list');
      viewListEl.classList.toggle('p-0', viewName === 'detail');

      // On md+ (768px+), listSidebar stays permanently visible & untouched; on mobile, detail hides listSidebar
      if (listSidebarEl) {
        listSidebarEl.classList.toggle('hidden', viewName === 'detail');
        listSidebarEl.classList.toggle('md:block', viewName === 'detail');
      }
      if (rightPaneEl) {
        rightPaneEl.classList.toggle('hidden', viewName === 'list');
        rightPaneEl.classList.toggle('md:block', viewName === 'list');
      }
      if (desktopActiveWrapEl) {
        desktopActiveWrapEl.classList.toggle('hidden', viewName !== 'list');
      }
      if (viewDetailEl) {
        viewDetailEl.classList.toggle('hidden', viewName !== 'detail');
      }

      document.getElementById('viewActive').classList.toggle('hidden', viewName !== 'active');
      document.getElementById('viewParser').classList.toggle('hidden', viewName !== 'parser');
      document.getElementById('viewGlossary').classList.toggle('hidden', viewName !== 'glossary');

      const btnBack = document.getElementById('btnBack');
      const btnCart = document.getElementById('btnDetailCart');
      const btnWake = document.getElementById('btnWakeLock');
      const btnRaw = document.getElementById('btnViewRaw');
      const titleEl = document.getElementById('headerTitle');

      if (viewName === 'detail') {
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        btnBack.classList.remove('hidden');
        btnBack.classList.add('md:hidden');
        btnCart.classList.remove('hidden');
        btnWake.classList.remove('hidden');
        btnRaw.classList.remove('hidden');
        titleEl.textContent = window.innerWidth >= 768 ? 'CookLog' : (recipe ? recipe.title : '레시피');
        const deskTitleEl = document.getElementById('desktopDetailTitle');
        if (deskTitleEl) deskTitleEl.textContent = recipe ? recipe.title : '레시피';
        renderDetailView();
        updateSelectedRecipeHighlight();
      } else {
        btnBack.classList.add('hidden');
        btnBack.classList.remove('md:hidden');
        btnCart.classList.add('hidden');
        btnWake.classList.toggle('hidden', viewName !== 'list' && viewName !== 'active');
        btnRaw.classList.add('hidden');
        if (viewName === 'list') {
          titleEl.textContent = 'CookLog';
          if (!document.getElementById('recipeCardsContainer').children.length) {
            renderListView();
          } else {
            updateSelectedRecipeHighlight();
          }
          renderActiveView();
        } else if (viewName === 'active') {
          titleEl.textContent = '진행중';
          renderActiveView();
        } else if (viewName === 'parser') {
          titleEl.textContent = '레시피 추가';
          renderParserPreview();
        } else if (viewName === 'glossary') {
          titleEl.textContent = '태그 사전';
          renderGlossaryView();
        }
      }
      updateNavCartBadge();

      // Update mobile & desktop nav styling
      document.querySelectorAll('.nav-btn').forEach(btn => {
        const target = btn.getAttribute('data-nav');
        const active = (viewName === target) || (viewName === 'detail' && target === 'list');
        const isDesktopBtn = Boolean(btn.closest('header'));
        btn.classList.toggle('text-stone-900', active);
        btn.classList.toggle('font-semibold', active);
        btn.classList.toggle('text-stone-400', !active && !isDesktopBtn);
        btn.classList.toggle('text-stone-500', !active && isDesktopBtn);
        btn.classList.toggle('font-medium', !active);
        if (isDesktopBtn) {
          btn.classList.toggle('bg-white', active);
          btn.classList.toggle('shadow-sm', active);
        }
      });

      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    function updateSelectedRecipeHighlight() {
      const selectedId = state.view === 'detail' ? state.activeRecipeId : null;
      document.querySelectorAll('#recipeCardsContainer [data-open-recipe]').forEach(card => {
        const isSel = selectedId && card.getAttribute('data-open-recipe') === selectedId;
        card.classList.toggle('md:ring-2', Boolean(isSel));
        card.classList.toggle('md:ring-stone-900', Boolean(isSel));
        card.classList.toggle('md:bg-stone-50', Boolean(isSel));
      });
    }

    // --- RENDER LIST VIEW ---
    function renderListView() {
      // Always pin 전체 and 베이킹 first; show 1-row collapsed + expand toggle so PC/mobile can pick any tag
      const tagSet = new Set(['전체', '베이킹']);
      state.recipes.forEach(r => r.tags.forEach(t => tagSet.add(t)));
      const allCats = Array.from(tagSet);
      const COLLAPSED_LIMIT = 4;
      const needsToggle = allCats.length > COLLAPSED_LIMIT;
      let visibleCats = allCats;
      if (needsToggle && !state.catExpanded) {
        visibleCats = allCats.slice(0, COLLAPSED_LIMIT);
        if (!visibleCats.includes(state.activeCategory) && allCats.includes(state.activeCategory)) {
          visibleCats = [...visibleCats.slice(0, COLLAPSED_LIMIT - 1), state.activeCategory];
        }
      }
      const hiddenCount = allCats.length - visibleCats.length;
      const filterBar = document.getElementById('categoryFilterBar');
      const pillsHtml = visibleCats.map(cat => {
        const active = state.activeCategory === cat;
        return `<button data-cat="${escapeHtml(cat)}" class="cat-pill shrink-0 text-xs px-3 py-1.5 rounded-full font-medium transition ${active ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-600 hover:bg-stone-100'}">${escapeHtml(cat)}</button>`;
      }).join('');
      const toggleHtml = needsToggle
        ? `<button data-toggle-cats="1" class="shrink-0 text-xs px-2.5 py-1.5 rounded-full font-semibold bg-stone-100 border border-stone-200 text-stone-600 hover:bg-stone-200 transition">${state.catExpanded ? '접기' : `+${hiddenCount}`}</button>`
        : '';
      filterBar.innerHTML = pillsHtml + toggleHtml;

      const q = state.searchQuery.trim().toLowerCase();
      const filtered = state.recipes.filter(r => {
        if (state.activeCategory !== '전체' && !r.tags.includes(state.activeCategory)) return false;
        if (!q) return true;
        const hay = [
          r.title,
          r.tags.join(' '),
          ...r.steps.map(s => s.action + ' ' + s.meta + ' ' + s.ingredients.map(i => i.name).join(' '))
        ].join(' ').toLowerCase();
        return hay.includes(q);
      });

      const container = document.getElementById('recipeCardsContainer');
      const prevScrollTop = container.scrollTop;
      if (filtered.length === 0) {
        container.innerHTML = `<div class="bg-white border border-stone-200 rounded-2xl p-8 text-center text-sm text-stone-500">조건에 맞는 레시피가 없습니다.</div>`;
        return;
      }

      container.innerHTML = filtered.map(r => {
        const inCart = isInCart(r.id);
        const gear = detectEquipment(r);
        const gearBadges = gear.map(g => {
          const cls = g === '오븐'
            ? 'bg-amber-50 text-amber-900 border-amber-200'
            : (g === '수비드'
              ? 'bg-sky-50 text-sky-900 border-sky-200'
              : (g === '팬프라이'
                ? 'bg-orange-50 text-orange-900 border-orange-200'
                : 'bg-stone-100 text-stone-600 border-stone-200'));
          return `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-md border ${cls}">${escapeHtml(g)}</span>`;
        }).join('');

        return `
          <article data-open-recipe="${escapeHtml(r.id)}" class="recipe-card cursor-pointer bg-white border rounded-2xl px-4 py-3.5 hover:border-stone-400 active:scale-[0.995] transition ${inCart ? 'border-stone-800' : 'border-stone-200'}">
            <div class="flex items-center justify-between gap-2">
              <div class="min-w-0 space-y-1.5">
                <h2 class="text-base font-bold text-stone-900 truncate">${escapeHtml(r.title)}</h2>
                ${gearBadges ? `<div class="flex flex-wrap items-center gap-1.5">${gearBadges}</div>` : ''}
              </div>
              <button data-toggle-cart="${escapeHtml(r.id)}" class="shrink-0 text-[11px] font-bold px-2.5 py-1.5 rounded-full border transition ${inCart ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-100'}">
                ${inCart ? '진행중' : '+ 담기'}
              </button>
            </div>
          </article>
        `;
      }).join('');
      container.scrollTop = prevScrollTop;
      updateSelectedRecipeHighlight();
    }

    // --- RENDER ACTIVE (진행중) VIEW (Mobile tab + Desktop right panel) ---
    function renderActiveView() {
      const containers = [
        document.getElementById('activeRecipesContainer'),
        document.getElementById('desktopActivePanelContainer')
      ].filter(Boolean);
      const activeRecipes = state.activeCart
        .map(id => state.recipes.find(r => r.id === id))
        .filter(Boolean);

      if (activeRecipes.length === 0) {
        const emptyHtml = `<div class="bg-white border border-dashed border-stone-300 rounded-2xl p-10 text-center text-sm text-stone-400">담은 레시피가 없습니다.</div>`;
        containers.forEach(c => { c.innerHTML = emptyHtml; });
        return;
      }

      const cardsHtml = activeRecipes.map(r => {
        const checks = state.checkedSteps[r.id] || {};
        const doneCount = r.steps.reduce((acc, _, idx) => acc + (checks[idx] ? 1 : 0), 0);
        const pct = r.steps.length > 0 ? Math.round((doneCount / r.steps.length) * 100) : 0;
        const nextIdx = r.steps.findIndex((_, idx) => !checks[idx]);
        const nextStep = nextIdx >= 0 ? r.steps[nextIdx] : null;
        const scale = state.savedScales[r.id] || 1;
        const recipeOverrides = state.savedOverrides[r.id] || {};
        const hasOverrides = Object.keys(recipeOverrides).length > 0;
        const isScaled = Math.abs(scale - 1) > 0.001;
        const scaleLabel = hasOverrides
          ? '개별수정'
          : (isScaled ? `${Number.isInteger(scale) ? scale : Number(scale.toFixed(2))}x` : '');
        const scaledTotal = r.baseTotalGrams * scale;
        const oven = state.ovenSettings[r.id] || r.ovenDefault;

        const navControlsHtml = nextStep
          ? `
            <div class="grid grid-cols-2 gap-2">
              <button data-active-prev="${escapeHtml(r.id)}" class="py-1.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-35" ${doneCount === 0 ? 'disabled' : ''}>이전</button>
              <button data-active-next="${escapeHtml(r.id)}" data-step-idx="${nextIdx}" class="py-1.5 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 active:scale-[0.99] transition">다음</button>
            </div>
          `
          : `
            <div class="grid grid-cols-2 gap-2">
              <button data-active-prev="${escapeHtml(r.id)}" class="py-1.5 rounded-xl border border-stone-200 bg-white text-xs font-semibold text-stone-600 hover:bg-stone-100">이전</button>
              <button data-active-reset="${escapeHtml(r.id)}" class="py-1.5 rounded-xl bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition">처음으로</button>
            </div>
          `;

        let stepRowHtml = '';
        if (nextStep) {
          const meta = findTagMeta(nextStep.action);
          const cg = COLOR_GROUPS[meta.group] || COLOR_GROUPS.gray;
          const durSec = extractDurationSeconds(nextStep.meta);
          const activeTimer = activeTimers.find(t => t.id === `${r.id}:${nextIdx}`);
          const ingRowsHtml = nextStep.ingredients.length > 0
            ? `<div class="grid grid-cols-2 gap-x-3 gap-y-1 pt-1">${nextStep.ingredients.map((ing, ii) => {
                const ov = recipeOverrides[`${nextIdx}-${ii}`];
                const amt = ov !== undefined ? ov : (ing.baseAmount * scale);
                const qty = ing.scalable
                  ? `${formatGrams(amt)}${ing.unit}`
                  : escapeHtml(ing.fixedText || '적당량');
                return `
                  <div class="flex items-center justify-between gap-1 text-xs">
                    <span class="text-stone-700 font-medium truncate">${escapeHtml(ing.name)}${ing.percent ? ` <span class="text-[10px] font-bold text-sky-900">${escapeHtml(ing.percent)}</span>` : ''}</span>
                    <span class="font-bold text-stone-900 shrink-0 num-input">${qty}</span>
                  </div>
                `;
              }).join('')}</div>`
            : '';

          stepRowHtml = `
            <div class="space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-1.5 min-w-0">
                  <span class="text-[11px] font-bold text-stone-400 num-input">${String(nextIdx + 1).padStart(2, '0')}</span>
                  <button data-open-tag="${escapeHtml(nextStep.action)}" class="cursor-pointer text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 ${cg.badgeClass} hover:opacity-85 active:scale-95 transition">${escapeHtml(nextStep.action)}</button>
                </div>
                ${durSec ? `
                  <button data-active-timer="${durSec}" data-active-recipe="${escapeHtml(r.id)}" data-active-step="${nextIdx}" class="shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-lg border num-input ${activeTimer ? (activeTimer.remaining <= 0 ? 'bg-rose-600 text-white border-rose-600' : 'bg-stone-900 text-amber-400 border-stone-900') : 'bg-amber-50 border-amber-200 text-amber-900'}">
                    ${activeTimer ? formatTimerStatus(activeTimer.remaining) : formatShortDuration(durSec)}
                  </button>
                ` : ''}
              </div>
              ${nextStep.meta ? `<div class="px-2.5 py-1.5 rounded-xl bg-stone-50 border border-stone-200/70 text-xs font-medium text-stone-700 leading-snug">${escapeHtml(nextStep.meta)}</div>` : ''}
              ${ingRowsHtml}
              ${nextStep.memos && nextStep.memos.length > 0 ? `
                <div class="rounded-xl bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 px-2.5 py-2 space-y-1">
                  ${nextStep.memos.map(m => `<p class="text-xs font-medium text-amber-950 leading-relaxed"><span class="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500 text-white mr-1.5 align-middle">메모</span>${escapeHtml(m)}</p>`).join('')}
                </div>
              ` : ''}
            </div>
          `;
        } else {
          stepRowHtml = `<div class="text-xs font-bold text-emerald-700 py-1">모든 스텝 완료</div>`;
        }

        return `
          <article data-open-recipe="${escapeHtml(r.id)}" class="cursor-pointer bg-white border border-stone-200 rounded-2xl p-4 hover:border-stone-400 transition space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5 min-w-0">
                <h2 class="text-base font-bold text-stone-900 truncate">${escapeHtml(r.title)}</h2>
                ${scaleLabel ? `<span class="shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 num-input">${escapeHtml(scaleLabel)}</span>` : ''}
              </div>
              <button data-remove-cart="${escapeHtml(r.id)}" class="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200">빼기</button>
            </div>

            ${navControlsHtml}

            <div class="flex items-center gap-2">
              <div class="flex-1 h-1.5 rounded-full bg-stone-100 overflow-hidden">
                <div class="h-full bg-stone-800 rounded-full transition-all" style="width:${pct}%"></div>
              </div>
              <span class="text-[11px] font-bold text-stone-500 num-input">${doneCount}/${r.steps.length}</span>
            </div>

            <div class="pt-2 border-t border-stone-100">
              ${stepRowHtml}
            </div>
          </article>
        `;
      }).join('');
      containers.forEach(c => { c.innerHTML = cardsHtml; });
    }

    // --- RENDER DETAIL VIEW ---
    function getIngredientCurrentAmount(stepIdx, ingIdx, ing) {
      const key = `${stepIdx}-${ingIdx}`;
      if (state.customOverrides[key] !== undefined) {
        return state.customOverrides[key];
      }
      return ing.baseAmount * state.scaleFactor;
    }

    function computeCurrentTotal(recipe) {
      let sum = 0;
      recipe.steps.forEach((st, si) => {
        st.ingredients.forEach((ing, ii) => {
          if (ing.scalable) {
            sum += getIngredientCurrentAmount(si, ii, ing);
          }
        });
      });
      return sum;
    }

    function renderAllIngredientsBox(recipe) {
      const box = document.getElementById('detailAllIngredients');
      if (!box || !recipe) return;

      // Aggregate ingredients across all steps (merge same name + unit)
      const merged = [];
      const indexMap = new Map();
      recipe.steps.forEach((st, si) => {
        st.ingredients.forEach((ing, ii) => {
          if (ing.scalable) {
            const key = `${ing.name}__${ing.unit}`;
            const amt = getIngredientCurrentAmount(si, ii, ing);
            if (indexMap.has(key)) {
              const target = merged[indexMap.get(key)];
              target.amount += amt;
            } else {
              indexMap.set(key, merged.length);
              merged.push({
                key,
                name: ing.name,
                amount: amt,
                unit: ing.unit,
                percent: ing.percent,
                scalable: true
              });
            }
          } else {
            const key = `${ing.name}__fixed`;
            if (!indexMap.has(key)) {
              indexMap.set(key, merged.length);
              merged.push({
                key,
                name: ing.name,
                fixedText: ing.fixedText || '적당량',
                percent: ing.percent,
                scalable: false
              });
            }
          }
        });
      });

      if (merged.length === 0) {
        box.classList.add('hidden');
        return;
      }
      box.classList.remove('hidden');

      const prepMap = state.checkedPrep[recipe.id] || {};
      const doneCount = merged.filter(m => prepMap[m.key]).length;

      box.innerHTML = `
        <button id="btnToggleAllIng" class="w-full flex items-center justify-between text-left">
          <div class="flex items-center gap-2">
            <span class="text-xs font-bold text-stone-900">전체 재료</span>
            <span class="text-[11px] font-semibold text-stone-400 num-input">${doneCount}/${merged.length}</span>
          </div>
          <span class="text-[11px] font-semibold text-stone-400">${state.allIngOpen ? '접기' : '펼치기'}</span>
        </button>
        ${state.allIngOpen ? `
          <div class="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-2 border-t border-stone-100">
            ${merged.map(m => {
              const checked = Boolean(prepMap[m.key]);
              return `
                <button data-prep-key="${escapeHtml(m.key)}" class="flex items-center justify-between gap-1.5 text-left py-1 px-1.5 rounded-lg hover:bg-stone-50 transition ${checked ? 'opacity-40 line-through' : ''}">
                  <span class="text-xs font-medium text-stone-800 truncate">${escapeHtml(m.name)}</span>
                  <span class="text-xs font-bold text-stone-900 shrink-0 num-input">${m.scalable ? formatGrams(m.amount) + m.unit : escapeHtml(m.fixedText)}</span>
                </button>
              `;
            }).join('')}
          </div>
        ` : ''}
      `;
    }

    function renderDetailView() {
      const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
      if (!recipe) return;

      // Update scaling controls
      const currentTotal = computeCurrentTotal(recipe);
      const totalInput = document.getElementById('totalWeightInput');
      if (document.activeElement !== totalInput) {
        totalInput.value = formatGrams(currentTotal);
      }

      const toggleBtn = document.getElementById('btnLinkToggle');
      toggleBtn.classList.toggle('toggle-on', state.linkEnabled);
      toggleBtn.classList.toggle('bg-emerald-600', state.linkEnabled);
      toggleBtn.classList.toggle('bg-stone-300', !state.linkEnabled);
      toggleBtn.setAttribute('aria-checked', String(state.linkEnabled));

      state.savedScales[recipe.id] = state.scaleFactor;
      safeStorageSet(STORAGE_KEY_SCALES, state.savedScales);
      if (Object.keys(state.customOverrides).length > 0) {
        state.savedOverrides[recipe.id] = { ...state.customOverrides };
      } else {
        delete state.savedOverrides[recipe.id];
      }
      safeStorageSet(STORAGE_KEY_OVERRIDES, state.savedOverrides);
      if (Object.keys(state.customOverrides).length > 0) {
        state.savedOverrides[recipe.id] = { ...state.customOverrides };
      } else {
        delete state.savedOverrides[recipe.id];
      }
      safeStorageSet(STORAGE_KEY_OVERRIDES, state.savedOverrides);
      const hasOverrides = Object.keys(state.customOverrides).length > 0;
      const isModified = Math.abs(state.scaleFactor - 1) > 0.001 || hasOverrides;
      const scaleBadge = document.getElementById('scaleBadge');
      scaleBadge.textContent = hasOverrides ? '개별 수정됨' : `배율 ${state.scaleFactor.toFixed(2)}x`;
      scaleBadge.classList.toggle('text-emerald-700', isModified);
      scaleBadge.classList.toggle('text-stone-500', !isModified);
      document.getElementById('btnResetScale').classList.toggle('hidden', !isModified);

      // Cart toggle in header
      const btnCart = document.getElementById('btnDetailCart');
      const inCart = isInCart(recipe.id);
      btnCart.textContent = inCart ? '진행중' : '+ 담기';
      btnCart.classList.toggle('bg-stone-900', inCart);
      btnCart.classList.toggle('text-white', inCart);
      btnCart.classList.toggle('border-stone-900', inCart);
      btnCart.classList.toggle('bg-white', !inCart);
      btnCart.classList.toggle('text-stone-700', !inCart);
      btnCart.classList.toggle('border-stone-300', !inCart);

      // Oven Settings Bar
      const oven = getRecipeOvenSetting(recipe);
      const ovenBar = document.getElementById('ovenSettingsBar');
      const ovenToggleBtn = document.getElementById('btnToggleOvenPanel');
      ovenBar.classList.toggle('hidden', !state.ovenPanelOpen);
      ovenToggleBtn.classList.toggle('bg-stone-900', state.ovenPanelOpen);
      ovenToggleBtn.classList.toggle('text-white', state.ovenPanelOpen);
      ovenToggleBtn.classList.toggle('border-stone-900', state.ovenPanelOpen);
      ovenToggleBtn.classList.toggle('bg-white', !state.ovenPanelOpen);
      ovenToggleBtn.classList.toggle('text-stone-600', !state.ovenPanelOpen);
      ovenToggleBtn.classList.toggle('border-stone-300', !state.ovenPanelOpen);

      const tempInput = document.getElementById('ovenTempInput');
      if (document.activeElement !== tempInput) tempInput.value = oven.temp;
      document.getElementById('btnOvenMode').textContent = oven.mode;
      const preheatInput = document.getElementById('ovenPreheatInput');
      if (document.activeElement !== preheatInput) preheatInput.value = oven.preheat;

      // Tags row
      document.getElementById('detailTagsRow').innerHTML = recipe.tags.map(t =>
        `<span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-stone-200/70 text-stone-700">#${escapeHtml(t)}</span>`
      ).join('');

      // Render top All Ingredients summary
      renderAllIngredientsBox(recipe);

      // Steps
      const recipeChecks = state.checkedSteps[recipe.id] || {};
      const stepsContainer = document.getElementById('detailStepsContainer');
      stepsContainer.innerHTML = recipe.steps.map((st, si) => {
        const meta = findTagMeta(st.action);
        const cg = COLOR_GROUPS[meta.group] || COLOR_GROUPS.gray;
        const isDone = Boolean(recipeChecks[si]);
        const durationSec = extractDurationSeconds(st.meta);
        const stepNum = String(si + 1).padStart(2, '0');

        const ingredientsHtml = st.ingredients.length > 0
          ? `<div class="space-y-1.5">${st.ingredients.map((ing, ii) => {
              if (ing.scalable) {
                const curVal = getIngredientCurrentAmount(si, ii, ing);
                return `
                  <div class="flex items-center justify-between gap-2 py-0.5">
                    <div class="min-w-0 flex items-center gap-1.5 flex-wrap">
                      <span class="text-sm font-medium text-stone-800 step-title-strike">${escapeHtml(ing.name)}</span>
                      ${ing.percent ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-navy/10 bg-sky-100 text-sky-900 num-input">${escapeHtml(ing.percent)}</span>` : ''}
                    </div>
                    <div class="shrink-0 flex items-center bg-[#FAF9F6] border border-stone-200 rounded-lg px-2 py-1 focus-within:border-stone-600 focus-within:bg-white transition">
                      <input
                        type="number"
                        inputmode="decimal"
                        step="any"
                        data-step="${si}"
                        data-ing="${ii}"
                        value="${formatGrams(curVal)}"
                        class="ing-weight-input num-input w-14 text-right text-sm font-bold text-stone-900 bg-transparent focus:outline-none"
                        aria-label="${escapeHtml(ing.name)} 그람수"
                      />
                      <span class="text-xs font-medium text-stone-500 ml-1">${escapeHtml(ing.unit)}</span>
                    </div>
                  </div>
                `;
              } else {
                return `
                  <div class="flex items-center justify-between gap-2 py-1">
                    <span class="text-sm font-medium text-stone-800 step-title-strike">${escapeHtml(ing.name)}</span>
                    <span class="text-xs font-semibold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-lg">${escapeHtml(ing.fixedText || '적당량')}</span>
                  </div>
                `;
              }
            }).join('')}</div>`
          : '';

        const activeTimer = activeTimers.find(t => t.id === `${recipe.id}:${si}`);
        return `
          <div id="step-card-${si}" class="bg-white border border-stone-200 rounded-2xl p-3.5 transition ${isDone ? 'step-done' : ''}">
            <div class="flex items-start justify-between gap-2 mb-2.5">
              <div class="flex items-center gap-2 flex-wrap">
                <button data-check-step="${si}" class="w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition ${isDone ? 'bg-stone-800 border-stone-800 text-white' : 'border-stone-300 text-stone-400 hover:border-stone-500'}" aria-label="스텝 ${si + 1} 완료 체크">
                  ${isDone
                    ? '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>'
                    : `<span class="text-[10px] font-bold num-input">${stepNum}</span>`}
                </button>
                <button data-open-tag="${escapeHtml(st.action)}" class="text-xs font-bold px-2.5 py-1 rounded-full ${cg.badgeClass} active:scale-95 transition">
                  ${escapeHtml(st.action)}
                </button>
              </div>
              ${durationSec ? `
                <button data-start-timer="${durationSec}" data-step-idx="${si}" class="shrink-0 text-[11px] font-bold px-2 py-1 rounded-lg border active:scale-95 transition flex items-center gap-1 num-input ${activeTimer ? (activeTimer.remaining <= 0 ? 'bg-rose-600 text-white border-rose-600' : 'bg-stone-900 text-amber-400 border-stone-900') : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'}">
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path stroke-linecap="round" d="M12 9v4l2.5 1.5M9 2h6"/></svg>
                  <span class="timer-chip-label">${activeTimer ? formatTimerStatus(activeTimer.remaining) : formatShortDuration(durationSec)}</span>
                </button>
              ` : ''}
            </div>

            ${st.meta ? `
              <div class="mb-2.5 px-2.5 py-1.5 rounded-xl bg-stone-50 border border-stone-200/80 text-xs font-medium text-stone-700 leading-snug">
                ${escapeHtml(st.meta)}
              </div>
            ` : ''}

            ${ingredientsHtml ? `<div class="pl-1 border-t border-stone-100 pt-2">${ingredientsHtml}</div>` : ''}
            ${st.memos && st.memos.length > 0 ? `
              <div class="mt-3 rounded-xl bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 px-3 py-2.5 space-y-1.5">
                <div class="flex items-center gap-1.5">
                  <span class="inline-block text-[10px] font-bold tracking-wide px-1.5 py-0.5 rounded bg-amber-500 text-white">메모</span>
                </div>
                ${st.memos.map(m => `<p class="text-[13px] font-medium text-amber-950 leading-relaxed">${escapeHtml(m)}</p>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      if (recipe.memos && recipe.memos.length > 0) {
        stepsContainer.insertAdjacentHTML('afterbegin', `
          <div class="rounded-2xl bg-amber-50 border border-amber-200 border-l-4 border-l-amber-500 p-3.5 space-y-1.5">
            <div class="flex items-center gap-1.5">
              <span class="inline-block text-[10px] font-bold tracking-wide px-1.5 py-0.5 rounded bg-amber-500 text-white">메모</span>
            </div>
            ${recipe.memos.map(m => `<p class="text-[13px] font-medium text-amber-950 leading-relaxed">${escapeHtml(m)}</p>`).join('')}
          </div>
        `);
      }


    }

    // Update all ingredient inputs & total weight smoothly without losing focus on active input
    function syncScaledInputsInPlace(recipe, activeInputEl) {
      const currentTotal = computeCurrentTotal(recipe);
      const totalInput = document.getElementById('totalWeightInput');
      if (totalInput !== activeInputEl) {
        totalInput.value = formatGrams(currentTotal);
      }

      document.querySelectorAll('.ing-weight-input').forEach(inp => {
        if (inp === activeInputEl) return;
        const si = parseInt(inp.getAttribute('data-step'), 10);
        const ii = parseInt(inp.getAttribute('data-ing'), 10);
        const ing = recipe.steps[si]?.ingredients[ii];
        if (ing && ing.scalable) {
          inp.value = formatGrams(getIngredientCurrentAmount(si, ii, ing));
        }
      });

      const hasOverrides = Object.keys(state.customOverrides).length > 0;
      const isModified = Math.abs(state.scaleFactor - 1) > 0.001 || hasOverrides;
      const scaleBadge = document.getElementById('scaleBadge');
      scaleBadge.textContent = hasOverrides ? '개별 수정됨' : `배율 ${state.scaleFactor.toFixed(2)}x`;
      scaleBadge.classList.toggle('text-emerald-700', isModified);
      scaleBadge.classList.toggle('text-stone-500', !isModified);
      document.getElementById('btnResetScale').classList.toggle('hidden', !isModified);
      renderAllIngredientsBox(recipe);
    }

    // --- RENDER PARSER PREVIEW ---
    function renderParserPreview() {
      const text = document.getElementById('mdInput').value;
      const wrapper = document.getElementById('previewWrapper');
      const container = document.getElementById('parserPreviewContainer');
      const summary = document.getElementById('previewSummary');

      if (!text.trim()) {
        wrapper.classList.add('hidden');
        summary.textContent = '';
        container.innerHTML = '';
        return;
      }
      wrapper.classList.remove('hidden');

      const parsed = parseRecipeMarkdown(text);
      summary.textContent = `총량 ${formatGrams(parsed.baseTotalGrams)} g · ${parsed.steps.length} 스텝`;

      container.innerHTML = `
        <div class="bg-white border border-stone-200 rounded-2xl p-3.5 space-y-2">
          <div class="flex items-center justify-between">
            <h4 class="text-base font-bold text-stone-900">${escapeHtml(parsed.title)}</h4>
            <span class="text-xs font-bold text-stone-700 num-input">${formatGrams(parsed.baseTotalGrams)} g</span>
          </div>
          ${parsed.tags.length ? `<div class="flex flex-wrap gap-1">${parsed.tags.map(t => `<span class="text-[10px] px-2 py-0.5 rounded-full bg-stone-100 text-stone-600">#${escapeHtml(t)}</span>`).join('')}</div>` : ''}
        </div>
        ${parsed.steps.map((st, idx) => {
          const meta = findTagMeta(st.action);
          const cg = COLOR_GROUPS[meta.group] || COLOR_GROUPS.gray;
          return `
            <div class="bg-white border border-stone-200 rounded-2xl p-3 space-y-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-[10px] font-bold text-stone-400 num-input">${String(idx + 1).padStart(2, '0')}</span>
                <button data-open-tag="${escapeHtml(st.action)}" class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${cg.badgeClass}">${escapeHtml(st.action)}</button>
                ${st.meta ? `<span class="text-xs text-stone-600">${escapeHtml(st.meta)}</span>` : ''}
              </div>
              ${st.ingredients.length ? `
                <div class="divide-y divide-stone-100">
                  ${st.ingredients.map(ing => `
                    <div class="py-1 flex items-center justify-between text-xs">
                      <span class="text-stone-800 font-medium">${escapeHtml(ing.name)} ${ing.percent ? `<span class="text-[10px] font-bold px-1 rounded bg-sky-100 text-sky-900">${escapeHtml(ing.percent)}</span>` : ''}</span>
                      <span class="font-bold text-stone-700 num-input">${ing.scalable ? formatGrams(ing.baseAmount) + ' ' + ing.unit : escapeHtml(ing.fixedText || '적당량')}</span>
                    </div>
                  `).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      `;
    }

    // --- RENDER GLOSSARY VIEW ---
    function renderGlossaryView() {
      const filterBar = document.getElementById('glossaryColorFilter');
      const filterButtons = [
        { key: 'all', label: `전체 (${TAG_DICTIONARY.length})` },
        ...Object.entries(COLOR_GROUPS).map(([k, v]) => ({
          key: k,
          label: `${v.name} (${TAG_DICTIONARY.filter(t => t.group === k).length})`
        }))
      ];
      filterBar.innerHTML = filterButtons.map(b => {
        const active = state.glossaryColor === b.key;
        return `<button data-gcolor="${b.key}" class="gcolor-btn text-[11px] font-semibold px-2.5 py-1 rounded-full transition ${active ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}">${b.label}</button>`;
      }).join('');

      const groupsToShow = state.glossaryColor === 'all'
        ? Object.keys(COLOR_GROUPS)
        : [state.glossaryColor];

      const container = document.getElementById('glossaryListContainer');
      container.innerHTML = groupsToShow.map(gKey => {
        const cg = COLOR_GROUPS[gKey];
        const items = TAG_DICTIONARY.filter(t => t.group === gKey);
        return `
          <div class="bg-white border border-stone-200 rounded-2xl p-3.5 space-y-2.5">
            <div class="flex items-center gap-2">
              <span class="w-2.5 h-2.5 rounded-full" style="background:${cg.dot}"></span>
              <h3 class="text-xs font-bold text-stone-800">${cg.name} (${items.length})</h3>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${items.map(t => `
                <button data-open-tag="${escapeHtml(t.name)}" class="text-xs font-semibold px-2.5 py-1 rounded-full ${cg.badgeClass} active:scale-95 transition">
                  ${escapeHtml(t.name)}
                </button>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');
    }

    // =========================================================================
    // 7. EVENT LISTENERS
    // =========================================================================
    document.addEventListener('DOMContentLoaded', () => {
      loadAllRecipes();
      switchView('list');

      // Bottom Nav
      document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.editingRecipeId = null;
          switchView(btn.getAttribute('data-nav'));
        });
      });

      // Back Button
      document.getElementById('btnBack').addEventListener('click', () => switchView(state.returnView || 'list'));
      const btnDesktopBack = document.getElementById('btnDesktopBackToActive');
      if (btnDesktopBack) btnDesktopBack.addEventListener('click', () => switchView('list'));

      // Wake Lock
      document.getElementById('btnWakeLock').addEventListener('click', toggleWakeLock);

      // View Raw .md
      document.getElementById('btnViewRaw').addEventListener('click', () => {
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        if (recipe) openRawModal(recipe);
      });

      // Search & Category Filter
      document.getElementById('searchInput').addEventListener('input', e => {
        state.searchQuery = e.target.value;
        renderListView();
      });
      document.getElementById('categoryFilterBar').addEventListener('click', e => {
        if (e.target.closest('[data-toggle-cats]')) {
          state.catExpanded = !state.catExpanded;
          renderListView();
          return;
        }
        const btn = e.target.closest('.cat-pill');
        if (!btn) return;
        state.activeCategory = btn.getAttribute('data-cat');
        state.catExpanded = false;
        renderListView();
      });

      // List: Toggle cart or Open recipe
      document.getElementById('recipeCardsContainer').addEventListener('click', e => {
        const cartBtn = e.target.closest('[data-toggle-cart]');
        if (cartBtn) {
          e.stopPropagation();
          const tid = cartBtn.getAttribute('data-toggle-cart');
          toggleCart(tid);
          renderListView();
          renderActiveView();
          if (state.view === 'detail' && state.activeRecipeId === tid) {
            renderDetailView();
          }
          return;
        }
        const card = e.target.closest('[data-open-recipe]');
        if (!card) return;
        switchView('detail', card.getAttribute('data-open-recipe'));
      });

      // Shared Active (진행중) handler for mobile tab + desktop right panel
      function handleActiveContainerClick(e) {
        const activeTagBtn = e.target.closest('[data-open-tag]');
        if (activeTagBtn) {
          e.stopPropagation();
          openTagModal(activeTagBtn.getAttribute('data-open-tag'));
          return;
        }
        const rmBtn = e.target.closest('[data-remove-cart]');
        if (rmBtn) {
          e.stopPropagation();
          toggleCart(rmBtn.getAttribute('data-remove-cart'));
          renderListView();
          renderActiveView();
          return;
        }
        const nextBtn = e.target.closest('[data-active-next]');
        if (nextBtn) {
          e.stopPropagation();
          const rid = nextBtn.getAttribute('data-active-next');
          const si = parseInt(nextBtn.getAttribute('data-step-idx'), 10);
          if (!state.checkedSteps[rid]) state.checkedSteps[rid] = {};
          state.checkedSteps[rid][si] = true;
          safeStorageSet(STORAGE_KEY_CHECKS, state.checkedSteps);
          renderActiveView();
          return;
        }
        const prevBtn = e.target.closest('[data-active-prev]');
        if (prevBtn) {
          e.stopPropagation();
          const rid = prevBtn.getAttribute('data-active-prev');
          const recipe = state.recipes.find(r => r.id === rid);
          if (recipe && state.checkedSteps[rid]) {
            for (let i = recipe.steps.length - 1; i >= 0; i--) {
              if (state.checkedSteps[rid][i]) {
                state.checkedSteps[rid][i] = false;
                break;
              }
            }
            safeStorageSet(STORAGE_KEY_CHECKS, state.checkedSteps);
            renderActiveView();
          }
          return;
        }
        const resetBtn = e.target.closest('[data-active-reset]');
        if (resetBtn) {
          e.stopPropagation();
          const rid = resetBtn.getAttribute('data-active-reset');
          state.checkedSteps[rid] = {};
          safeStorageSet(STORAGE_KEY_CHECKS, state.checkedSteps);
          renderActiveView();
          return;
        }
        const timerBtn = e.target.closest('[data-active-timer]');
        if (timerBtn) {
          e.stopPropagation();
          const sec = parseInt(timerBtn.getAttribute('data-active-timer'), 10);
          const rid = timerBtn.getAttribute('data-active-recipe');
          const si = parseInt(timerBtn.getAttribute('data-active-step'), 10);
          const recipe = state.recipes.find(r => r.id === rid);
          if (recipe && sec > 0) {
            startOrToggleStepTimer(recipe, si, sec);
            renderActiveView();
          }
          return;
        }
        const card = e.target.closest('[data-open-recipe]');
        if (!card) return;
        switchView('detail', card.getAttribute('data-open-recipe'));
      }
      document.getElementById('activeRecipesContainer').addEventListener('click', handleActiveContainerClick);
      document.getElementById('desktopActivePanelContainer').addEventListener('click', handleActiveContainerClick);

      // Detail Header Cart Toggle
      document.getElementById('btnDetailCart').addEventListener('click', () => {
        if (!state.activeRecipeId) return;
        toggleCart(state.activeRecipeId);
        renderDetailView();
        renderListView();
        renderActiveView();
      });

      // Oven Settings Controls
      document.getElementById('btnToggleOvenPanel').addEventListener('click', () => {
        state.ovenPanelOpen = !state.ovenPanelOpen;
        renderDetailView();
      });
      document.getElementById('ovenTempInput').addEventListener('input', e => {
        if (!state.activeRecipeId) return;
        const val = parseInt(e.target.value, 10);
        if (!isNaN(val) && val > 0) saveRecipeOvenSetting(state.activeRecipeId, { temp: val });
      });
      document.getElementById('btnOvenMode').addEventListener('click', () => {
        if (!state.activeRecipeId) return;
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        const cur = getRecipeOvenSetting(recipe);
        const nextMode = OVEN_MODES[(OVEN_MODES.indexOf(cur.mode) + 1) % OVEN_MODES.length];
        saveRecipeOvenSetting(state.activeRecipeId, { mode: nextMode });
        document.getElementById('btnOvenMode').textContent = nextMode;
      });
      document.getElementById('ovenPreheatInput').addEventListener('input', e => {
        if (!state.activeRecipeId) return;
        const val = parseInt(e.target.value, 10);
        if (!isNaN(val) && val > 0) saveRecipeOvenSetting(state.activeRecipeId, { preheat: val });
      });
      document.getElementById('btnStartPreheat').addEventListener('click', () => {
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        if (!recipe) return;
        const oven = getRecipeOvenSetting(recipe);
        startOvenPreheatTimer(recipe, oven.preheat || 20, oven.temp || 180);
      });

      // Total Weight Input (Bidirectional Scaling)
      document.getElementById('totalWeightInput').addEventListener('input', e => {
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        if (!recipe || recipe.baseTotalGrams <= 0) return;
        const val = parseFloat(e.target.value);
        if (!isNaN(val) && val > 0) {
          state.customOverrides = {};
          state.scaleFactor = val / recipe.baseTotalGrams;
          syncScaledInputsInPlace(recipe, e.target);
        }
      });

      // Link Toggle ON/OFF
      document.getElementById('btnLinkToggle').addEventListener('click', () => {
        state.linkEnabled = !state.linkEnabled;
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        renderDetailView();
        showToast(state.linkEnabled ? '비율 연동 ON' : '비율 연동 OFF');
      });

      // Multiplier Quick Buttons
      document.querySelectorAll('.mult-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const mult = parseFloat(btn.getAttribute('data-mult'));
          const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
          if (!recipe || isNaN(mult)) return;
          state.customOverrides = {};
          state.scaleFactor = mult;
          syncScaledInputsInPlace(recipe, null);
        });
      });

      // Reset Scale
      document.getElementById('btnResetScale').addEventListener('click', () => {
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        if (!recipe) return;
        state.scaleFactor = 1;
        state.customOverrides = {};
        syncScaledInputsInPlace(recipe, null);
        showToast('기준 레시피 무게로 초기화되었습니다');
      });

      // All Ingredients Box Events (Collapse/Expand + Prep Check)
      document.getElementById('detailAllIngredients').addEventListener('click', e => {
        if (e.target.closest('#btnToggleAllIng')) {
          state.allIngOpen = !state.allIngOpen;
          const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
          renderAllIngredientsBox(recipe);
          return;
        }
        const prepBtn = e.target.closest('[data-prep-key]');
        if (prepBtn && state.activeRecipeId) {
          const key = prepBtn.getAttribute('data-prep-key');
          if (!state.checkedPrep[state.activeRecipeId]) state.checkedPrep[state.activeRecipeId] = {};
          state.checkedPrep[state.activeRecipeId][key] = !state.checkedPrep[state.activeRecipeId][key];
          const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
          renderAllIngredientsBox(recipe);
        }
      });

      // Detail Steps Delegated Events (Ingredient input, Check step, Open tag modal, Start timer)
      const detailSteps = document.getElementById('detailStepsContainer');
      detailSteps.addEventListener('input', e => {
        if (!e.target.classList.contains('ing-weight-input')) return;
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        if (!recipe) return;
        const si = parseInt(e.target.getAttribute('data-step'), 10);
        const ii = parseInt(e.target.getAttribute('data-ing'), 10);
        const ing = recipe.steps[si]?.ingredients[ii];
        if (!ing || !ing.scalable) return;

        const newVal = parseFloat(e.target.value);
        if (isNaN(newVal) || newVal < 0) return;

        if (state.linkEnabled) {
          if (ing.baseAmount > 0 && newVal > 0) {
            state.customOverrides = {};
            state.scaleFactor = newVal / ing.baseAmount;
            syncScaledInputsInPlace(recipe, e.target);
          }
        } else {
          state.customOverrides[`${si}-${ii}`] = newVal;
          syncScaledInputsInPlace(recipe, e.target);
        }
      });

      detailSteps.addEventListener('click', e => {
        const checkBtn = e.target.closest('[data-check-step]');
        if (checkBtn) {
          const si = checkBtn.getAttribute('data-check-step');
          const rid = state.activeRecipeId;
          if (!state.checkedSteps[rid]) state.checkedSteps[rid] = {};
          state.checkedSteps[rid][si] = !state.checkedSteps[rid][si];
          safeStorageSet(STORAGE_KEY_CHECKS, state.checkedSteps);
          renderDetailView();
          return;
        }
        const timerBtn = e.target.closest('[data-start-timer]');
        if (timerBtn) {
          const sec = parseInt(timerBtn.getAttribute('data-start-timer'), 10);
          const si = parseInt(timerBtn.getAttribute('data-step-idx'), 10);
          const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
          if (recipe && sec > 0) startOrToggleStepTimer(recipe, si, sec);
          return;
        }
      });

      // Global Delegated Tag Popup Click
      document.body.addEventListener('click', e => {
        const tagBtn = e.target.closest('[data-open-tag]');
        if (tagBtn) {
          openTagModal(tagBtn.getAttribute('data-open-tag'));
        }
      });

      // Clear Checks & Edit in Parser
      document.getElementById('btnClearChecks').addEventListener('click', () => {
        if (state.activeRecipeId) {
          state.checkedSteps[state.activeRecipeId] = {};
          safeStorageSet(STORAGE_KEY_CHECKS, state.checkedSteps);
          renderDetailView();
          showToast('완료 체크를 초기화했습니다');
        }
      });
      document.getElementById('btnEditInParser').addEventListener('click', () => {
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        if (!recipe) return;
        state.editingRecipeId = recipe.id;
        document.getElementById('mdInput').value = recipe.raw;
        switchView('parser');
      });

      // Parser View Events
      document.getElementById('mdInput').addEventListener('input', renderParserPreview);
      document.getElementById('btnLoadTemplate').addEventListener('click', () => {
        state.editingRecipeId = null;
        document.getElementById('mdInput').value = `# 레몬 버터 연어 구이
@양식 @생선 @빠른요리

[염수절임] 30분 · 냉장 · 4% 염수
- 물 500g
- 소금 20g (4.0%)

[시어링] 중강불 · 껍질쪽 4분
- 연어 필렛 300g
- 올리브오일 15g

[아로제] 약불 · 2분 · 버터 끼얹기
- 버터 30g
- 마늘 10g
- 타임 2g

[레스팅] 5분 · 실온 식힘망

> 메모: 염수절임 후 키친타월로 물기를 완벽히 닦아야 껍질이 바삭하게 구워짐`;
        renderParserPreview();
      });

      document.getElementById('btnSaveParsed').addEventListener('click', () => {
        const raw = document.getElementById('mdInput').value.trim();
        if (!raw) {
          showToast('레시피 내용을 입력해 주세요');
          return;
        }
        const newId = persistCustomRecipe(raw, state.editingRecipeId);
        state.editingRecipeId = null;
        showToast('레시피북에 저장되었습니다!');
        switchView('detail', newId);
      });

      document.getElementById('btnDownloadMd').addEventListener('click', () => {
        const raw = document.getElementById('mdInput').value.trim();
        if (!raw) {
          showToast('다운로드할 내용이 없습니다');
          return;
        }
        const parsed = parseRecipeMarkdown(raw);
        downloadMarkdownFile(parsed.filename, raw);
      });

      // Glossary Color Filter
      document.getElementById('glossaryColorFilter').addEventListener('click', e => {
        const btn = e.target.closest('.gcolor-btn');
        if (!btn) return;
        state.glossaryColor = btn.getAttribute('data-gcolor');
        renderGlossaryView();
      });

      // Modals Close & Copy
      document.getElementById('btnCloseTagModal').addEventListener('click', closeTagModal);
      document.getElementById('tagModal').addEventListener('click', e => {
        if (e.target.id === 'tagModal') closeTagModal();
      });
      document.getElementById('btnCloseRawModal').addEventListener('click', closeRawModal);
      document.getElementById('rawModal').addEventListener('click', e => {
        if (e.target.id === 'rawModal') closeRawModal();
      });
      document.getElementById('btnCopyRaw').addEventListener('click', () => {
        copyTextSafe(document.getElementById('rawModalPre').textContent);
      });
      document.getElementById('btnDownloadRaw').addEventListener('click', () => {
        const recipe = state.recipes.find(r => r.id === state.activeRecipeId);
        if (recipe) downloadMarkdownFile(recipe.filename, recipe.raw);
      });

      // Multi-Timer Dock Controls
      document.getElementById('timerDock').addEventListener('click', e => {
        const toggleBtn = e.target.closest('[data-timer-toggle]');
        if (toggleBtn) {
          toggleTimerById(toggleBtn.getAttribute('data-timer-toggle'));
          return;
        }
        const removeBtn = e.target.closest('[data-timer-remove]');
        if (removeBtn) {
          removeTimerById(removeBtn.getAttribute('data-timer-remove'));
          return;
        }
        const jumpBtn = e.target.closest('[data-jump-recipe]');
        if (jumpBtn) {
          const rid = jumpBtn.getAttribute('data-jump-recipe');
          const stepAttr = jumpBtn.getAttribute('data-jump-step');
          jumpToNextStep(rid, stepAttr !== '' ? parseInt(stepAttr, 10) : null);
        }
      });
    });