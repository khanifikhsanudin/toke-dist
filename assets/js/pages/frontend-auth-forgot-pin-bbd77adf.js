"use strict";

class frontendAuthForgotPIN {
    static initValidation() {
        Toke.helpers("jq-validation");
        $(".js-validation-auth-forgot-pin").validate({
            rules: {
                memberPassword: {
                    required: true,
                    minlength: 6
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

Toke.onLoad(frontendAuthForgotPIN.init());
