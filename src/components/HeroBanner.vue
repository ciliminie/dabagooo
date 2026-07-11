<template>
  <v-container fluid class="hero">

    <h1>DABAGOO</h1>

    <h2>
      Réservez vos événements en quelques clics
    </h2>

    <v-btn
      large
      color="orange"
      dark
      to="/events"
    >
      Découvrir les événements
    </v-btn>

  </v-container>
</template>

<script>
export default {
  name: "HeroBanner"
}
</script>

<style scoped>
.hero{
height:500px;
display:flex;
flex-direction:column;
justify-content:center;
align-items:center;
background:linear-gradient(135deg,#512da8,#7b1fa2);
color:white;
text-align:center;
}

.hero h1{
font-size:60px;
font-weight:bold;
}

.hero h2{
margin:20px;
font-weight:300;
}
</style>