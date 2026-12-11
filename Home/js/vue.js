app1 = Vue.createApp({
  data() {
    return {
      myTraits: [
        { name: 'BSIT @ APC', pillClass: 'trait-pill pill-blue' },
        { name: 'Web Programming', pillClass: 'trait-pill pill-indigo' },
        { name: 'Dog Lover', pillClass: 'trait-pill pill-cyan' },
        { name: 'Gamer', pillClass: 'trait-pill pill-blue' },
        { name: 'Manga & Manhwa', pillClass: 'trait-pill pill-indigo' },
        { name: 'Comsec Fan', pillClass: 'trait-pill pill-cyan' },
        { name: 'Pretty Friendly', pillClass: 'trait-pill pill-soft' },
        { name: 'Watching Shows', pillClass: 'trait-pill pill-soft' },
        { name: 'Not a fan of coding (still surviving!)', pillClass: 'trait-pill pill-alert' }
      ]
    }
  }
})
app1.mount('#app1')

// App 2: About Me Text
app2 = Vue.createApp({
  data() {
    return {
      greeting: "Hello, I'm Holden, and I just want to have fun and just to survive this year (><)",
      bio: "I am a 20-year-old student in Information Technology, currently taking Web Programming. I enjoy learning new stuff—though not programming itself; I hate that part, while the rest is fine for me! I enjoy everything else; I'm a big dog lover, and I'm pretty friendly."
    }
  }
})
app2.mount('#app2')

// App 3: Photo Gallery (just like manyFoods in food.js)
app3 = Vue.createApp({
  data() {
    return {
      myGallery: [
        {
          url: 'Screenshot 2026-12-01 215511.png',
          alt: 'My group of friends in the state',
          caption: 'Senior week off'
        },
        {
          url: 'lucy.png',
          alt: 'The best quote I read and game played',
          caption: 'My favorite game collab and quote'
        },
        {
          url: 'Screenshot 2026-12-01 212503.png',
          alt: 'My favorite Manhwa currently',
          caption: 'My favorite Manhwa'
        }
      ]
    }
  }
})
app3.mount('#app3')
