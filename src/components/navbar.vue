<template>
  <div>
    <!-- Menu mobile -->
    <v-navigation-drawer
      v-model="drawer"
      app
      temporary
      width="280"
    >
      <v-list dense>

        <v-list-item class="py-4">
          <v-list-item-avatar color="deep-purple">
            <v-icon dark>
              mdi-ticket-confirmation
            </v-icon>
          </v-list-item-avatar>

          <v-list-item-content>
            <v-list-item-title class="text-h6 font-weight-bold">
              DABAGOO
            </v-list-item-title>

            <v-list-item-subtitle>
              Plateforme d'événements
            </v-list-item-subtitle>
          </v-list-item-content>
        </v-list-item>

        <v-divider></v-divider>

        <v-list-item
          link
          to="/"
          @click="drawer = false"
        >
          <v-list-item-icon>
            <v-icon>mdi-home</v-icon>
          </v-list-item-icon>

          <v-list-item-title>
            Accueil
          </v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          to="/events"
          @click="drawer = false"
        >
          <v-list-item-icon>
            <v-icon>mdi-calendar-star</v-icon>
          </v-list-item-icon>

          <v-list-item-title>
            Événements
          </v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          to="/tickets"
          @click="drawer = false"
        >
          <v-list-item-icon>
            <v-icon>mdi-ticket</v-icon>
          </v-list-item-icon>

          <v-list-item-title>
            Mes billets
          </v-list-item-title>
        </v-list-item>

        <v-list-item
          link
          to="/contact"
          @click="drawer = false"
        >
          <v-list-item-icon>
            <v-icon>mdi-email</v-icon>
          </v-list-item-icon>

          <v-list-item-title>
            Contact
          </v-list-item-title>
        </v-list-item>

        <v-divider class="my-3"></v-divider>

        <v-list-item
          link
          to="/login"
          @click="drawer = false"
        >
          <v-list-item-icon>
            <v-icon>mdi-login</v-icon>
          </v-list-item-icon>

          <v-list-item-title>
            Connexion
          </v-list-item-title>
        </v-list-item>

      </v-list>
    </v-navigation-drawer>

    <!-- Navbar -->
    <v-app-bar
      app
      color="deep-purple accent-4"
      dark
      height="80"
      elevate-on-scroll
    >

      <!-- Bouton mobile -->
      <v-app-bar-nav-icon
        class="d-md-none"
        @click="drawer = !drawer"
      />

      <!-- Logo -->
      <v-avatar
        size="45"
        color="white"
        class="mr-3"
      >
        <v-icon
          color="deep-purple"
          size="30"
        >
          mdi-ticket-confirmation
        </v-icon>
      </v-avatar>

      <!-- Nom -->
      <v-toolbar-title
        class="font-weight-bold"
        style="font-size:28px"
      >
        DABAGOO
      </v-toolbar-title>

      <v-chip
        small
        color="orange"
        class="ml-2 d-none d-md-flex"
      >
        Beta
      </v-chip>

      <v-spacer></v-spacer>

      <!-- Navigation Desktop -->
      <div class="desktop-menu">

        <v-btn text to="/">
          <v-icon left>mdi-home</v-icon>
          Accueil
        </v-btn>

        <v-btn text to="/events">
          <v-icon left>mdi-calendar-star</v-icon>
          Événements
        </v-btn>

        <v-btn text to="/tickets">
          <v-icon left>mdi-ticket</v-icon>
          Mes billets
        </v-btn>

        <v-btn text to="/contact">
          <v-icon left>mdi-email</v-icon>
          Contact
        </v-btn>

        <v-divider
          vertical
          class="mx-3"
        />

        <v-btn icon>
          <v-icon>mdi-heart-outline</v-icon>
        </v-btn>

        <v-btn icon>
          <v-icon>mdi-bell-outline</v-icon>
        </v-btn>

        <v-btn icon>
          <v-icon>mdi-account-circle</v-icon>
        </v-btn>

        <v-btn
          color="orange"
          rounded
          class="ml-3"
          to="/login"
        >
          <v-icon left>
            mdi-login
          </v-icon>

          Connexion
        </v-btn>

      </div>

    </v-app-bar>

  </div>
</template>

<script>
export default {
  name: "MainNavbar",

  data() {
    return {
      drawer: false
    };
  }
};
</script>

<style scoped>

.v-toolbar__title{
  letter-spacing:2px;
}

.v-btn{
  text-transform:none;
  font-weight:600;
}

.desktop-menu{
  display:flex;
  align-items:center;
}

.desktop-menu .v-btn{
  margin-left:4px;
}

.v-navigation-drawer .v-list-item{
  border-radius:10px;
  margin:4px 8px;
}

.v-navigation-drawer .v-list-item:hover{
  background:#ede7f6;
}

@media (max-width:960px){

  .desktop-menu{
    display:none;
  }

  .v-toolbar__title{
    font-size:22px !important;
  }

}

@media (min-width:961px){

  .v-app-bar__nav-icon{
    display:none !important;
  }

}

</style>