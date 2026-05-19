const arrow_up = document.getElementById('arrow_up') as HTMLButtonElement;
const arrow_down = document.getElementById('arrow_down') as HTMLButtonElement;
const image_div = document.getElementById('image_div') as HTMLDivElement;
const desc_divs = document.getElementById('desc_divs') as HTMLDivElement;

const left = document.querySelectorAll('.left') as NodeListOf<Element>;
const img = document.querySelectorAll('.img') as NodeListOf<Element>;

let left_div_length:number = left.length - 1;
let img_div_length:number = img.length - 1;

let index:number = 0;
let count:number = left_div_length;

desc_divs.style.transform = `translateY(-${25 * count}%)`;

arrow_up.addEventListener(`click`, () => {
  index++;
  count--;
  if (index > img_div_length) {
    index = 0;
  }
  image_div.style.transform = `translateY(-${25 * index}%)`;
  if (count < 0) {
    count = left_div_length;
  }
  desc_divs.style.transform = `translateY(-${25 * count}%)`;


});

arrow_down.addEventListener(`click`, () => {
  index--;
  count++;
  if (index < 0) {
    index = img_div_length;
  }
  image_div.style.transform = `translateY(-${25 * index}%)`;
  if (count > left_div_length) {
    count = 0;
  }
  desc_divs.style.transform = `translateY(-${25 * count}%)`;
});
