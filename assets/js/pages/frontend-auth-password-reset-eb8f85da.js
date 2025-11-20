"use strict";

class frontendAuthPasswordReset {
    static initValidation() {
        Toke.helpers("jq-validation");
        $(".js-validation-auth-password-reset").validate({
            rules: {
                signature: {
                    required: true,
                    minlength: 6
                },
                memberPassword: {
                    required: true,
                    minlength: 6
                },
                memberPasswordConfirm: {
                    required: true,
                    minlength: 6,
                    equalTo: "#memberPassword"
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

Toke.onLoad(frontendAuthPasswordReset.init());
