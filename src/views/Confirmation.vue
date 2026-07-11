<template>
  <v-container class="mt-5 text-center">

    <v-card
      class="pa-5 mx-auto"
      max-width="500"
    >

      <h1 class="mb-5">
        🎉 Réservation confirmée
      </h1>


      <p>
        Merci pour votre réservation.
      </p>

      <p>
        Amusez-vous bien avec DABAGOO !
      </p>


      <v-divider class="my-5"></v-divider>


      <h3>
        Numéro de série :
      </h3>

      <h2 class="deep-purple--text">
        {{ serial }}
      </h2>


      <v-divider class="my-5"></v-divider>


      <!-- QR CODE -->

      <qrcode-vue
        :value="qrValue"
        :size="200"
      />


      <p class="mt-5">
        Présentez ce QR Code à l'entrée.
      </p>


      <v-btn
        color="deep-purple"
        dark
        to="/events"
      >
        Retour événements
      </v-btn>


    </v-card>


  </v-container>
</template>



<script>

import QrcodeVue from "qrcode.vue";


export default {

name:"ConfirmationPage",


components:{
  QrcodeVue
},


data(){


return {


serial:
"DAB-" + Math.floor(Math.random()*1000000),


qrValue:
"DABAGOO-TICKET-" + Date.now()


}


}


}


</script>