mqtt_host = "mqtt.netpie.io";
clientID = "034bc719-0d38-4e0b-acd0-9129698f75cf";
token = "xYgpdHemwYkG4LnDoxLDvsbbycRG59mv";
secret_key = "BpdqGDe8bLXX7gFCK1GiPMetvFZXNB8L";
topic_pub = "@msg/lab_ict_kps/iot/commands";
topic_sub = "@msg/lab_ict_kps/iot/status";
client = new Paho.MQTT.Client(mqtt_host, 443, clientID);
client.onMessageArrived = onMessageArrived;
var options = {
    useSSL: true,
    userName: token,
    password: secret_key,
    onSuccess: onConnect,
    onFailure: onFail,
}
client.connect(options);

var isConnected = false; // ตัวแปรเพื่อเก็บสถานะการเชื่อมต่อ

function onConnect() {
    client.subscribe(topic_sub);  // sunscribe topic
    isConnected = true; // ตั้งค่าเป็น true เมื่อเชื่อมต่อสำเร็จ
    document.getElementById("connectionStatus").innerText = "Connected"; // แสดงคำว่า "Connected"
    document.getElementById("subscribeTopic").innerText = topic_sub; // แสดงชื่อ topic ที่ subscribe

    console.log("NetPIE is Connected...")
}  

function onFail(e) {
    console.log(e);
}

function sendData() {
    element_data = document.getElementById('inputdata').value;
    mqttSend(topic_pub, element_data);
}

function onMessageArrived(message) {
    console.log("📩 Received MQTT Message:", message.payloadString); // ✅ Debug ข้อมูลจาก MQTT
    document.getElementById('showdata').innerHTML = message.payloadString;

    try {
        parserPayloadMessage(message.payloadString);
    } catch (error) {
        console.error("❌ Error parsing JSONss:", error);
    }
}


var mqttSend = function(topic, msg) {
    var message = new Paho.MQTT.Message(msg);
    message.destinationName = topic;
    client.send(message);
}

var parserPayloadMessage = function(message) {
    const payload = JSON.parse(message);
   

    // nothing to do now
    // หากต้องการนำสถานะของหลอด LED ไปใช้งานต่อ สามารถทำได้ในส่วนนี้
}