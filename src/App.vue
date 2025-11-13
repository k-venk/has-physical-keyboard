<template>
  <div id="app">
    <p>hasPhysicalKeyboard</p>
    <p>likelyVirtualOnly</p>
    <p>anyFinePointer</p>
    <p>anyHover</p>
    <p>sawDesktopOnlyKey</p>
    <p>{{ hasPhysicalKeyboard }}</p>
    <p>{{ likelyVirtualOnly }}</p>
    <p>{{ anyFinePointer }}</p>
    <p>{{ anyHover }}</p>
    <p>{{ sawDesktopOnlyKey }}</p>
  </div>
</template>

<script setup>
import { useHasPhysicalKeyboard } from "./useHasPhysicalKeyboard";

const {
  hasPhysicalKeyboard, // boolean (heuristic)
  likelyVirtualOnly, // boolean (heuristic)
  anyFinePointer, // expose raw signals if you want
  anyHover,
  sawDesktopOnlyKey,
} = useHasPhysicalKeyboard();
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
