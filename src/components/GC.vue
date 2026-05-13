<template>
  <div class="container">
    <div ref="ganttContainer" class="left-container"></div>
  </div>
</template>
<style>
@import "~dhtmlx-gantt/codebase/dhtmlxgantt.css";

.container {
  height: 30vh;
  width: 100%;
}
.left-container {
  overflow: hidden;
  position: relative;
  height: 100%;
  width: 1550px;
}

.gantt_grid_scale,
.gantt_task_scale,
.gantt_task_vscroll {
  background-color: #eee;
  font-weight: bold;
}

.gantt_row.odd {
  background-color: #f4f4fb;
}
</style>
<script>
import { gantt } from "dhtmlx-gantt";

import moment from "moment";

gantt.plugins({
  tooltip: true,
});

export default {
  props: {
    wp_tasks: {
      type: Array,
    },
  },
  data() {
    return {
      task_data: [],
      tasks: {
        data: [],
      },
    };
  },
  watch: {
    wp_tasks: function (after, before) {
      // alert("change");
      gantt.clearAll();
      // this.wp_no = this.wp_no + 7;

      this.wp_tasks.map(function (o) {
        var taskId = gantt.addTask({
          id: o.wp_no,
          text: "Work Package No - " + o.wp_no,
          start_date: o.wp_start_dt,
          end_date: o.wp_end_dt,
          project_title: o.wp_title,
        });
      });

      gantt.refreshData();

      gantt.render();
    },
  },
  mounted() {
    gantt.config.date_format = "%Y-%m-%d";

    // gantt.config.scales = [
    //   { unit: "month", step: 1, format: "%F, %Y" },
    // ];

    gantt.config.columns = [
      { name: "text", label: "Work Package", width: "*", tree: true },
      { name: "start_date", label: "Start time", align: "center" },
      { name: "end_date", label: "End Date", align: "center", width: 100 },
    ];
    gantt.config.drag_resize = false;
    gantt.config.drag_links = false;
    gantt.config.drag_move = false;
    gantt.config.drag_progress = false;
    gantt.config.min_column_width = 100;
    gantt.config.scale_unit = "year";
    gantt.config.scale_height = 60;
    gantt.config.date_scale = "%Y";
    gantt.config.subscales = [{ unit: "month", step: 1, date: "%M" }];
    gantt.skin = "skyblue";

    gantt.templates.tooltip_text = function (start, end, task) {
      return (
        "<b>No:</b> " +
        task.text +
        "<br/><b>Title:</b> " +
        task.project_title +
        "<br/><b>Start Date:</b> " +
        moment(task.start_date).format("DD/MM/YYYY") +
        "<br/><b>End Date:</b> " +
        moment(task.end_date).format("DD/MM/YYYY")
      );
    };

    gantt.attachEvent("onGanttReady", function () {
      var tooltips = gantt.ext.tooltips;
      tooltips.tooltip.setViewport(gantt.$task_data);
    });

    gantt.init(this.$refs.ganttContainer);
    gantt.parse(this.tasks);
  },
};
</script>