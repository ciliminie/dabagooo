<template>

  <v-container class="contact-page">

    <!-- Titre -->
    <v-row justify="center">
      <v-col cols="12" class="text-center">

        <h1 class="title">
          Contactez DABAGOO
        </h1>

        <p class="subtitle">
          Notre équipe est à votre écoute pour répondre à toutes vos questions.
        </p>

      </v-col>
    </v-row>


    <!-- Président -->
    <v-row justify="center">

      <v-col cols="12" md="5">

        <v-card
          class="pa-5 text-center"
          elevation="8"
          rounded="xl"
        >

          <v-avatar size="180">

            <v-img
              :src="president"
              alt="Président DABAGOO"
            ></v-img>

          </v-avatar>


          <h2 class="mt-5">
            Président DABAGOO
          </h2>


          <p class="grey--text">
            Fondateur et responsable de DABAGOO
          </p>


          <p>
            Notre objectif est de proposer une expérience unique
            pour l'organisation et la réservation d'événements.
          </p>


        </v-card>

      </v-col>



      <!-- Contact -->
      <v-col cols="12" md="5">

        <v-card
          class="pa-5"
          elevation="8"
          rounded="xl"
        >

          <h2 class="mb-5">
            Informations de contact
          </h2>


          <v-list>


            <v-list-item>

              <v-list-item-icon>
                <v-icon color="deep-purple">
                  mdi-phone
                </v-icon>
              </v-list-item-icon>


              <v-list-item-content>

                <v-list-item-title>
                  Téléphone
                </v-list-item-title>

                <v-list-item-subtitle>
                  +212 6 XX XX XX XX
                </v-list-item-subtitle>

              </v-list-item-content>

            </v-list-item>



            <v-list-item>

              <v-list-item-icon>
                <v-icon color="deep-purple">
                  mdi-email
                </v-icon>
              </v-list-item-icon>


              <v-list-item-content>

                <v-list-item-title>
                  Email
                </v-list-item-title>

                <v-list-item-subtitle>
                  contact@dabagoo.com
                </v-list-item-subtitle>

              </v-list-item-content>

            </v-list-item>



            <v-list-item>

              <v-list-item-icon>
                <v-icon color="deep-purple">
                  mdi-map-marker
                </v-icon>
              </v-list-item-icon>


              <v-list-item-content>

                <v-list-item-title>
                  Adresse
                </v-list-item-title>

                <v-list-item-subtitle>
                  Casablanca, Maroc
                </v-list-item-subtitle>

              </v-list-item-content>

            </v-list-item>


          </v-list>


        </v-card>


      </v-col>


    </v-row>



    <!-- Réseaux sociaux -->

    <v-row justify="center" class="mt-8">

      <v-col cols="12" class="text-center">


        <h2>
          Suivez DABAGOO
        </h2>


        <v-btn
          icon
          color="blue"
          class="ma-2"
        >
          <v-icon>
            mdi-facebook
          </v-icon>
        </v-btn>


        <v-btn
          icon
          color="pink"
          class="ma-2"
        >
          <v-icon>
            mdi-instagram
          </v-icon>
        </v-btn>


        <v-btn
          icon
          color="blue"
          class="ma-2"
        >
          <v-icon>
            mdi-linkedin
          </v-icon>
        </v-btn>


      </v-col>

    </v-row>


  </v-container>

</template>



<script>

import president from "@/assets/events/president.jpg";


export default {

  name:"ContactPage",

  data(){

    return {

      president

    }

  }

}

</script>



<style scoped>

.contact-page {

  padding-top:40px;
  padding-bottom:40px;

}


.title {

  font-size:40px;
  font-weight:700;

}


.subtitle {

  font-size:18px;

}


@media(max-width:600px){

  .title {

    font-size:28px;

  }


  .subtitle {

    font-size:15px;

  }

}

</style>