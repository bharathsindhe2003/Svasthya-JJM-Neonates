importScripts("https://www.gstatic.com/firebasejs/8.6.2/firebase-app.js");
importScripts("https://www.gstatic.com/firebasejs/8.6.2/firebase-messaging.js");
// Note: This service worker is registered as a classic script, so ES module
// imports are not supported here. Firebase is initialized separately in this
// worker; we do not import the browser config module.
const firebaseConfig = {
    // apiKey: "AIzaSyDK9k74wLkqLoh9j6qaelnPSnfvdG5bmBQ",
    // authDomain: "svasthya-jjm-neonates.firebaseapp.com",
    // databaseURL: "https://svasthya-jjm-neonates-default-rtdb.firebaseio.com",
    // projectId: "svasthya-jjm-neonates",
    // storageBucket: "svasthya-jjm-neonates.firebasestorage.app",
    // messagingSenderId: "512081970632",
    // appId: "1:512081970632:web:3acddd7d4021f37a0facfd",

    apiKey: "AIzaSyAP8fzmYniPZKG8anSaH_nbS_dN6jlhBBE",
    authDomain: "svasthya-neonates-development.firebaseapp.com",
    databaseURL: "https://svasthya-neonates-development-default-rtdb.firebaseio.com",
    projectId: "svasthya-neonates-development",
    storageBucket: "svasthya-neonates-development.firebasestorage.app",
    messagingSenderId: "379328099636",
    appId: "1:379328099636:web:afa79ec13266c33ba1a161",
};

const fb = firebase.initializeApp(firebaseConfig);

function parseMaybeJson(value) {
    if (!value) {
        return {};
    }

    if (typeof value === "string") {
        try {
            return JSON.parse(value);
        } catch (e) {
            console.warn("notification [firebase-messaging-sw.js] Failed to parse payload field:", e);
            return {};
        }
    }

    return value;
}

try {
    const messaging = fb.messaging();

    messaging.setBackgroundMessageHandler(function (payload) {
        console.log("notification [firebase-messaging-sw.js] payload", payload);
        let calltype = payload?.data?.info;

        var Notificatoinbody;
        var notificatoinType;
        var actionType;
        if (calltype == "call") {
            notificatoinType = "incoming call";
            let caller_info = JSON.parse(payload.data.call_info);
            Notificatoinbody = "From: " + caller_info.name;
        } else if (calltype == "context") {
            notificatoinType = "New Context Assessment";
            let username = payload?.data?.uname;
            let symptom = payload?.data?.symptom;
            let scale = payload?.data?.scale;
            Notificatoinbody = ContextPatientSymptomsRawConversion(username, symptom, scale);
        } else if (calltype == "Threshold Breach") {
            notificatoinType = payload?.data?.title;
            Notificatoinbody = payload?.data?.body;
        }

        const notificationTitle = "Svasthya: " + notificatoinType;
        const notificationOptions = {
            body: Notificatoinbody,
            icon: "./img/login_icon.png",
            badge: "./img/login_icon.png",
            requireInteraction: true,
            data: payload,
            actions: actionType,
        };

        return self.registration
            .showNotification(notificationTitle, notificationOptions)
            .then(() => {
                console.log("notification [firebase-messaging-sw.js] notification shown successfully.");
            })
            .catch((error) => {
                console.error("notification [firebase-messaging-sw.js] failed to show notification.", error);
            });
    });

    addEventListener("notificationclick", (event) => {
        event.notification.close();

        let payload = event?.notification?.data;
        let calltype = payload?.data?.info;
        if (calltype == "call") {
            let payload = event?.notification?.data;
            let caller_info = parseMaybeJson(payload?.data?.call_info);
            let u_info = parseMaybeJson(payload?.data?.u_info);

            const channeId = btoa(caller_info.channel_id);
            const uid = btoa(caller_info.from);
            const name = btoa(u_info.username);
            const targetUrl = new URL("index.html?openpage=backgroundnotification" + "&channelid=" + channeId + "&uid=" + uid + "&name=" + name, self.registration.scope).href;

            event.waitUntil(
                (async () => {
                    const allClients = await clients.matchAll({
                        includeUncontrolled: true,
                    });

                    let chatClient;

                    for (const client of allClients) {
                        const clientUrl = new URL(client.url);
                        if (clientUrl.pathname.endsWith("/index.html") || clientUrl.pathname.endsWith("/dashboard.html")) {
                            chatClient = await client.focus();
                            break;
                        }
                    }

                    if (!chatClient) {
                        chatClient = await clients.openWindow(targetUrl);
                    }

                    if (chatClient) {
                        chatClient.postMessage({
                            msg: "New message",
                            url: targetUrl,
                        });
                    }
                })(),
            );
        } else if (calltype == "context") {
            const targetUrl = new URL("/dashboard.html", self.registration.scope).href;
            event.waitUntil(clients.openWindow(targetUrl));
        } else if (calltype == "Threshold Breach") {
            const targetUrl = new URL("/dashboard.html", self.registration.scope).href;
            event.waitUntil(clients.openWindow(targetUrl));
        }
    });

    function ContextPatientSymptomsRawConversion(PatientName, RawSymptoms, RawScale) {
        if (!RawSymptoms) {
            return PatientName + " has no reported symptoms";
        }

        RawSymptoms = RawSymptoms.trim();
        RawScale = (RawScale || "").trim();

        const symptomSeparator = ":";
        const scaleSeparator = ":";
        let symptoms = RawSymptoms.split(symptomSeparator)
            .map(function (s) {
                return s.trim();
            })
            .filter(function (s) {
                return s.length > 0;
            });

        let scale = RawScale.replace(/\|/g, "")
            .split(scaleSeparator)
            .filter(function (v) {
                return v !== "";
            })
            .map(function (v) {
                return parseInt(v, 10);
            });

        let sequel = [];
        for (let i = 0; i < symptoms.length; i++) {
            let level = scale[i];
            let symptomText = symptoms[i];

            if (isNaN(level) || level === 0) {
                sequel.push(symptomText);
            } else if (level >= 1 && level <= 3) {
                sequel.push("Mild " + symptomText);
            } else if (level >= 4 && level <= 6) {
                sequel.push("Moderate " + symptomText);
            } else if (level >= 7 && level <= 10) {
                sequel.push("Severe " + symptomText);
            } else {
                sequel.push(symptomText);
            }
        }

        let SymptomsMerged = sequel.join(", ");
        return PatientName + " has " + SymptomsMerged;
    }
} catch (e) {
    console.error("notification [firebase-messaging-sw.js] Error loading firebase scripts:", e);
}
