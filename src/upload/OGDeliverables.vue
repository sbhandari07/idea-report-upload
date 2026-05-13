<template>    

    <table style="width:100%;    border: 1px solid black;">
              <tr v-for="(item, index) in params.data.deliverables_1" :key="index">
                <td style="width:60%;    border: 1px solid black;">{{ item.deliverable1_name }}</td>
                <td style="width:40%;    border: 1px solid black;">{{ item.deliverable1_dt }}</td>
              </tr>
              <tr v-for="(item, index) in params.data.deliverables_2" :key="index">
                <td style="width:60%;    border: 1px solid black;">{{ item.deliverable2_name }}</td>
                <td style="width:40%;   border: 1px solid black;">{{ item.deliverable2_dt }}</td>
              </tr>
            </table>
</template>
<script>
export default {};
</script>