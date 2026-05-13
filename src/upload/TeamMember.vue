<template>
    <div>
        <b-form>
            <!-- Name  -->
            <div class="row">
                <div class="form-group col">
                    <label>Name<span style="color: red; font-weight: 900"> *</span></label>
                    <input v-model.lazy="modelData.name" class="form-control" type="text" />
                </div>
            </div>
            <!-- Name [end]-->

            <!-- Name  -->
            <div class="row">
                <div class="form-group col">
                    <label>Role</label>
                    <input v-model.lazy="modelData.role" class="form-control" type="text" />
                </div>
            </div>
            <!-- Name [end]-->
        </b-form>
    </div>
</template>
<script>
export default {
    props: [
        // parent should pass as parameter
        "sourceModel",
        "mode",
    ],
    data() {
        return {
            modelData: this.sourceModel,
        };
    },
    watch: {
        modelData: {
            handler(updatedModel) {
                this.$emit("editedModel", updatedModel);
            },
            deep: true,
        },
    },
};
</script>