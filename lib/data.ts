export const WA="971504546725";
export const wa=(m:string)=>`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;
export type Farm={name:string;area:string;ar:string;from:number;img:string|null;note:string};
export const FARMS:Farm[]=[
{name:"Farmhouse 1",area:"Al Khatim",ar:"الخاتم",from:1500,img:"/images/hero.jpg",note:"Private pool, majlis and garden for the whole group."},
{name:"Farmhouse 2, with horses",area:"Al Khatim",ar:"الخاتم",from:1500,img:"/images/farm.jpg",note:"Horses on the farm, pool and open lawn."},
{name:"Farmhouse 3, game days",area:"Al Khatim",ar:"الخاتم",from:1500,img:"/images/pool2.jpg",note:"Made for family game days and long evenings."},
{name:"Farmhouse 4, fire pit and play area",area:"Al Khatim",ar:"الخاتم",from:1500,img:null,note:"3 bedrooms, beds for 10 adults, 10×4 m heated/cooled pool behind a glass fence, majlis, lawn, fire pit and play area. Price covers up to 25 guests. Ask on WhatsApp for photos."},
{name:"Farmhouse 5, majlis lawn",area:"Al Khatim",ar:"الخاتم",from:1500,img:"/images/majlis.jpg",note:"Wide majlis lawn under the lights."},
{name:"Farmhouse 6, pool slide",area:"Al Khatim",ar:"الخاتم",from:2000,img:"/images/night.jpg",note:"Pool slide the kids will not leave alone."},
{name:"Farmhouse 7, heated long pool",area:"Al Khatim",ar:"الخاتم",from:2000,img:"/images/hero.jpg",note:"Heated long pool, day use or overnight."},
{name:"Farmhouse 1, modern villa",area:"Al Bahyah",ar:"الباهية",from:1500,img:"/images/pool2.jpg",note:"Modern villa with its own private pool."},
{name:"Farmhouse 2, family villa",area:"Al Bahyah",ar:"الباهية",from:1500,img:"/images/majlis.jpg",note:"Family villa, majlis and garden."},
{name:"Farmhouse 3, timber chalet",area:"Al Bahyah",ar:"الباهية",from:1000,img:"/images/farm.jpg",note:"Timber chalet, whole farm from AED 1,000."},
{name:"Farmhouse 4, A-frame cabin",area:"Al Bahyah",ar:"الباهية",from:1000,img:"/images/night.jpg",note:"A-frame cabin and a pool of your own."},
{name:"Farmhouse 5, wooden cabin",area:"Al Bahyah",ar:"الباهية",from:1500,img:"/images/hero.jpg",note:"Wooden cabin, BBQ and garden."},
{name:"Ajban farm",area:"Ajban",ar:"عجبان",from:1500,img:"/images/majlis.jpg",note:"Ask on WhatsApp for photos and details."},
];
export const AREAS=[{name:"Al Khatim",ar:"الخاتم",count:7,from:1500},{name:"Al Bahyah",ar:"الباهية",count:5,from:1000},{name:"Ajban",ar:"عجبان",count:1,from:1500}];
