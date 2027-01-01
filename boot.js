      // بدل الشاشة البيضاء: نعرض سبب تعذر التشغيل
      (function () {
        var errors = [];
        addEventListener('error', function (e) {
          var t = e.target;
          errors.push(t && t !== window ? 'ملف لم يُحمّل: ' + (t.src || t.href) : String(e.message));
        }, true);
        addEventListener('unhandledrejection', function (e) { errors.push(String((e.reason && e.reason.message) || e.reason)); });
        setTimeout(function () {
          var root = document.getElementById('root');
          if (!root || root.childElementCount) return;
          var box = document.createElement('pre');
          box.dir = 'auto';
          box.style.cssText = 'white-space:pre-wrap;word-break:break-all;padding:16px;margin:0;color:#000;background:#fff;font-size:14px';
          box.textContent = 'تعذر تشغيل التطبيق. صوّر هذه الرسالة:\n\n' + (errors.join('\n') || 'لا يوجد خطأ مسجل، ربما الاتصال بطيء.');
          root.appendChild(box);
        }, 8000);
      })();
