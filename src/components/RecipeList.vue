<template>
  <v-container class="mt">
    <p>Нажмите на изображение, откроется отдельная страница</p>
    <v-row>
      <v-col v-for="recipe in recipes" :key="recipe.id" cols="auto">
        <v-card style="width: 350px">
          <v-img
            height="200px"
            :src="getImageUrl(recipe.image_url)"
            cover
            @click="openDish(recipe)"
          ></v-img>

          <v-card-title>{{ recipe.name }}</v-card-title>

          <v-divider></v-divider>

          <v-card-text class="pa0">
            <v-list
              class="overflow-y-auto"
              style="max-height: 250px"
              bg-color="transparent"
            >
              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-tag"></v-icon>
                </template>
                <v-list-item-title>
                  <strong>Категория:</strong> {{ recipe.category }}
                </v-list-item-title>
              </v-list-item>

              <v-divider></v-divider>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-food"></v-icon>
                </template>
                <v-list-item-title>
                  <strong>Лучше на </strong> {{ recipe.meal_type }}
                </v-list-item-title>
              </v-list-item>

              <v-divider></v-divider>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-clock"></v-icon>
                </template>
                <v-list-item-title>
                  <strong>Время приготовления:</strong>
                  {{ recipe.cooking_time }} минут
                </v-list-item-title>
              </v-list-item>

              <v-divider></v-divider>

              <v-list-item>
                <template v-slot:prepend>
                  <v-icon icon="mdi-chart-bell-curve"></v-icon>
                </template>
                <v-list-item-title>
                  <strong>Сложность:</strong> {{ recipe.difficulty }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card-text>

          <v-card-actions>
            <v-btn
              text
              color="teal accent-4"
              @click="openCard[recipe.id] = true"
            >
              Открыть рецепт
            </v-btn>
          </v-card-actions>

          <v-expand-transition>
            <v-card
              v-if="openCard[recipe.id]"
              class="transition-fast-in-fast-out v-card--reveal"
              style="height: 100%"
            >
              <v-card-text class="pb-0">
                <v-card-title class="text-h4 text--primary"
                  >Ингридиенты</v-card-title
                >
                <v-container class="pa-4 pt-0">
                  <p v-for="(item, index) in recipe.ingredients" :key="index">
                    {{ item }}
                  </p>
                </v-container>

                <v-card-title class="text-h4 text--primary"
                  >Способ приготовления</v-card-title
                >
                <v-container class="pa-4 pt-0">
                  <p>
                    {{ recipe.instructions }}
                  </p>
                </v-container>
              </v-card-text>
              <v-card-actions>
                <v-btn
                  text
                  color="teal accent-4"
                  @click="openCard[recipe.id] = false"
                >
                  Закрыть
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-expand-transition>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from "axios";

export default {
  name: "RecipeList",
  data() {
    return {
      recipes: [],
      openCard: {},
    };
  },
  methods: {
    async fetchReceipt() {
      try {
        const res = await axios.get("/data/recipes.json");
        this.recipes = res.data.recipes;
        console.log(this.recipes);
      } catch (error) {
        console.error("Ошибка загрузки! " + error);
      }
    },
    getImageUrl(imageName) {
      return new URL(`../assets/recipe-img/${imageName}`, import.meta.url).href;
    },
    openDish(recipe) {
      this.$router.push({
        name: "dish",
        params: { id: recipe.id },
      });
    },
  },
  mounted() {
    this.fetchReceipt();
  },
};
</script>

<style>
.v-card--reveal {
  bottom: 0;
  opacity: 1 !important;
  position: absolute;
  width: 100%;
}

.mt {
  margin-top: 7rem;
}
</style>
