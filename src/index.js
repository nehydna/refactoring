import {userImagesArray} from './scripts/initialCards.js';
import {FormValidator} from './scripts/validations.js';
import {userLoaded, Card} from './scripts/card.js';
import './styles/index.css'; 


//All popups

const popupEditProfile = document.querySelector('.popup_edit_profile');
const popupAddCard = document.querySelector('.popup_add_card');
export const cardImageOpen = document.querySelector('.popup_type_image');
const cardSelector = '#user-loaded-card';


//forms, inputs

// const formElement = document.querySelector('.registr')

const formEditProfile = document.querySelector('#form-edit-profile');
const formEdd = document.querySelector('#form-edd');
// const formInput = document.querySelector('.registr__name');


//buttons

const buttonCardEdit = document.querySelector('.header__menu-edit');
const buttonAddCard = document.querySelector('.user-information__submit');



export const buttonsClosePopup = Array.from(document.querySelectorAll('.form-container__close'));




//profile edit inputs

const userFirstName = document.querySelector('#firstName');
const userLastName = document.querySelector('#lastName');

//
//profile variables
const userName = document.querySelector('.header__menu-user-name');
const greetingUser = document.querySelector('.header__menu-greeting');


 const settingsValidation = {
    form: '.registr',
    inputElement: '.registr__name',
    buttonElement: '.registr__submit',
    spanElementError: '.registr__name-error_active',
    inputElementError: '.registr__name_type_error',

}

const editFormValidator = new FormValidator(settingsValidation, popupEditProfile);
const cardFormValidator = new FormValidator(settingsValidation, popupAddCard);

editFormValidator.enableValidationForm();
cardFormValidator.enableValidationForm();



userImagesArray.forEach(function (item) {
    const card = new Card(item, cardSelector);
       const cardElement = card.generateCard();
  
      // Добавляем в DOM
      userLoaded.append(cardElement);
})


export function openPopup(popup) {
    popup.classList.add('popup_active');
}

 export function closePopup(popup) {
    popup.classList.remove('popup_active')
}



function handleAddCard() {
    event.preventDefault()
     const card = new Card({link: thoughtsPhoto.value, name: thoughtsDescription.value}, cardSelector);
     const cardElement = card.generateCard();
     userLoaded.prepend(cardElement);
    closePopup(popupAddCard)
    formEdd.reset();
}


function saveUserName() {
    event.preventDefault()
    userName.textContent = greetingUser.textContent + ', ' + userFirstName.value;
    closePopup(popupEditProfile);
}



//listeners

formEdd.addEventListener('submit', handleAddCard);

buttonCardEdit.addEventListener('click', function () {
    openPopup(popupEditProfile)

});


formEditProfile.addEventListener('submit', saveUserName);

buttonAddCard.addEventListener('click', function () {
    openPopup(popupAddCard);

});


buttonsClosePopup.forEach(function (button) {
    button.addEventListener('click', function () {
        const popupItem = button.closest('.popup');
        closePopup(popupItem)

    })
})


const popups = Array.from(document.querySelectorAll('.popup'));

popups.forEach(function (item) {
    item.addEventListener('click', function (evt) {
        if (evt.target == item) {
            closePopup(item)
        }
    })
})
