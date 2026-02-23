<template>
  <MdEditor v-model="text" @onUploadImg="onUploadImg" />

</template>

<script setup lang="ts">
import { ref } from 'vue';
import { MdEditor } from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';
import { uploadFile } from '@/apis/article'

const text = ref('# Hello Editor');
const onUploadImg = async (files:any, callback:any) => {
  const md = ref();
  const res = await Promise.all(
    files.map((file:any) => {
      return new Promise((rev, rej) => {
        const form = new FormData();
        form.append('file', file);
        uploadFile(form)
        .then((res) => rev(res))
        .catch((error) => rej(error));
      });
    })
  );

  callback(res.map((item) => item.data.url));
};
</script>
  