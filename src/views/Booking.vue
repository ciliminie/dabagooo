<template>
  <v-container class="fill-height" fluid>

    <v-row justify="center">

      <v-col
        cols="12"
        md="8"
        lg="6"
      >

        <v-card
          class="pa-6 rounded-xl elevation-12"
        >

          <div class="text-center mb-5">

            <v-icon
              size="60"
              color="deep-purple"
            >
              mdi-ticket-confirmation
            </v-icon>


            <h1 class="mt-3">
              Réserver votre billet
            </h1>


            <p class="grey--text">
              Finalisez votre réservation DABAGOO
            </p>

          </div>



          <!-- Informations client -->

          <v-text-field
            v-model="name"
            label="Nom complet"
            outlined
            rounded
            prepend-inner-icon="mdi-account"
          ></v-text-field>



          <v-text-field
            v-model="email"
            label="Adresse Email"
            outlined
            rounded
            prepend-inner-icon="mdi-email"
          ></v-text-field>



          <v-text-field
            v-model="phone"
            label="Numéro téléphone"
            outlined
            rounded
            prepend-inner-icon="mdi-phone"
          ></v-text-field>



          <!-- Nombre billets -->

          <v-select

            v-model="tickets"

            :items="ticketOptions"

            label="Nombre de billets"

            outlined

            rounded

            prepend-inner-icon="mdi-ticket"

          ></v-select>



          <v-card
            class="pa-4 my-5"
            color="deep-purple lighten-5"
          >

            <h3>
              Résumé
            </h3>


            <p>
              🎫 Billets :
              {{ tickets }}
            </p>


            <p>
              💰 Total :
              {{ total }} DH
            </p>


          </v-card>



          <v-btn

            block

            large

            color="deep-purple"

            dark

            rounded

            @click="confirmReservation"

          >

            <v-icon left>
              mdi-check-circle
            </v-icon>

            Confirmer la réservation

          </v-btn>



        </v-card>


      </v-col>

    </v-row>


  </v-container>
</template>



<script>

export default {


name:"BookingPage",



data(){


return {


name:"",

email:"",

phone:"",

tickets:1,


ticketPrice:100,


ticketOptions:[1,2,3,4,5]


}


},



computed:{


total(){

return this.tickets * this.ticketPrice

}


},



methods:{


confirmReservation(){


this.$router.push({

path:"/confirmation",

query:{


name:this.name,

email:this.email,

phone:this.phone,

tickets:this.tickets


}


})


}



}



}

</script>



<style scoped>

.rounded-xl{

border-radius:25px;

}


h1{

font-weight:700;

}


</style>