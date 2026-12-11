<script setup>

import { ref, computed } from 'vue';
import { useMaterielStore } from '@/stores/materiel.js';

const materielStore = useMaterielStore();

</script>

<template>
  <div style="width: 50%; margin-inline: auto">
    <div>
      <h1>Matériel disponible</h1>
    </div>

    <div>
      <div v-for="m in materielStore.materiels" :key="m.id_materiel">
            
          <div class="carte-infos">
            <h3 class="nom">{{ m.nom }}</h3>
            <p>{{ m.stock }}</p>
          </div>

      </div>
    </div>
  </div>

</template>

