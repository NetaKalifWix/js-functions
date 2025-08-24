function doSomething(log) {
  log("fetching from db");
  // ...
  log("calling api");
  // ...
  log("listening to kafka event");
  // ...
  log("sending email");
  // ...
  log("done");
}

// doSomething(console.log);
// doSomething((message) => console.log(new Date(), message));
doSomething((message) => {});
