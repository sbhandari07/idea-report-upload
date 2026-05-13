<template>
  <div>
    <router-link
      title="Edit"
      class="btn btn-outline-secondary btn-sm"
      :to="'/form/view/' + params.data.ID"
    >
      <span class="oi oi-eye"></span>
    </router-link>

    <button
      @click="returnRequest(params.data.reviewId)"
      class="btn btn-outline-primary btn-sm"
      style="margin-left: 5px"
      title="Add Comment"
      v-if="params.data.is_submitted == 'Yes'"
    >
      <i class="fa-solid fa-circle-check"></i> Return for correction
    </button>
  </div>
</template>
<script>
import dataAccess from "@/data_access/BLL";

export default {
  methods: {
    returnRequest(requestId) {
      dataAccess.updateReturn(requestId).then((response) => {

       
        this.$parent.$parent.mainHandler();
      });
    },
  },
};
</script>