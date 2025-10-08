const promise = new Promise((resolve) => {
  setTimeout(() => {
    resolve(10)
  }, 1000)
})

promise
  .then((result) => {
    return result + 5
  })
  .then((result) => {
    return result * 2
  })
  .then((finalResult) => {
    console.log("Yakuniy natija:", finalResult)
  })

const p1 = new Promise((resolve) => {
  setTimeout(() => resolve("1-tugadi"), 1000)
})

const p2 = new Promise((resolve) => {
  setTimeout(() => resolve("2-tugadi"), 2000)
})

const p3 = new Promise((resolve) => {
  setTimeout(() => resolve("3-tugadi"), 3000)
})

Promise.all([p1, p2, p3]).then((natijalar) => {
  console.log("Barcha promise tugadi:", natijalar)
})