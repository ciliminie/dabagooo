<template>

<v-container class="events-page mt-8">


  <!-- Titre -->

  <v-row justify="center">

    <v-col cols="12" class="text-center">

      <h1 class="page-title">
        Nos événements
      </h1>


      <p class="subtitle">
        Découvrez les meilleurs événements et réservez votre place dès maintenant.
      </p>

    </v-col>

  </v-row>




  <!-- Liste événements -->

  <v-row>


    <v-col
      v-for="(event,index) in events"
      :key="event.id"
      cols="12"
      sm="6"
      md="4"
    >



      <v-card

        class="event-card"

        elevation="12"

        rounded="xl"

        :style="{
          animationDelay: index * 0.2 + 's'
        }"

      >


        <!-- Image -->

        <div class="image-box">


          <v-img

            :src="event.image"

            height="240"

          >


            <v-chip

              color="deep-purple"

              dark

              class="ma-4"

            >

              <v-icon left>
                mdi-calendar
              </v-icon>


              {{ event.date }}


            </v-chip>


          </v-img>



        </div>





        <!-- Contenu -->


        <v-card-text class="pa-5">


          <h2 class="event-title">

            {{ event.title }}

          </h2>



          <p class="description">

            {{ event.description }}

          </p>



        </v-card-text>




        <v-card-actions class="pa-5">


          <v-btn

            color="deep-purple"

            dark

            rounded

            block

            :to="'/event/' + event.id"

          >

            <v-icon left>
              mdi-ticket-confirmation
            </v-icon>


            Voir l'événement


          </v-btn>


        </v-card-actions>



      </v-card>



    </v-col>



  </v-row>



</v-container>

</template>





<script>


export default {


name:"EventList",



data(){


return {


events:[


{

id:1,

title:"Festival Musique Casablanca",

description:
"Un grand événement musical avec des artistes exceptionnels.",

date:"20 Août 2026",

image:require("@/assets/events/concert.jpg")

},



{

id:2,

title:"Conférence Technologie",

description:
"Découvrez les nouvelles technologies et innovations.",

date:"15 Septembre 2026",

image:require("@/assets/events/conference.jpg")

},



{

id:3,

title:"Festival Culture",

description:
"Une journée culturelle exceptionnelle à partager.",

date:"10 Octobre 2026",

image:require("@/assets/events/festival.jpg")

}


]


}


}



}



</script>





<style scoped>


.events-page{

padding-bottom:60px;

}



.page-title{

font-size:42px;

font-weight:800;

color:#4527a0;

}



.subtitle{

font-size:18px;

color:#666;

}




.event-card{


overflow:hidden;

height:100%;

animation:showCard .8s ease forwards;

opacity:0;

transition:.4s;


}



.event-card:hover{


transform:translateY(-12px);

box-shadow:0 20px 40px rgba(0,0,0,.2)!important;


}




.image-box{

overflow:hidden;

}



.event-card .v-image{


transition:.5s;


}




.event-card:hover .v-image{


transform:scale(1.08);


}




.event-title{


font-size:22px;

font-weight:700;


}



.description{


color:#666;

line-height:1.6;


}




@keyframes showCard{


from{

opacity:0;

transform:translateY(40px);

}


to{

opacity:1;

transform:translateY(0);

}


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