const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all") // promise of response
    .then((res) => res.json()) // promise of json data
    .then((json) => console.log(json.data));
};

const displayLesson = (lessons) => {};

loadLessons();
