<template>
    <div>
        <router-link title="Edit" class="btn btn-outline-secondary btn-sm" :to="'/lab/view/' + params.data.ID">
            <span class="oi oi-eye"></span>
        </router-link>

        <button class="btn btn-sm btn-outline-warning ml-1" title="Return" @click="onReturn()">
            <i class="fa-solid fa-rotate-left"></i>
        </button>

    </div>
</template>
<script>
export default {

    methods: {
        // existing methods...

        onReturn() {
            // call parent component method using ag-grid context
            if (this.params && this.params.context && this.params.context.componentParent) {
                this.params.context.componentParent.openReturnModal(this.params.data);
            }
        }
    }
};
</script>