// iziToast kütüphanesini içe aktarma [cite: 1075, 1077, 1079]
import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector('.form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  // Formdan gecikme süresi ve durumu alma [cite: 1067]
  const delayInput = form.elements.delay.value;
  const state = form.elements.state.value;
  const delay = Number(delayInput);

  // Gecikmeli Promise oluşturma [cite: 1067]
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === 'fulfilled') {
        resolve(delay); // Gecikme süresi değer olarak aktarılır [cite: 1068]
      } else {
        reject(delay); // Gecikme süresi değer olarak aktarılır [cite: 1068]
      }
    }, delay);
  });

  // Oluşturulan Promise'i işleme [cite: 1069]
  promise
    .then((delayValue) => {
      // Başarılı (fulfilled) durumunda çalışır [cite: 1070]
      iziToast.success({
        title: 'OK',
        message: `✅ Fulfilled promise in ${delayValue}ms`, // İstenen tam mesaj formatı [cite: 1071]
        position: 'topRight',
      });
    })
    .catch((delayValue) => {
      // Başarısız (rejected) durumunda çalışır [cite: 1072]
      iziToast.error({
        title: 'Error',
        message: `❌ Rejected promise in ${delayValue}ms`, // İstenen tam mesaj formatı [cite: 1073]
        position: 'topRight',
      });
    });
});