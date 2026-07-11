<template>

<v-container fluid class="pa-0 home">


<!-- HERO -->

<v-sheet class="hero d-flex align-center">


<v-container>


<v-row align="center">


<v-col cols="12" md="6">


<div class="hero-content">


<v-chip
color="deep-purple"
dark
class="mb-5"
>
<v-icon left>
mdi-star
</v-icon>

La nouvelle expérience événementielle

</v-chip>



<h1 class="hero-title white--text">

Vivez vos événements
<br>

<strong>
Autrement avec DABAGOO
</strong>

</h1>



<p class="hero-text white--text mt-6">

Découvrez, réservez et profitez des meilleurs événements.
DABAGOO vous accompagne pour transformer chaque sortie
en une expérience mémorable.

</p>




<v-btn

large

rounded

color="deep-purple"

dark

to="/events"

class="mt-6 action-btn"

>

Explorer les événements

<v-icon right>
mdi-arrow-right
</v-icon>


</v-btn>



</div>


</v-col>





<v-col
cols="12"
md="6"
class="text-center"
>


<v-img

:src="homeImage"

max-height="500"

contain

class="hero-image"

></v-img>


</v-col>



</v-row>


</v-container>


</v-sheet>






<!-- STATISTIQUES -->


<v-container class="py-12">


<v-row>


<v-col
cols="12"
md="4"
class="text-center"
>


<h2 class="purple-text">
500+
</h2>

<p>
Événements organisés
</p>


</v-col>




<v-col
cols="12"
md="4"
class="text-center"
>


<h2 class="purple-text">
50 000+
</h2>

<p>
Participants satisfaits
</p>


</v-col>




<v-col
cols="12"
md="4"
class="text-center"
>


<h2 class="purple-text">
24/7
</h2>

<p>
Service disponible
</p>


</v-col>



</v-row>


</v-container>







<!-- POURQUOI DABAGOO -->


<v-container class="py-16">


<h2 class="section-title text-center">

Pourquoi choisir DABAGOO ?

</h2>


<p class="section-description text-center">

Une plateforme simple, rapide et sécurisée pour
réserver vos expériences préférées.

</p>




<v-row class="mt-10">



<v-col
cols="12"
md="4"
>


<v-card
class="feature-card pa-8 text-center"
rounded="xl"
elevation="8"
>


<v-icon
size="60"
color="deep-purple"
>
mdi-ticket-confirmation
</v-icon>


<h3 class="mt-5">
Réservation instantanée
</h3>


<p>
Achetez vos billets en quelques secondes
avec une interface simple.
</p>


</v-card>


</v-col>





<v-col
cols="12"
md="4"
>


<v-card
class="feature-card pa-8 text-center"
rounded="xl"
elevation="8"
>


<v-icon
size="60"
color="deep-purple"
>
mdi-shield-check
</v-icon>


<h3 class="mt-5">
Sécurité garantie
</h3>


<p>
Vos réservations sont protégées
et accessibles facilement.
</p>


</v-card>


</v-col>





<v-col
cols="12"
md="4"
>


<v-card
class="feature-card pa-8 text-center"
rounded="xl"
elevation="8"
>


<v-icon
size="60"
color="deep-purple"
>
mdi-calendar-star
</v-icon>


<h3 class="mt-5">
Des événements uniques
</h3>


<p>
Concerts, festivals, conférences
et expériences exclusives.
</p>


</v-card>


</v-col>



</v-row>


</v-container>








<!-- COMMENT CA MARCHE -->


<v-sheet class="steps-section py-16">


<v-container>


<h2 class="section-title text-center">

Comment ça marche ?

</h2>




<v-row class="mt-10">


<v-col
cols="12"
md="4"
class="text-center"
>


<v-icon size="70">
mdi-magnify
</v-icon>


<h3>
1. Découvrez
</h3>


<p>
Trouvez l'événement qui correspond
à vos envies.
</p>


</v-col>




<v-col
cols="12"
md="4"
class="text-center"
>


<v-icon size="70">
mdi-cart-check
</v-icon>


<h3>
2. Réservez
</h3>


<p>
Choisissez vos billets rapidement
et simplement.
</p>


</v-col>




<v-col
cols="12"
md="4"
class="text-center"
>


<v-icon size="70">
mdi-qrcode
</v-icon>


<h3>
3. Profitez
</h3>


<p>
Présentez votre billet numérique
et profitez du moment.
</p>


</v-col>



</v-row>


</v-container>


</v-sheet>








<!-- CTA -->


<v-container class="text-center py-16">


<h2>

Votre prochaine expérience commence ici

</h2>


<p>

Rejoignez DABAGOO et découvrez les événements
qui vont marquer vos souvenirs.

</p>



<v-btn

large

rounded

color="deep-purple"

dark

to="/events"

class="mt-5"

>

Voir tous les événements

</v-btn>



</v-container>




</v-container>


</template>





<script>


import homeImage from "@/assets/events/event-home.jpg";


export default {


name:"HomePage",


data(){


return {

homeImage

}


}


}


</script>





<style scoped>


.hero{


min-height:100vh;


background:


linear-gradient(
rgba(0,0,0,.65),
rgba(0,0,0,.65)
),

url("@/assets/events/banner.jpg");


background-size:cover;


background-position:center;


}



.hero-title{


font-size:55px;

font-weight:900;

line-height:1.2;


}



.hero-text{


font-size:22px;

line-height:1.7;


}



.hero-image{


animation:floating 4s infinite;


}



@keyframes floating{


50%{

transform:translateY(-15px);

}


}



.purple-text{


font-size:45px;

color:#673ab7;

font-weight:900;


}



.section-title{


font-size:38px;

font-weight:900;


}



.section-description{


font-size:18px;

color:#666;


}



.feature-card{


transition:.4s;


}



.feature-card:hover{


transform:translateY(-12px);


}



.steps-section{


background:#f5f5f5;


}



@media(max-width:600px){


.hero-title{

font-size:35px;

}



.hero-text{

font-size:16px;

}



.section-title{

font-size:28px;

}



}



</style>