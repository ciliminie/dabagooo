<template>
  <v-app-bar
    app
    color="deep-purple accent-4"
    dark
    height="80"
    elevate-on-scroll
  >
    <!-- Logo -->
    <v-avatar
      color="white"
      size="45"
      class="mr-3"
    >
      <v-icon
        color="deep-purple"
        size="28"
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
      class="ml-2"
    >
      Beta
    </v-chip>

    <!-- Recherche -->
    <div class="search-box mx-5">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        append-icon="mdi-arrow-right"
        placeholder="Rechercher un événement..."
        hide-details
        solo
        flat
        rounded
        dense
        clearable
        background-color="white"
        @keyup.enter="searchEvent"
        @click:append="searchEvent"
      />
    </div>

    <v-spacer></v-spacer>

    <!-- Navigation -->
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

    <!-- Icônes -->
    <v-btn icon>
      <v-icon>mdi-heart-outline</v-icon>
    </v-btn>

    <v-btn icon>
      <v-icon>mdi-bell-outline</v-icon>
    </v-btn>

    <v-btn icon>
      <v-icon>mdi-account-circle</v-icon>
    </v-btn>

    <!-- Connexion -->
    <v-btn
      color="orange"
      dark
      rounded
      elevation="3"
      class="ml-3"
      to="/login"
    >
      <v-icon left>mdi-login</v-icon>
      Connexion
    </v-btn>

  </v-app-bar>
</template>

<script>
export default {
  name: "MainNavbar",

  data() {
    return {
      search: ""
    };
  },

  methods: {
    searchEvent() {
      if (!this.search) return;

      this.$router.push({
        path: "/events",
        query: {
          search: this.search
        }
      });
    }
  }
};
</script>

<style scoped>

.v-toolbar__title {
  letter-spacing: 2px;
}

.v-btn {
  text-transform: none;
  font-weight: 600;
}

.search-box {
  width: 380px;
  min-width: 380px;
}

::v-deep .v-text-field .v-input__slot {
  border-radius: 30px !important;
}

@media (max-width: 1264px) {
  .search-box {
    width: 260px;
    min-width: 260px;
  }
}

@media (max-width: 960px) {
  .search-box {
    display: none;
  }
}

</style>