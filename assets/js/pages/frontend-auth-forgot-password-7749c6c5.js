"use strict";

class frontendAuthForgotPassword {
    static initValidation() {
        Toke.helpers("jq-validation");
        $(".js-validation-auth-forgot-password").validate({
            rules: {
                memberWhatsAppNo: {
                    required: true,
                    minlength: 8,
                    digits: true
                }
            },
            submitHandler: function (form) {
                $("#main-block").addClass("block-mode-loading");
                form.submit();
            }
        });
    }

    static async init() {
        this.initValidation();
        Toke.helpers("input-text-phone");
        Toke.helpers("fresh-page");
    }
}

Toke.onLoad(frontendAuthForgotPassword.init());
