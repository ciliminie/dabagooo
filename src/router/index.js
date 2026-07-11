import Vue from "vue";
import Router from "vue-router";

import Booking from "../views/Booking.vue";
import Home from "../views/Home.vue";
import Events from "../views/Events.vue";
import Tickets from "../views/Tickets.vue";
import BookingConfirmation from "../views/BookingConfirmation.vue";
import Contact from "../views/Contact.vue";


Vue.use(Router);


export default new Router({

mode:"history",

routes:[

{
 path:"/",
 component:Home
},

{
 path:"/events",
 component:Events
},

{
 path:"/tickets",
 component:Tickets
},

{
 path:"/confirmation",
 component:BookingConfirmation
},

{
 path:"/event/:id",
 component:Booking
},

{
 path:"/contact",
 component:Contact
}


]

});