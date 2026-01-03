# Linkedin Crawler

## TODO

- 크롤링하다가 이어서 크롤링 가능하게.
  - 특정 이름을 받으면 그 이름 찾고, 거기부터 다시 크롤링하기.
- 대화 목록 창 스크롤시키기. 내 메세지가 맨 아래에 있는 경우.

## workflow

crawl all msg -> save as json -> format (time to absolute) -> save to sql db or csv

## csv examples

1. msgs = chat_id (chat with whom?) , sender_id (who sent that ,msg?), msg , msg_time , crawledate
2. people = id (=linkedin_url) , name , description , linkedin_url
