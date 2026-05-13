<template>
  <table style="width: 100%; border: 1px solid black">
    <tr v-for="(item, index) in params.data.deliverables" :key="index">
      <td style="width: 60%; border: 1px solid black">
        {{ item.deliverable1_name }}
      </td>
      <td style="width: 20%; border: 1px solid black">
        <span v-if="item.deliverable1_dt !== ''">
          {{ item.deliverable1_dt }}</span
        >
        <span id="delblank" v-if="item.deliverable1_dt == ''"> 2024-06-30</span>
      </td>
      <td style="width: 20%; border: 1px solid black">
        {{ item.status }}
      </td>
    </tr>
  </table>
</template>
<script>
export default {};
</script>