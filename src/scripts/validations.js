

export class FormValidator {
    constructor (data, popupElement) {
    this.form = data.form;
    this.inputElement = data.inputElement;
    this.buttonElement = data.buttonElement;
    this.spanElementError = data.spanElementError;
    this.inputElementError = data.inputElementError;
    this.selector = popupElement
}

  _showInputError(inputElement, errorMessage) {
    const formInputError = this.selector.querySelector(`.${inputElement.id}-error`);
    inputElement.classList.add(this.inputElementError);
    // formInputError.textContent = errorMessage;
  }

  _hideInputError (inputElement) {
    const formInputError = this.selector.querySelector(`.${inputElement.id}-error`);
    inputElement.classList.remove(this.inputElementError);
    formInputError.textContent = '';
}

_checkisValid (inputElement) {
    if (!inputElement.validity.valid) {
        this._showInputError(inputElement, inputElement.validationMessage);
    } else {
        this._hideInputError(inputElement);
    }
}

hasInvalidInput (inputList) {
    return inputList.some((inputElement) => {
        return !inputElement.validity.valid;
    })
}
toggleButtonAttribute (inputElement, buttonElement) {
    if (this.hasInvalidInput(inputElement)) {
        buttonElement.disabled = true;
    } else {
      buttonElement.disabled = false;
    }
}

_setEventListeners () {
    // if (!this.selector || !(this.selector instanceof HTMLElement)) {
    //    console.error("Форма не найдена или установлена неправильно");
    //    return;
    // }
     this.inputList = Array.from(this.selector.querySelectorAll(this.inputElement));
     
     this.submitButtonElement = this.selector.querySelector(this.buttonElement);
    
     this.toggleButtonAttribute(this.inputList, this.submitButtonElement);
    
     this.inputList.forEach( (inputElement) => {
         inputElement.addEventListener('input', () => {
             this._checkisValid(inputElement);
             this.toggleButtonAttribute(this.inputList, this.submitButtonElement)
         })
     })
 }


enableValidationForm = () => {
    const formList = Array.from(document.querySelectorAll(this.form));
    formList.forEach((form) => {
        form.addEventListener('submit', (evt) => {
            evt.preventDefault();
        });
        this._setEventListeners();
    })
}



}




// export const formValidation = (function() {

// const settings = {
//     form: '.registr',
//     inputElement: '.registr__name',
//     buttonElement: '.registr__submit',
//     spanElementError: '.registr__name-error_active',
//     inputElementError: '.registr__name_type_error',

// }

// const showInputError = (form, inputElement, errorMessage, settings) => {
//     const formInputError =
//         form.querySelector(`.${inputElement.id}-error`);
//     inputElement.classList.add(inputElement.inputElementError);
//     formInputError.textContent = errorMessage;
// }

// const hideInputError = (form, inputElement, settings) => {
//     const formInputError = form.querySelector(`.${inputElement.id}-error`);
//     inputElement.classList.remove(inputElement.inputElementError);
//     formInputError.textContent = '';
// }

// const checkisValid = (form, inputElement, settings) => {
//     if (!inputElement.validity.valid) {
//         showInputError(form, inputElement, inputElement.validationMessage);
//     } else {
//         hideInputError(form, inputElement);
//     }
// }


// const hasInvalidInput = (inputList) => {
//     return inputList.some((inputElement) => {
//         return !inputElement.validity.valid;
//     })
// }

// const toggleButtonAttribute = (inputElement, buttonElement, settings) => {
//     if (hasInvalidInput(inputElement)) {
//         buttonElement.disabled = true;
//     } else {
//         buttonElement.disabled = false;
//     }
// }


// const setEventListeners = (form, settings) => {
//     const inputList = Array.from(form.querySelectorAll(settings.inputElement));
//     const buttonElement = form.querySelector(settings.buttonElement);
    
//     toggleButtonAttribute(inputList, buttonElement, settings);
    
//     inputList.forEach(function (inputElement) {
//         inputElement.addEventListener('input', function () {
//             checkisValid(form, inputElement, settings);
//             toggleButtonAttribute(inputList, buttonElement, settings)
//         })
//     })
// }

// const enableValidationForm = (settings) => {
//     const formList = Array.from(document.querySelectorAll(settings.form));
//     formList.forEach(function (form) {
//         form.addEventListener('submit', (evt) => {
//             evt.preventDefault();
//         })
//         setEventListeners(form, settings);
//     })
// }

// enableValidationForm(settings);
// }())
