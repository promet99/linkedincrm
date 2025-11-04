document.querySelector("#main > div > div.scaffold-layout__list-detail-inner.scaffold-layout__list-detail-inner--grow > div.scaffold-layout__list.msg__list > div.relative.display-flex.justify-center.flex-column.overflow-hidden.msg-conversations-container--inbox-shortcuts > ul") 
-> has li elements as children. 


each li children has id such as #ember333. click one of its children to select msg.

document.querySelector("#ember842 div.entry-point > div.msg-conversation-listitem__link.msg-conversations-container__convo-item-link.pl3").click()


li only has data of person's name. you can get it with:

function extractName(html) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  const span = doc.querySelector(".msg-conversation-listitem__participant-names span");
  return span ? span.textContent.trim() : null;
}


// 일단 메세지 창을 선택한 후, 이름이랑 자기소개는 아래 코드로 추출 가능
function extractProfileInfo(root) {
  // 이름
  const name = root.querySelector(".artdeco-entity-lockup__title span.truncate")
    ?.textContent.trim() ?? null;

  // 자기소개(직함)
  const intro = root.querySelector(".artdeco-entity-lockup__subtitle div")
    ?.textContent.trim() ?? null;

  // 프로필 URL
  const profile_url = root.querySelector(
    ".artdeco-entity-lockup__title a[href]"
  )?.getAttribute("href") ?? null;

  return { name, intro, profile_url };
}

// const el = document.querySelector("#message-list-ember3 > ul > li:nth-child(2) > div")
// extractProfileInfo(el)





