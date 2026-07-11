<template>
  <v-footer
    color="deep-purple accent-4"
    dark
    padless
  >

    <v-container>

      <v-row
        align="center"
        justify="center"
      >

        <v-col
          cols="12"
          md="4"
          class="text-center"
        >
          <h3 class="mb-3">
            DABAGOO
          </h3>

          <p>
            Réservez vos billets pour les meilleurs événements.
          </p>
        </v-col>


        <v-col
          cols="12"
          md="4"
          class="text-center"
        >

          <h4>
            Navigation
          </h4>

          <v-btn
            text
            to="/"
            dark
          >
            Accueil
          </v-btn>

          <v-btn
            text
            to="/events"
            dark
          >
            Événements
          </v-btn>

          <v-btn
            text
            to="/contact"
            dark
          >
            Contact
          </v-btn>

        </v-col>


        <v-col
          cols="12"
          md="4"
          class="text-center"
        >

          <h4>
            Suivez-nous
          </h4>

          <v-btn
            icon
          >
            <v-icon>
              mdi-facebook
            </v-icon>
          </v-btn>


          <v-btn
            icon
          >
            <v-icon>
              mdi-instagram
            </v-icon>
          </v-btn>


          <v-btn
            icon
          >
            <v-icon>
              mdi-twitter
            </v-icon>
          </v-btn>

        </v-col>

      </v-row>


      <v-divider
        class="my-4"
      ></v-divider>


      <div class="text-center">

        © {{ new Date().getFullYear() }} DABAGOO -
        Tous droits réservés

      </div>


    </v-container>

  </v-footer>
</template>


<script>

export default {

  name: "MainFooter"

}

</script>


<style scoped>

h3,
h4 {
  font-weight: bold;
}

p {
  font-size: 15px;
}

</style>