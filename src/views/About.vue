<template>
  <v-app-bar app color="deep-purple accent-4" dark>

    <v-toolbar-title>
      DABAGOO
    </v-toolbar-title>

    <v-spacer></v-spacer>


    <!-- Menu ordinateur -->
    <div class="desktop-menu">

      <v-btn text to="/">
        Accueil
      </v-btn>

      <v-btn text to="/events">
        Événements
      </v-btn>

      <v-btn text to="/tickets">
        Mes billets
      </v-btn>

      <v-btn text to="/contact">
        Contact
      </v-btn>

      <v-btn color="orange" class="ml-3" to="/login">
        Connexion
      </v-btn>

    </div>


    <!-- Menu mobile -->
    <v-menu offset-y class="mobile-menu">

      <template v-slot:activator="{ on, attrs }">

        <v-btn
          icon
          v-bind="attrs"
          v-on="on"
        >
          <v-icon>
            mdi-menu
          </v-icon>
        </v-btn>

      </template>


      <v-list>

        <v-list-item to="/">
          <v-list-item-title>
            Accueil
          </v-list-item-title>
        </v-list-item>


        <v-list-item to="/events">
          <v-list-item-title>
            Événements
          </v-list-item-title>
        </v-list-item>


        <v-list-item to="/tickets">
          <v-list-item-title>
            Mes billets
          </v-list-item-title>
        </v-list-item>


        <v-list-item to="/contact">
          <v-list-item-title>
            Contact
          </v-list-item-title>
        </v-list-item>


        <v-list-item to="/login">
          <v-list-item-title>
            Connexion
          </v-list-item-title>
        </v-list-item>


      </v-list>

    </v-menu>


  </v-app-bar>
</template>


<script>
export default {

  name: "MainNavbar"

}
</script>


<style>

.mobile-menu {
  display:none;
}


@media(max-width:600px){

  .desktop-menu {
    display:none;
  }


  .mobile-menu {
    display:block;
  }

}

</style>