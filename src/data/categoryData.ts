import { Category } from "@/types";

import breakfastImg from '@/assets/images/categories/breakfast.png';
import southIndianImg from '@/assets/images/categories/south_indian.png';
import biryaniImg from '@/assets/images/categories/biryani.png';
import startersImg from '@/assets/images/categories/starters.png';
import mainCourseImg from '@/assets/images/categories/main_course.png';
import breadsImg from '@/assets/images/categories/breads.png';
import dessertsImg from '@/assets/images/categories/desserts.png';
import beveragesImg from '@/assets/images/categories/beverages.png';


export const categories: { name: Category; image: string }[] = [
  { name: "Breakfast", image: breakfastImg },
  { name: "South Indian", image: southIndianImg },
  { name: "Biryani", image: biryaniImg },
  { name: "Starters", image: startersImg },
  { name: "Main Course", image: mainCourseImg },
  { name: "Breads", image: breadsImg },
  { name: "Desserts", image: dessertsImg },
  { name: "Beverages", image: beveragesImg }
];
