# Linkedin Crawler

## TODO

- when crawl get id (profile link), since name is not reliable (nor unique )
- scroll msglist to load older msg (INBOX_LIST_SELECTOR)
- save result to json or something
- change relative time(yesterday, Friday) into absolute time. use `chrono-node`
- 크롤링하다가 이어서 크롤링 가능하게.

## workflow

crawl all msg -> save as json -> format (time to absolute) -> save to sql db or csv

## csv examples

1. msgs = chat_id (chat with whom?) , sender_id (who sent that ,msg?), msg , msg_time , crawledate
2. people = id (=linkedin_url) , name , description , linkedin_url
