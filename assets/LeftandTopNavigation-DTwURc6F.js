import { n as e, t } from "./rolldown-runtime-B8xr6ykz.js";
import { n, t as r } from "./config-DN0qPmOR.js";
var i = t(() => {
    (n(), localStorage.getItem(`doctor_id`) ?? (location.href = `login.html`));
    var e = document.getElementById(`PatientName`),
        t = document.getElementById(`PatientGender`),
        i = document.getElementById(`PatientAge`),
        a = document.getElementById(`PatientHeight`),
        o = document.getElementById(`PatientWeight`),
        s = document.getElementById(`PatientAilments`);
    document.getElementById(`PatientEmail`);
    var c = document.getElementById(`PatientMob`);
    try {
        document.getElementById(`logout`).addEventListener(`click`, l);
    } catch (e) {
        console.error(`In HTML ID: Login is not found`, e);
    }
    try {
        let e = document.getElementById(`profileToggle`),
            t = document.getElementById(`profileMenu`);
        e &&
            t &&
            (e.addEventListener(`click`, function (e) {
                (e.stopPropagation(), (t.style.display = t.style.display === `block` ? `none` : `block`));
            }),
            document.addEventListener(`click`, function () {
                t.style.display = `none`;
            }));
    } catch (e) {
        console.error(`Unable to attach profile dropdown handlers`, e);
    }
    function l() {
        try {
            let e = r.messaging();
            e.getToken()
                .then((t) => {
                    t
                        ? e
                              .deleteToken(t)
                              .then(() => {
                                  console.log(`FCM token deleted.`);
                              })
                              .catch((e) => {
                                  console.error(`Error deleting FCM token.`, e);
                              })
                        : console.log(`No Instance ID token available. Unable to delete FCM token.`);
                })
                .catch((e) => {
                    console.error(`An error occurred while retrieving token. Unable to delete FCM token.`, e);
                });
        } catch (e) {
            console.error(`In HTML ID: Login is not found`, e);
        }
        (localStorage.removeItem(`patient_unique_id`), localStorage.removeItem(`doctor_id`), localStorage.removeItem(`docname`), (window.location.href = `login.html`));
    }
    var u = localStorage.getItem(`patient_unique_id`);
    u &&
        r
            .database()
            .ref()
            .child(`patients`)
            .child(u)
            .once(`value`, function (n) {
                if (n.exists()) {
                    let r = n.val(),
                        l = r.username,
                        u = r.gender == `` ? `--` : r.gender;
                    u == `F`
                        ? document.getElementById(`PatientImg`) != null && (document.getElementById(`PatientImg`).src = new URL(new URL(`Female-ZP6-eS50.jpg`, import.meta.url).href, `` + import.meta.url).href)
                        : document.getElementById(`PatientImg`) != null && (document.getElementById(`PatientImg`).src = new URL(new URL(`Male-Dybb_OVM.jpg`, import.meta.url).href, `` + import.meta.url).href);
                    let d = r.age == `` ? `--` : r.age + ` Weeks`,
                        f = r.height == `` ? `--` : r.height + ` cm`,
                        p = r.weight == `` ? `--` : r.weight + ` kg`,
                        m = r.ailment == `` ? `--` : r.ailment,
                        h = r.mobile == `` ? `--` : r.mobile;
                    try {
                        (e && (e.innerHTML = `Name: ` + l), t && (t.innerHTML = `Gender: ` + u), i && (i.innerHTML = `Age: ` + d), a && (a.innerHTML = `Height: ` + f), o && (o.innerHTML = `Weight: ` + p), s && (s.innerHTML = `Ailments: ` + m), c && (c.innerHTML = `Mob No: ` + h));
                    } catch (e) {
                        console.error(`Unable to set innerHTML`, e);
                    }
                }
            });
});
function a() {
    ((o.style.display = `none`), clearTimeout(c));
}
var o,
    s,
    c,
    l = e(() => {
        (n(), localStorage.getItem(`doctor_id`), (o = document.getElementById(`lightbox`)), document.getElementById(`lightboxcontainer`), (s = document.getElementById(`closebutton`)), s?.addEventListener(`click`, a));
    }),
    u = t(() => {
        (n(), l());
        function e() {
            return new URL(import.meta.url).pathname.endsWith(`/assets/js/backend/notification.js`) ? new URL(`` + new URL(`../firebase-messaging-sw.js`, import.meta.url).href, `` + import.meta.url) : new URL(`./firebase-messaging-sw.js`, window.location.href);
        }
        function t() {
            let e = document.getElementById(`myModal_2`),
                t = document.getElementById(`iframeContent_2`);
            e && (t && (t.src = ``), (e.style.display = `none`));
        }
        function i(e) {
            if (!e || e.dataset.notificationBound === `true`) return;
            let n = e.getElementsByClassName(`close`)[0];
            (n && n.addEventListener(`click`, t),
                e.addEventListener(`click`, function (n) {
                    n.target === e && t();
                }),
                (e.dataset.notificationBound = `true`));
        }
        function a(e) {
            let t = document.getElementById(`myModal_2`),
                n = document.getElementById(`iframeContent_2`);
            return !t || !n ? (console.warn(`notification [notification.js] Context assessment modal elements not found.`), !1) : (i(t), (n.src = e), (t.style.display = `block`), !0);
        }
        function o() {
            try {
                if (typeof firebase < `u` && firebase.messaging && typeof firebase.messaging.isSupported == `function`) return firebase.messaging.isSupported();
                let e = `Notification` in window,
                    t = `serviceWorker` in navigator,
                    n = `PushManager` in window;
                return e && t && n;
            } catch (e) {
                return (console.error(`notification [notification.js] Error while checking messaging support:`, e), !1);
            }
        }
        if (r !== void 0) {
            console.log(`Firebase initialized successfully.`);
            try {
                if (!o()) console.warn(`notification [notification.js] This browser/context does not support Firebase Messaging. Skipping messaging initialization.`);
                else {
                    let t = r.messaging();
                    (console.log(`Messaging initialized successfully.`),
                        Promise.resolve(e())
                            .then((e) => navigator.serviceWorker.register(e))
                            .then((e) => (console.log(`notification [notification.js] Service worker registered successfully.`, e.scope), t.useServiceWorker(e), t.requestPermission()))
                            .then(() => {
                                console.log(`notification [notification.js] Notification permission flow completed. Current permission:`, Notification.permission);
                                var e = localStorage.getItem(`doctor_id`);
                                return (console.log(`notification [notification.js] Doctor ID retrieved from local storage:`, e), t.getToken({ vapidKey: `BAfNglXvws2XWe5OuzeNeedR9pIyx-qUc1nJ2qG7lDEwQ5kRYCtIew0y0cfldzvo3D28CoPtI46EAuf1XmSIdQo` }));
                            })
                            .then((e) => {
                                e
                                    ? (console.log(`notification [notification.js] Token retrieved successfully:`, e),
                                      r
                                          .database()
                                          .ref()
                                          .child(`FCM_token`)
                                          .child(e)
                                          .set({ Id: localStorage.getItem(`doctor_id`) }),
                                      localStorage.getItem(`doctor_id`))
                                    : console.log(`notification [notification.js] No registration token available. Request permission to generate one.`);
                            })
                            .catch((e) => {
                                console.error(`notification [notification.js] Error:`, e);
                            }),
                        t.onMessage(function (e) {
                            if ((console.log(`notification [notification.js] Inside onMessage:`, e), e.data.timestamp && e.data.uid)) {
                                console.log(`notification [notification.js] Valid timestamp and final_patient_uid found in payload data.`);
                                let t = btoa(e.data.timestamp),
                                    n = btoa(e.data.uid),
                                    r = btoa(`1`);
                                (console.log(`notification [notification.js] param1:`, t), console.log(`notification [notification.js] param2:`, n));
                                let i = `context_assment.html?param1=` + t + `&param2=` + n + `&param3=` + r;
                                (console.log(`notification [notification.js] Constructed URL:`, i), a(i) || window.location.assign(i), console.log(`notification [notification.js] Valid timestamp and final_patient_uid found in payload data.`));
                            } else console.log(`notification [notification.js]Invalid timestamp or final_patient_uid in payload data`);
                            console.log(`notification [notification.js] Payload:`, e);
                        }));
                }
            } catch (e) {
                console.error(`notification [notification.js] Error during messaging initialization:`, e);
            }
        } else console.warn(`notification [notification.js] Firebase not initialized.`);
    });
export { i as n, u as t };
