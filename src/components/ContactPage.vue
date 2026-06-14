<template>
  <v-container class="py-8 mt">
    <v-card class="pa-6">
      <h1 class="text-h3 font-weight-bold mb-4">Контакты</h1>

      <v-list lines="two">
        <v-list-item
          v-for="n in 3"
          :key="n"
          :title="'Сотрудник ' + n"
          subtitle="Lorem ipsum dolor sit amet consectetur adipisicing elit"
        ></v-list-item>
      </v-list>
    </v-card>
  </v-container>
</template>

<script>
export default {
  name: "ContactPage",
};
</script>
