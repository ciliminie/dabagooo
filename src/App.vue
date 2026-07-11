<template>

<v-app class="app">


  <!-- Navigation -->

  <Navbar />



  <!-- Contenu principal -->

  <v-main class="main-content">


    <transition
      name="page-transition"
      mode="out-in"
    >

      <router-view />

    </transition>


  </v-main>




  <!-- Footer -->

  <MainFooter />


</v-app>

</template>





<script>


import Navbar from "./components/navbar.vue";
import MainFooter from "./components/MainFooter.vue";


export default {


name:"App",



components:{


Navbar,

MainFooter


}



}



</script>






<style>


html{

scroll-behavior:smooth;

}



body{

margin:0;

padding:0;

overflow-x:hidden;

background:#fafafa;

}



.app{

min-height:100vh;

}




.main-content{


width:100%;

overflow-x:hidden;

padding-top:0;

}



/* Animation changement de page */


.page-transition-enter-active,
.page-transition-leave-active{

transition:.35s ease;

}



.page-transition-enter{

opacity:0;

transform:translateY(20px);

}



.page-transition-leave-to{

opacity:0;

transform:translateY(-20px);

}





/* Mobile */


@media(max-width:600px){



.main-content{


padding:0!important;


}



}


</style>