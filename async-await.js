let stocks = {
  fruits: ["strawberry", "grapes", "banana", "apple"],
  liquid: ["water", "ice"],
  holder: ["cone", "cup", "stick"],
  toppings: ["chocolate", "peanuts"],
};

let is_shop_open = true;

function time(ms) {
  return new Promise((resolve, reject) => {
    if (is_shop_open) {
      setTimeout(resolve, ms);
    } else {
      reject(console.log("our shop is closed"));
    }
  });
}

let kitchen = async () => {
  try {
    await time(2000);
    console.log(`${stocks.fruits[0]} was selected`);

    await time(0);
    console.log("production has started");

    await time(2000);
    console.log("the fruit has been chopped");

    await time(1000);
    console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} added`);

    await time(1000);
    console.log("the machine was started");

    await time(1000);
    console.log(`ice cream placed on ${stocks.holder[0]}`);

    await time(1000);
    console.log("ice cream is ready!");
  } catch (error) {
    console.log("customer left");
  } finally {
    console.log("end of the day");
  }
};

kitchen();
