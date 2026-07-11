<template>

<v-container class="booking-page">


<v-row justify="center">


<v-col cols="12" md="8">


<div class="page-animation">


<h1 class="page-title text-center">
🎟️ Réservez votre billet
</h1>


<p class="text-center subtitle">
Finalisez votre réservation en quelques secondes avec DABAGOO.
</p>



<v-card
class="booking-card pa-6"
rounded="xl"
elevation="12"
>




<!-- EVENT -->


<v-card

class="event-box pa-5 mb-8"

rounded="xl"

>


<v-row align="center">


<v-col cols="12" sm="8">


<h2>

🎫 DABAGOO Event

</h2>


<p>

Votre accès officiel à l'événement.

</p>


</v-col>



<v-col
cols="12"
sm="4"
class="text-center"
>


<h2 class="price">

{{price}} DH

</h2>


<span>
par billet
</span>


</v-col>



</v-row>


</v-card>






<!-- FORMULAIRE -->


<h2 class="section-title">

Informations personnelles

</h2>



<v-text-field

v-model="form.name"

label="Nom complet"

outlined

rounded

prepend-icon="mdi-account"

></v-text-field>





<v-text-field

v-model="form.email"

label="Email"

outlined

rounded

prepend-icon="mdi-email"

></v-text-field>





<v-text-field

v-model="form.phone"

label="Téléphone"

outlined

rounded

prepend-icon="mdi-phone"

></v-text-field>








<!-- QUANTITE -->


<h2 class="section-title mt-8">

Nombre de billets

</h2>




<v-card

class="quantity-box pa-5"

rounded="xl"

>


<v-row align="center">


<v-col cols="4">


<v-btn

block

large

color="deep-purple"

dark

rounded

@click="removeTicket"

>

<v-icon>

mdi-minus

</v-icon>

</v-btn>


</v-col>




<v-col cols="4">


<h1 class="text-center">

{{form.quantity}}

</h1>


</v-col>





<v-col cols="4">


<v-btn

block

large

color="deep-purple"

dark

rounded

@click="addTicket"

>


<v-icon>

mdi-plus

</v-icon>


</v-btn>


</v-col>



</v-row>


</v-card>







<!-- RESUME -->


<v-card

class="summary mt-8 pa-6"

rounded="xl"

>


<h2>

Résumé réservation

</h2>



<v-divider class="my-4"></v-divider>



<p>

<v-icon>

mdi-ticket

</v-icon>

Billets :

<strong>
{{form.quantity}}
</strong>


</p>



<p>

<v-icon>

mdi-cash

</v-icon>


Total :


<strong class="price">

{{total}} DH

</strong>


</p>



</v-card>







<v-alert

v-if="error"

type="error"

class="mt-5"

>

{{error}}

</v-alert>







<v-btn

block

x-large

rounded

color="success"

dark

class="confirm-btn mt-8"

@click="confirmReservation"

>


<v-icon left>

mdi-check-circle

</v-icon>


Confirmer ma réservation


</v-btn>





</v-card>


</div>



</v-col>


</v-row>


</v-container>


</template>








<script>


export default {


name:"TicketBookingPage",



data(){


return {


price:150,


error:"",



form:{


name:"",

email:"",

phone:"",

quantity:1


}


}


},





computed:{



total(){


return this.price * this.form.quantity;


}


},





methods:{



addTicket(){


this.form.quantity++;


},




removeTicket(){


if(this.form.quantity>1){

this.form.quantity--;

}


},




confirmReservation(){


this.error="";



if(
!this.form.name ||
!this.form.email ||
!this.form.phone
){


this.error="Veuillez remplir toutes les informations";


return;


}





if(!this.form.email.includes("@")){


this.error="Veuillez entrer un email valide";


return;


}





localStorage.setItem(

"reservation",

JSON.stringify(this.form)

);



this.$router.push("/confirmation");


}



}



}


</script>







<style scoped>


.booking-page{


padding-top:50px;

padding-bottom:80px;


}




.page-animation{


animation:show .8s ease;


}



@keyframes show{


from{

opacity:0;

transform:translateY(40px);


}

to{

opacity:1;

transform:translateY(0);


}

}




.page-title{


font-size:42px;

font-weight:900;

color:#4527a0;


}




.subtitle{


font-size:18px;

color:#666;


}





.booking-card{


background:white;


}




.event-box{


background:#ede7f6;


}




.section-title{


font-size:24px;

font-weight:700;

margin-bottom:20px;


}




.quantity-box{


background:#fafafa;


}




.summary{


background:#f5f5f5;


}




.price{


color:#673ab7;

font-weight:900;


}




.confirm-btn{


transition:.3s;


}




.confirm-btn:hover{


transform:scale(1.03);


}





@media(max-width:600px){


.page-title{

font-size:30px;

}



.subtitle{

font-size:15px;

}



}



</style>