const btn_submit = document.getElementById("btn_submit");

const _name = document.getElementById("name");
const _email = document.getElementById("email");
const _body = document.getElementById("body");

const _name_error = document.getElementById("name_error");
const _email_error = document.getElementById("email_error");
const _body_error = document.getElementById("body_error");

const email_exp = /^[a-z0-9.]+@[a-z0-9.]+\.[a-z]{2,4}$/;
const body_exp = /^.{1,10}$/;

const api_url = "https://script.google.com/macros/s/AKfycbwOrkvri1VW0TbxJXi5O2U4b8NtkuR6WnKunW-KzYqItoWOjaUA1Jn1dAVdQ1F0RRmPig/exec";

btn_submit.addEventListener("click", (e) => {
    e.preventDefault();

    if (_name.value == "") {
        _name_error.classList.remove("hidden");
    }

    if (!email_exp.test(_email.value)) {
        _email_error.classList.remove("hidden");
    }

    if (!body_exp.test(_body.value)) {
        _body_error.classList.remove("hidden");
    }

    if (_name_error.classList.contains("hidden") &&
        _email_error.classList.contains("hidden") &&
        _body_error.classList.contains("hidden")) {
        fetch(api_url, {
            method: "POST", // 大文字が一般的です
            mode: "cors",   // これを明示
            // headers: { "Content-Type": ... } をあえて書かない
            body: new URLSearchParams({
                name: _name.value,
                email: _email.value,
                body: _body.value
            })
        })
            .then((response) => {
                response.text().then((text) => {
                    alert(text);
                });
                response.json().then((json) => {
                    alert(json.message);
                });
            })
            .catch((error) => {
                console.error(error); // 詳細なエラーをコンソールに出す
                alert("エラーが発生しました: " + error.message);
            });
    }
});



_name.addEventListener("keyup", (e) => {
    if (_name.value == "") {
        _name_error.classList.remove("hidden");
    } else {
        _name_error.classList.add("hidden");
    }
});

_email.addEventListener("keyup", (e) => {
    if (!email_exp.test(_email.value)) {
        _email_error.classList.remove("hidden");
    } else {
        _email_error.classList.add("hidden");
    }
});

_body.addEventListener("keyup", (e) => {
    if (!body_exp.test(_body.value)) {
        _body_error.classList.remove("hidden");
    } else {
        _body_error.classList.add("hidden");
    }
});
