
import {openPopup, cardImageOpen} from '../index.js'


export const userLoaded = document.querySelector('.user-loaded');


export class Card {
    constructor (data, selector) {
        this.photo = data.link;
        this.titles = data.name;
        this.selector = selector
    }
    

    _getTemplate () {
        const messagePhoto = document.querySelector(this.selector).content
        .querySelector('.message-photo')
        .cloneNode(true);
        
       return messagePhoto
     };

     _handleLike () {
        this.isLiked = !this.isLiked 
       }

     generateCard() {
        this._element = this._getTemplate();
        this._element.querySelector('.message-photo__picture').src = this.photo;
        this._element.querySelector('.message-photo__picture').alt = this.titles;
        this._element.querySelector('.message-photo__description').textContent = this.titles;
        this._likeButton = this._element.querySelector('.message-photo__like');
        this._likeButton.textContent = 'like';
        this._trashButton = this._element.querySelector('.message-photo__trash');
         this._setEventListeners();

        return this._element;
     }

        _setEventListeners() {

        this._element.querySelector('.message-photo__picture').addEventListener('click', () => {
            this._zoomImageCard()
        })
       

        this._likeButton.addEventListener('click', function (evt) {
            evt.target.classList.toggle('mesage-photo__like_active')
        });
        
        this._trashButton.addEventListener ('click', () => {this._removeArticleItem ()});
     }
     
    _zoomImageCard() {
       openPopup(cardImageOpen);
       cardImageOpen.querySelector('.form-container__card-pic').src = this.photo;
       cardImageOpen.querySelector('.form-container__card-description').textContent = this.titles;
}

     _removeArticleItem () {
        this._element.remove();
       
    }
}






