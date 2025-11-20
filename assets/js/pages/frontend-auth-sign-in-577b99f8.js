"use strict";

class frontendAuthSignIn {
    static initValidation() {
        Toke.helpers("jq-validation");
        $(".js-validation-auth-sign-in").validate({
            rules: {
                memberWhatsAppNo: {
                    required: true,
                    minlength: 8,
                    digits: true
                },
                memberPassword: {
                    required: true,
                    minlength: 6
                }
            },
            submitHandler: function (form) {
                $("#main-block").addClass("block-mode-loading");
                localStorage.setItem("tokeIsSignedConsumer", "true");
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

Toke.onLoad(frontendAuthSignIn.init());
