<template>
  <v-app color="background">
    <Navbar />
    <router-view></router-view>
  </v-app>
</template>

<script>
import RecipeList from './components/RecipeList.vue';
import Navbar from './components/Navbar.vue';

export default {
  name: 'App',
  components: {
    Navbar,
    RecipeList,
  }
}
</script>

