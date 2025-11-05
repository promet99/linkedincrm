const MESSAGE_LIST_SELECTOR = ".msg-s-message-list.scrollable";
const INBOX_LIST_SELECTOR =
  "#main > div > div.scaffold-layout__list-detail-inner.scaffold-layout__list-detail-inner--grow > div.scaffold-layout__list.msg__list > div.relative.display-flex.justify-center.flex-column.overflow-hidden.msg-conversations-container--inbox-shortcuts > ul";
const THREAD_LINK_SELECTOR =
  "div.entry-point > div.msg-conversation-listitem__link.msg-conversations-container__convo-item-link.pl3";

// ✅ 대기
const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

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

// ✅ 현재 페이지의 대화 목록에서 앞에서부터 N개 클릭→크롤링
export async function crawlFirstNConversations({
  count = 1,
  offset = 0,
  inboxListSelector = INBOX_LIST_SELECTOR,
  threadLinkSelector = THREAD_LINK_SELECTOR,
  messageListSelector = MESSAGE_LIST_SELECTOR,
  clickDelayMs = 800,
  loadTimeoutMs = 8000,
} = {}) {
  const list = document.querySelector(inboxListSelector);
  if (!list) {
    console.error("대화 목록 UL을 찾을 수 없습니다.", inboxListSelector);
    return [];
  }

  const items = Array.from(list.querySelectorAll(":scope > li"));
  if (!items.length) {
    console.warn("대화 항목(li)이 없습니다.");
    return [];
  }

  // 첫 번째 li는 비어있는 슬롯이므로 제외하고, 추가로 offset만큼 스킵
  const candidates = items.slice(1 + offset);
  if (!candidates.length) {
    console.warn("사용 가능한 대화 항목이 없습니다. (첫 항목 제외 후)");
    return [];
  }

  const take = Math.min(count, candidates.length);
  const results = [];

  for (let i = 0; i < take; i++) {
    const li = candidates[i];
    const link =
      li.querySelector<HTMLAnchorElement>(threadLinkSelector) ||
      li.querySelector<HTMLAnchorElement>("a");
    if (!link) {
      console.warn(`링크를 찾을 수 없어 건너뜀: index=${i}`);
      continue;
    }

    link.click();
    await sleep(clickDelayMs);
    await waitForSelector(messageListSelector, { timeout: loadTimeoutMs });

    const convo = await extractLinkedinConversation({
      listSelector: messageListSelector,
    });
    // index는 원래 목록의 인덱스 기준으로 보고 (0은 비어있으므로 +1 보정)
    results.push({ index: offset + i + 1, ...convo });
  }

  return results;
}

// await crawlFirstNConversations({ count: 5, offset: 3 })
