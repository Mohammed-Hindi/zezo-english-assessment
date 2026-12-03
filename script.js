
const FORM_ENDPOINT = "https://formsubmit.co/ajax/moh5408415@gmail.com";

const form = document.getElementById("assessmentForm");
const submitBtn = document.getElementById("submitBtn");
const statusMessage = document.getElementById("status");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (!form.reportValidity()) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "جاري إرسال الإجابات...";
  statusMessage.textContent = "";
  statusMessage.className = "";

  const formData = new FormData(form);

  // تحويل الإجابات المتعددة إلى نص واحد واضح
  const data = {};

  for (const [key, value] of formData.entries()) {
    if (data[key]) {
      data[key] += "، " + value;
    } else {
      data[key] = value;
    }
  }

  data._subject = "إجابات استبيان تقييم مستوى زياد";
  data._template = "table";
  data._captcha = "false";

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok || result.success === "false" || result.success === false) {
      throw new Error(result.message || "تعذر إرسال الإجابات");
    }

    statusMessage.textContent = "تم إرسال الإجابات بنجاح، شكراً لكم ❤️";
    statusMessage.className = "success";

    form.reset();
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });

  } catch (error) {
    console.error(error);
    statusMessage.textContent =
      "حدث خطأ أثناء الإرسال. تأكد من اتصال الإنترنت وحاول مرة أخرى.";
    statusMessage.className = "error";

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "إرسال الإجابات";
  }
});
