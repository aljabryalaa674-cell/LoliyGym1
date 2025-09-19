$(function(){
  toastr.options = { positionClass: "toast-top-center", timeOut: 1800 };

  $("#btn-join").on("click", function(){
    toastr.success("مرحبًا بكِ في Loliy! سجّلي الدخول أولًا.");
   ر 
  });

$(".btn-join-plan").on("click", function(){
  const plan = $(this).data("plan");
$(document).on("click", ".btn-details", function(){
  const file = $(this).data("file");  
  const $modal = $("#planModal");
});
});
});
$(document).on("click", ".btn-details", function(){
  const file = $(this).data("file");
  const $m = $("#planModal");
  $m.find(".modal-body").html('<div class="text-center text-muted">...جارٍ التحميل</div>');
  $.get(file).done(html => $m.find(".modal-body").html(html))
             .fail(()=> $m.find(".modal-body").html('<div class="text-danger">تعذر تحميل التفاصيل.</div>'));
  new bootstrap.Modal($m[0]).show();
});

$("#contactForm").on("submit", function (e) {
  e.preventDefault(); 

  const name  = $("#cName").val().trim();
  const email = $("#cEmail").val().trim();
  const phone = $("#cPhone").val().trim();
  const msg   = $("#cMsg").val().trim();

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneOk = phone === "" || /^[0-9+\-\s]{8,}$/.test(phone);

  if (name.length < 3) { toastr.error("اكتبي اسمًا صحيحًا (3 أحرف على الأقل)"); return; }
  if (!emailOk)        { toastr.error("البريد الإلكتروني غير صالح"); return; }
  if (!phoneOk)        { toastr.error("رقم الهاتف بصيغة غير صحيحة"); return; }
 if (msg !== "" && msg.length < 10) {
  toastr.error("الرسالة قصيرة جدًا (10 أحرف على الأقل)");
  return;
}

  toastr.success("تم إرسال رسالتك بنجاح ");
  this.reset();
});