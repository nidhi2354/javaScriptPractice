const userDeatails = [
  {
    name: "Nidhi",
    follower: 23,
    following: 20,
    content: "this is my first content",
    post: {
      like: 12,
      comment: "This #post is very helpful",
    },
  },
  {
    name: "Shraddha",
    follower: 25,
    following: 26,
    content: "this is my second content",
    post: {
      like: 20,
      comment: "This #post is very helpful",
    },
  },
  {
    name: "Aditya",
    follower: 2,
    following: 20,
    content: "this is my third content",
    post: {
      like: 12,
      comment: "This #post is very helpful",
    },
  },
  {
    name: "Anuj",
    follower: 55,
    following: 22,
    content: "this is my first content",
    post: {
      like: 12,
      comment: "This #post is very helpful",
    },
  },
  {
    name: "Aman",
    follower: 300,
    following: 20,
    content: "this is my six content",
    post: {
      like: 12,
      comment: "This #post is very helpful",
    },
  },
];

// console.log(userDeatails);
//============acess the [0] index user data
// console.log(userDeatails[1]);
//============acess the [0] index data of post
// console.log(userDeatails[1].post);
//============add the [0] index in new property
// userDeatails.repost = "this is the #repost data";
// console.log(userDeatails);
//============update the [1] index of post
// userDeatails[1].post.comment = "This is amazing post.";
// console.log(userDeatails[1]);
//============acess the [3] index of userContent
// console.log(userDeatails[3]);
// delete userDeatails[3].content;
// console.log(userDeatails[3]);

/**
 *
 * array method use
 *
 */
//======find  array length
// console.log(userDeatails.length);

//======find  array  in iterate
for (let i = 0; i <= userDeatails.length; i++) {
  // console.log(i);
}
//===========include in array
// console.log(userDeatails.includes("Nidhi"));

//=========== find details whose following 20
const result = userDeatails.find(
  (userDeatails) => userDeatails.following === 20
);
// console.log(result);

//===============Adding arrayObject in new item
userDeatails.push([
  {
    name: "Amrita",
    follower: 300,
    following: 20,
    content: "this is my six content",
    post: {
      like: 12,
      comment: "This #post is very helpful",
    },
  },
]);
// console.log(userDeatails.length);

//===============Popping arrayObject in  item
// userDeatails.pop();
// console.log(userDeatails.length);

//===============toString() in array
// userDeatails.toString();
// console.log(userDeatails);

////===============concat() in array
let newUserInfo = [
  {
    name: "Amrita",
    city: "Lucknow",
  },

  {
    name: "Anshika",
    city: "Pryagrag",
  },
];

let newData = userDeatails.concat(newUserInfo);
// console.log(newData);

//=====array at()
// console.log(userDeatails.at(1));
//========Array findIndex()
// console.log(
//   userDeatails.findIndex((item) => {
//     item.follower === 20;
//   })
// );

// let shiftingElemnt = userDeatails.shift();
// console.log(shiftingElemnt);
// console.log(userDeatails);
