
<style>
  .font-line-effect {
    position: relative;
    display: inline-block;
    cursor: pointer;
    padding: 0 2px;
    transition: all 0.4s ease;
    background-image: linear-gradient(transparent calc(100% - 2px), transparent);
    background-repeat: no-repeat;
    background-size: 0% 50%;
    background-position: 0 100%;
  }
  
  .font-line-effect:hover {
    background-image: linear-gradient(#c6e2ff calc(100% - 2px), transparent);
    background-size: 100% 50%;
  }
</style>

<template><span class="font-line-effect">悬停查看背景横线效果</span></template>
