<template>
  <v-app-bar color="primary" dark>
    <v-toolbar-title class="text-display-small">Рецепты на любой вкус</v-toolbar-title>

    <template v-slot:extension>
      <v-tabs v-model="tabs" align-tabs="title" slider-color="pink">
        <v-tab text to="/" value="one">Главная</v-tab>

        <v-tab text to="/about" value="two">О нас</v-tab>

        <v-tab text to="/contact" value="three">Контакты</v-tab>
      </v-tabs>
    </template>
  </v-app-bar>
</template>

<script>
export default {
  name: "Navbar",
  data() {
    return {
      tabs: null
    };
  },
  computed:{
    activeFab() {
      switch(this.tabs){
        case 'one':
          return {color: success};
        case 'two':
          return {color: success};
        case 'three':
          return {color: success};
        default: 
          return {};
      }
    }
  }
};
</script>
