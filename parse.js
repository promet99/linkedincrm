import * as chrono from "chrono-node";

const aa = [{
    "index": 4,
    "profile": {
        "name": "Jordan Bae",
        "intro": "Data, Server, Infra Engineer",
        "profile_url":
            "https://www.linkedin.com/in/ACoAACEb8t0BYlFTDJ2QN_0d0Umhx78u3gBc4Go",
    },
    "msg": [{
        "sender": "Sang Joon Park",
        "date": "Oct 14",
        "time": "10:31 AM",
        "message":
            "Jordan Bae님 안녕하세요, 저는 200만 명이 사용한 서비스인 '코로나있다'를 만든 서울대 출신 개발자 박상준입니다. 국내 최대 프라이빗 네트워킹 행사인 MeetUpLab이 개최 예정입니다. 다양한 업계의 실력자와 입문자가 모이는 네트워킹 행사에 관심 있거나, 구인·구직·창업을 고려하신다면 특히 추천드립니다. 성함과 직무를 포함해 짧은 자기소개로 답장해주시면 행사 초대 안내드리겠습니다.",
    }, {
        "sender": "Jordan Bae",
        "date": "Monday",
        "time": "3:40 PM",
        "message":
            "안녕하세요. 혹시, 늦지 않았다면 신청합니다.이름: 배두식직무: 백엔드, 데이터 개발자기소개: 초기 스타트업에서 엔지니어링 매니저로 다양한 엔지니어링 업무를 하고 있고, 크고 작은 스타트업에서 9년 동안 일하고 있습니다.",
    }, {
        "sender": "Sang Joon Park",
        "date": "Monday",
        "time": "8:04 PM",
        "message":
            "네, 반갑습니다. 말씀드린 Meetup For All은 국내 최대 프라이빗 밋업입니다. 오직 초대로만 참석 가능하며, 창업가, 개발자, 기획자, 디자이너, 인플루언서, 학생 등 다양한 업계의 실력자들 수십명이 모여 자유롭게 네트워킹합니다. 1년 넘게 진행된 Meetup For All에 초대드릴 수 있어 연락드렸는데요, 밋업에 초대 원하신다고 답장해주시면 일정 안내해 드리겠습니다.(Edited)",
    }, {
        "sender": "Jordan Bae",
        "date": "Monday",
        "time": "8:47 PM",
        "message": "네 초대 원합니다!",
    }, {
        "sender": "Sang Joon Park",
        "date": "Monday",
        "time": "10:48 PM",
        "message":
            "아래 중에 초대 원하시는 일정 알려주시면 참석 안내해드릴게요.Meetup for all 일정- 2025년 11월 06일 22:30 ~- 2025년 11월 10일 20:00 ~- 2025년 11월 14일 19:30 ~",
    }, {
        "sender": "Jordan Bae",
        "date": "Tuesday",
        "time": "11:26 AM",
        "message": "11월10일 희망합니다!",
    }, {
        "sender": "Sang Joon Park",
        "date": "Tuesday",
        "time": "1:11 PM",
        "message":
            "아래 링크에서 신청하시면 메일로 티켓을 보내드립니다. 초대자 이름은 '박상준'이라고 적어주시고, 신청하시고 알려주세요.Meetup for all , Time : 2025년 11월 10일 20:00 ~ Location : 등록하시면 장소를 보내드립니다. 최소 24시간전에 등록 해주세요. https://forms.gle/HFdX8kjSDQ3AwYn27",
    }, {
        "sender": "Jordan Bae",
        "date": "Tuesday",
        "time": "5:30 PM",
        "message": "네 신청했습니다!",
    }, {
        "sender": "Sang Joon Park",
        "date": "Tuesday",
        "time": "6:10 PM",
        "message":
            "네, 당일에 뵙겠습니다. 함께 오고싶은 지인에게 24시간 전까지 같은 링크로 초대하실 수 있습니다.",
    }],
    "crawled_at": "2025-11-04T17:04:08.691Z",
}, {
    "index": 5,
    "profile": {
        "name": "Yeeun Lee",
        "intro": "기술을 통해 모두가 보다 더 편하게 살아가는 세상을 꿈꿉니다.",
        "profile_url":
            "https://www.linkedin.com/in/ACoAADpaV5ABRZfvryqZFGpjpoAmYEEu1mO8rwg",
    },
    "msg": [{
        "sender": "Sang Joon Park",
        "date": "Sunday",
        "time": "11:41 AM",
        "message":
            "이예은님 안녕하세요, 저는 서울대 재학 중 200만 사용자를 모은 서비스 ”코로나있다“를 개발했던 개발자 박상준입니다. 지금은 다양한 업계의 실력자와 입문자가 모이는 국내 최대 프라이빗 네트워킹 행사인 Meetup For All을 함께 운영하고 있습니다. Meetup For All에 초대드리고자 연락드렸는데요, 성함과 하시는 일을 답장으로 알려주시면 안내드리겠습니다.",
    }, {
        "sender": "Yeeun Lee",
        "date": "Tuesday",
        "time": "3:30 PM",
        "message":
            "안녕하세요! 확인이 늦었습니다저는 현재 카카오모빌리티에서 내비서비스 기획을 맡고 있습니다.",
    }, {
        "sender": "Sang Joon Park",
        "date": "Tuesday",
        "time": "4:15 PM",
        "message":
            "소개 감사합니다. 말씀드린 Meetup For All은 국내 최대 프라이빗 밋업입니다. 오직 초대로만 참석 가능하며, 창업가, 개발자, 기획자, 디자이너, 인플루언서, 학생 등 다양한 업계의 실력자들 수십명이 모여 자유롭게 네트워킹합니다. 1년 넘게 진행된 Meetup For All에 초대드릴 수 있어 연락드렸는데, 밋업에 초대 원하신다고 답장해주시면 일정 안내해 드리겠습니다.",
    }],
    "crawled_at": "2025-11-04T17:04:11.308Z",
}, {
    "index": 6,
    "profile": {
        "name": "Hyunjun Park",
        "intro": "연세대학교 졸업",
        "profile_url":
            "https://www.linkedin.com/in/ACoAABpgINUBFijlrG1mVLwAD8-c6rZOAn9VyMQ",
    },
    "msg": [{
        "sender": "Sang Joon Park",
        "date": "Sunday",
        "time": "11:59 AM",
        "message":
            "박현준님 안녕하세요, 저는 서울대 재학 중 200만 사용자를 모은 서비스 ”코로나있다“를 개발했던 개발자 박상준입니다. 지금은 다양한 업계의 실력자와 입문자가 모이는 국내 최대 프라이빗 네트워킹 행사인 Meetup For All을 함께 운영하고 있습니다. Meetup For All에 초대드리고자 연락드렸는데요, 성함과 하시는 일을 답장으로 알려주시면 안내드리겠습니다.",
    }, {
        "sender": "Hyunjun Park",
        "date": "Monday",
        "time": "2:27 PM",
        "message": "반갑습니다 박상준님, Meetup For All이 어떤 행사인가요?",
    }, {
        "sender": "Sang Joon Park",
        "date": "Monday",
        "time": "8:04 PM",
        "message":
            "소개 감사합니다. 말씀드린 Meetup For All은 국내 최대 프라이빗 밋업입니다. 오직 초대로만 참석 가능하며, 창업가, 개발자, 기획자, 디자이너, 인플루언서, 학생 등 다양한 업계의 실력자들 수십명이 모여 자유롭게 네트워킹합니다. 1년 넘게 진행된 Meetup For All에 초대드릴 수 있어 연락드렸는데, 밋업에 초대 원하신다고 답장해주시면 일정 안내해 드리겠습니다.",
    }, {
        "sender": "Hyunjun Park",
        "date": "Monday",
        "time": "9:36 PM",
        "message": "네! 참여해보겠습니다",
    }, {
        "sender": "Sang Joon Park",
        "date": "Monday",
        "time": "10:48 PM",
        "message":
            "아래 중에 초대 원하시는 일정 알려주시면 참석 안내해드릴게요.Meetup for all 일정- 2025년 11월 06일 22:30 ~- 2025년 11월 10일 20:00 ~- 2025년 11월 14일 19:30 ~",
    }, {
        "sender": "Hyunjun Park",
        "date": "Tuesday",
        "time": "2:38 PM",
        "message":
            "저는 14일날 가능합니다. 그런데 소개 페이지나 다른 정보를 찾아보기가 어려워서요, 어떤 밋업인지 소개를 좀 더 받아볼 수 있을까요? 밋업에서 어떤걸 하는걸까요?",
    }, {
        "sender": "Sang Joon Park",
        "date": "Tuesday",
        "time": "4:03 PM",
        "message":
            "Meetup For All은 스타트업을 비롯해서 새로운 도전을 하는 다양한 사람들이 모여서 자유롭게 대화하는 네트워킹 행사입니다. 공식 웹사이트는 www.meetuplab.com 입니다. 초대 원하신다고 알려주시면 14일 행사 초대 링크 드리겠습니다.",
    }],
    "crawled_at": "2025-11-04T17:04:13.922Z",
}, {
    "index": 7,
    "profile": {
        "name": "Dahye Kim",
        "intro": "PR & Communication",
        "profile_url":
            "https://www.linkedin.com/in/ACoAADctnh0BBQQ68AvIkjY0jwBxpH6LpJTwjCw",
    },
    "msg": [{
        "sender": "Sang Joon Park",
        "date": "Oct 28",
        "time": "7:36 AM",
        "message":
            "김다혜님 안녕하세요, 저는 서울대 재학 중 200만 사용자를 모은 서비스 ”코로나있다“를 개발했던 개발자 박상준입니다. 지금은 다양한 업계의 실력자와 입문자가 모이는 국내 최대 프라이빗 네트워킹 행사인 Meetup For All을 함께 운영하고 있습니다. Meetup For All에 초대드리고자 연락드렸는데요, 성함과 하시는 일을 답장으로 알려주시면 안내드리겠습니다.",
    }, {
        "sender": "Dahye Kim",
        "date": "Tuesday",
        "time": "1:06 PM",
        "message":
            "안녕하세요 상준님, 반갑습니다. 저는 PM으로 일하고 있는 김다혜입니다. 밋업 초대는 감사하지만, 당장은 여유가 없어 참석이 어려울 것 같습니다. 마음만 감사히 받겠습니다.",
    }],
    "crawled_at": "2025-11-04T17:04:15.935Z",
}, {
    "index": 8,
    "profile": {
        "name": "Yoojin Ha",
        "intro":
            "I am currently working at KBS MEDIA as a WEB DEVELOPER. I am a fast learner with a great work ethic and the ability to work independently or with others.",
        "profile_url":
            "https://www.linkedin.com/in/ACoAACSGxWQBwQldurhSArUaJ0s9y4ITRC0-qtg",
    },
    "msg": [{
        "sender": "Sang Joon Park",
        "date": "Oct 28",
        "time": "7:36 AM",
        "message":
            "하유진님 안녕하세요, 저는 서울대 재학 중 200만 사용자를 모은 서비스 ”코로나있다“를 개발했던 개발자 박상준입니다. 지금은 다양한 업계의 실력자와 입문자가 모이는 국내 최대 프라이빗 네트워킹 행사인 Meetup For All을 함께 운영하고 있습니다. Meetup For All에 초대드리고자 연락드렸는데요, 성함과 하시는 일을 답장으로 알려주시면 안내드리겠습니다.",
    }, {
        "sender": "Yoojin Ha",
        "date": "Tuesday",
        "time": "9:52 AM",
        "message":
            "네 안녕하세요 현재 조금 바쁜 시기이다 보니 관심이 없어서요~ 제안은 감사합니다!",
    }],
    "crawled_at": "2025-11-04T17:04:17.952Z",
}];

// const linkedinDate = "Friday";

const parseRelativeDate = (
    { linkedinDate = "Today", crawledDate = new Date(), time = "00:00:00" },
) => {
    const prefixForceForward = "Last";
    const res = chrono.parseDate(
        `${prefixForceForward} ${linkedinDate} ${time}`,
        crawledDate,
        { forwardDate: false, timezones: "KST" },
    );

    return res ? res.toISOString() + "+09:00" : null;
};

// parse ee.msg.[n].date + time into absolute time
// Parse all messages (msg) inside each element of aa, and convert their date+time to absolute using parseRelativeDate.
const parseAllMsgDates = (entry, refDate = new Date()) => {
    const msgs = entry.msg.map((msg) => {
        // Prefer 'date' from msg, if missing fallback to 'Today'
        const linkedinDate = msg.date ?? "Today";
        const time = msg.time ?? "00:00";
        const parsedDate = parseRelativeDate({
            linkedinDate,
            crawledDate: refDate,
            time,
        });
        return {
            ...msg,
            absolute_time: parsedDate,
        };
    });
    return { ...entry, msg: msgs };
};

// Example usage:
const aaWithAbsoluteTime = parseAllMsgDates(aa[0]);
// aaWithAbsoluteTime now contains absolute_time field in each message
console.log(aaWithAbsoluteTime);

export const cleanMsgData = (data) => {
    return data.map(parseAllMsgDates);
};
