"use strict";

class frontendAuthPINReset {
    static initValidation() {
        Toke.helpers("jq-validation");
        $(".js-validation-auth-pin-reset").validate({
            rules: {
                signature: {
                    required: true,
                    minlength: 6
                },
                accountNewPIN: {
                    required: true,
                    minlength: 6,
                    maxlength: 6
                },
                accountConfirmPIN: {
                    required: true,
                    minlength: 6,
                    maxlength: 6,
                    equalTo: "#accountNewPIN"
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
        Toke.helpers("fresh-page");
        Toke.helpers("input-text-phone", { selector: "#accountNewPIN", maxLength: 6 });
        Toke.helpers("input-text-phone", { selector: "#accountConfirmPIN", maxLength: 6 });
    }
}

Toke.onLoad(frontendAuthPINReset.init());
