<template>
  <div>
    <div>
      <b-button variant="primary" disabled v-if="!isItemsLoaded">
        <b-spinner small type="grow"></b-spinner>
        Loading...
      </b-button>
    </div>

    <div style="width: 100%" v-if="isItemsLoaded">
      <div class="col-md-12">
        <div class="row">
          <table class="table table-bordered">
            <thead class="thead-light">
              <th style="width: 2em" class="text-muted">S#</th>
              <th>Link</th>
            </thead>
            <tbody>
              <tr v-for="(item, index) in items" :key="item.id">
                <td>{{ index + 1 }}</td>
                <td>
                  <b-link
                    :href="
                      'https://hbkuedu.sharepoint.com/sites/Qeeri/projects/IdeaPresentation/' +
                      item.File.Name
                    " target="_blank"
                    >{{ item.File.Name }}</b-link
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import dataAccess from "@/data_access/BLL";
export default {
  props: ["ideaId","reportType"],
  data() {
    return {
      isItemsLoaded: false,
      items: void 0,
    };
  },
  mounted() {
     
    dataAccess.getIdeaPresentation(this.ideaId,this.reportType).then((data) => {
      this.items = data;
      this.isItemsLoaded = true;
    });
  },
};
</script>