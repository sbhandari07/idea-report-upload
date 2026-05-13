<template>
  <table style="width: 100%; border: 1px solid black">
    <tr v-for="(item, index) in params.data.colldeliverables" :key="index">
      <td>{{ item.deliverable_name }}</td>
      <td v-if="item.deliverable_type !== 'Other'">
        {{ item.deliverable_type }}
      </td>
      <td v-if="item.deliverable_type == 'Other'">
        {{ item.deliverable_type_oth }}
      </td>
      <td>{{ item.deliverable_description }}</td>
      <td>{{ item.deliverable_rp }}</td>
      <td>{{ item.deliverable_dt }}</td>
    </tr>
  </table>
</template>
<script>
export default {};
</script>