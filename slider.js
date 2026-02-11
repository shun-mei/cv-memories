const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let index = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove("active"));
  slides[i].classList.add("active");
}

nextBtn.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

prevBtn.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});





const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalText = document.getElementById("modal-text");
const closeBtn = document.querySelector(".close");

const details = {
  firstphoto: {
    title: "First Photo Together 📸",
    text: "We reconnected on the 18th of November 2025 through Instagram. Somebody texted me first, OPPSSS... ♥️♥️♥️"
    
  },
  
  firstmeal: {
    title: "First Meal 🍣",
    text: "Never forget the moment on how you look into my eyes while talking to me at the restaurant."
  },
  fingernails: {
    title: "Carpark Moment Before Dessert 😆",
    text: "第一次就接受你那么奇怪的要求了 哈哈哈哈 在后车厢剪指甲 下手的那个moment 超级无敌紧张"
  },

  popmart : {
    title: "Blind Box From Pop Mart",
    text: "特地路过你的家讲要拿parcel， 一开始不理解 结果是我的包裹， 还跟我讲那么大的盒子里面才装一个 可是你开的盲盒比较好啦 还是你幸运一点宝贝♥️"
  },


  selfieCar : {
    title: "Sweet Moment",
    text: "虽然一路上都在塞车 可是我们根本不在乎 也没有暴躁 哈哈哈哈 而且天不作美 从我们去海边的路上一直下雨 可是我们吃了一个好的晚餐 海底捞 哈哈哈哈 ♨️"
  },

  badmintonlive: {
    title: "1000 series, year 2026 January that held in Kuala Lumpur",
    text: "一开始各自找live看 结果最后发现超级厉害的方法 就是 share screen. 要记得这个聪明的方法来自于我 哈哈哈哈哈"
  },

  firstchild: {
    title: "Our first funded child called Poem , 3 years old",
    text: "The coolest part is he is born on the 18th of November (1118). The craziest thing that we do it together to start our year 2026"
  },

  vcwithmama: {
    title: "Video Call With Mama",
    text: "First met through screen using Facetime 当时的心情也是超级紧张噢 本来应该是我打个招呼就drop 结果drop的是你的妈妈 哈哈哈哈"
  },

  dryhair: {
    title: "First time helping babe to dry her hair",
    text: "奇怪 突然想起为什么只有我帮你吹头发，你没有帮我吹的？哈哈哈哈哈 接下来可能除了帮你吹头发 还要需要帮你洗头hor 宝贝"
  },

  firstlettertogether: {
    title: "The first letter with both of our name printed.",
    text: "从来没有想过我会养一个孩子 而且还是跟我爱的人一起做那么有意义的事情 ♥️ 同时也希望以后的我们有能力去帮助那些需要的人"
  },

  bingosession: {
    title: "Kiasu Chloe WON the game 3-2",
    text: "明明可以赢no fight 结果我的臭宝贝 把我的牌换掉 哈哈哈哈 真的是够坏蛋"
  },

  coffeemachine: {
    title: "Nespresso coffee machine with accessories",
    text: "第一次交换圣诞礼物 虽然知道是什么了 但是收到的时候依然很开心 谢谢宝贝最后还是买了那个收纳盒给我harr 哈哈哈哈哈 "
  },

  marshall: {
    title: "YYDS Marshall Speaker",
    text: "去了我的家过后中了Marshall的毒 这份礼物真的超级值得 因为可以好好的陪伴我很爱听歌的宝贝 真的没有一刻是后悔的！"
  },

  airpod: {
    title: "YYDS wired earphone and charger",
    text: "后来发现宝贝有私心 想听我的声音更清楚一点 horrrrrr 可是真的超级无敌good 又不需要一直charge 不用怕没电 又听非常清楚 又便宜 真的是 YYDS 哈哈哈哈哈"
  },
  
};

/* Open modal safely */
document.querySelectorAll(".see-more").forEach(btn => {
  btn.addEventListener("click", () => {
    const id = btn.dataset.id;

    if (!details[id]) {
      modalTitle.textContent = "Memory";
      modalText.textContent = "Details coming soon 💕";
    } else {
      modalTitle.textContent = details[id].title;
      modalText.textContent = details[id].text;
    }

    modal.style.display = "flex";
  });
});

/* Close modal */
closeBtn.onclick = () => modal.style.display = "none";
modal.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};




