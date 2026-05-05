const EventEmitter = require("events");

class MessageBus {
  constructor() {
    this.emitter = new EventEmitter();
  }

  subscribe(eventName, listener) {
    this.emitter.on(eventName, listener);
  }

  send(eventName, data) {
    this.emitter.emit(eventName, data);
  }
}

const bus = new MessageBus();

function printMessage(data) {
  console.log("print:", data.user + ": " + data.text);
}

console.log("1) subscribing listeners");
bus.subscribe("message", printMessage);

console.log("2) sending event");
bus.send("message", { user: "Alice", text: "Hello everyone" });
