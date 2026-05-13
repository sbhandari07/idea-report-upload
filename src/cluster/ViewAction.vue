<template>
    <div>
      <router-link
        title="Edit"
        class="btn btn-outline-secondary btn-sm"
        :to="'/form/view/' + params.data.ID"
      >
        <span class="oi oi-eye"></span>
      </router-link> 
     
    </div>
  </template>
  