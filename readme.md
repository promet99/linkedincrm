# Linkedin Crawler

## TODO

- 크롤링하다가 이어서 크롤링 가능하게.
  - 특정 이름을 받으면 그 이름 찾고, 거기부터 다시 크롤링하기.
- ui, set offset and count for crawling.
  - ui랑 소통 가능하게

## workflow

crawl all msg -> save as json -> format (time to absolute) -> save to sql db or csv

## csv examples

1. msgs = chat_id (chat with whom?) , sender_id (who sent that ,msg?), msg , msg_time , crawledate
2. people = id (=linkedin_url) , name , description , linkedin_url
