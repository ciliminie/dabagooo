<template>
  <v-container class="mt-6">

    <v-card
      class="pa-4 search-card"
      elevation="8"
      rounded="xl"
    >

      <v-row align="center">

        <v-col
          cols="12"
          md="5"
        >
          <v-text-field
            v-model="search"
            prepend-inner-icon="mdi-magnify"
            label="Rechercher un événement"
            hide-details
            outlined
            rounded
            clearable
            @input="searchEvent"
          />
        </v-col>

        <v-col
          cols="12"
          md="3"
        >
          <v-select
            v-model="city"
            :items="cities"
            prepend-inner-icon="mdi-map-marker"
            label="Ville"
            hide-details
            outlined
            rounded
            @change="searchEvent"
          />
        </v-col>

        <v-col
          cols="12"
          md="3"
        >
          <v-select
            v-model="category"
            :items="categories"
            prepend-inner-icon="mdi-shape"
            label="Catégorie"
            hide-details
            outlined
            rounded
            @change="searchEvent"
          />
        </v-col>

        <v-col
          cols="12"
          md="1"
          class="text-center"
        >
          <v-btn
            color="deep-purple accent-4"
            dark
            fab
            @click="searchEvent"
          >
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>

      </v-row>

    </v-card>

  </v-container>
</template>

<script>
export default {

  name: "SearchBar",

  data() {
    return {

      search: "",

      city: null,

      category: null,

      cities: [
        "Casablanca",
        "Rabat",
        "Marrakech",
        "Tanger",
        "Agadir",
        "Fès"
      ],

      categories: [
        "Concert",
        "Festival",
        "Sport",
        "Conférence",
        "Stand-up",
        "Cinéma"
      ]

    };
  },

  methods: {

    searchEvent() {

      this.$emit("search", {

        keyword: this.search,

        city: this.city,

        category: this.category

      });

    }

  }

};
</script>

<style scoped>

.search-card{
    border-radius:20px;
}

</style>