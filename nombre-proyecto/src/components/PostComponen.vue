
<script setup lang="ts">
const props = defineProps({
    title: {
        type: String,
        default: "Sin título",
    },
    body: {
        type: String,
        default: "Sin descripción",
    }
});
</script>




<template>
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition duration-300">

        <div class="p-6">

            <!-- Encabezado -->
            <div class="flex items-center justify-between mb-4">
                <h3 class="text-lg font-bold text-gray-800">
                    {{ props.title }}
                </h3>

                <span class="text-xs font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    Publicación
                </span>
            </div>

            <!-- Separador -->
            <div class="border-t border-gray-100 my-4"></div>

            <!-- Contenido -->
            <p class="text-sm text-gray-600 leading-7 text-justify">
                {{ props.body }}
            </p>

        </div>

        <!-- Pie -->
        <div class="bg-gray-50 px-6 py-3 border-t border-gray-100 rounded-b-xl">
            <span class="text-xs text-gray-400">
                Artículo
            </span>
        </div>

    </div>
</template>
