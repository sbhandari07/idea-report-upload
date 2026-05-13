{{ src/components/GanttComponent.vue }}
<template>
  <div ref="ganttContainer"></div>
</template>
 
<script>
import { gantt } from "dhtmlx-gantt";

gantt.plugins({
  tooltip: true,
});


export default {
  props: {
    tasks: {
      type: Object,
      default() {
        return { data: [], links: [] };
      },
    },
  },

  mounted: function () {
    gantt.config.date_format = "%Y-%m-%d";

    gantt.init(this.$refs.ganttContainer);

    // gantt.config.scales = [
    //   { unit: "month", step: 1, format: "%F, %Y" },
    // ];

    gantt.config.columns = [
      { name: "text", label: "Task name", width: "*", tree: true },
      { name: "start_date", label: "Start time", align: "center" },
      { name: "end_date", label: "End Date", align: "center" },
    ];
    gantt.config.drag_resize = false;
    gantt.config.drag_links = false;
    gantt.config.drag_move = false;
    gantt.config.drag_progress = false;
    gantt.config.min_column_width = 90;
    gantt.config.scale_unit = "year";
    gantt.config.date_scale = "%Y";
    gantt.config.subscales = [{ unit: "month", step: 1, date: "%M" }];
    gantt.skin = "skyblue";

    gantt.templates.tooltip_text = function (start, end, task) {
      return (
        "<b>Task:</b> " + task.text + "<br/><b>Duration:</b> " + task.duration
      );
    };

    gantt.attachEvent("onGanttReady", function () {
      var tooltips = gantt.ext.tooltips;
      tooltips.tooltip.setViewport(gantt.$task_data);
    });

    console.log("task - ");
    alert(this.$props.tasks.data);
    gantt.parse(this.$props.tasks);

    gantt.refreshData();
  },
};
</script>
 
<style>
@import "~dhtmlx-gantt/codebase/dhtmlxgantt.css";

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