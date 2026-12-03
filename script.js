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
  const data = {};

  for (const [key, value] of formData.entries()) {
    if (data[key]) {
      data[key] += "، " + value;
    } else {
      data[key] = value;
    }
  }

  data._subject = "إجابات استبيان تقييم مستوى زياد";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();

    if (!response.ok) {
      const errorMsg = result.errors
        ? result.errors.map((err) => err.message).join("، ")
        : "تعذر إرسال الإجابات";
      throw new Error(errorMsg);
    }

    statusMessage.textContent = "تم إرسال الإجابات بنجاح، شكراً لكم ❤️";
    statusMessage.className = "success";

    form.reset();
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  } catch (error) {
    console.error("Formspree Error:", error);
    statusMessage.textContent = "تعذر الإرسال: " + error.message;
    statusMessage.className = "error";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "إرسال الإجابات";
  }
});
