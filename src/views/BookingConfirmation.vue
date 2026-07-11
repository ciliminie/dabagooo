<template>
  <v-container fluid class="grey lighten-4 pa-6">

    <v-row justify="center">
      <v-col cols="12" md="10">

        <v-card class="pa-6 rounded-xl" elevation="4">

          <div class="text-center">

            <v-icon
              color="green"
              size="70"
            >
              mdi-check-circle
            </v-icon>

            <h1 class="display-1 font-weight-bold mt-3">
              Réservation confirmée
            </h1>

            <p class="subtitle-1 grey--text">
              Merci d'avoir choisi DABAGOO.
            </p>

            <v-chip
              color="deep-purple"
              dark
              class="mt-2"
            >
              {{ tickets.length }} billet(s)
            </v-chip>

          </div>

        </v-card>

      </v-col>
    </v-row>

    <v-row class="mt-6">

      <v-col
        v-for="ticket in tickets"
        :key="ticket.serial"
        cols="12"
        sm="6"
        md="4"
      >

        <v-card
          elevation="8"
          class="pa-5 rounded-xl"
        >

          <div class="text-center">

            <v-icon
              color="deep-purple"
              size="45"
            >
              mdi-ticket-confirmation
            </v-icon>

            <h2 class="mt-2">
              Billet #{{ ticket.id }}
            </h2>

          </div>

          <v-divider class="my-4"></v-divider>

          <p>
            <strong>Événement :</strong><br>
            {{ ticket.event }}
          </p>

          <p>
            <strong>Date :</strong><br>
            {{ ticket.date }}
          </p>

          <p>
            <strong>Numéro :</strong><br>

            <span class="deep-purple--text font-weight-bold">
              {{ ticket.serial }}
            </span>

          </p>

          <div class="text-center my-5">

            <qrcode-vue
              :value="ticket.serial"
              :size="180"
            />

          </div>

          <v-chip
            color="green"
            dark
            block
          >
            Billet valide
          </v-chip>

        </v-card>

      </v-col>

    </v-row>

    <v-row
      justify="center"
      class="mt-8"
    >

      <v-btn
        color="deep-purple"
        dark
        large
        class="mr-4"
        to="/events"
      >
        Retour aux événements
      </v-btn>

      <v-btn
        outlined
        color="deep-purple"
        large
      >
        Télécharger les billets
      </v-btn>

    </v-row>

  </v-container>
</template>

<script>
import QrcodeVue from "qrcode.vue";

export default {

  name: "BookingConfirmation",

  components: {
    QrcodeVue
  },

  data() {
    return {
      tickets: []
    };
  },

  created() {

    // Remplacer plus tard par la vraie quantité réservée
    const quantity = 3;

    for (let i = 1; i <= quantity; i++) {

      this.tickets.push({

        id: i,

        serial:
          "DAB-" +
          Date.now() +
          "-" +
          Math.floor(Math.random() * 100000),

        event: "Soirée DABAGOO",

        date: new Date().toLocaleString()

      });

    }

  }

};
</script>

<style scoped>

.rounded-xl{
border-radius:20px;
}

</style>