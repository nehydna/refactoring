import pouchofhappy from './../../images/5009.jpg'
import werecat from './../../images/260941-werecat.jpg'
import fonstola from './../../images/fonstola.ru-100651.jpg'
import s1200 from './../../images/s1200.jpg'
import maxresdefault from './../../images/maxresdefault.jpg'
import volshebnogo from './../../images/volshebnogo_dnja_rojdenija.jpg'

export const userImagesArray = [
    {
        name: 'pouchofhappy',
        link: pouchofhappy
    },
    {
        name: 'werecat',
        link: werecat
    },
    {
        name: 'fonstola',
        link: fonstola
    },
    {
        name: 's1200',
        link: s1200
    },
    {
        name: 'maxresdefault',
        link: maxresdefault
    },
    {
        name: 'volshebnogo',
        link: volshebnogo
    }
];


//All popups

export const popupEditProfile = document.querySelector('.popup_edit_profile');
export const popupAddCard = document.querySelector('.popup_add_card');
export const cardImageOpen = document.querySelector('.popup_type_image');
export const cardSelector = '#user-loaded-card';


//forms, inputs

// const formElement = document.querySelector('.registr')

export const formEditProfile = document.querySelector('#form-edit-profile');
export const formEdd = document.querySelector('#form-edd');
// const formInput = document.querySelector('.registr__name');


//buttons

export const buttonCardEdit = document.querySelector('.header__menu-edit');
export const buttonAddCard = document.querySelector('.user-information__submit');



export const buttonsClosePopup = Array.from(document.querySelectorAll('.form-container__close'));




//profile edit inputs

// export const userFirstName = document.querySelector('#firstName');
// export const userLastName = document.querySelector('#lastName');

//
//profile variables
export const userName = document.querySelector('.header__menu-user-name');
export const greetingUser = document.querySelector('.header__menu-greeting');

export const settingsValidation = {
    form: '.registr',
    inputElement: '.registr__name',
    buttonElement: '.registr__submit',
    spanElementError: '.registr__name-error_active',
    inputElementError: '.registr__name_type_error',

}