<template>
  <v-container class="mt">
    <v-btn color="teal accent-4" @click="$router.push('/')" class="mb-4">
      <v-icon left>mdi-arrow-left</v-icon>
      Назад к рецептам
    </v-btn>

    <v-progress-circular
      v-if="loading"
      indeterminate
      color="teal"
      class="d-block mx-auto"
    ></v-progress-circular>

    <v-card v-else-if="recipe">
      <v-img height="400px" :src="getImageUrl(recipe.image_url)" cover></v-img>

      <v-card-title class="text-h3">{{ recipe.name }}</v-card-title>

      <v-divider></v-divider>

      <v-card-text>
        <v-row class="mb-4">
          <v-col cols="12" md="4">
            <v-chip color="teal" text-color="white">
              <v-icon left>mdi-tag</v-icon>
              Категория: {{ recipe.category }}
            </v-chip>
          </v-col>
          <v-col cols="12" md="4">
            <v-chip color="teal" text-color="white">
              <v-icon left>mdi-food</v-icon>
              Лучше на: {{ recipe.meal_type }}
            </v-chip>
          </v-col>
          <v-col cols="12" md="4">
            <v-chip color="teal" text-color="white">
              <v-icon left>mdi-clock</v-icon>
              Время: {{ recipe.cooking_time }} минут
            </v-chip>
          </v-col>
        </v-row>

        <v-card-title class="text-h4 text--primary">
          Ингредиенты
        </v-card-title>
        <v-container class="pa-4 pt-0">
          <v-list>
            <v-list-item
              v-for="(item, index) in recipe.ingredients"
              :key="index"
            >
              <v-list-item-content>
                <v-list-item-title>{{ item }}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-container>

        <v-divider></v-divider>

        <v-card-title class="text-h4 text--primary">
          Способ приготовления
        </v-card-title>
        <v-container class="pa-4 pt-0">
          <p class="text-body-1" style="white-space: pre-line">
            {{ recipe.instructions }}
          </p>
        </v-container>
      </v-card-text>
    </v-card>

    <v-alert v-else type="error"> Рецепт не найден </v-alert>
  </v-container>
</template>

<script>
import axios from "axios";

export default {
  name: "CurrentDish",
  props: {
    id: {
      type: [String, Number],
      required: true,
    },
  },
  data() {
    return {
      recipe: null,
      loading: true,
    };
  },
  methods: {
    getImageUrl(imageName) {
      return new URL(`../assets/recipe-img/${imageName}`, import.meta.url).href;
    },
    async fetchRecipeById() {
      this.loading = true;

      try {
        const response = await axios.get("/data/recipes.json");
        const recipes = response.data.recipes;
        this.recipe = recipes.find((r) => r.id == this.id);

        if (!this.recipe) {
          console.error("Рецепт не найден с ID:", this.id);
        }
      } catch (error) {
        console.error("Ошибка загрузки рецепта:", error);
      } finally {
        this.loading = false;
      }
    },
  },
  mounted() {
    this.fetchRecipeById();
  },
  watch: {
    id: {
      handler() {
        this.fetchRecipeById();
      },
      immediate: true,
    },
  },
};
</script>

<style scoped>
.mt {
  margin-top: 7rem;
}
</style>
