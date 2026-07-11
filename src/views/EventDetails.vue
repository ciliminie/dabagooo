<template>

<v-container class="event-page">


  <v-row justify="center">


    <v-col cols="12" md="10">


      <v-card
        class="event-card"
        elevation="15"
        rounded="xl"
      >


        <!-- Image -->

        <div class="image-container">


          <v-img
            :src="event.image"
            height="420"
            class="event-image"
          >


            <div class="overlay">


              <v-chip
                color="deep-purple"
                dark
                class="ma-5"
              >

                <v-icon left>
                  mdi-calendar-star
                </v-icon>

                Événement disponible

              </v-chip>


            </div>


          </v-img>


        </div>





        <!-- Contenu -->

        <v-card-text class="pa-8">


          <h1 class="event-title">
            {{ event.title }}
          </h1>



          <p class="description">
            {{ event.description }}
          </p>




          <v-divider class="my-6"></v-divider>




          <v-row>



            <v-col
              cols="12"
              sm="6"
            >

              <v-card
                class="info-card pa-4"
                rounded="lg"
              >

                <v-icon color="deep-purple">
                  mdi-calendar
                </v-icon>


                <strong>
                  Date
                </strong>


                <p>
                  {{ event.date }}
                </p>


              </v-card>


            </v-col>




            <v-col
              cols="12"
              sm="6"
            >

              <v-card
                class="info-card pa-4"
                rounded="lg"
              >

                <v-icon color="deep-purple">
                  mdi-map-marker
                </v-icon>


                <strong>
                  Lieu
                </strong>


                <p>
                  Casablanca, Maroc
                </p>


              </v-card>


            </v-col>



          </v-row>





          <v-btn

            color="deep-purple"

            dark

            x-large

            rounded

            block

            class="reservation-btn mt-8"

            to="/tickets"

          >


            <v-icon left>
              mdi-ticket-confirmation
            </v-icon>


            Réserver mon billet


          </v-btn>



        </v-card-text>



      </v-card>



    </v-col>


  </v-row>


</v-container>

</template>




<script>


export default {


name:"EventDetails",



data(){


return {


event:{


title:"Festival Musique Casablanca",


description:
"Un grand événement musical avec des artistes exceptionnels, une ambiance unique et une expérience inoubliable.",


date:"20 Août 2026",


image:require("@/assets/events/concert.jpg")


}


}


}



}


</script>




<style scoped>


.event-page{

padding-top:40px;
padding-bottom:60px;

}



.event-card{

animation:fadeIn 0.8s ease;

overflow:hidden;

}



.event-image{

transition:transform .5s ease;

}



.image-container:hover .event-image{

transform:scale(1.05);

}



.overlay{

height:100%;

display:flex;

align-items:flex-start;

}



.event-title{

font-size:38px;

font-weight:800;

color:#4527a0;

}



.description{

font-size:18px;

line-height:1.7;

}



.info-card{

transition:.3s;

background:#fafafa;

}



.info-card:hover{

transform:translateY(-8px);

box-shadow:0 10px 25px rgba(0,0,0,.15);

}



.reservation-btn{

transition:.3s;

}



.reservation-btn:hover{

transform:scale(1.03);

}




@keyframes fadeIn{


from{

opacity:0;

transform:translateY(30px);

}


to{

opacity:1;

transform:translateY(0);

}


}




@media(max-width:600px){


.event-title{

font-size:28px;

}


.description{

font-size:15px;

}



}


</style>