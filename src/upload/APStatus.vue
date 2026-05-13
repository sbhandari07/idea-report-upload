<template>
  <div>
    <div v-if="params.data.is_submitted == 'Completed'">
      <b-badge pill variant="success">
        <i class="fa-solid fa-square-check"></i> Completed
      </b-badge>
    </div>

    <div v-if="params.data.is_submitted == 'In Progress'">
      <b-badge pill variant="warning">
        <i class="fa-solid fa-circle-exclamation"></i>
        In Progress
      </b-badge>
    </div>

    <div v-if="params.data.is_submitted == 'Not Started'">
      <b-badge pill variant="danger">
        <i class="fa-solid fa-circle-exclamation"></i>
        Not Started
      </b-badge>
    </div>
  </div>
</template>
<script>
export default {};
</script>