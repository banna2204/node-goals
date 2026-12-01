// //Array

// const arr = [1,2,3,4,5,6];

// arr.forEach((a) => console.log(a * 2));
// const newArr = arr.map((a) => a * 3).filter((a) => a % 2 == 0);
// console.log(newArr)

// // Synchronous programming
// console.log('start');

// function add(a, b) {
//   return a + b;
// }

// const result = add(2,4);
// console.log(result);

// const multiply = (x,y) => x * y;
// console.log(multiply(2,4));

// console.log('End!!');

// // Asynchronous Programming

// console.log('asynchronous start');

// setTimeout(()=> {
//   console.log('timeout');
// },0);

// console.log('Asynchronous end');


// callback function

// const greet = async (name,callback) => {
//   const res = test1();
//   console.log(res);
//   callback();
// }

// const init = () => {
//   console.log('callback function execute!!')
// } 

// greet('test124', init);

// function test1() {
//   return new Promise(resolve => {
//     setTimeout(() => {
//       resolve('test1');
//     },1000)
//   })
// }

// const func = () => {
//   setTimeout(() => {
//     console.log('func function execute!!')
//   },500)
// }

// func();

// call function

// const person = {
//   fullName: function() {
//     return this.firstName + " " + this.lastName;
//   }
// }

// const person1 = {
//   firstName : 'abcd',
//   lastName: 'efgh'
// }

// const name =  person.fullName.call(person1);
// console.log(name);

const getData = async () => {
  try {
    const users = await getUsers();
    const singleUser = getSingleUser(users);
  } catch (error) {
    console.log(error);  
  }
}

const getUsers = async () => {
  try {
    const users = await fetch('https://dummyjson.com/users');
    const res = await users.json();
    return res.users;
  } catch (error) {
    console.log(error);
  }
}

const getSingleUser = (users) => {
  try {
    const user = users.filter((usrs) => usrs.id == 1);
    return user;
  } catch (error) {
    console.log(error); 
  }
}

getData()

//using Promise

const getDataUsingPromise = () => {
  return new Promise((resolve, reject) => {
    const users = fetch('https://dummyjson.com/users');
    resolve(users)
  })
}

const getSingleUserUsingPromise = (users) => {
  return new Promise((resolve,reject) => {
    const user = users.filter((u) => u.id == 2);
    resolve(user);
  })
}

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const data = getDataUsingPromise();
    if(!data) {
      resolve(data);
    } else {
      reject('Promise rejected')
    }
  },2000)
})

// promise
//   .then((result) => result.json())
//   .then((res) => getSingleUserUsingPromise(res.users))
//   .then((singleUser) => console.log(singleUser))
//   .catch((err) => console.log(err));

const promise1 = Promise.resolve('test')

// promise1
// .then((result) => console.log(result));

// check both promise together
Promise.all([promise,promise1])
  .then((result) => console.log(result))
  .catch((err) => console.log('Error:',err))

// HTTP Request
// import https from 'https';

// https.get('https://dummyjson.com/users', res => {
//   let data = '';
//   res.on('data', chunk => data += chunk);
//   res.on('end', () => console.log(data));
// })