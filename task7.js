const EventEmitter = require("events");

class MessageBus {
  constructor() {
    this.emitter = new EventEmitter();
  }

  subscribe(eventName, listener) {
    this.emitter.on(eventName, listener);
  }

  unsubscribe(eventName, listener) {
    this.emitter.off(eventName, listener);
  }

  send(eventName, data) {
    this.emitter.emit(eventName, data);
  }
}

const bus = new MessageBus();

let messageCount = 0;

function printMessage(data) {
  console.log("print:", data.user + ": " + data.text);
}

function countMessages() {
  messageCount += 1;
  console.log("count:", messageCount);
}

function checkBadWord(data) {
  const badWord = "bad";
  if (data.text.toLowerCase().includes(badWord)) {
    console.log("check:", "bad word found");
  } else {
    console.log("check:", "clean");
  }
}

console.log("1) subscribing listeners");
bus.subscribe("message", printMessage);
bus.subscribe("message", countMessages);
bus.subscribe("message", checkBadWord);

console.log("2) sending first event");
bus.send("message", { user: "Alice", text: "Hello everyone" });

console.log("3) sending second event (multiple listeners react)");
bus.send("message", { user: "Bob", text: "This is a bad idea" });

console.log("4) unsubscribing one listener");
bus.unsubscribe("message", checkBadWord);

console.log("5) sending after unsubscribe");
bus.send("message", { user: "Cara", text: "No problems here" });
