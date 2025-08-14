const url=document.querySelector('.user_url');
const phone=document.querySelector('.user_phone');
const email=document.querySelector('.user_email');

const genrateButton = document.querySelector('.QR-Code');
const loader=document.querySelector('.loader');
const qrImage = document.querySelector('.qr-image');



genrateButton.onclick= async () =>{
    qrImage.src='';
    let urlValue = url.value;
    let userEmailValue = email.value;
    let phoneValue = phone.value;

    let allValues=`${urlValue} ${userEmailValue} ${phoneValue}`;
     loader.style.display='block';

    if(urlValue.length == 0 || userEmailValue.length == 0 || phoneValue.length == 0){
        alert('Enter Valid credentials');
        loader.style.display='none';
    }
    else{
        let imageSource = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(allValues)}`;


    let data=await fetch(imageSource);
    let response=await data.blob();
    let url1=URL.createObjectURL(response); 
    qrImage.src=url1;
    loader.style.display='none';

    }

}
