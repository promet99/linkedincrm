const MESSAGE_LIST_SELECTOR = ".msg-s-message-list.scrollable";
const INBOX_LIST_SELECTOR =
  "#main > div > div.scaffold-layout__list-detail-inner.scaffold-layout__list-detail-inner--grow > div.scaffold-layout__list.msg__list > div.relative.display-flex.justify-center.flex-column.overflow-hidden.msg-conversations-container--inbox-shortcuts > ul";
const THREAD_LINK_SELECTOR =
  "div.entry-point > div.msg-conversation-listitem__link.msg-conversations-container__convo-item-link.pl3";

const CLICK_DELAY_MS = 800;
const LOAD_TIMEOUT_MS = 8000;

// ✅ 대기
const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

// ✅ 아래로 스크롤 (목록 추가 로드)
async function scrollToBottom(
  el: HTMLElement,
  delay: number = 400,
  maxTries: number = 30
) {
  let tries = 0;
  let stableCount = 0;
  while (tries < maxTries) {
    const beforeHeight = el.scrollHeight;
    el.scrollTo({ top: el.scrollHeight, behavior: "auto" });
    await sleep(delay);
    const afterHeight = el.scrollHeight;

    if (afterHeight <= beforeHeight) {
      stableCount++;
      if (stableCount >= 2) break; // 더 이상 로드 없음
    } else {
      stableCount = 0;
    }
    tries++;
  }
}

// ✅ 맨 위까지 스크롤 (전체 로드)
async function scrollToTop(
  el: HTMLElement,
  delay: number = 600,
  maxTries: number = 40
) {
  let tries = 0;
  let stableCount = 0;
  while (tries < maxTries) {
    const beforeHeight = el.scrollHeight;
    // LinkedIn 가상 스크롤: 음수로 올려야 과거 메시지 로드 트리거됨
    el.scrollTop = -el.scrollHeight;
    await sleep(delay);

    const afterHeight = el.scrollHeight;
    const loadedMore = afterHeight > beforeHeight;
    const atTopOrAbove = el.scrollTop <= 0; // 음수 또는 0 모두 상단으로 간주

    if (!loadedMore && atTopOrAbove) {
      stableCount++;
      if (stableCount >= 2) break; // 두 번 연속 변동 없으면 종료
    } else {
      stableCount = 0; // 변동 발생 시 리셋
    }

    tries++;
  }
}

// ✅ 메시지 파싱
function parseLinkedinMsgs(parentEl: HTMLElement): {
  sender?: string;
  date?: string;
  time?: string;
  message?: string;
}[] {
  return Array.from(
    parentEl.querySelectorAll("li.msg-s-message-list__event")
  ).map((el) => {
    const sender = el
      .querySelector<HTMLDivElement>(".msg-s-message-group__name")
      ?.textContent.trim();

    // time 태그 여러 개 처리
    const times = Array.from(el.querySelectorAll("time")).map((t) =>
      t.textContent.trim()
    );
    let date = null,
      time = null;

    if (times.length === 1) {
      // 기본 케이스 (시간만 있는 경우)
      time = times[0];
    } else if (times.length >= 2) {
      // 날짜 + 시간 케이스
      date = times[0];
      time = times[1];
    }

    const message = el
      .querySelector(".msg-s-event-listitem__body")
      ?.textContent.trim();

    return {
      sender: sender ?? undefined,
      date: date ?? undefined,
      time: time ?? undefined,
      message: message ?? undefined,
    };
  });
}

// ✅ 실행 함수
async function fetchAllLinkedinMsgs(listSelector = MESSAGE_LIST_SELECTOR) {
  const list = document.querySelector<HTMLElement>(listSelector);
  if (!list) {
    console.error("리스트 못찾음");
    return;
  }

  await scrollToTop(list as HTMLElement);
  const msgs = parseLinkedinMsgs(list);
  console.log(msgs);
  return msgs;
}

function fillPrevValues(
  msgs: {
    sender?: string;
    date?: string;
    time?: string;
    message?: string;
  }[]
) {
  let lastSender: string | undefined = undefined;
  let lastDate: string | undefined = undefined;
  let lastTime: string | undefined = undefined;

  return msgs.map((m) => {
    if (!m.sender) m.sender = lastSender;
    if (!m.date) m.date = lastDate;
    if (!m.time) m.time = lastTime;

    lastSender = m.sender;
    lastDate = m.date;
    lastTime = m.time;

    return m;
  });
}

// ✅ 프로필 정보 추출 (이름/자기소개/프로필 URL)
function extractProfileInfo(root = document) {
  const name =
    root
      .querySelector(".artdeco-entity-lockup__title span.truncate")
      ?.textContent.trim() ?? null;

  const intro =
    root
      .querySelector(".artdeco-entity-lockup__subtitle div")
      ?.textContent.trim() ?? null;

  const profile_url =
    root
      .querySelector(".artdeco-entity-lockup__title a[href]")
      ?.getAttribute("href") ?? null;

  return { name, intro, profile_url };
}

// ✅ 대화 전체를 { profile, msg } 형태로 반환
async function extractLinkedinConversation({
  listSelector = MESSAGE_LIST_SELECTOR,
  profileRoot = document,
} = {}) {
  const list = document.querySelector<HTMLElement>(listSelector);
  if (!list) {
    console.error("리스트 못찾음");
    return { profile: null, msg: [] };
  }

  await scrollToTop(list);
  const rawMsgs = parseLinkedinMsgs(list);
  const msg = fillPrevValues(rawMsgs);
  const profile = extractProfileInfo(profileRoot);
  const crawled_at = new Date().toISOString();
  return { profile, msg, crawled_at };
}

// fillPrevValues(await fetchAllLinkedinMsgs("#message-list-ember3"));

// ✅ 특정 셀렉터가 등장할 때까지 대기
async function waitForSelector(
  selector: string,
  { timeout = 6000, interval = 100 } = {}
) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const el = document.querySelector(selector);
    if (el) return el;
    await sleep(interval);
  }
  console.warn(`waitForSelector timeout: ${selector}`);
  return null;
}

function getThreadLinkFromLi(li: Element): HTMLAnchorElement | null {
  return (
    li.querySelector<HTMLAnchorElement>(THREAD_LINK_SELECTOR) ||
    li.querySelector<HTMLAnchorElement>("a")
  );
}

const getChatListFromList = (list: Element) =>
  Array.from(list.querySelectorAll(":scope > li"));

// ✅ 현재 페이지의 대화 목록에서 앞에서부터 N개 클릭→크롤링
async function crawlFirstNConversations({ count = 1, offset = 0 } = {}) {
  const list = document.querySelector(INBOX_LIST_SELECTOR);
  if (!list) {
    console.error("대화 목록 UL을 찾을 수 없습니다.", INBOX_LIST_SELECTOR);
    return [];
  }

  const items = getChatListFromList(list);
  if (!items.length) {
    console.warn("대화 항목(li)이 없습니다.");
    return [];
  }

  // 첫 번째 li는 비어있는 슬롯이므로 제외하고, 추가로 offset만큼 스킵
  const targetLis = items.slice(1 + offset);
  if (!targetLis.length) {
    console.warn("사용 가능한 대화 항목이 없습니다. (첫 항목 제외 후)");
    return [];
  }

  const take = Math.min(count, targetLis.length);
  const results = [];

  for (let i = 0; i < take; i++) {
    const li = targetLis[i];
    const link = getThreadLinkFromLi(li);
    if (!link) {
      console.warn(`링크를 찾을 수 없어 건너뜀: index=${i}`);
      continue;
    }

    link.click();
    await sleep(CLICK_DELAY_MS);
    await waitForSelector(MESSAGE_LIST_SELECTOR, { timeout: LOAD_TIMEOUT_MS });

    const convo = await extractLinkedinConversation({
      listSelector: MESSAGE_LIST_SELECTOR,
    });
    // index는 원래 목록의 인덱스 기준으로 보고 (0은 비어있으므로 +1 보정)
    results.push({ index: offset + i + 1, ...convo });
  }

  return results;
}

// await crawlFirstNConversations({ count: 5, offset: 3 })

// =========================
// 이름/프로필 기반 검색/열기
// =========================

function getConversationNameFromLi(li: Element): string | null {
  return (
    li
      .querySelector(
        "h3.msg-conversation-listitem__participant-names span.truncate"
      )
      ?.textContent?.trim() ?? null
  );
}

function findLisByName(ul: Element, name: string): HTMLLIElement[] {
  const matches: HTMLLIElement[] = [];
  getChatListFromList(ul).forEach((e) => {
    const text = getConversationNameFromLi(e);
    if (text === name) matches.push(e as HTMLLIElement);
  });
  return matches;
}

async function openConversationLi(li: HTMLLIElement) {
  const link = getThreadLinkFromLi(li);
  if (!link) return false;
  link.click();
  await sleep(CLICK_DELAY_MS);
  await waitForSelector(MESSAGE_LIST_SELECTOR, { timeout: LOAD_TIMEOUT_MS });
  return true;
}

async function findConversationByNameAndProfileUrl({
  name,
  profileUrlSubstring,
  scrollDelayMs = 500,
  maxScrollRounds = 20,
}: {
  name: string;
  profileUrlSubstring: string; // 전체 URL 또는 고유 슬러그 일부
  scrollDelayMs?: number;
  maxScrollRounds?: number;
}) {
  const ul = document.querySelector<HTMLElement>(INBOX_LIST_SELECTOR);
  if (!ul) {
    console.error("대화 목록 UL을 찾을 수 없습니다.", INBOX_LIST_SELECTOR);
    return { matched: false, reason: "inbox_not_found" } as const;
  }

  const visitedIds = new Set<string>();

  // 스크롤해도 높이가 안 바뀌면 다 로드한 것으로 간주
  let beforeHeight = ul.scrollHeight;

  for (let round = 0; round < maxScrollRounds; round++) {
    // 이름이 보이는지 확인
    const candidates = findLisByName(ul, name);
    for (const li of candidates) {
      const threadLink = getThreadLinkFromLi(li);
      const id =
        threadLink?.getAttribute("href") || String(candidates.indexOf(li));
      if (visitedIds.has(id)) continue;
      visitedIds.add(id);

      const opened = await openConversationLi(li);
      if (!opened) continue;

      const { profile } = await extractLinkedinConversation({
        listSelector: MESSAGE_LIST_SELECTOR,
      });
      const url = profile?.profile_url || "";
      if (
        url &&
        (url === profileUrlSubstring || url.includes(profileUrlSubstring))
      ) {
        // 매칭 성공 → 전체 대화 반환
        const convo = await extractLinkedinConversation({
          listSelector: MESSAGE_LIST_SELECTOR,
        });
        return { matched: true, element: li, conversation: convo } as const;
      }
      // 불일치 → 계속 탐색
    }

    // 이름이 아직 안 보이면 더 내려서 로드
    await scrollToBottom(ul, scrollDelayMs, 2);

    // 스크롤한 후 높이가 변하지 않으면 모두 로드된 것으로 판단
    const afterHeight = ul.scrollHeight;
    if (afterHeight <= beforeHeight) {
      break;
    }
    beforeHeight = afterHeight;
  }

  return { matched: false, reason: "not_found_or_not_matched" } as const;
}

/**
 * 크롤링을 시작할 대화 항목(li element)에서부터, 다음 count개 대화를 순서대로 클릭하여 크롤링한다.
 * @param elementToStartFrom - 크롤링을 시작할 ul > li element
 * @param count - 크롤링할 대화 개수 (기본값 1)
 * @param skipStartFromElement - true면 elementToStartFrom 바로 다음부터 시작, false면 해당 element 포함해서 시작
 * @returns 크롤링한 대화배열 [{ index, profile, msg, crawled_at }]
 */
async function crawlConversationFromElement(
  elementToStartFrom?: HTMLElement,
  count = 1,
  skipStartFromElement = true
) {
  // 만약 elementToStartFrom가 undefined이면 첫번째 ul > li에서 시작
  const ul = document.querySelector<HTMLElement>(INBOX_LIST_SELECTOR);
  if (!ul) {
    console.error("부모 ul을 찾을 수 없습니다.");
    return [];
  }

  const lis = getChatListFromList(ul);
  if (!lis.length) {
    console.warn("li 리스트가 없습니다.");
    return [];
  }

  let startIndex: number;

  if (elementToStartFrom) {
    startIndex = lis.indexOf(elementToStartFrom);
    if (startIndex === -1) {
      console.error("elementToStartFrom가 ul의 자식 li가 아닙니다.");
      return [];
    }
  } else {
    startIndex = 0;
  }

  // 어디서부터 시작할지
  const sliceStart = skipStartFromElement ? startIndex + 1 : startIndex;
  const targetLis = lis.slice(sliceStart, sliceStart + count);
  if (!targetLis.length) {
    console.warn("크롤링할 li가 없습니다. sliceStart:", sliceStart);
    return [];
  }

  const results = [];

  for (let i = 0; i < targetLis.length; i++) {
    const li = targetLis[i];
    const link = getThreadLinkFromLi(li);
    if (!link) {
      console.warn(`링크를 찾을 수 없어 건너뜀: index=${sliceStart + i}`);
      continue;
    }
    link.click();
    await sleep(CLICK_DELAY_MS); // 기본 딜레이
    await waitForSelector(MESSAGE_LIST_SELECTOR, { timeout: LOAD_TIMEOUT_MS });

    const convo = await extractLinkedinConversation({
      listSelector: MESSAGE_LIST_SELECTOR,
    });
    // index는 ul 내의 실제 순서
    results.push({ index: sliceStart + i + 1, ...convo });
  }
  return results;
}

// async function continueCrawlingConversationFromName({
//   name,
//   profileUrlSubstring,
// }: {
//   name: string;
//   profileUrlSubstring: string;
// }) {
//   const { matched, element, conversation } =
//     await findConversationByNameAndProfileUrl({
//       name,
//       profileUrlSubstring,
//     });
//   if (!matched)
//     return { success: false, reason: "not_found_or_not_matched" } as const;

//   crawlFirstNConversations({ count, offset });
//   count = 1,
//   offset = 0,

// }

export { crawlFirstNConversations, findConversationByNameAndProfileUrl };
