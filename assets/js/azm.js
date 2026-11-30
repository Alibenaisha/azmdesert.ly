/* Azm Desert — site helpers */
(function ($) {
	"use strict";

	// WhatsApp number that receives the form messages (temporary — replace with the real one)
	var WA_NUMBER = '218910000000';

	// current year in footer
	$('.js-year').text(new Date().getFullYear());

	// pre-select the requested item when arriving from an equipment card (?item=slug)
	try {
		var item = new URLSearchParams(window.location.search).get('item');
		if (item) {
			var $sel = $('select[name="item"]');
			if ($sel.length && $sel.find('option[value="' + item + '"]').length) {
				$sel.val(item);
				if ($.fn.niceSelect) { $sel.niceSelect('update'); }
			}
		}
	} catch (e) { /* old browsers: ignore */ }

	// forms -> open WhatsApp with a ready message
	$('.azm-wa-form').on('submit', function (e) {
		e.preventDefault();
		var $f = $(this);
		var $msg = $f.find('.azm-form-msg');
		var name = $.trim($f.find('[name="name"]').val() || '');
		var phone = $.trim($f.find('[name="phone"]').val() || '');
		if (!name || !phone) {
			$msg.removeClass('success').addClass('error').text('يرجى إدخال الاسم ورقم الهاتف.');
			return;
		}
		var lines = ['مرحباً، أرغب في طلب من موقع عزم الصحراء:', 'الاسم: ' + name, 'الهاتف: ' + phone];
		var $item = $f.find('[name="item"]');
		if ($item.length && $item.val()) { lines.push('الطلب: ' + $item.find('option:selected').text()); }
		var model = $.trim($f.find('[name="model"]').val() || '');
		if (model) { lines.push('موديل الآلية: ' + model); }
		var part = $.trim($f.find('[name="part"]').val() || '');
		if (part) { lines.push('رقم القطعة: ' + part); }
		var text = $.trim($f.find('[name="message"]').val() || '');
		if (text) { lines.push('التفاصيل: ' + text); }
		var url = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
		$msg.removeClass('error').addClass('success').text('جارٍ فتح واتساب لإرسال طلبك...');
		window.open(url, '_blank');
	});

})(jQuery);
