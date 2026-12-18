
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import PostComponen from './components/PostComponen.vue';
import type { Post } from './types/post';
import { Getpost } from './types/getpost';

const titulo = ref("prueba titulo");
const contenido = ref("prueba contenido");

const posts = ref<Post[]>([]);
const loading = ref<boolean>(true);
const error = ref<string | null>(null);

async function loadPost(): Promise<void> {
    loading.value = true;
    error.value = null;

    try {
        posts.value = await Getpost();
    } catch (err) {
        error.value = err instanceof Error
            ? err.message
            : "Error desconocido";
    } finally {
        loading.value = false;
    }
}

onMounted(loadPost);
</script>

<template>
    <div class="p-5">

        <p v-if="loading">Cargando publicaciones...</p>

        <p v-else-if="error">
            {{ error }}
        </p>

        <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <PostComponen
                v-for="post in posts"
                :key="post.id"
                :title="post.title"
                :body="post.body"
            />
        </div>

    </div>
</template>
