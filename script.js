function updateSlider(val){
    document.getElementById("healthValue").innerText = val;
}

function showError(id, msg){
    document.getElementById(id).innerText = msg;
}
function clearError(id){
    document.getElementById(id).innerText = "";
}

/* VALIDATIONS */

function validateFirstName(){
    let v=document.forms["patientForm"].first_name.value;
    /^[A-Za-z'-]{1,30}$/.test(v) ? clearError("err_first_name") : showError("err_first_name","Invalid");
}

function validateMI(){
    let v=document.forms["patientForm"].middle_initial.value;
    v==="" || /^[A-Za-z]$/.test(v) ? clearError("err_mi") : showError("err_mi","1 letter only");
}

function validateLastName(){
    let v=document.forms["patientForm"].last_name.value;
    /^[A-Za-z'-]{1,30}$/.test(v) ? clearError("err_last_name") : showError("err_last_name","Invalid");
}

function validateDOB(){
    let v=new Date(document.forms["patientForm"].dob.value);
    let now=new Date();
    let min=new Date(); min.setFullYear(now.getFullYear()-120);
    (v<=now && v>=min) ? clearError("err_dob") : showError("err_dob","Invalid DOB");
}

function formatSSN(el){
    let v=el.value.replace(/\D/g,"").slice(0,9);
    if(v.length>5) el.value=v.replace(/(\d{3})(\d{2})(\d+)/,"$1-$2-$3");
    else if(v.length>3) el.value=v.replace(/(\d{3})(\d+)/,"$1-$2");
    else el.value=v;

    /^\d{3}-\d{2}-\d{4}$/.test(el.value) ? clearError("err_ssn") : showError("err_ssn","Format XXX-XX-XXXX");
}

function validateAddress1(){
    let v=document.forms["patientForm"].address1.value;
    v.length>=2 ? clearError("err_address1") : showError("err_address1","Required");
}

function validateAddress2(){
    let v=document.forms["patientForm"].address2.value;
    v==="" || v.length>=2 ? clearError("err_address2") : showError("err_address2","Too short");
}

function validateCity(){
    let v=document.forms["patientForm"].city.value;
    v.length>=2 ? clearError("err_city") : showError("err_city","Invalid");
}

function validateState(){
    let v=document.forms["patientForm"].state.value;
    v!=="" ? clearError("err_state") : showError("err_state","Select state");
}

function validateZip(){
    let v=document.forms["patientForm"].zip_code.value;
    /^\d{5}$/.test(v) ? clearError("err_zip") : showError("err_zip","5 digits");
}

function validateEmail(){
    let el=document.forms["patientForm"].email;
    el.value=el.value.toLowerCase();
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value)
        ? clearError("err_email")
        : showError("err_email","Invalid email");
}

function validatePhone(){
    let v=document.forms["patientForm"].phone.value;
    /^\d{3}-\d{3}-\d{4}$/.test(v)
        ? clearError("err_phone")
        : showError("err_phone","XXX-XXX-XXXX");
}

function validateUserID(){
    let v=document.forms["patientForm"].user_id.value;
    /^[A-Za-z][A-Za-z0-9_-]{4,19}$/.test(v)
        ? clearError("err_user")
        : showError("err_user","Invalid ID");
}

function validatePassword(){
    let v=document.forms["patientForm"].password.value;
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(v)
        ? clearError("err_pass")
        : showError("err_pass","Weak password");
}

function validateConfirmPassword(){
    let f=document.forms["patientForm"];
    f.password.value===f.confirm_password.value
        ? clearError("err_confirm")
        : showError("err_confirm","No match");
}

/* MAIN VALIDATE BUTTON */
function runValidation(){
    validateFirstName();
    validateMI();
    validateLastName();
    validateDOB();
    validateAddress1();
    validateAddress2();
    validateCity();
    validateState();
    validateZip();
    validateEmail();
    validatePhone();
    validateUserID();
    validatePassword();
    validateConfirmPassword();

    let errors=document.querySelectorAll(".error");
    let hasError=false;

    errors.forEach(e=>{
        if(e.innerText!=="") hasError=true;
    });

    document.getElementById("submitBtn").disabled = hasError;
}